/**
 * AI Assistant Orchestrator
 * 
 * Manages conversation flow, tool execution, and response generation.
 */

import { createLLMProvider, type LLMMessage } from './provider';
import { SYSTEM_PROMPT, WHATSAPP_SYSTEM_PROMPT } from './prompts';
import {
  ASSISTANT_TOOLS,
  executeSearchProperties,
  executeCaptureLeadInfo,
  executeBookSiteVisit,
  executeCalculateEMI,
  executeGetPropertyDetails,
  executeRequestCallback,
} from './tools';
import { db } from '@/lib/db';

// SQLite doesn't support enums, so we define them manually
type Channel = 'WEB_CHAT' | 'WHATSAPP';
type MessageRole = 'USER' | 'ASSISTANT' | 'AGENT' | 'SYSTEM';

export interface AssistantMessage {
  role: MessageRole;
  content: string;
  metadata?: Record<string, any>;
}

export interface AssistantResponse {
  message: string;
  metadata?: {
    properties?: any[];
    leadCaptured?: boolean;
    leadId?: string;
    siteVisitBooked?: boolean;
    emiCalculation?: any;
  };
}

export class Assistant {
  private provider;
  private channel: 'WEB_CHAT' | 'WHATSAPP';

  constructor(channel: 'WEB_CHAT' | 'WHATSAPP' = 'WEB_CHAT') {
    this.provider = createLLMProvider();
    this.channel = channel;
  }

  /**
   * Process a user message and generate assistant response
   */
  async chat(
    conversationId: string,
    userMessage: string,
    leadId?: string
  ): Promise<AssistantResponse> {
    try {
      // Save user message
      await db.message.create({
        data: {
          conversationId,
          role: 'USER',
          content: userMessage,
        },
      });

      // Log activity
      if (leadId) {
        await db.activity.create({
          data: {
            leadId,
            type: 'MESSAGE_RECEIVED',
            description: 'User sent a message',
            metadata: JSON.stringify({ preview: userMessage.substring(0, 100) }),
          },
        });
      }

      // Get conversation history
      const messages = await this.getConversationHistory(conversationId);

      // Add system prompt and current message
      const llmMessages: LLMMessage[] = [
        {
          role: 'system',
          content:
            this.channel === 'WHATSAPP' ? WHATSAPP_SYSTEM_PROMPT : SYSTEM_PROMPT,
        },
        ...messages.map((m) => ({
          role: m.role.toLowerCase() as 'user' | 'assistant',
          content: m.content,
        })),
        {
          role: 'user',
          content: userMessage,
        },
      ];

      // Initial LLM call
      let response = await this.provider.chat(llmMessages, ASSISTANT_TOOLS, {
        temperature: 0.7,
        maxTokens: 1000,
      });

      const metadata: AssistantResponse['metadata'] = {};

      // Handle tool calls
      while (response.toolCalls && response.toolCalls.length > 0) {
        const toolCall = response.toolCalls[0]; // Process one tool at a time

        try {
          const toolResult = await this.executeTool(
            toolCall.name,
            toolCall.arguments,
            conversationId,
            leadId
          );

          // Store tool result metadata
          if (toolCall.name === 'search_properties') {
            metadata.properties = toolResult;
          } else if (toolCall.name === 'capture_lead_info') {
            metadata.leadCaptured = true;
            metadata.leadId = toolResult.leadId;
            leadId = toolResult.leadId; // Update leadId for subsequent operations
          } else if (toolCall.name === 'book_site_visit') {
            metadata.siteVisitBooked = true;
          } else if (toolCall.name === 'calculate_emi') {
            metadata.emiCalculation = toolResult;
          }

          // Add tool result to conversation
          llmMessages.push({
            role: 'assistant',
            content: `[Tool: ${toolCall.name}] ${JSON.stringify(toolResult)}`,
          });

          // Get next response
          response = await this.provider.chat(llmMessages, ASSISTANT_TOOLS, {
            temperature: 0.7,
            maxTokens: 1000,
          });
        } catch (error) {
          console.error(`Tool execution error (${toolCall.name}):`, error);
          llmMessages.push({
            role: 'assistant',
            content: `[Tool Error: ${toolCall.name}] ${error instanceof Error ? error.message : 'Unknown error'}`,
          });

          // Ask LLM to handle the error gracefully
          response = await this.provider.chat(llmMessages, [], {
            temperature: 0.7,
            maxTokens: 500,
          });
          break;
        }
      }

      // Save assistant response
      const finalMessage = response.content.trim();
      await db.message.create({
        data: {
          conversationId,
          role: 'ASSISTANT',
          content: finalMessage,
          metadata: Object.keys(metadata).length > 0 ? JSON.stringify(metadata) : null,
        },
      });

      // Log activity
      if (leadId) {
        await db.activity.create({
          data: {
            leadId,
            type: 'MESSAGE_SENT',
            description: 'Assistant sent a message',
            metadata: JSON.stringify({ preview: finalMessage.substring(0, 100) }),
          },
        });

        // Update last activity timestamp
        await db.lead.update({
          where: { id: leadId },
          data: { lastActivityAt: new Date() },
        });
      }

      return {
        message: finalMessage,
        metadata: Object.keys(metadata).length > 0 ? metadata : undefined,
      };
    } catch (error) {
      console.error('Assistant error:', error);

      // Fallback response
      const fallbackMessage =
        this.channel === 'WHATSAPP'
          ? "I'm having trouble processing your request right now. Let me connect you with our team. Someone will call you shortly!"
          : "I'm experiencing technical difficulties. Please try again or call us at +91 97687 68795 for immediate assistance.";

      await db.message.create({
        data: {
          conversationId,
          role: 'ASSISTANT',
          content: fallbackMessage,
          metadata: JSON.stringify({ error: true }),
        },
      });

      return {
        message: fallbackMessage,
      };
    }
  }

  /**
   * Get conversation history (last 20 messages)
   */
  private async getConversationHistory(
    conversationId: string
  ): Promise<AssistantMessage[]> {
    const messages = await db.message.findMany({
      where: { conversationId },
      orderBy: { createdAt: 'asc' },
      take: 20, // Last 20 messages for context window
    });

    return messages.map((m) => ({
      role: m.role as MessageRole,
      content: m.content,
      metadata: m.metadata ? (typeof m.metadata === 'string' ? JSON.parse(m.metadata) : m.metadata) : undefined,
    }));
  }

  /**
   * Execute a tool based on the tool call
   */
  private async executeTool(
    toolName: string,
    args: Record<string, any>,
    conversationId: string,
    leadId?: string
  ): Promise<any> {
    switch (toolName) {
      case 'search_properties':
        return await executeSearchProperties(args);

      case 'capture_lead_info':
        // Get conversation for consent tracking
        const conversation = await db.conversation.findUnique({
          where: { id: conversationId },
          select: { channel: true },
        });

        const consentText = `User provided consent via ${conversation?.channel || this.channel} chat on ${new Date().toISOString()}`;
        return await executeCaptureLeadInfo(
          args as any,
          this.channel,
          consentText
        );

      case 'book_site_visit':
        if (!leadId) {
          throw new Error('Lead ID required to book site visit. Please capture lead info first.');
        }
        return await executeBookSiteVisit(leadId, args as any);

      case 'calculate_emi':
        return await executeCalculateEMI(args as any);

      case 'get_property_details':
        return await executeGetPropertyDetails(args as any);

      case 'request_callback':
        if (!leadId) {
          throw new Error('Lead ID required to request callback. Please provide your contact details first.');
        }
        return await executeRequestCallback(leadId, args as any);

      default:
        throw new Error(`Unknown tool: ${toolName}`);
    }
  }

  /**
   * Create or get conversation for a lead
   */
  static async getOrCreateConversation(
    phoneOrLeadId: string,
    channel: Channel
  ): Promise<{ conversationId: string; leadId: string; isNew: boolean }> {
    // Check if it's a lead ID or phone number
    const isLeadId = phoneOrLeadId.startsWith('cl'); // Prisma cuid starts with 'cl'

    let lead;
    if (isLeadId) {
      lead = await db.lead.findUnique({ where: { id: phoneOrLeadId } });
    } else {
      // Normalize phone
      const normalizedPhone = phoneOrLeadId.replace(/\D/g, '');
      lead = await db.lead.findUnique({ where: { phone: normalizedPhone } });
    }

    if (!lead) {
      // Create anonymous lead for now
      const normalizedPhone = isLeadId ? '0000000000' : phoneOrLeadId.replace(/\D/g, '');
      lead = await db.lead.create({
        data: {
          phone: normalizedPhone,
          source: channel === 'WEB_CHAT' ? 'WEB_CHAT' : 'WHATSAPP',
          score: 'COLD',
        },
      });

      await db.activity.create({
        data: {
          leadId: lead.id,
          type: 'LEAD_CREATED',
          description: 'Anonymous lead created from chat',
          metadata: JSON.stringify({ channel }),
        },
      });
    }

    // Check for existing active conversation
    const existingConversation = await db.conversation.findFirst({
      where: {
        leadId: lead.id,
        channel,
        status: 'ACTIVE',
      },
      orderBy: { createdAt: 'desc' },
    });

    if (existingConversation) {
      return {
        conversationId: existingConversation.id,
        leadId: lead.id,
        isNew: false,
      };
    }

    // Create new conversation
    const conversation = await db.conversation.create({
      data: {
        leadId: lead.id,
        channel,
      },
    });

    return {
      conversationId: conversation.id,
      leadId: lead.id,
      isNew: true,
    };
  }

  /**
   * Check if conversation has been taken over by an agent
   */
  static async isAgentTakenOver(conversationId: string): Promise<boolean> {
    const conversation = await db.conversation.findUnique({
      where: { id: conversationId },
      select: { status: true },
    });

    return conversation?.status === 'AGENT_TAKEN_OVER';
  }

  /**
   * Mark conversation as taken over by agent
   */
  static async takeOver(conversationId: string, agentId: string): Promise<void> {
    await db.conversation.update({
      where: { id: conversationId },
      data: {
        status: 'AGENT_TAKEN_OVER',
        takenOverBy: agentId,
        takenOverAt: new Date(),
      },
    });

    const conversation = await db.conversation.findUnique({
      where: { id: conversationId },
      select: { leadId: true },
    });

    if (conversation) {
      await db.activity.create({
        data: {
          leadId: conversation.leadId,
          type: 'TAKEN_OVER',
          description: 'Conversation taken over by agent',
          metadata: JSON.stringify({ agentId }),
        },
      });
    }
  }
}

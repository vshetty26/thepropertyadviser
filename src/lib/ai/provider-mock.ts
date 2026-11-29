/**
 * Mock LLM Provider
 * 
 * Works without API keys for development and testing
 */

import type { LLMMessage, LLMResponse, LLMTool } from './provider';

export class MockLLMProvider {
  name = 'mock';

  async chat(
    messages: LLMMessage[],
    tools?: LLMTool[],
    options?: {
      temperature?: number;
      maxTokens?: number;
      stream?: boolean;
    }
  ): Promise<LLMResponse> {
    // Get the last user message (skip assistant tool result messages)
    const lastUserMessage = messages.filter(m => m.role === 'user').pop();
    if (!lastUserMessage) {
      return {
        content: "I'm here to help! What can I do for you today?",
        finishReason: 'stop',
      };
    }
    
    const userMessage = lastUserMessage.content.toLowerCase();
    
    // Check if we just got tool results (look for assistant messages with tool results)
    const hasToolResult = messages.some(m => 
      m.role === 'assistant' && m.content.includes('[Tool:')
    );
    
    // If we have tool results, generate a response based on that
    if (hasToolResult) {
      const toolResultMessage = messages.filter(m => 
        m.role === 'assistant' && m.content.includes('[Tool:')
      ).pop();
      
      if (toolResultMessage?.content.includes('search_properties')) {
        return {
          content: "I found some great properties for you! These are well-located options that match your requirements. Would you like to know more about any specific property, or shall I help you book a site visit?",
          finishReason: 'stop',
        };
      } else if (toolResultMessage?.content.includes('calculate_emi')) {
        return {
          content: "Based on the calculation, your monthly EMI would be affordable. This includes principal and interest. Would you like to explore properties in this budget range?",
          finishReason: 'stop',
        };
      } else if (toolResultMessage?.content.includes('capture_lead_info')) {
        return {
          content: "Thank you! I've saved your details. Our team will reach out to you shortly. In the meantime, would you like to explore more properties or book a site visit?",
          finishReason: 'stop',
        };
      }
    }

    // Simulate intelligent responses based on keywords - only trigger tools on first request
    if (!hasToolResult && (userMessage.includes('property') || userMessage.includes('bhk') || userMessage.includes('kamothe') || userMessage.includes('kharghar'))) {
      // Trigger property search
      if (tools?.find(t => t.name === 'search_properties')) {
        return {
          content: '',
          toolCalls: [{
            id: 'call_1',
            name: 'search_properties',
            arguments: {
              area: userMessage.includes('kamothe') ? 'Kamothe' : userMessage.includes('kharghar') ? 'Kharghar' : undefined,
              bhk: userMessage.includes('2bhk') || userMessage.includes('2 bhk') ? ['2 BHK'] : undefined,
              limit: 3
            }
          }],
          finishReason: 'tool_calls',
        };
      }
    }

    if (!hasToolResult && (userMessage.includes('emi') || userMessage.includes('loan') || userMessage.includes('calculate'))) {
      // Trigger EMI calculation
      if (tools?.find(t => t.name === 'calculate_emi')) {
        return {
          content: '',
          toolCalls: [{
            id: 'call_2',
            name: 'calculate_emi',
            arguments: {
              principal: 50,
              interestRate: 8.5,
              tenureYears: 20
            }
          }],
          finishReason: 'tool_calls',
        };
      }
    }

    if (!hasToolResult && ((userMessage.includes('name') && userMessage.includes('phone')) || userMessage.match(/\d{10}/))) {
      // Extract phone number if present
      const phoneMatch = userMessage.match(/\d{10}/);
      if (phoneMatch && tools?.find(t => t.name === 'capture_lead_info')) {
        return {
          content: '',
          toolCalls: [{
            id: 'call_3',
            name: 'capture_lead_info',
            arguments: {
              phone: phoneMatch[0],
              name: 'User'
            }
          }],
          finishReason: 'tool_calls',
        };
      }
    }

    // Default intelligent responses
    let response = '';
    
    if (userMessage.includes('hello') || userMessage.includes('hi')) {
      response = "Hello! Welcome to The Property Adviser. I'm here to help you find your perfect property in Navi Mumbai. What kind of property are you looking for?";
    } else if (userMessage.includes('help') || userMessage.includes('what can you do')) {
      response = "I can help you with:\n\n1. Search for properties in Kamothe, Kharghar, Panvel, and Ulwe\n2. Calculate EMI for home loans\n3. Book site visits\n4. Answer questions about properties\n5. Connect you with our expert team\n\nWhat would you like to know?";
    } else if (userMessage.includes('price') || userMessage.includes('cost')) {
      response = "Our properties range from ₹45 Lakhs to ₹1.5 Crores depending on location, size, and amenities. What's your budget range? I can show you suitable options.";
    } else if (userMessage.includes('location') || userMessage.includes('area')) {
      response = "We have excellent properties in:\n\n• Kamothe - 150+ properties\n• Kharghar - 120+ properties\n• Panvel - 100+ properties\n• Ulwe - 80+ properties\n\nWhich location interests you?";
    } else if (userMessage.includes('thank')) {
      response = "You're welcome! Feel free to reach out anytime. Our team is available 24x7 to assist you. Would you like me to schedule a callback from our property expert?";
    } else if (userMessage.includes('visit') || userMessage.includes('schedule')) {
      response = "I'd be happy to help you schedule a site visit! To book a visit, I'll need:\n\n1. Your name and phone number\n2. Preferred property\n3. Preferred date and time\n\nCould you provide these details?";
    } else {
      response = "I understand you're interested in finding a property. Could you tell me more about what you're looking for? For example:\n\n• What's your budget?\n• Which area do you prefer?\n• How many bedrooms (1BHK, 2BHK, 3BHK)?\n• Ready to move or under construction?\n\nThis will help me find the perfect property for you.";
    }

    return {
      content: response,
      finishReason: 'stop',
    };
  }
}

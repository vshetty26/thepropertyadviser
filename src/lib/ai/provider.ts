/**
 * LLM Provider Interface
 * 
 * Abstraction layer supporting multiple LLM providers:
 * - OpenAI (GPT-4, GPT-3.5-turbo)
 * - Anthropic (Claude 3)
 * - Google (Gemini Pro)
 * - Local models (via Ollama)
 * 
 * Configuration via environment variables.
 */

export interface LLMMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface LLMTool {
  name: string;
  description: string;
  parameters: Record<string, any>;
}

export interface LLMToolCall {
  id: string;
  name: string;
  arguments: Record<string, any>;
}

export interface LLMResponse {
  content: string;
  toolCalls?: LLMToolCall[];
  finishReason: 'stop' | 'tool_calls' | 'length' | 'error';
}

export interface LLMProvider {
  name: string;
  chat(
    messages: LLMMessage[],
    tools?: LLMTool[],
    options?: {
      temperature?: number;
      maxTokens?: number;
      stream?: boolean;
    }
  ): Promise<LLMResponse>;
}

// OpenAI Provider
class OpenAIProvider implements LLMProvider {
  name = 'openai';
  private apiKey: string;
  private model: string;

  constructor(apiKey: string, model = 'gpt-4o-mini') {
    this.apiKey = apiKey;
    this.model = model;
  }

  async chat(
    messages: LLMMessage[],
    tools?: LLMTool[],
    options: {
      temperature?: number;
      maxTokens?: number;
      stream?: boolean;
    } = {}
  ): Promise<LLMResponse> {
    const payload: any = {
      model: this.model,
      messages,
      temperature: options.temperature ?? 0.7,
      max_tokens: options.maxTokens ?? 1000,
    };

    if (tools && tools.length > 0) {
      payload.tools = tools.map((tool) => ({
        type: 'function',
        function: {
          name: tool.name,
          description: tool.description,
          parameters: tool.parameters,
        },
      }));
    }

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const error = await response.text();
        throw new Error(`OpenAI API error: ${response.status} ${error}`);
      }

      const data = await response.json();
      const choice = data.choices[0];

      if (choice.finish_reason === 'tool_calls' && choice.message.tool_calls) {
        return {
          content: choice.message.content || '',
          toolCalls: choice.message.tool_calls.map((tc: any) => ({
            id: tc.id,
            name: tc.function.name,
            arguments: JSON.parse(tc.function.arguments),
          })),
          finishReason: 'tool_calls',
        };
      }

      return {
        content: choice.message.content,
        finishReason: choice.finish_reason === 'stop' ? 'stop' : 'length',
      };
    } catch (error) {
      console.error('OpenAI provider error:', error);
      return {
        content: '',
        finishReason: 'error',
      };
    }
  }
}

// Anthropic Provider
class AnthropicProvider implements LLMProvider {
  name = 'anthropic';
  private apiKey: string;
  private model: string;

  constructor(apiKey: string, model = 'claude-3-5-sonnet-20241022') {
    this.apiKey = apiKey;
    this.model = model;
  }

  async chat(
    messages: LLMMessage[],
    tools?: LLMTool[],
    options: {
      temperature?: number;
      maxTokens?: number;
      stream?: boolean;
    } = {}
  ): Promise<LLMResponse> {
    // Extract system message
    const systemMessage = messages.find((m) => m.role === 'system');
    const conversationMessages = messages.filter((m) => m.role !== 'system');

    const payload: any = {
      model: this.model,
      messages: conversationMessages.map((m) => ({
        role: m.role === 'assistant' ? 'assistant' : 'user',
        content: m.content,
      })),
      temperature: options.temperature ?? 0.7,
      max_tokens: options.maxTokens ?? 1000,
    };

    if (systemMessage) {
      payload.system = systemMessage.content;
    }

    if (tools && tools.length > 0) {
      payload.tools = tools.map((tool) => ({
        name: tool.name,
        description: tool.description,
        input_schema: tool.parameters,
      }));
    }

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': this.apiKey,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const error = await response.text();
        throw new Error(`Anthropic API error: ${response.status} ${error}`);
      }

      const data = await response.json();

      if (data.stop_reason === 'tool_use') {
        const toolUseBlock = data.content.find((c: any) => c.type === 'tool_use');
        if (toolUseBlock) {
          return {
            content: data.content.find((c: any) => c.type === 'text')?.text || '',
            toolCalls: [
              {
                id: toolUseBlock.id,
                name: toolUseBlock.name,
                arguments: toolUseBlock.input,
              },
            ],
            finishReason: 'tool_calls',
          };
        }
      }

      const textBlock = data.content.find((c: any) => c.type === 'text');
      return {
        content: textBlock?.text || '',
        finishReason: data.stop_reason === 'end_turn' ? 'stop' : 'length',
      };
    } catch (error) {
      console.error('Anthropic provider error:', error);
      return {
        content: '',
        finishReason: 'error',
      };
    }
  }
}

// Google Provider (Gemini)
class GoogleProvider implements LLMProvider {
  name = 'google';
  private apiKey: string;
  private model: string;

  constructor(apiKey: string, model = 'gemini-1.5-flash') {
    this.apiKey = apiKey;
    this.model = model;
  }

  async chat(
    messages: LLMMessage[],
    tools?: LLMTool[],
    options: {
      temperature?: number;
      maxTokens?: number;
      stream?: boolean;
    } = {}
  ): Promise<LLMResponse> {
    // Convert messages to Gemini format
    const systemMessage = messages.find((m) => m.role === 'system');
    const conversationMessages = messages.filter((m) => m.role !== 'system');

    const contents = conversationMessages.map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    }));

    const payload: any = {
      contents,
      generationConfig: {
        temperature: options.temperature ?? 0.7,
        maxOutputTokens: options.maxTokens ?? 1000,
      },
    };

    if (systemMessage) {
      payload.systemInstruction = {
        parts: [{ text: systemMessage.content }],
      };
    }

    if (tools && tools.length > 0) {
      payload.tools = [
        {
          functionDeclarations: tools.map((tool) => ({
            name: tool.name,
            description: tool.description,
            parameters: tool.parameters,
          })),
        },
      ];
    }

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${this.model}:generateContent?key=${this.apiKey}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok) {
        const error = await response.text();
        throw new Error(`Google API error: ${response.status} ${error}`);
      }

      const data = await response.json();
      const candidate = data.candidates[0];
      const content = candidate.content;

      // Check for function calls
      const functionCall = content.parts.find((p: any) => p.functionCall);
      if (functionCall) {
        return {
          content: '',
          toolCalls: [
            {
              id: `call_${Date.now()}`,
              name: functionCall.functionCall.name,
              arguments: functionCall.functionCall.args,
            },
          ],
          finishReason: 'tool_calls',
        };
      }

      const textPart = content.parts.find((p: any) => p.text);
      return {
        content: textPart?.text || '',
        finishReason: candidate.finishReason === 'STOP' ? 'stop' : 'length',
      };
    } catch (error) {
      console.error('Google provider error:', error);
      return {
        content: '',
        finishReason: 'error',
      };
    }
  }
}

// Local Provider (Ollama)
class LocalProvider implements LLMProvider {
  name = 'local';
  private baseUrl: string;
  private model: string;

  constructor(baseUrl: string, model = 'llama3.2') {
    this.baseUrl = baseUrl;
    this.model = model;
  }

  async chat(
    messages: LLMMessage[],
    tools?: LLMTool[],
    options: {
      temperature?: number;
      maxTokens?: number;
      stream?: boolean;
    } = {}
  ): Promise<LLMResponse> {
    const payload = {
      model: this.model,
      messages,
      stream: false,
      options: {
        temperature: options.temperature ?? 0.7,
        num_predict: options.maxTokens ?? 1000,
      },
    };

    try {
      const response = await fetch(`${this.baseUrl}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const error = await response.text();
        throw new Error(`Ollama API error: ${response.status} ${error}`);
      }

      const data = await response.json();
      return {
        content: data.message.content,
        finishReason: 'stop',
      };
    } catch (error) {
      console.error('Local provider error:', error);
      return {
        content: '',
        finishReason: 'error',
      };
    }
  }
}

// Factory function to create provider based on environment
export function createLLMProvider(): LLMProvider {
  const provider = process.env.LLM_PROVIDER || 'openai';

  // Check if we should use mock provider (no API key or development mode)
  const hasValidApiKey = 
    (provider === 'openai' && process.env.OPENAI_API_KEY && !process.env.OPENAI_API_KEY.includes('your-key-here')) ||
    (provider === 'anthropic' && process.env.ANTHROPIC_API_KEY && !process.env.ANTHROPIC_API_KEY.includes('your-key-here')) ||
    (provider === 'google' && process.env.GOOGLE_API_KEY && !process.env.GOOGLE_API_KEY.includes('your-key-here'));

  // Use mock provider in development without valid API keys
  if (!hasValidApiKey && process.env.NODE_ENV === 'development') {
    console.log('[LLM] Using mock provider for development');
    const { MockLLMProvider } = require('./provider-mock');
    return new MockLLMProvider();
  }

  switch (provider) {
    case 'openai':
      if (!process.env.OPENAI_API_KEY) {
        throw new Error('OPENAI_API_KEY is required when LLM_PROVIDER=openai');
      }
      return new OpenAIProvider(
        process.env.OPENAI_API_KEY,
        process.env.OPENAI_MODEL || 'gpt-4o-mini'
      );

    case 'anthropic':
      if (!process.env.ANTHROPIC_API_KEY) {
        throw new Error('ANTHROPIC_API_KEY is required when LLM_PROVIDER=anthropic');
      }
      return new AnthropicProvider(
        process.env.ANTHROPIC_API_KEY,
        process.env.ANTHROPIC_MODEL || 'claude-3-5-sonnet-20241022'
      );

    case 'google':
      if (!process.env.GOOGLE_API_KEY) {
        throw new Error('GOOGLE_API_KEY is required when LLM_PROVIDER=google');
      }
      return new GoogleProvider(
        process.env.GOOGLE_API_KEY,
        process.env.GOOGLE_MODEL || 'gemini-1.5-flash'
      );

    case 'local':
      return new LocalProvider(
        process.env.OLLAMA_BASE_URL || 'http://localhost:11434',
        process.env.OLLAMA_MODEL || 'llama3.2'
      );

    default:
      throw new Error(`Unsupported LLM provider: ${provider}`);
  }
}

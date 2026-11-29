/**
 * POST /api/chat
 * 
 * Process chat messages and return assistant responses.
 */

import { NextRequest, NextResponse } from 'next/server';
import { Assistant } from '@/lib/ai/assistant';
import { z } from 'zod';

const chatRequestSchema = z.object({
  conversationId: z.string(),
  message: z.string().min(1).max(2000),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { conversationId, message } = chatRequestSchema.parse(body);

    // Check if conversation has been taken over by agent
    const isTakenOver = await Assistant.isAgentTakenOver(conversationId);
    if (isTakenOver) {
      return NextResponse.json({
        message:
          "This conversation has been taken over by one of our agents. They'll respond to you shortly!",
        takenOver: true,
      });
    }

    // Process message with assistant
    const assistant = new Assistant('WEB_CHAT');
    const response = await assistant.chat(conversationId, message);

    return NextResponse.json(response);
  } catch (error) {
    console.error('Chat API error:', error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          error: 'Invalid request',
          details: error.issues,
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        error: 'Failed to process message',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

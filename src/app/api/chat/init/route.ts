/**
 * POST /api/chat/init
 * 
 * Initialize a new chat conversation.
 * Returns conversationId and greeting message.
 */

import { NextRequest, NextResponse } from 'next/server';
import { Assistant } from '@/lib/ai/assistant';
import { getGreeting } from '@/lib/ai/prompts';

export async function POST(request: NextRequest) {
  try {
    // Get or create conversation for anonymous user
    // We'll use a session-based approach or create a temporary lead
    const sessionId = request.headers.get('x-session-id') || `session_${Date.now()}`;

    const { conversationId, leadId, isNew } =
      await Assistant.getOrCreateConversation(sessionId, 'WEB_CHAT');

    const greeting = getGreeting('web');

    return NextResponse.json({
      conversationId,
      leadId,
      greeting,
      isNew,
    });
  } catch (error) {
    console.error('Chat init error:', error);
    return NextResponse.json(
      {
        error: 'Failed to initialize chat',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

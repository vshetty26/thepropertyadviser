'use client';

/**
 * Message Bubble Component
 * 
 * Renders a single chat message with role-based styling.
 */

import Link from 'next/link';

interface Message {
  id: string;
  role: 'USER' | 'ASSISTANT' | 'SYSTEM';
  content: string;
  timestamp: Date;
  metadata?: {
    properties?: any[];
    leadCaptured?: boolean;
    siteVisitBooked?: boolean;
  };
}

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'USER';
  const isSystem = message.role === 'SYSTEM';

  if (isSystem) {
    return (
      <div className="flex justify-center">
        <div className="bg-neutral-200 text-neutral-600 text-xs px-3 py-1 rounded-full">
          {message.content}
        </div>
      </div>
    );
  }

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[75%] rounded-2xl px-4 py-2 ${
          isUser
            ? 'bg-primary text-white rounded-br-sm'
            : 'bg-white text-neutral-800 rounded-bl-sm shadow-sm border border-neutral-200'
        }`}
      >
        {/* Message Content */}
        <div className="text-sm whitespace-pre-wrap break-words">
          {message.content}
        </div>

        {/* Property Cards */}
        {message.metadata?.properties && message.metadata.properties.length > 0 && (
          <div className="mt-3 space-y-2">
            {message.metadata.properties.map((property: any) => (
              <div
                key={property.id}
                className="bg-neutral-50 rounded-lg p-3 border border-neutral-200"
              >
                <h4 className="font-semibold text-sm text-neutral-900">
                  {property.title}
                </h4>
                <p className="text-xs text-neutral-600 mt-1">{property.area}</p>
                <p className="text-sm font-bold text-primary mt-1">
                  {property.priceRange}
                </p>
                <Link
                  href={`/property/${property.slug}`}
                  target="_blank"
                  className="text-xs text-primary hover:underline mt-2 inline-block"
                >
                  View Details →
                </Link>
              </div>
            ))}
          </div>
        )}

        {/* Success Messages */}
        {message.metadata?.leadCaptured && (
          <div className="mt-2 text-xs text-green-600 flex items-center gap-1">
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span>Contact details saved</span>
          </div>
        )}

        {message.metadata?.siteVisitBooked && (
          <div className="mt-2 text-xs text-green-600 flex items-center gap-1">
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span>Site visit booked</span>
          </div>
        )}

        {/* Timestamp */}
        <div
          className={`text-[10px] mt-1 ${
            isUser ? 'text-white/70' : 'text-neutral-500'
          }`}
        >
          {new Date(message.timestamp).toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </div>
      </div>
    </div>
  );
}

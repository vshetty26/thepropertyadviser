'use client';

/**
 * Chat Widget Component
 * 
 * Floating chat button that opens chat window.
 * Positioned bottom-right on all pages (except admin).
 */

import { useState, useEffect } from 'react';
import { ChatWindow } from './chat-window';

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  // Check for unread messages on mount
  useEffect(() => {
    const hasUnread = localStorage.getItem('tpa_chat_unread');
    if (hasUnread) {
      setUnreadCount(1);
    }
  }, []);

  const handleOpen = () => {
    setIsOpen(true);
    setUnreadCount(0);
    localStorage.removeItem('tpa_chat_unread');
  };

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={handleOpen}
          className="fixed bottom-6 right-6 z-50 h-16 w-16 rounded-full bg-primary-600 shadow-lg hover:shadow-xl transition-all hover:scale-105 flex items-center justify-center group"
          aria-label="Open chat"
        >
          {/* Chat Icon */}
          <svg
            className="h-7 w-7 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>

          {/* Unread Badge */}
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-accent-600 text-xs text-white flex items-center justify-center font-bold">
              {unreadCount}
            </span>
          )}

          {/* Pulse Animation */}
          <span className="absolute inset-0 rounded-full bg-primary-600 animate-ping opacity-20"></span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && <ChatWindow onClose={() => setIsOpen(false)} />}
    </>
  );
}

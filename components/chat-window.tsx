'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowLeft, Phone, MoreVertical, Send, Smile, Paperclip, Image } from 'lucide-react';
import { mockMessages, mockConversations } from '@/lib/mockChat';

interface ChatWindowProps {
  conversationId: string;
}

function formatTime(timestamp: string): string {
  return timestamp;
}

export function ChatWindow({ conversationId }: ChatWindowProps) {
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const conversation = mockConversations.find((c) => c.id === conversationId);
  const messages = mockMessages[conversationId] || [];
  const otherUser = conversation?.participants[0];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    inputRef.current?.focus();
  }, [conversationId, messages.length]);

  if (!conversation || !otherUser) {
    return (
      <div className="h-full flex items-center justify-center">
        <p className="text-muted-foreground font-devanagari">संभाषण सापडले नाही</p>
      </div>
    );
  }

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    setNewMessage('');
  };

  return (
    <div className="h-full flex flex-col">
      {/* Chat header */}
      <div className="px-4 py-3 border-b border-border bg-background/80 backdrop-blur-sm flex items-center gap-3">
        <Link
          href="/messages"
          className="p-1.5 -ml-1.5 rounded-lg hover:bg-muted transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>

        <div className="relative flex-shrink-0">
          <div className="w-10 h-10 rounded-xl overflow-hidden ring-2 ring-border">
            <img src={otherUser.avatar} alt={otherUser.name} className="w-full h-full object-cover" />
          </div>
          {otherUser.isOnline && (
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-background rounded-full" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-foreground truncate font-devanagari">{otherUser.name}</p>
          <p className="text-xs text-muted-foreground font-devanagari">
            {otherUser.isOnline ? 'ऑनलाइन' : `शेवटचे ${otherUser.lastSeen || 'बरेच दिवसांपूर्वी'}`}
          </p>
        </div>

        <div className="flex items-center gap-1">
          <button className="p-2 rounded-xl hover:bg-muted text-muted-foreground hover:text-foreground transition-all" aria-label="Call">
            <Phone className="w-4 h-4" />
          </button>
          <button className="p-2 rounded-xl hover:bg-muted text-muted-foreground hover:text-foreground transition-all" aria-label="More">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.map((msg) => {
          const isMine = msg.senderId === '1';
          return (
            <div key={msg.id} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] sm:max-w-[70%] ${isMine ? 'order-1' : 'order-1'}`}>
                {!isMine && (
                  <div className="flex items-center gap-2 mb-1 ml-1">
                    <img
                      src={otherUser.avatar}
                      alt={otherUser.name}
                      className="w-5 h-5 rounded-md object-cover"
                    />
                    <span className="text-[11px] text-muted-foreground font-devanagari">{otherUser.name}</span>
                  </div>
                )}
                <div
                  className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    isMine
                      ? 'bg-primary text-primary-foreground rounded-br-md'
                      : 'bg-muted text-foreground rounded-bl-md'
                  }`}
                >
                  {msg.text}
                </div>
                <div className={`flex items-center gap-1.5 mt-0.5 ${isMine ? 'justify-end mr-1' : 'justify-start ml-1'}`}>
                  <span className="text-[10px] text-muted-foreground font-devanagari">{formatTime(msg.timestamp)}</span>
                  {isMine && (
                    <span className="text-[10px] text-muted-foreground">{msg.read ? '✓✓' : '✓'}</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="px-4 py-3 border-t border-border bg-background/80 backdrop-blur-sm">
        <form onSubmit={handleSend} className="flex items-end gap-2">
          <div className="flex items-center gap-1 pb-1">
            <button type="button" className="p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-all" aria-label="Attach file">
              <Paperclip className="w-4 h-4" />
            </button>
            <button type="button" className="p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-all" aria-label="Add image">
              <Image className="w-4 h-4" />
            </button>
          </div>
          <div className="flex-1 relative">
            <input
              ref={inputRef}
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="संदेश लिहा..."
              className="w-full px-4 py-2.5 pr-10 bg-muted/50 text-foreground rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm font-devanagari placeholder:text-muted-foreground"
            />
            <button type="button" className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-all" aria-label="Emoji">
              <Smile className="w-4 h-4" />
            </button>
          </div>
          <button
            type="submit"
            disabled={!newMessage.trim()}
            className="p-2.5 rounded-xl bg-primary text-primary-foreground disabled:opacity-50 hover:shadow-lg hover:shadow-primary/25 transition-all active:scale-95"
            aria-label="Send"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
}

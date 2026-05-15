'use client';

import { Navbar } from '@/components/navbar';
import { BottomNav } from '@/components/bottom-nav';
import { ChatList } from '@/components/chat-list';
import { ChatWindow } from '@/components/chat-window';
import { use } from 'react';

export default function ConversationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Navbar />
      <div className="flex max-w-7xl mx-auto">
        {/* Chat list - hidden on mobile when conversation is open */}
        <div className="hidden lg:block lg:w-96 lg:border-r lg:border-border min-h-[calc(100vh-4rem)] bg-background">
          <ChatList />
        </div>

        {/* Chat window */}
        <div className="flex-1 min-h-[calc(100vh-4rem)] bg-background">
          <ChatWindow conversationId={id} />
        </div>
      </div>

      <BottomNav />
    </div>
  );
}

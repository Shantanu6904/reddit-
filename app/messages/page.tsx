'use client';

import { useState, useEffect } from 'react';
import { Navbar } from '@/components/navbar';
import { BottomNav } from '@/components/bottom-nav';
import { ChatList } from '@/components/chat-list';
import { mockConversations } from '@/lib/mockChat';
import { MessageCircle, Send } from 'lucide-react';
import Link from 'next/link';

export default function MessagesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Navbar />
      <div className="flex max-w-7xl mx-auto">
        {/* Chat list sidebar - always visible on desktop, full screen on mobile */}
        <div className="w-full lg:w-96 lg:border-r lg:border-border min-h-[calc(100vh-4rem)] bg-background">
          <ChatList />
        </div>

        {/* Desktop empty state */}
        <div className="hidden lg:flex flex-1 items-center justify-center">
          <div className="text-center max-w-sm">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mx-auto mb-4">
              <Send className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-xl font-bold text-foreground font-devanagari mb-2">तुमचे संदेश</h2>
            <p className="text-sm text-muted-foreground font-devanagari leading-relaxed">
              संभाषण सुरू करण्यासाठी डावीकडील यादीतून कोणावर तरी क्लिक करा
            </p>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}

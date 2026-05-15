'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MessageCircle, Search, ArrowLeft } from 'lucide-react';
import { mockConversations } from '@/lib/mockChat';
import { currentUser } from '@/lib/mockData';
import { useState } from 'react';

function formatTime(timestamp: string): string {
  if (timestamp.includes('मिनिट')) return timestamp;
  if (timestamp.includes('तास')) return timestamp;
  return timestamp;
}

export function ChatList() {
  const pathname = usePathname();
  const [search, setSearch] = useState('');
  const currentUserId = '1';

  const filtered = mockConversations.filter((conv) => {
    const name = conv.participants[0]?.name || '';
    return name.includes(search) || name.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <Link href="/" className="lg:hidden p-1.5 rounded-lg hover:bg-muted transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-xl font-bold font-devanagari">संदेश</h1>
          </div>
          <span className="text-xs text-muted-foreground font-devanagari">{mockConversations.length} संभाषण</span>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="संभाषण शोधा..."
            className="w-full pl-10 pr-4 py-2.5 bg-muted/50 text-foreground rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm font-devanagari placeholder:text-muted-foreground"
          />
        </div>
      </div>

      {/* Conversations */}
      <div className="flex-1 overflow-y-auto divide-y divide-border/50">
        {filtered.length > 0 ? (
          filtered.map((conv) => {
            const user = conv.participants[0];
            const isActive = pathname === `/messages/${conv.id}`;
            const isLastFromOther = conv.lastMessage.senderId !== '1';

            return (
              <Link
                key={conv.id}
                href={`/messages/${conv.id}`}
                className={`flex items-start gap-3 px-4 py-3.5 transition-all hover:bg-muted/50 group ${
                  isActive ? 'bg-primary/5 border-l-2 border-l-primary' : ''
                }`}
              >
                {/* Avatar */}
                <div className="relative flex-shrink-0">
                  <div className="w-12 h-12 rounded-xl overflow-hidden ring-2 ring-border">
                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                  </div>
                  {user.isOnline && (
                    <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 border-2 border-background rounded-full" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0 pt-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-sm font-semibold text-foreground truncate font-devanagari">
                        {user.name}
                      </span>
                      {conv.unreadCount > 0 && (
                        <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                      )}
                    </div>
                    <span className="text-[11px] text-muted-foreground whitespace-nowrap font-devanagari">
                      {formatTime(conv.lastMessage.timestamp)}
                    </span>
                  </div>

                  <p className={`text-sm mt-0.5 truncate ${
                    conv.unreadCount > 0 && isLastFromOther
                      ? 'text-foreground font-medium'
                      : 'text-muted-foreground'
                  }`}>
                    {isLastFromOther ? '' : 'तुम्ही: '}
                    {conv.lastMessage.text}
                  </p>

                  {conv.unreadCount > 0 && (
                    <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1.5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold mt-1">
                      {conv.unreadCount}
                    </span>
                  )}
                </div>
              </Link>
            );
          })
        ) : (
          <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
            <MessageCircle className="w-10 h-10 text-muted-foreground mb-3" />
            <p className="text-sm text-muted-foreground font-devanagari">कोणतेही संभाषण सापडले नाही</p>
          </div>
        )}
      </div>
    </div>
  );
}

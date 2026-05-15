'use client';

import { useState, useEffect } from 'react';
import { Hash, MessageCircle, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { mockConversations, chatUsers } from '@/lib/mockChat';

interface Hashtag {
  id: string;
  name: string;
  _count: {
    posts: number;
  };
}

interface CategorySidebarProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export function CategorySidebar({ activeCategory, onCategoryChange }: CategorySidebarProps) {
  const [hashtags, setHashtags] = useState<Hashtag[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHashtags();
  }, []);

  const fetchHashtags = async () => {
    try {
      const res = await fetch('/api/hashtags');
      if (res.ok) {
        const data = await res.json();
        setHashtags(data.hashtags);
      }
    } catch (error) {
      console.error('Error fetching hashtags:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { id: 'all', name: 'सर्व', icon: '📚' },
    { id: 'कविता', name: 'कविता', icon: '✍️' },
    { id: 'कथा', name: 'कथा', icon: '📖' },
    { id: 'कला', name: 'कला', icon: '🎨' },
  ];

  return (
    <aside className="hidden lg:block w-64 shrink-0 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto">
      <div className="space-y-6 p-4">
        {/* Categories */}
        <div className="bg-card border border-border rounded-lg p-4">
          <h3 className="font-semibold mb-3 font-devanagari">श्रेणी</h3>
          <div className="space-y-1">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => onCategoryChange(category.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors font-devanagari ${
                  activeCategory === category.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                <span className="text-lg">{category.icon}</span>
                <span className="text-sm font-medium">{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* About Section */}
        <div className="bg-card border border-border rounded-lg p-4">
          <h3 className="font-semibold mb-2 font-devanagari">अभिव्यक्ती बद्दल</h3>
          <p className="text-sm text-muted-foreground font-devanagari leading-relaxed">
            मराठी साहित्य आणि कलेचे एक अनोखे विश्व. येथे तुम्ही कविता, कथा आणि कला शेअर करू शकता.
          </p>
        </div>

        {/* Trending Hashtags */}
        <div className="bg-card border border-border rounded-lg p-4">
          <h3 className="font-semibold mb-3 font-devanagari">ट्रेंडिंग हॅशटॅग्स</h3>
          {loading ? (
            <div className="text-sm text-muted-foreground font-devanagari">लोड होत आहे...</div>
          ) : hashtags.length === 0 ? (
            <div className="text-sm text-muted-foreground font-devanagari">कोणतेही हॅशटॅग्स नाहीत</div>
          ) : (
            <div className="space-y-2">
              {hashtags.slice(0, 10).map((tag) => (
                <a
                  key={tag.id}
                  href={`/?search=${tag.name}`}
                  className="flex items-center justify-between text-sm text-muted-foreground hover:text-primary transition-colors font-devanagari"
                >
                  <div className="flex items-center gap-2">
                    <Hash className="w-3 h-3" />
                    <span>{tag.name}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {tag._count.posts}
                  </span>
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Chat Section */}
        <div className="bg-card border border-border rounded-lg p-4">
          <Link
            href="/messages"
            className="flex items-center justify-between mb-3 group"
          >
            <h3 className="font-semibold font-devanagari group-hover:text-primary transition-colors">संदेश</h3>
            <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
          </Link>

          {/* Online Friends */}
          <div className="flex flex-wrap gap-2 mb-3">
            {chatUsers.filter(u => u.isOnline).slice(0, 5).map((user) => (
              <Link
                key={user.id}
                href={`/messages?user=${user.id}`}
                className="relative flex-shrink-0 group/avatar"
                title={user.name}
              >
                <div className="w-8 h-8 rounded-full overflow-hidden ring-2 ring-border group-hover/avatar:ring-primary transition-all">
                  <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-background rounded-full" />
              </Link>
            ))}
            {chatUsers.filter(u => u.isOnline).length > 5 && (
              <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-[10px] font-medium text-muted-foreground">
                +{chatUsers.filter(u => u.isOnline).length - 5}
              </div>
            )}
          </div>

          {/* Recent Conversations */}
          <div className="space-y-1">
            {mockConversations.slice(0, 3).map((conv) => {
              const user = conv.participants[0];
              return (
                <Link
                  key={conv.id}
                  href={`/messages/${conv.id}`}
                  className="flex items-center gap-2.5 px-2 py-2 rounded-lg hover:bg-muted transition-colors group/conv"
                >
                  <div className="relative flex-shrink-0">
                    <div className="w-7 h-7 rounded-full overflow-hidden">
                      <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                    </div>
                    {user.isOnline && (
                      <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 border-2 border-background rounded-full" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-medium text-foreground truncate font-devanagari">{user.name}</span>
                      {conv.unreadCount > 0 && (
                        <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                      )}
                    </div>
                    <p className="text-[11px] text-muted-foreground truncate font-devanagari">
                      {conv.lastMessage.senderId !== '1' ? '' : 'तुम्ही: '}
                      {conv.lastMessage.text}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>

          <Link
            href="/messages"
            className="flex items-center justify-center gap-1.5 mt-2 w-full py-2 rounded-lg text-xs font-medium text-primary hover:bg-primary/5 transition-colors font-devanagari"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            सर्व संदेश पहा
          </Link>
        </div>
      </div>
    </aside>
  );
}

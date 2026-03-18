'use client';

import { useState, useEffect } from 'react';
import { Hash } from 'lucide-react';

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
          <h3 className="font-semibold mb-2 font-devanagari">MarathiVerse बद्दल</h3>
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
      </div>
    </aside>
  );
}

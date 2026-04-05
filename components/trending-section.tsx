'use client';

import { useState, useEffect } from 'react';
import { TrendingUp, Flame, Sparkles, Clock, Users } from 'lucide-react';
import { mockPosts } from '@/lib/mockData';

interface TrendingPost {
  id: string;
  title: string;
  category: string;
  likes: number;
  comments: number;
}

type TrendType = 'hot' | 'new' | 'top';

export function TrendingSection() {
  const [activeTrend, setActiveTrend] = useState<TrendType>('hot');
  const [trendingPosts, setTrendingPosts] = useState<TrendingPost[]>([]);

  useEffect(() => {
    const posts = [...mockPosts]
      .sort((a, b) => {
        if (activeTrend === 'hot') {
          return (b.likes + b.comments * 2) - (a.likes + a.comments * 2);
        } else if (activeTrend === 'new') {
          return 0; // Already sorted by recency in mockData
        } else {
          return b.likes - a.likes;
        }
      })
      .slice(0, 5)
      .map(post => ({
        id: post.id,
        title: post.title,
        category: post.category,
        likes: post.likes,
        comments: post.comments,
      }));

    setTrendingPosts(posts);
  }, [activeTrend]);

  const trendFilters = [
    { id: 'hot', label: '🔥 हॉट', icon: Flame },
    { id: 'new', label: '✨ नवीन', icon: Clock },
    { id: 'top', label: '⭐ टॉप', icon: Sparkles },
  ] as const;

  const getTrendIcon = (index: number) => {
    if (index === 0) return '🥇';
    if (index === 1) return '🥈';
    if (index === 2) return '🥉';
    return `${index + 1}`;
  };

  return (
    <div className="bg-gradient-to-br from-primary/5 via-secondary/5 to-primary/5 rounded-2xl border border-border/50 p-4 mb-6 backdrop-blur-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-card-foreground font-devanagari flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          ट्रेंडिंग
        </h2>
        
        {/* Trend Filters */}
        <div className="flex gap-1 bg-muted/50 rounded-lg p-1">
          {trendFilters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveTrend(filter.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium font-devanagari transition-all ${
                activeTrend === filter.id
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Trending List */}
      <div className="space-y-3">
        {trendingPosts.map((post, index) => (
          <div 
            key={post.id}
            className="flex items-start gap-3 p-3 rounded-xl hover:bg-background/50 transition-colors cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-sm font-bold text-primary group-hover:scale-110 transition-transform">
              {getTrendIcon(index)}
            </div>
            
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm text-card-foreground font-devanagari group-hover:text-primary transition-colors truncate">
                {post.title}
              </h3>
              <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                  post.category === 'कविता' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300' :
                  post.category === 'कथा' ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' :
                  'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300'
                }`}>
                  {post.category}
                </span>
                <span className="flex items-center gap-1">
                  <Flame className="w-3 h-3" />
                  {post.likes}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  {post.comments}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

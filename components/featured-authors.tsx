'use client';

import { useState } from 'react';
import { Award, Users, MessageCircle, BookOpen, ChevronRight } from 'lucide-react';
import { mockUsers } from '@/lib/mockData';

export function FeaturedAuthors() {
  const [authors, setAuthors] = useState(mockUsers);

  const handleFollow = (authorId: string) => {
    setAuthors(authors.map(author => 
      author.id === authorId 
        ? { ...author, isFollowing: !author.isFollowing }
        : author
    ));
  };

  return (
    <div className="bg-gradient-to-br from-secondary/5 via-primary/5 to-secondary/5 rounded-2xl border border-border/50 p-4 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-card-foreground font-devanagari flex items-center gap-2">
          <Award className="w-5 h-5 text-secondary" />
          प्रसिद्ध लेखक
        </h2>
        <button className="text-sm text-primary font-devanagari flex items-center gap-1 hover:gap-2 transition-all">
          सर्व पहा
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {authors.slice(0, 4).map((author) => (
          <div 
            key={author.id}
            className="bg-card border border-border rounded-xl p-3 hover:shadow-lg hover:border-primary/20 transition-all group"
          >
            <div className="flex items-start gap-3 mb-3">
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary p-0.5">
                  <img
                    src={author.avatar}
                    alt={author.name}
                    className="rounded-full object-cover w-full h-full border-2 border-background"
                  />
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-secondary rounded-full flex items-center justify-center border-2 border-background">
                  <Award className="w-3 h-3 text-secondary-foreground" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-sm text-card-foreground font-devanagari truncate group-hover:text-primary transition-colors">
                  {author.name}
                </h3>
                <p className="text-xs text-muted-foreground font-devanagari truncate">
                  @{author.handle.replace('@', '')}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
              <span className="flex items-center gap-1">
                <BookOpen className="w-3 h-3" />
                {author.posts} पोस्ट
              </span>
              <span className="flex items-center gap-1">
                <Users className="w-3 h-3" />
                {author.followers.toLocaleString()}
              </span>
            </div>

            <button
              onClick={() => handleFollow(author.id)}
              className={`w-full py-2 rounded-lg text-xs font-medium font-devanagari transition-all touch-manipulation active:scale-95 ${
                author.isFollowing
                  ? 'bg-muted text-muted-foreground hover:bg-muted/80'
                  : 'bg-gradient-to-r from-primary to-secondary text-primary-foreground hover:shadow-lg hover:shadow-primary/25'
              }`}
            >
              {author.isFollowing ? '✓ फॉलो केले' : '+ फॉलो करा'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

'use client';

import { useState, useRef, useEffect } from 'react';
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, BookOpen } from 'lucide-react';
import { Post } from '@/lib/mockData';
import { estimateReadingTime, formatReadingTime } from '@/lib/reading-time';
import { RichContent } from '@/components/rich-content';

const categoryColors: Record<string, string> = {
  कविता: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
  कथा: 'bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-300',
  कला: 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300',
};

const categoryBorderColors: Record<string, string> = {
  कविता: 'border-l-2 border-amber-400',
  कथा: 'border-l-2 border-teal-400',
  कला: 'border-l-2 border-rose-400',
};

interface PostCardProps {
  post: Post;
  onLike?: (postId: string) => void;
  onComment?: (postId: string) => void;
  onShare?: (postId: string) => void;
  onBookmark?: (postId: string) => void;
}

export function PostCard({ post, onLike, onComment, onShare, onBookmark }: PostCardProps) {
  const [liked, setLiked] = useState(post.liked || false);
  const [likeCount, setLikeCount] = useState(post.likes);
  const [bookmarked, setBookmarked] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  if (!post.author) return null;

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
    onLike?.(post.id);
  };

  const handleBookmark = () => {
    setBookmarked(!bookmarked);
    onBookmark?.(post.id);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: post.content.slice(0, 100),
          url: window.location.href,
        });
      } catch { /* ignore */ }
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
    onShare?.(post.id);
  };

  return (
    <div
      ref={cardRef}
      className={`bg-card border border-border rounded-2xl shadow-sm overflow-hidden transition-all duration-500 card-hover ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${categoryBorderColors[post.category] || ''}`}
    >
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 p-0.5">
              <img
                src={post.author?.avatar || ''}
                alt={post.author?.name || 'Author'}
                className="rounded-full object-cover w-full h-full border-2 border-background"
              />
            </div>
            <div>
              <p className="font-semibold text-sm text-card-foreground font-devanagari leading-tight">
                {post.author?.name || 'Unknown'}
              </p>
              <p className="text-xs text-muted-foreground font-devanagari">
                @{post.author?.handle || 'unknown'} · {post.timestamp}
              </p>
            </div>
          </div>

          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-1.5 rounded-lg hover:bg-muted transition-colors"
            >
              <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
            </button>
            {showMenu && (
              <div className="absolute right-0 top-8 w-40 bg-card border border-border rounded-xl shadow-lg py-1.5 z-10 animate-scale-in">
                <button className="w-full px-4 py-2 text-left text-sm hover:bg-muted font-devanagari">संपादित करा</button>
                <button className="w-full px-4 py-2 text-left text-sm hover:bg-muted font-devanagari">शेअर करा</button>
                <div className="border-t border-border my-1" />
                <button className="w-full px-4 py-2 text-left text-sm hover:bg-muted text-destructive font-devanagari">हटवा</button>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 mb-3">
          <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold font-devanagari ${categoryColors[post.category] || 'bg-muted text-muted-foreground'}`}>
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-muted/50 text-muted-foreground font-devanagari">
            <BookOpen className="w-3 h-3" />
            {formatReadingTime(estimateReadingTime(post.content))}
          </span>
        </div>

        <h3 className="text-lg font-bold text-card-foreground mb-2 font-devanagari leading-snug">
          {post.title}
        </h3>

        <RichContent
          text={post.content}
          className="text-card-foreground/80 text-sm leading-relaxed whitespace-pre-wrap mb-3 font-devanagari line-clamp-6"
        />

        {post.image && (
          <div className="relative w-full h-56 rounded-xl overflow-hidden mb-3 bg-muted group">
            <img
              src={post.image}
              alt={post.title}
              className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        )}

        <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Heart className="w-3.5 h-3.5" />
              {likeCount}
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle className="w-3.5 h-3.5" />
              {post.comments}
            </span>
          </div>
          <span className="font-devanagari">{post.shares} शेअर</span>
        </div>
      </div>

      <div className="px-4 py-2.5 border-t border-border/50 flex gap-1 bg-muted/20">
        <button
          onClick={handleLike}
          className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg transition-all text-xs font-medium font-devanagari touch-manipulation active:scale-95 hover:bg-muted"
        >
          <Heart
            className={`w-4 h-4 transition-all ${liked ? 'scale-110' : ''}`}
            fill={liked ? 'currentColor' : 'none'}
            color={liked ? '#e11d48' : 'currentColor'}
          />
          <span className={liked ? 'text-rose-500' : ''}>{liked ? 'पसंत केले' : 'पसंद करा'}</span>
        </button>

        <button
          onClick={() => onComment?.(post.id)}
          className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg transition-all text-xs font-medium font-devanagari touch-manipulation active:scale-95 hover:bg-muted"
        >
          <MessageCircle className="w-4 h-4" />
          टिप्पणी
        </button>

        <button
          onClick={handleShare}
          className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg transition-all text-xs font-medium font-devanagari touch-manipulation active:scale-95 hover:bg-muted"
        >
          <Share2 className="w-4 h-4" />
          शेअर
        </button>

        <button
          onClick={handleBookmark}
          className={`flex items-center justify-center p-2 rounded-lg transition-all touch-manipulation active:scale-95 hover:bg-muted ${
            bookmarked ? 'text-primary' : 'text-muted-foreground'
          }`}
        >
          <Bookmark className="w-4 h-4" fill={bookmarked ? 'currentColor' : 'none'} />
        </button>
      </div>
    </div>
  );
}

'use client';

import { useState, useRef, useEffect } from 'react';
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, Sparkles, TrendingUp } from 'lucide-react';
import { Post } from '@/lib/mockData';

const categoryColors: Record<string, string> = {
  कविता: 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white',
  कथा: 'bg-gradient-to-r from-green-500 to-emerald-500 text-white',
  कला: 'bg-gradient-to-r from-purple-500 to-pink-500 text-white',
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
  const [showContent, setShowContent] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          setTimeout(() => setShowContent(true), 100);
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  if (!post.author) {
    return null;
  }

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
    
    const heartEl = document.getElementById(`heart-${post.id}`);
    if (heartEl && !liked) {
      heartEl.classList.add('animate-bounce');
      setTimeout(() => heartEl.classList.remove('animate-bounce'), 500);
    }
    
    onLike?.(post.id);
  };

  const handleBookmark = () => {
    setBookmarked(!bookmarked);
    onBookmark?.(post.id);
    
    if (!bookmarked) {
      const toast = document.createElement('div');
      toast.className = 'fixed top-20 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-devanagari z-50 animate-pulse';
      toast.textContent = 'बुकमार्क केले!';
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 2000);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: post.content.slice(0, 100),
          url: window.location.href,
        });
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      const toast = document.createElement('div');
      toast.className = 'fixed top-20 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-devanagari z-50 animate-pulse';
      toast.textContent = 'लिंक कॉपी झाली!';
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 2000);
    }
    onShare?.(post.id);
  };

  return (
    <div 
      ref={cardRef}
      className={`bg-card border border-border rounded-2xl shadow-sm overflow-hidden transition-all duration-500 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } hover:shadow-xl hover:border-primary/20`}
    >
      {/* Post Header */}
      <div className="p-4 border-b border-border/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary p-0.5">
                <img
                  src={post.author?.avatar || ''}
                  alt={post.author?.name || 'Author'}
                  className="rounded-full object-cover w-full h-full border-2 border-background"
                />
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-background flex items-center justify-center">
                <Sparkles className="w-3 h-3 text-white" />
              </div>
            </div>
            <div>
              <p className="font-bold text-card-foreground font-devanagari flex items-center gap-1">
                {post.author?.name || 'Unknown'}
                <span className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-2 h-2 text-white" />
                </span>
              </p>
              <p className="text-xs text-muted-foreground font-devanagari">@{post.author?.handle || 'unknown'} · {post.timestamp}</p>
            </div>
          </div>
          
          <div className="relative">
            <button 
              onClick={() => setShowMenu(!showMenu)}
              className="p-2 rounded-full hover:bg-muted transition-colors"
            >
              <MoreHorizontal className="w-5 h-5 text-muted-foreground" />
            </button>
            
            {showMenu && (
              <div className="absolute right-0 top-10 w-48 bg-card border border-border rounded-xl shadow-lg py-2 z-10">
                <button className="w-full px-4 py-2 text-left text-sm hover:bg-muted font-devanagari">संपादित करा</button>
                <button className="w-full px-4 py-2 text-left text-sm hover:bg-muted font-devanagari">शेअर करा</button>
                <button className="w-full px-4 py-2 text-left text-sm hover:bg-muted text-destructive font-devanagari">हटवा</button>
              </div>
            )}
          </div>
        </div>
        
        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold font-devanagari mt-3 ${categoryColors[post.category] || 'bg-muted text-muted-foreground'}`}>
          {post.category}
        </span>
      </div>

      {/* Post Content */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-card-foreground mb-3 font-devanagari leading-tight">
          {post.title}
        </h3>
        <p className={`text-card-foreground/80 text-sm leading-relaxed whitespace-pre-wrap mb-4 font-devanagari transition-all duration-300 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
          {post.content}
        </p>

        {/* Post Image */}
        {post.image && (
          <div className="relative w-full h-64 rounded-xl overflow-hidden mb-4 bg-gradient-to-br from-primary/10 to-secondary/10 group">
            <img
              src={post.image}
              alt={post.title}
              className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        )}
      </div>

      {/* Post Stats */}
      <div className="px-4 py-3 border-t border-border/50 flex items-center justify-between text-sm">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1 text-muted-foreground">
            <Heart className="w-4 h-4" />
            {likeCount}
          </span>
          <span className="flex items-center gap-1 text-muted-foreground">
            <MessageCircle className="w-4 h-4" />
            {post.comments}
          </span>
        </div>
        <span className="text-xs text-muted-foreground font-devanagari">{post.shares} शेअर</span>
      </div>

      {/* Post Actions */}
      <div className="px-4 py-3 border-t border-border/50 flex gap-2 bg-muted/30">
        <button
          onClick={handleLike}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-all font-medium text-sm font-devanagari touch-manipulation active:scale-95 ${
            liked
              ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg shadow-red-500/25'
              : 'hover:bg-muted text-muted-foreground hover:text-card-foreground'
          }`}
        >
          <Heart id={`heart-${post.id}`} className="w-5 h-5" fill={liked ? 'currentColor' : 'none'} />
          <span>{liked ? 'पसंत' : 'पसंद'}</span>
        </button>

        <button
          onClick={() => onComment?.(post.id)}
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl hover:bg-muted text-muted-foreground hover:text-card-foreground transition-all font-medium text-sm font-devanagari touch-manipulation active:scale-95"
        >
          <MessageCircle className="w-5 h-5" />
          <span>टिप्पणी</span>
        </button>

        <button
          onClick={handleShare}
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl hover:bg-muted text-muted-foreground hover:text-card-foreground transition-all font-medium text-sm font-devanagari touch-manipulation active:scale-95"
        >
          <Share2 className="w-5 h-5" />
          <span>शेअर</span>
        </button>

        <button
          onClick={handleBookmark}
          className={`flex items-center justify-center p-3 rounded-xl transition-all font-medium text-sm touch-manipulation active:scale-95 ${
            bookmarked
              ? 'bg-gradient-to-r from-primary to-secondary text-primary-foreground shadow-lg'
              : 'hover:bg-muted text-muted-foreground'
          }`}
        >
          <Bookmark className="w-5 h-5" fill={bookmarked ? 'currentColor' : 'none'} />
        </button>
      </div>
    </div>
  );
}

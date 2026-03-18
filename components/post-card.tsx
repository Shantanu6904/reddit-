'use client';

import { useState } from 'react';
import { Heart, MessageCircle, Share2, Bookmark } from 'lucide-react';
import { Post } from '@/lib/mockData';

const categoryColors: Record<string, string> = {
  कविता: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100',
  कथा: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100',
  कला: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100',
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

  if (!post.author) {
    return null;
  }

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
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
    onShare?.(post.id);
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
      {/* Post Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12">
              <img
                src={post.author?.avatar || ''}
                alt={post.author?.name || 'Author'}
                className="rounded-full object-cover w-full h-full"
              />
            </div>
            <div>
              <p className="font-semibold text-card-foreground font-devanagari">{post.author?.name || 'Unknown'}</p>
              <p className="text-xs text-muted-foreground font-devanagari">@{post.author?.handle || 'unknown'}</p>
            </div>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold font-devanagari ${categoryColors[post.category]}`}>
            {post.category}
          </span>
        </div>
      </div>

      {/* Post Content */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-card-foreground mb-3 font-devanagari">{post.title}</h3>
        <p className="text-card-foreground/80 text-sm leading-relaxed whitespace-pre-wrap mb-4 font-devanagari">
          {post.content}
        </p>

        {/* Post Image */}
        {post.image && (
          <div className="relative w-full h-64 rounded-lg overflow-hidden mb-4 bg-muted">
            <img
              src={post.image}
              alt={post.title}
              className="object-cover w-full h-full"
            />
          </div>
        )}

        {/* Post Timestamp */}
        <p className="text-xs text-muted-foreground mb-4 font-devanagari">{post.timestamp}</p>
      </div>

      {/* Post Stats */}
      <div className="px-4 py-3 border-t border-border text-sm text-muted-foreground flex justify-between font-devanagari">
        <span>{likeCount} पसंद</span>
        <span>{post.comments} टिप्पणी</span>
        <span>{post.shares} शेअर</span>
      </div>

      {/* Post Actions */}
      <div className="px-4 py-3 border-t border-border flex gap-2">
        <button
          onClick={handleLike}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition-all font-medium text-sm font-devanagari ${
            liked
              ? 'bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-100'
              : 'hover:bg-muted text-muted-foreground hover:text-card-foreground'
          }`}
        >
          <Heart className="w-4 h-4" fill={liked ? 'currentColor' : 'none'} />
          <span>पसंद</span>
        </button>

        <button
          onClick={() => onComment?.(post.id)}
          className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-card-foreground transition-all font-medium text-sm font-devanagari"
        >
          <MessageCircle className="w-4 h-4" />
          <span>टिप्पणी</span>
        </button>

        <button
          onClick={handleShare}
          className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-card-foreground transition-all font-medium text-sm font-devanagari"
        >
          <Share2 className="w-4 h-4" />
          <span>शेअर</span>
        </button>

        <button
          onClick={handleBookmark}
          className={`flex items-center justify-center p-2 rounded-lg transition-all font-medium text-sm ${
            bookmarked
              ? 'bg-primary/10 text-primary'
              : 'hover:bg-muted text-muted-foreground'
          }`}
        >
          <Bookmark className="w-4 h-4" fill={bookmarked ? 'currentColor' : 'none'} />
        </button>
      </div>
    </div>
  );
}

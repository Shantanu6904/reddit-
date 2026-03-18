'use client';

import { useState, useEffect } from 'react';
import { PostCard } from './post-card';
import { PostSkeleton } from './ui/post-skeleton';
import { toast } from 'sonner';

interface Post {
  id: string;
  author: {
    id: string;
    name: string;
    handle: string;
    avatar: string;
  };
  category: string;
  title: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  shares: number;
  timestamp: string;
  liked?: boolean;
}

interface PostFeedProps {
  category?: string;
  search?: string;
}

export function PostFeed({ category = 'all', search }: PostFeedProps) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [cursor, setCursor] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);

  const fetchPosts = async (isRefresh = false) => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        limit: '10',
        ...(category && category !== 'all' && { category }),
        ...(search && { search }),
        ...(cursor && !isRefresh && { cursor }),
      });

      const res = await fetch(`/api/posts?${params}`);
      const data = await res.json();

      if (res.ok) {
        setPosts(isRefresh ? data.posts : [...posts, ...data.posts]);
        setCursor(data.posts[data.posts.length - 1]?.id || null);
        setHasMore(data.posts.length === 10);
      }
    } catch (error) {
      console.error('Error fetching posts:', error);
      toast.error('पोस्ट लोड करण्यात अयशस्वी');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts(true);
  }, [category, search]);

  const handleLike = async (postId: string) => {
    try {
      await fetch('/api/likes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ postId }),
      });
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  const handleBookmark = async (postId: string) => {
    try {
      await fetch('/api/bookmarks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ postId }),
      });
      toast.success('बुकमार्क केले!');
    } catch (error) {
      console.error('Error bookmarking post:', error);
    }
  };

  return (
    <div className="space-y-6">
      {loading && posts.length === 0 ? (
        <>
          <PostSkeleton />
          <PostSkeleton />
          <PostSkeleton />
        </>
      ) : posts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg font-devanagari">कोणतीही पोस्ट नाही.</p>
        </div>
      ) : (
        <>
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onLike={handleLike}
              onBookmark={handleBookmark}
            />
          ))}
          
          {hasMore && (
            <button
              onClick={() => fetchPosts(false)}
              disabled={loading}
              className="w-full py-3 text-center text-primary font-medium font-devanagari hover:bg-muted rounded-lg transition-colors"
            >
              {loading ? 'लोड होत आहे...' : 'आणखी पोस्ट पहा'}
            </button>
          )}
        </>
      )}
    </div>
  );
}

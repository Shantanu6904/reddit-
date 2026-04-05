'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { PostCard } from './post-card';
import { PostSkeleton } from './ui/post-skeleton';
import { StoriesSection } from './stories-section';
import { TrendingSection } from './trending-section';
import { FeaturedAuthors } from './featured-authors';
import { toast } from 'sonner';
import { RefreshCw, ArrowUp, Sparkles } from 'lucide-react';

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
  const [refreshing, setRefreshing] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);
  const scrollStartY = useRef(0);
  const isPulling = useRef(false);

  const fetchPosts = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) setLoading(true);
      const params = new URLSearchParams({
        limit: '10',
        ...(category && category !== 'all' && { category }),
        ...(search && { search }),
      });

      const res = await fetch(`/api/posts?${params}`);
      const data = await res.json();

      if (res.ok) {
        if (isRefresh) {
          setPosts(data.posts);
          toast.success('पोस्ट रिफ्रेश झाल्या!', {
            icon: <RefreshCw className="w-4 h-4" />,
          });
        } else {
          setPosts(prev => isRefresh ? data.posts : [...prev, ...data.posts]);
        }
      }
    } catch (error) {
      console.error('Error fetching posts:', error);
      toast.error('पोस्ट लोड करण्यात अयशस्वी');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [category, search]);

  useEffect(() => {
    fetchPosts(true);
  }, [fetchPosts]);

  // Pull to refresh
  const handleTouchStart = (e: React.TouchEvent) => {
    if (mainRef.current && mainRef.current.scrollTop === 0) {
      scrollStartY.current = e.touches[0].clientY;
      isPulling.current = true;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isPulling.current) return;
    
    const currentY = e.touches[0].clientY;
    const diff = currentY - scrollStartY.current;
    
    if (diff > 80 && !refreshing) {
      setRefreshing(true);
      fetchPosts(true);
      isPulling.current = false;
    }
  };

  const handleTouchEnd = () => {
    isPulling.current = false;
    setRefreshing(false);
  };

  // Scroll to top button
  useEffect(() => {
    const handleScroll = () => {
      if (mainRef.current) {
        setShowScrollTop(mainRef.current.scrollTop > 500);
      }
    };

    const mainElement = mainRef.current;
    if (mainElement) {
      mainElement.addEventListener('scroll', handleScroll);
    }

    return () => {
      if (mainElement) {
        mainElement.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);

  const scrollToTop = () => {
    mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
    } catch (error) {
      console.error('Error bookmarking post:', error);
    }
  };

  return (
    <div 
      ref={mainRef}
      className="space-y-6 h-[calc(100vh-8rem)] overflow-y-auto hide-scrollbar"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Pull to Refresh Indicator */}
      {refreshing && (
        <div className="flex items-center justify-center py-4">
          <div className="flex items-center gap-2 text-primary">
            <RefreshCw className="w-5 h-5 animate-spin" />
            <span className="font-devanagari">रिफ्रेश होत आहे...</span>
          </div>
        </div>
      )}

      {/* Stories Section */}
      <StoriesSection />

      {/* Trending Section */}
      <TrendingSection />

      {/* Featured Authors */}
      <FeaturedAuthors />

      {/* Posts Feed */}
      {loading && posts.length === 0 ? (
        <>
          <PostSkeleton />
          <PostSkeleton />
          <PostSkeleton />
        </>
      ) : posts.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center">
            <Sparkles className="w-10 h-10 text-primary" />
          </div>
          <p className="text-muted-foreground text-lg font-devanagari mb-2">कोणतीही पोस्ट नाही</p>
          <p className="text-sm text-muted-foreground font-devanagari">
            पहिली पोस्ट बनवा!
          </p>
        </div>
      ) : (
        <>
          {posts.map((post, index) => (
            <div
              key={post.id}
              style={{
                animationDelay: `${index * 100}ms`,
              }}
              className="animate-fade-in-up"
            >
              <PostCard
                post={post}
                onLike={handleLike}
                onBookmark={handleBookmark}
              />
            </div>
          ))}

          {/* Load More */}
          <button
            onClick={() => fetchPosts(false)}
            disabled={loading}
            className="w-full py-4 text-center text-primary font-medium font-devanagari hover:bg-muted/50 rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                लोड होत आहे...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                आणखी पोस्ट पहा
              </>
            )}
          </button>
        </>
      )}

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-24 right-4 w-12 h-12 bg-primary text-primary-foreground rounded-full shadow-lg flex items-center justify-center hover:bg-primary/90 transition-all active:scale-95 z-40 animate-bounce-in"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}

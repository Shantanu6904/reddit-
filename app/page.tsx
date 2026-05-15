'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { Navbar } from '@/components/navbar';
import { BottomNav } from '@/components/bottom-nav';
import { PWAInstallPrompt } from '@/components/pwa-install-prompt';
import { CategorySidebar } from '@/components/category-sidebar';
import { PostFeed } from '@/components/post-feed';
import { StoriesSection } from '@/components/stories-section';
import { TrendingSection } from '@/components/trending-section';
import { FeaturedAuthors } from '@/components/featured-authors';
import { CreatePostModal } from '@/components/create-post-modal';
import { CommentsSection } from '@/components/comments-section';
import { ShortcutsGuide } from '@/components/shortcuts-guide';
import { Plus, Sparkles, TrendingUp, Users, Hash, ArrowRight, Bookmark } from 'lucide-react';
import Link from 'next/link';
import { useKeyboardShortcuts } from '@/lib/use-keyboard-shortcuts';

function HomeContent() {
  const searchParams = useSearchParams();
  const [activeCategory, setActiveCategory] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const [isCommentsOpen, setIsCommentsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [greeting, setGreeting] = useState('');

  useKeyboardShortcuts({
    n: () => setIsModalOpen(true),
    s: () => window.location.href = '/search',
    '/': () => window.location.href = '/search',
    h: () => window.location.href = '/',
    e: () => window.location.href = '/explore',
    p: () => window.location.href = '/profile',
    b: () => window.location.href = '/collections',
  });

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('सुप्रभात');
    else if (hour < 17) setGreeting('शुभ दुपार');
    else setGreeting('शुभ संध्याकाळ');
  }, []);

  const search = searchParams.get('search');
  if (search && searchQuery !== search) {
    setSearchQuery(search);
  }

  const handleComment = (postId: string) => {
    setSelectedPostId(postId);
    setIsCommentsOpen(true);
  };

  return (
    <>
      <Navbar onCreateClick={() => setIsModalOpen(true)} />

      <div className="flex">
        <CategorySidebar activeCategory={activeCategory} onCategoryChange={setActiveCategory} />

        <main className="flex-1 max-w-2xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 pb-24 lg:pb-8">
          {/* Welcome Section */}
          <div className="mb-6">
            <h1 className="text-2xl sm:text-3xl font-bold gradient-text font-devanagari animate-fade-in-up">
              {greeting}! 🌟
            </h1>
            <p className="text-muted-foreground font-devanagari mt-1 animate-fade-in-up animate-delay-100">
              मराठी साहित्य आणि कलेचे विश्व
            </p>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-4 gap-2 sm:gap-3 mb-6">
            <Link href="/explore" className="flex flex-col items-center gap-2 p-3 sm:p-4 bg-card border border-border rounded-2xl hover:shadow-lg hover:border-primary/30 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <span className="text-[10px] sm:text-xs font-medium text-muted-foreground group-hover:text-primary font-devanagari">एक्सप्लोर</span>
            </Link>
            <Link href="/" onClick={(e) => { e.preventDefault(); setIsModalOpen(true); }} className="flex flex-col items-center gap-2 p-3 sm:p-4 bg-card border border-border rounded-2xl hover:shadow-lg hover:border-primary/30 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center group-hover:scale-110 transition-transform">
                <Plus className="w-5 h-5 text-white" />
              </div>
              <span className="text-[10px] sm:text-xs font-medium text-muted-foreground group-hover:text-primary font-devanagari">पोस्ट करा</span>
            </Link>
            <Link href="/collections" className="flex flex-col items-center gap-2 p-3 sm:p-4 bg-card border border-border rounded-2xl hover:shadow-lg hover:border-primary/30 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary/20 to-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Bookmark className="w-5 h-5 text-secondary" />
              </div>
              <span className="text-[10px] sm:text-xs font-medium text-muted-foreground group-hover:text-secondary font-devanagari">संग्रह</span>
            </Link>
            <Link href="/search" className="flex flex-col items-center gap-2 p-3 sm:p-4 bg-card border border-border rounded-2xl hover:shadow-lg hover:border-primary/30 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary/20 to-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Hash className="w-5 h-5 text-secondary" />
              </div>
              <span className="text-[10px] sm:text-xs font-medium text-muted-foreground group-hover:text-secondary font-devanagari">हॅशटॅग</span>
            </Link>
          </div>

          {/* Stories */}
          <StoriesSection />

          {/* Trending */}
          <TrendingSection />

          {/* Authors */}
          <FeaturedAuthors />

          {/* Create Post Button */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="hidden lg:flex w-full mb-6 items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-gradient-to-r from-primary to-primary/80 text-primary-foreground hover:shadow-lg hover:shadow-primary/25 transition-all font-semibold group font-devanagari"
          >
            <Plus className="w-5 h-5 group-hover:scale-110 transition-transform" />
            नवीन पोस्ट बनवा
          </button>

          {/* Search Results Header */}
          {searchQuery && (
            <div className="mb-6 p-4 bg-card border border-border rounded-2xl animate-slide-down">
              <p className="font-devanagari">
                <span className="text-muted-foreground">शोध परिणाम:</span>{' '}
                <span className="font-semibold text-primary">&quot;{searchQuery}&quot;</span>
              </p>
              <button
                onClick={() => {
                  window.history.pushState({}, '', '/');
                  setSearchQuery('');
                }}
                className="text-sm text-muted-foreground hover:text-foreground mt-2 font-devanagari"
              >
                शोध साफ करा
              </button>
            </div>
          )}

          {/* Posts Feed */}
          <PostFeed
            category={activeCategory !== 'all' ? activeCategory : undefined}
            search={searchQuery || undefined}
          />
        </main>

        <div className="hidden xl:block w-72" />
      </div>

      <BottomNav onCreateClick={() => setIsModalOpen(true)} />
      <PWAInstallPrompt />
      <ShortcutsGuide />
      <CreatePostModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {selectedPostId && (
        <CommentsSection
          postId={selectedPostId}
          isOpen={isCommentsOpen}
          onClose={() => {
            setIsCommentsOpen(false);
            setSelectedPostId(null);
          }}
        />
      )}
    </>
  );
}

export default function Home() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
        <Navbar onCreateClick={() => {}} />
        <div className="flex">
          <CategorySidebar activeCategory="all" onCategoryChange={() => {}} />
          <main className="flex-1 max-w-2xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 pb-24">
            <div className="animate-pulse space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="bg-card border border-border rounded-2xl p-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-muted rounded-full" />
                    <div className="space-y-2">
                      <div className="h-4 bg-muted rounded w-24" />
                      <div className="h-3 bg-muted rounded w-16" />
                    </div>
                  </div>
                  <div className="h-4 bg-muted rounded w-3/4 mb-2" />
                  <div className="h-4 bg-muted rounded w-1/2" />
                </div>
              ))}
            </div>
          </main>
        </div>
        <BottomNav onCreateClick={() => {}} />
      </div>
    }>
      <HomeContent />
    </Suspense>
  );
}

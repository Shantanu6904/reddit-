'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { Navbar } from '@/components/navbar';
import { BottomNav } from '@/components/bottom-nav';
import { PWAInstallPrompt } from '@/components/pwa-install-prompt';
import { CategorySidebar } from '@/components/category-sidebar';
import { PostFeed } from '@/components/post-feed';
import { CreatePostModal } from '@/components/create-post-modal';
import { CommentsSection } from '@/components/comments-section';
import { Plus } from 'lucide-react';

function HomeContent() {
  const searchParams = useSearchParams();
  const [activeCategory, setActiveCategory] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const [isCommentsOpen, setIsCommentsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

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
        {/* Sidebar - Hidden on mobile */}
        <CategorySidebar activeCategory={activeCategory} onCategoryChange={setActiveCategory} />

        {/* Main Content */}
        <main className="flex-1 max-w-2xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 pb-24 lg:pb-8">
          {/* Create Post Button - Hidden on mobile (use bottom nav) */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="hidden lg:flex w-full mb-8 items-center justify-center gap-2 px-6 py-4 rounded-lg bg-gradient-to-r from-primary to-primary/80 text-primary-foreground hover:shadow-lg transition-all font-semibold group font-devanagari"
          >
            <Plus className="w-5 h-5 group-hover:scale-110 transition-transform" />
            नवीन पोस्ट बनवा
          </button>

          {/* Search Results Header */}
          {searchQuery && (
            <div className="mb-6 p-4 bg-muted rounded-lg border border-border">
              <p className="font-devanagari">
                <span className="text-muted-foreground">शोध परिणाम:</span>{' '}
                <span className="font-semibold text-primary">&quot;{searchQuery}&quot;</span>
              </p>
              <button
                onClick={() => window.history.pushState({}, '', '/')}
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

        {/* Right Sidebar - Empty on desktop for balance */}
        <div className="hidden xl:block w-64" />
      </div>

      {/* Bottom Navigation for Mobile */}
      <BottomNav onCreateClick={() => setIsModalOpen(true)} />

      {/* PWA Install Prompt */}
      <PWAInstallPrompt />

      {/* Create Post Modal */}
      <CreatePostModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* Comments Section */}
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
      <div className="min-h-screen bg-background">
        <Navbar onCreateClick={() => {}} />
        <div className="flex">
          <CategorySidebar activeCategory="all" onCategoryChange={() => {}} />
          <main className="flex-1 max-w-2xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
            <div className="animate-pulse space-y-4">
              <div className="h-12 bg-muted rounded-lg" />
              <div className="h-32 bg-muted rounded-lg" />
              <div className="h-32 bg-muted rounded-lg" />
            </div>
          </main>
        </div>
      </div>
    }>
      <HomeContent />
    </Suspense>
  );
}

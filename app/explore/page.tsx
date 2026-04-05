'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { BottomNav } from '@/components/bottom-nav';
import { PostCard } from '@/components/post-card';
import { mockPosts, mockUsers } from '@/lib/mockData';
import { Search, Filter, TrendingUp, Sparkles, BookOpen, Users, Grid3X3, Flame, Clock, Award } from 'lucide-react';
import { toast } from 'sonner';

interface ExplorePageProps {
  searchParams: Promise<{ category?: string; tab?: string }>;
}

export default function ExplorePage({ searchParams }: ExplorePageProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('trending');
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categories = [
    { id: 'all', label: 'सर्व', icon: Grid3X3 },
    { id: 'कविता', label: 'कविता', icon: Sparkles },
    { id: 'कथा', label: 'कथा', icon: BookOpen },
    { id: 'कला', label: 'कला', icon: Award },
  ];

  const tabs = [
    { id: 'trending', label: '🔥 ट्रेंडिंग', icon: Flame },
    { id: 'new', label: '✨ नवीन', icon: Clock },
    { id: 'authors', label: '👥 लेखक', icon: Users },
  ];

  const filteredPosts = mockPosts.filter(post => {
    const matchesCategory = activeCategory === 'all' || post.category === activeCategory;
    const matchesSearch = !searchQuery || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const trendingPosts = [...mockPosts].sort((a, b) => (b.likes + b.comments * 2) - (a.likes + a.comments * 2));
  const newPosts = [...mockPosts].reverse();

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Navbar onCreateClick={() => {}} />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 lg:pb-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold gradient-text font-devanagari mb-2">
            एक्सप्लोर करा
          </h1>
          <p className="text-muted-foreground font-devanagari">
            मराठी साहित्य आणि कला शोधा
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="कविता, कथा, लेखक शोधा..."
              className="w-full pl-12 pr-4 py-3 bg-card text-foreground rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 font-devanagari"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto hide-scrollbar mb-6 pb-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                activeCategory === cat.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:text-foreground'
              }`}
            >
              <cat.icon className="w-4 h-4" />
              <span className="font-devanagari">{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-4 border-b border-border mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 pb-4 font-semibold font-devanagari transition-all relative ${
                activeTab === tab.id
                  ? 'text-foreground border-b-2 border-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        {activeTab === 'authors' ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {mockUsers.map((user) => (
              <div key={user.id} className="bg-card border border-border rounded-2xl p-4 text-center hover:shadow-lg transition-shadow">
                <div className="w-20 h-20 mx-auto mb-3 rounded-full bg-gradient-to-br from-primary to-secondary p-0.5">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="rounded-full object-cover w-full h-full"
                  />
                </div>
                <h3 className="font-semibold text-foreground font-devanagari">{user.name}</h3>
                <p className="text-sm text-muted-foreground font-devanagari">{user.handle}</p>
                <div className="flex justify-center gap-4 mt-3 text-xs text-muted-foreground">
                  <span>{user.posts} पोस्ट</span>
                  <span>{user.followers.toLocaleString()} फॉलो</span>
                </div>
                <button className="w-full mt-3 py-2 rounded-lg bg-primary text-primary-foreground font-medium font-devanagari hover:bg-primary/90 transition-colors">
                  + फॉलो करा
                </button>
              </div>
            ))}
          </div>
        ) : activeTab === 'new' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {newPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trendingPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}

        {filteredPosts.length === 0 && (
          <div className="text-center py-16">
            <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
              <Search className="w-10 h-10 text-primary" />
            </div>
            <p className="text-muted-foreground font-devanagari">काही सापडले नाही</p>
          </div>
        )}
      </main>

      <BottomNav onCreateClick={() => {}} />
    </div>
  );
}

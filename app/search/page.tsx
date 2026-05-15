'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/navbar';
import { BottomNav } from '@/components/bottom-nav';
import { PostCard } from '@/components/post-card';
import { mockPosts, mockUsers } from '@/lib/mockData';
import {
  Search, X, Filter, Hash, TrendingUp, Clock,
  Grid3X3, Users, BookOpen, Sparkles, SlidersHorizontal
} from 'lucide-react';

type SearchTab = 'posts' | 'authors' | 'hashtags';

export default function SearchPage() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<SearchTab>('posts');
  const [showFilters, setShowFilters] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const filteredPosts = mockPosts.filter(post => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      post.title.toLowerCase().includes(q) ||
      post.content.toLowerCase().includes(q) ||
      post.author.name.toLowerCase().includes(q) ||
      post.author.handle.toLowerCase().includes(q)
    );
  }).filter(post => categoryFilter === 'all' || post.category === categoryFilter);

  const filteredUsers = mockUsers.filter(user => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      user.name.toLowerCase().includes(q) ||
      user.handle.toLowerCase().includes(q) ||
      user.bio.toLowerCase().includes(q)
    );
  });

  const suggestedHashtags = ['कविता', 'मराठी', 'साहित्य', 'कथा', 'कला', 'प्रेम', 'निसर्ग', 'जीवन'];

  const filteredHashtags = suggestedHashtags.filter(tag =>
    !query.trim() || tag.toLowerCase().includes(query.toLowerCase())
  );

  const tabs = [
    { id: 'posts' as const, label: 'पोस्ट', icon: BookOpen, count: filteredPosts.length },
    { id: 'authors' as const, label: 'लेखक', icon: Users, count: filteredUsers.length },
    { id: 'hashtags' as const, label: 'हॅशटॅग', icon: Hash, count: filteredHashtags.length },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Navbar onCreateClick={() => {}} />

      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 lg:pb-8">
        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="शोधा कविता, कथा, लेखक, हॅशटॅग..."
              className="w-full pl-12 pr-12 py-3.5 bg-card text-foreground rounded-2xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 font-devanagari text-lg"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-muted transition-colors"
              >
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
            )}
          </div>

          {/* Filter chips */}
          <div className="flex gap-2 mt-4 overflow-x-auto hide-scrollbar pb-2">
            <button
              onClick={() => setCategoryFilter('all')}
              className={`px-4 py-1.5 rounded-full text-sm font-devanagari whitespace-nowrap transition-all ${
                categoryFilter === 'all'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:text-foreground'
              }`}
            >
              सर्व
            </button>
            {['कविता', 'कथा', 'कला'].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-devanagari whitespace-nowrap transition-all ${
                  categoryFilter === cat
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:text-foreground'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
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
              <span className="text-xs bg-muted px-2 py-0.5 rounded-full">{tab.count}</span>
            </button>
          ))}
        </div>

        {/* Results */}
        {!query.trim() ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
              <Search className="w-12 h-12 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2 font-devanagari">काय शोधायचे आहे?</h2>
            <p className="text-muted-foreground font-devanagari mb-8">
              कविता, कथा, लेखक किंवा हॅशटॅग शोधा
            </p>
            <div className="flex flex-wrap justify-center gap-2 max-w-md mx-auto">
              {['कविता', 'मराठी साहित्य', 'निसर्ग', 'प्रेम कथा', 'आधुनिक कला'].map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => setQuery(suggestion)}
                  className="px-4 py-2 rounded-full bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors text-sm font-devanagari"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        ) : activeTab === 'posts' ? (
          filteredPosts.length > 0 ? (
            <div className="space-y-6">
              {filteredPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground font-devanagari text-lg">या शोधासाठी कोणतीही पोस्ट नाही</p>
            </div>
          )
        ) : activeTab === 'authors' ? (
          filteredUsers.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {filteredUsers.map((user) => (
                <div key={user.id} className="bg-card border border-border rounded-2xl p-4 text-center hover:shadow-lg transition-shadow">
                  <div className="w-20 h-20 mx-auto mb-3 rounded-full bg-gradient-to-br from-primary to-secondary p-0.5">
                    <img src={user.avatar} alt={user.name} className="rounded-full object-cover w-full h-full" />
                  </div>
                  <h3 className="font-semibold text-foreground font-devanagari">{user.name}</h3>
                  <p className="text-sm text-muted-foreground font-devanagari">{user.handle}</p>
                  <p className="text-xs text-muted-foreground mt-1 font-devanagari line-clamp-2">{user.bio}</p>
                  <div className="flex justify-center gap-3 mt-3 text-xs text-muted-foreground">
                    <span>{user.posts} पोस्ट</span>
                    <span>{user.followers.toLocaleString()} फॉलो</span>
                  </div>
                  <button className="w-full mt-3 py-2 rounded-lg bg-primary text-primary-foreground font-medium font-devanagari hover:bg-primary/90 transition-colors">
                    + फॉलो करा
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Users className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground font-devanagari text-lg">या शोधासाठी कोणी लेखक नाही</p>
            </div>
          )
        ) : (
          filteredHashtags.length > 0 ? (
            <div className="grid grid-cols-2 gap-4">
              {filteredHashtags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => router.push(`/hashtag/${encodeURIComponent(tag)}`)}
                  className="bg-card border border-border rounded-2xl p-5 text-left hover:shadow-lg hover:border-primary/30 transition-all group"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Hash className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground font-devanagari">#{tag}</p>
                      <p className="text-xs text-muted-foreground font-devanagari">
                        {mockPosts.filter(p =>
                          p.title.toLowerCase().includes(tag.toLowerCase()) ||
                          p.content.toLowerCase().includes(tag.toLowerCase())
                        ).length} पोस्ट
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-1 flex-wrap">
                    {mockPosts.filter(p =>
                      p.title.toLowerCase().includes(tag.toLowerCase()) ||
                      p.content.toLowerCase().includes(tag.toLowerCase())
                    ).slice(0, 3).map(p => (
                      <span key={p.id} className="text-xs text-muted-foreground font-devanagari truncate">
                        {p.title}
                      </span>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Hash className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground font-devanagari text-lg">या शोधासाठी कोणी हॅशटॅग नाही</p>
            </div>
          )
        )}
      </main>

      <BottomNav onCreateClick={() => {}} />
    </div>
  );
}

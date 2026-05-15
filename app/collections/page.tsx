'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { BottomNav } from '@/components/bottom-nav';
import { Collection, mockCollections } from '@/lib/mockCollections';
import { mockPosts } from '@/lib/mockData';
import { Bookmark, Plus, Lock, Globe, Sparkles, MoreHorizontal, Trash2, Edit3 } from 'lucide-react';
import { toast } from 'sonner';

export default function CollectionsPage() {
  const [collections, setCollections] = useState<Collection[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCollections = async () => {
      try {
        const res = await fetch('/api/collections');
        if (res.ok) {
          const data = await res.json();
          setCollections(data.collections);
        }
      } catch {
        setCollections(mockCollections);
      } finally {
        setLoading(false);
      }
    };
    fetchCollections();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Navbar onCreateClick={() => {}} />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 lg:pb-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold gradient-text font-devanagari mb-2">माझे संग्रह</h1>
            <p className="text-muted-foreground font-devanagari">तुमच्या आवडत्या पोस्टचे संग्रह</p>
          </div>
          <button className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-primary to-primary/90 text-primary-foreground rounded-xl font-medium font-devanagari hover:shadow-lg transition-all">
            <Plus className="w-5 h-5" />
            नवीन संग्रह
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-card border border-border rounded-2xl overflow-hidden animate-pulse">
                <div className="h-40 bg-muted" />
                <div className="p-5 space-y-3">
                  <div className="h-5 bg-muted rounded w-3/4" />
                  <div className="h-4 bg-muted rounded w-full" />
                  <div className="h-4 bg-muted rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : collections.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
              <Bookmark className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2 font-devanagari">अजून कोणताही संग्रह नाही</h2>
            <p className="text-muted-foreground font-devanagari mb-6">तुमच्या आवडत्या पोस्टचे संग्रह तयार करा</p>
            <button className="px-6 py-3 bg-gradient-to-r from-primary to-primary/90 text-primary-foreground rounded-xl font-medium font-devanagari hover:shadow-lg transition-all">
              <Plus className="w-5 h-5 inline mr-2" />
              पहिला संग्रह तयार करा
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {collections.map((collection) => (
              <Link
                key={collection.id}
                href={`/collections/${collection.id}`}
                className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl hover:border-primary/30 transition-all"
              >
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={collection.coverImage}
                    alt={collection.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4">
                    <div className="flex items-center gap-2">
                      {collection.isPublic ? (
                        <Globe className="w-4 h-4 text-white/80" />
                      ) : (
                        <Lock className="w-4 h-4 text-white/80" />
                      )}
                      <span className="text-xs text-white/80 font-devanagari">
                        {collection.postCount} पोस्ट
                      </span>
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-foreground font-devanagari group-hover:text-primary transition-colors mb-1">
                    {collection.name}
                  </h3>
                  <p className="text-sm text-muted-foreground font-devanagari line-clamp-2 mb-3">
                    {collection.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {collection.posts.slice(0, 3).map((post) => (
                      <span
                        key={post.id}
                        className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                          post.category === 'कविता' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300' :
                          post.category === 'कथा' ? 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300' :
                          'bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300'
                        }`}
                      >
                        {post.title}
                      </span>
                    ))}
                    {collection.posts.length > 3 && (
                      <span className="text-[10px] text-muted-foreground font-devanagari">
                        +{collection.posts.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
      <BottomNav onCreateClick={() => {}} />
    </div>
  );
}

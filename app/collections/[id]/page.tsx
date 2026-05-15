'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { BottomNav } from '@/components/bottom-nav';
import { PostCard } from '@/components/post-card';
import { Collection, mockCollections } from '@/lib/mockCollections';
import { mockPosts } from '@/lib/mockData';
import { ArrowLeft, Globe, Lock, Edit3, Trash2, Share2, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

export default function CollectionDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [collection, setCollection] = useState<Collection | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCollection = async () => {
      try {
        const res = await fetch(`/api/collections?id=${params.id}`);
        if (res.ok) {
          const data = await res.json();
          setCollection(data.collection);
        }
      } catch {
        const found = mockCollections.find(c => c.id === params.id);
        setCollection(found || null);
      } finally {
        setLoading(false);
      }
    };
    fetchCollection();
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar onCreateClick={() => {}} />
        <main className="max-w-3xl mx-auto px-4 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-muted rounded w-2/3" />
            <div className="h-48 bg-muted rounded-2xl" />
            <div className="h-4 bg-muted rounded w-1/2" />
            <div className="h-4 bg-muted rounded w-full" />
            <div className="h-4 bg-muted rounded w-3/4" />
          </div>
        </main>
      </div>
    );
  }

  if (!collection) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar onCreateClick={() => {}} />
        <main className="max-w-3xl mx-auto px-4 py-20 text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-destructive/10 flex items-center justify-center">
            <Sparkles className="w-10 h-10 text-destructive" />
          </div>
          <h2 className="text-2xl font-bold mb-2 font-devanagari">संग्रह सापडला नाही</h2>
          <Link href="/collections" className="text-primary hover:underline font-devanagari flex items-center justify-center gap-2 mt-4">
            <ArrowLeft className="w-4 h-4" />
            सर्व संग्रह पहा
          </Link>
        </main>
        <BottomNav onCreateClick={() => {}} />
      </div>
    );
  }

  const collectionPosts = mockPosts.filter(p =>
    collection.posts.some(cp => cp.id === p.id)
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Navbar onCreateClick={() => {}} />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 lg:pb-8">
        <Link
          href="/collections"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors font-devanagari"
        >
          <ArrowLeft className="w-4 h-4" />
          सर्व संग्रह
        </Link>

        <div className="bg-card border border-border rounded-2xl overflow-hidden mb-8">
          <div className="relative h-48 sm:h-56">
            <img src={collection.coverImage} alt={collection.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="flex items-center gap-2 mb-2">
                {collection.isPublic ? (
                  <span className="flex items-center gap-1 text-xs text-white/80 bg-white/10 px-3 py-1 rounded-full font-devanagari">
                    <Globe className="w-3 h-3" /> सार्वजनिक
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-xs text-white/80 bg-white/10 px-3 py-1 rounded-full font-devanagari">
                    <Lock className="w-3 h-3" /> खाजगी
                  </span>
                )}
                <span className="text-xs text-white/80 bg-white/10 px-3 py-1 rounded-full font-devanagari">
                  {collection.postCount} पोस्ट
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white font-devanagari">{collection.name}</h1>
            </div>
          </div>

          <div className="p-6">
            <p className="text-muted-foreground font-devanagari mb-6">{collection.description}</p>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary to-primary/90 text-primary-foreground rounded-xl font-medium font-devanagari hover:shadow-lg transition-all active:scale-95">
                <Edit3 className="w-4 h-4" />
                संपादित करा
              </button>
              <button className="flex items-center gap-2 px-5 py-2.5 border border-border rounded-xl font-medium font-devanagari hover:bg-muted transition-all">
                <Share2 className="w-4 h-4" />
                शेअर करा
              </button>
              <button className="flex items-center gap-2 px-5 py-2.5 border border-border rounded-xl font-medium font-devanagari hover:bg-muted text-destructive transition-all">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-bold text-foreground font-devanagari flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            या संग्रहातील पोस्ट
          </h2>
          {collectionPosts.length > 0 ? (
            collectionPosts.map(post => <PostCard key={post.id} post={post} />)
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground font-devanagari">या संग्रहात अजून कोणतीही पोस्ट नाही</p>
            </div>
          )}
        </div>
      </main>
      <BottomNav onCreateClick={() => {}} />
    </div>
  );
}

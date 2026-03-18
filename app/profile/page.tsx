'use client';

import { useState } from 'react';
import { useAuth, useUser } from '@/lib/use-auth';
import { SignInButton } from '@/lib/sign-in-button';
import Image from 'next/image';
import { Navbar } from '@/components/navbar';
import { PostCard } from '@/components/post-card';
import { PostSkeleton } from '@/components/ui/post-skeleton';
import { MapPin, Mail, Link as LinkIcon, Edit2, Save, X, Camera } from 'lucide-react';
import { toast } from 'sonner';

interface UserProfile {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  bio: string;
  location: string;
  website: string;
  followers: number;
  following: number;
  posts: number;
}

export default function ProfilePage() {
  const { isSignedIn } = useAuth();
  const { user } = useUser();
  const [activeTab, setActiveTab] = useState<'posts' | 'favorites' | 'commented'>('posts');
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.fullName || '',
    bio: '',
    location: '',
    website: '',
  });

  const handleSave = async () => {
    try {
      setIsLoading(true);
      // TODO: Call API to update user profile
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('प्रोफाइल अपडेट केली!');
      setIsEditing(false);
    } catch (error) {
      toast.error('प्रोफाइल अपडेट करण्यात अयशस्वी');
    } finally {
      setIsLoading(false);
    }
  };

  const userPosts = []; // TODO: Fetch from API

  if (!isSignedIn) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4 font-devanagari">कृपया साइन इन करा</h1>
            <p className="text-muted-foreground mb-8 font-devanagari">
              प्रोफाइल पाहण्यासाठी कृपया साइन इन करा
            </p>
            <SignInButton>
              <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium font-devanagari">
                साइन इन
              </button>
            </SignInButton>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar onCreateClick={() => {}} />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden mb-8">
          {/* Cover Image */}
          <div className="relative h-48 bg-gradient-to-r from-primary/30 to-secondary/30">
            {isEditing && (
              <button className="absolute top-4 right-4 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors">
                <Camera className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Profile Info */}
          <div className="px-6 sm:px-8 pb-6">
            <div className="flex flex-col sm:flex-row gap-6 -mt-20 mb-6 relative z-10">
              {/* Avatar */}
              <div className="relative w-32 h-32 rounded-full border-4 border-card bg-card overflow-hidden">
                {user?.imageUrl ? (
                  <Image
                    src={user.imageUrl}
                    alt={user.fullName || 'User'}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-primary flex items-center justify-center text-primary-foreground text-4xl font-bold">
                    {user?.firstName?.[0] || 'U'}
                  </div>
                )}
                {isEditing && (
                  <button className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                    <Camera className="w-10 h-10 text-white" />
                  </button>
                )}
              </div>

              {/* User Details */}
              <div className="flex-1 pt-4">
                {isEditing ? (
                  <div className="space-y-4">
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2 bg-muted text-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary font-devanagari"
                      placeholder="नाव"
                    />
                    <textarea
                      value={formData.bio}
                      onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                      className="w-full px-4 py-2 bg-muted text-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary font-devanagari resize-none"
                      rows={3}
                      placeholder="बायो..."
                    />
                    <input
                      type="text"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full px-4 py-2 bg-muted text-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary font-devanagari"
                      placeholder="स्थान"
                    />
                    <input
                      type="text"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                      className="w-full px-4 py-2 bg-muted text-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary font-devanagari"
                      placeholder="वेबसाइट"
                    />
                  </div>
                ) : (
                  <>
                    <h1 className="text-3xl font-bold text-foreground font-devanagari">
                      {user?.fullName || 'User'}
                    </h1>
                    <p className="text-muted-foreground text-lg font-devanagari">
                      @{user?.username || user?.id.slice(0, 8)}
                    </p>
                    <p className="text-foreground/80 mt-3 font-devanagari">
                      {formData.bio || 'बायो नाही'}
                    </p>
                  </>
                )}

                {/* Action Buttons */}
                <div className="flex gap-3 mt-4">
                  {isEditing ? (
                    <>
                      <button
                        onClick={handleSave}
                        disabled={isLoading}
                        className="px-6 py-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium font-devanagari flex items-center gap-2 disabled:opacity-50"
                      >
                        <Save className="w-4 h-4" />
                        {isLoading ? 'सेव्ह होत आहे...' : 'सेव्ह करा'}
                      </button>
                      <button
                        onClick={() => setIsEditing(false)}
                        className="px-6 py-2 rounded-full border border-border hover:bg-muted transition-colors font-medium font-devanagari flex items-center gap-2"
                      >
                        <X className="w-4 h-4" />
                        रद्द करा
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="px-6 py-2 rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/90 transition-colors font-medium font-devanagari flex items-center gap-2"
                    >
                      <Edit2 className="w-4 h-4" />
                      प्रोफाइल संपादित करा
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-border">
              <div className="text-center">
                <p className="text-2xl font-bold text-primary font-devanagari">0</p>
                <p className="text-sm text-muted-foreground font-devanagari">पोस्ट</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary font-devanagari">0</p>
                <p className="text-sm text-muted-foreground font-devanagari">अनुसरणकर्ता</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary font-devanagari">0</p>
                <p className="text-sm text-muted-foreground font-devanagari">अनुसरण</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-card border border-border rounded-lg p-4 flex items-center gap-3">
            <Mail className="w-5 h-5 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground font-devanagari">ईमेल</p>
              <p className="text-sm font-medium text-foreground font-devanagari">
                {user?.primaryEmailAddress?.emailAddress || 'ईमेल नाही'}
              </p>
            </div>
          </div>
          <div className="bg-card border border-border rounded-lg p-4 flex items-center gap-3">
            <MapPin className="w-5 h-5 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground font-devanagari">स्थान</p>
              <p className="text-sm font-medium text-foreground font-devanagari">
                {formData.location || 'स्थान नाही'}
              </p>
            </div>
          </div>
          <div className="bg-card border border-border rounded-lg p-4 flex items-center gap-3">
            <LinkIcon className="w-5 h-5 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground font-devanagari">वेबसाइट</p>
              <p className="text-sm font-medium text-foreground font-devanagari">
                {formData.website || 'वेबसाइट नाही'}
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-border mb-8">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab('posts')}
              className={`py-4 font-semibold font-devanagari transition-colors relative -mb-0.5 ${
                activeTab === 'posts'
                  ? 'text-foreground border-b-2 border-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              सर्व पोस्ट
            </button>
            <button
              onClick={() => setActiveTab('favorites')}
              className={`py-4 font-semibold font-devanagari transition-colors relative -mb-0.5 ${
                activeTab === 'favorites'
                  ? 'text-foreground border-b-2 border-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              पसंदीचे
            </button>
            <button
              onClick={() => setActiveTab('commented')}
              className={`py-4 font-semibold font-devanagari transition-colors relative -mb-0.5 ${
                activeTab === 'commented'
                  ? 'text-foreground border-b-2 border-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              टिप्पणी केलेले
            </button>
          </div>
        </div>

        {/* User Posts */}
        <div className="space-y-6">
          {userPosts.length > 0 ? (
            userPosts.map((post: any) => <PostCard key={post.id} post={post} />)
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg font-devanagari">
                {activeTab === 'posts'
                  ? 'अजून कोणी पोस्ट नाही.'
                  : activeTab === 'favorites'
                  ? 'अजून कोणी पसंदीक पोस्ट नाही.'
                  : 'अजून कोणी टिप्पणी केलेले पोस्ट नाही.'}
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

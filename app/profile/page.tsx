'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/use-auth';
import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { BottomNav } from '@/components/bottom-nav';
import { PostCard } from '@/components/post-card';
import { DEMO_USER } from '@/lib/demo-config';
import { mockPosts } from '@/lib/mockData';
import { MapPin, Mail, Link as LinkIcon, Edit2, Save, X, Camera, Settings, Sparkles, BookOpen, Users } from 'lucide-react';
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
  const { isSignedIn, user } = useAuth();
  const [activeTab, setActiveTab] = useState<'posts' | 'favorites' | 'commented'>('posts');
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [profile, setProfile] = useState<UserProfile>({
    id: '',
    name: '',
    handle: '',
    avatar: '',
    bio: '',
    location: '',
    website: '',
    followers: 0,
    following: 0,
    posts: 0,
  });
  const [formData, setFormData] = useState({
    name: '',
    bio: '',
    location: '',
    website: '',
  });

  useEffect(() => {
    if (isSignedIn) {
      // Load profile from demo user or local storage
      const demoProfile = {
        id: DEMO_USER.id,
        name: DEMO_USER.name,
        handle: DEMO_USER.handle,
        avatar: DEMO_USER.avatar,
        bio: DEMO_USER.bio,
        location: DEMO_USER.location,
        website: DEMO_USER.website,
        followers: 2341,
        following: 845,
        posts: mockPosts.filter(p => p.author.handle === DEMO_USER.handle).length,
      };
      setProfile(demoProfile);
      setFormData({
        name: demoProfile.name,
        bio: demoProfile.bio,
        location: demoProfile.location,
        website: demoProfile.website,
      });
    }
  }, [isSignedIn]);

  const handleSave = async () => {
    try {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setProfile(prev => ({ ...prev, ...formData }));
      toast.success('प्रोफाइल अपडेट केली! ✨');
      setIsEditing(false);
    } catch (error) {
      toast.error('प्रोफाइल अपडेट करण्यात अयशस्वी');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isSignedIn) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar onCreateClick={() => {}} />
        <main className="flex-1 flex items-center justify-center px-4">
          <div className="text-center max-w-md">
            <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
              <Sparkles className="w-12 h-12 text-primary" />
            </div>
            <h1 className="text-2xl font-bold mb-4 font-devanagari">MarathiVerse मध्ये सामील व्हा</h1>
            <p className="text-muted-foreground mb-8 font-devanagari">
              तुमची प्रोफाइल बनवा, पोस्ट शेअर करा, आणि समुदायाशी जोडा
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/sign-in"
                className="px-8 py-3 bg-gradient-to-r from-primary to-primary/90 text-primary-foreground rounded-xl font-medium font-devanagari hover:shadow-lg hover:shadow-primary/25 transition-all"
              >
                साइन इन
              </Link>
              <Link 
                href="/sign-up"
                className="px-8 py-3 bg-gradient-to-r from-secondary to-secondary/90 text-secondary-foreground rounded-xl font-medium font-devanagari hover:shadow-lg hover:shadow-secondary/25 transition-all"
              >
                खाते तयार करा
              </Link>
            </div>
          </div>
        </main>
        <BottomNav onCreateClick={() => {}} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Navbar onCreateClick={() => {}} />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 lg:pb-8">
        {/* Profile Header */}
        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden mb-8">
          {/* Cover Image */}
          <div className="relative h-48 bg-gradient-to-r from-primary/30 via-secondary/20 to-primary/30">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC40Ij48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00eiIvPjxwYXRoIGQ9Ik0yNCAzNGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0LTEuNzkgNC00eiIvPjxwYXRoIGQ9Ik00OCAzNGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0LTEuNzkgNC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
            {isEditing && (
              <button className="absolute top-4 right-4 p-2.5 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors backdrop-blur-sm">
                <Camera className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Profile Info */}
          <div className="px-6 sm:px-8 pb-6">
            <div className="flex flex-col sm:flex-row gap-6 -mt-20 mb-6 relative z-10">
              {/* Avatar */}
              <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-2xl border-4 border-card bg-card overflow-hidden shadow-xl group">
                {profile.avatar ? (
                  <img
                    src={profile.avatar}
                    alt={profile.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-foreground text-5xl font-bold">
                    {profile.name?.[0] || 'U'}
                  </div>
                )}
                {isEditing && (
                  <button className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Camera className="w-10 h-10 text-white" />
                  </button>
                )}
                <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-primary rounded-full flex items-center justify-center border-4 border-card">
                  <Sparkles className="w-5 h-5 text-primary-foreground" />
                </div>
              </div>

              {/* User Details */}
              <div className="flex-1 pt-4 sm:pt-8">
                {isEditing ? (
                  <div className="space-y-4">
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 bg-muted text-foreground rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary font-devanagari"
                      placeholder="नाव"
                    />
                    <textarea
                      value={formData.bio}
                      onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                      className="w-full px-4 py-2.5 bg-muted text-foreground rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary font-devanagari resize-none"
                      rows={3}
                      placeholder="तुमच्याबद्दल vertraul..."
                    />
                    <input
                      type="text"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full px-4 py-2.5 bg-muted text-foreground rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary font-devanagari"
                      placeholder="स्थान (e.g., मुंबई, महाराष्ट्र)"
                    />
                    <input
                      type="text"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                      className="w-full px-4 py-2.5 bg-muted text-foreground rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary font-devanagari"
                      placeholder="वेबसाइट URL"
                    />
                  </div>
                ) : (
                  <>
                    <h1 className="text-3xl sm:text-4xl font-bold text-foreground font-devanagari mb-1">
                      {profile.name || 'User'}
                    </h1>
                    <p className="text-muted-foreground text-lg font-devanagari mb-3">
                      {profile.handle}
                    </p>
                    <p className="text-foreground/80 font-devanagari leading-relaxed">
                      {profile.bio || 'अजून बायो लिहिले नाही...'}
                    </p>
                    
                    {/* Quick Info */}
                    <div className="flex flex-wrap gap-4 mt-4 text-sm text-muted-foreground">
                      {profile.location && (
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {profile.location}
                        </span>
                      )}
                      {profile.website && (
                        <a href={profile.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-primary">
                          <LinkIcon className="w-4 h-4" />
                          Website
                        </a>
                      )}
                      <span className="flex items-center gap-1">
                        <Mail className="w-4 h-4" />
                        {DEMO_USER.email}
                      </span>
                    </div>
                  </>
                )}

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 mt-6">
                  {isEditing ? (
                    <>
                      <button
                        onClick={handleSave}
                        disabled={isLoading}
                        className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-primary to-primary/90 text-primary-foreground hover:shadow-lg hover:shadow-primary/25 transition-all font-medium font-devanagari flex items-center gap-2 disabled:opacity-50 active:scale-95"
                      >
                        <Save className="w-4 h-4" />
                        {isLoading ? 'सेव्ह होत आहे...' : 'सेव्ह करा'}
                      </button>
                      <button
                        onClick={() => {
                          setIsEditing(false);
                          setFormData({
                            name: profile.name,
                            bio: profile.bio,
                            location: profile.location,
                            website: profile.website,
                          });
                        }}
                        className="px-6 py-2.5 rounded-xl border border-border hover:bg-muted transition-colors font-medium font-devanagari flex items-center gap-2"
                      >
                        <X className="w-4 h-4" />
                        रद्द करा
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => setIsEditing(true)}
                        className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-primary to-primary/90 text-primary-foreground hover:shadow-lg hover:shadow-primary/25 transition-all font-medium font-devanagari flex items-center gap-2 active:scale-95"
                      >
                        <Edit2 className="w-4 h-4" />
                        प्रोफाइल संपादित करा
                      </button>
                      <Link
                        href="/settings"
                        className="px-4 py-2.5 rounded-xl border border-border hover:bg-muted transition-colors"
                      >
                        <Settings className="w-5 h-5 text-muted-foreground" />
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
              <div className="text-center p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <BookOpen className="w-5 h-5 text-primary" />
                  <p className="text-2xl font-bold text-primary font-devanagari">{mockPosts.filter(p => p.author.handle === profile.handle).length}</p>
                </div>
                <p className="text-sm text-muted-foreground font-devanagari">पोस्ट</p>
              </div>
              <div className="text-center p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors cursor-pointer">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <Users className="w-5 h-5 text-secondary" />
                  <p className="text-2xl font-bold text-secondary font-devanagari">{profile.followers.toLocaleString()}</p>
                </div>
                <p className="text-sm text-muted-foreground font-devanagari">अनुसरणकर्ते</p>
              </div>
              <div className="text-center p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors cursor-pointer">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <Users className="w-5 h-5 text-primary" />
                  <p className="text-2xl font-bold text-primary font-devanagari">{profile.following.toLocaleString()}</p>
                </div>
                <p className="text-sm text-muted-foreground font-devanagari">अनुसरण</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-border mb-8">
          <div className="flex gap-8">
            {[
              { id: 'posts', label: 'सर्व पोस्ट', icon: BookOpen },
              { id: 'favorites', label: 'पसंदीचे', icon: Sparkles },
              { id: 'commented', label: 'टिप्पणी', icon: Users },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-4 font-semibold font-devanagari transition-all relative flex items-center gap-2 ${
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
        </div>

        {/* User Posts */}
        <div className="space-y-6">
          {activeTab === 'posts' && (
            profile.handle && mockPosts.filter(p => p.author.handle === profile.handle).length > 0 ? (
              mockPosts.filter(p => p.author.handle === profile.handle).map((post) => <PostCard key={post.id} post={post} />)
            ) : (
              <div className="text-center py-16">
                <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <BookOpen className="w-10 h-10 text-primary" />
                </div>
                <p className="text-muted-foreground text-lg font-devanagari mb-2">
                  अजून कोणी पोस्ट नाही
                </p>
                <p className="text-sm text-muted-foreground font-devanagari">
                  पहिली पोस्ट बनवा!
                </p>
              </div>
            )
          )}
          
          {activeTab === 'favorites' && (
            <div className="text-center py-16">
              <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                <Sparkles className="w-10 h-10 text-primary" />
              </div>
              <p className="text-muted-foreground text-lg font-devanagari mb-2">
                अजून कोणी पसंदीचे पोस्ट नाही
              </p>
              <p className="text-sm text-muted-foreground font-devanagari">
                पसंतीच्या पोस्टला ❤️ द्या
              </p>
            </div>
          )}
          
          {activeTab === 'commented' && (
            <div className="text-center py-16">
              <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                <Users className="w-10 h-10 text-primary" />
              </div>
              <p className="text-muted-foreground text-lg font-devanagari mb-2">
                अजून कोणी टिप्पणी केलेली पोस्ट नाही
              </p>
              <p className="text-sm text-muted-foreground font-devanagari">
                पोस्टला टिप्पणी द्या
              </p>
            </div>
          )}
        </div>
      </main>

      <BottomNav onCreateClick={() => {}} />
    </div>
  );
}

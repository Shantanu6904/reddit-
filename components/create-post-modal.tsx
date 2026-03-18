'use client';

import { useState, useRef } from 'react';
import { useAuth } from '@/lib/use-auth';
import { SignInButton } from '@/lib/sign-in-button';
import { X, Image as ImageIcon, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CreatePostModal({ isOpen, onClose }: CreatePostModalProps) {
  const { isSignedIn } = useAuth();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('कविता');
  const [image, setImage] = useState<string>('');
  const [hashtags, setHashtags] = useState<string>('');
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const categories = [
    { id: 'कविता', name: 'कविता', icon: '✍️' },
    { id: 'कथा', name: 'कथा', icon: '📖' },
    { id: 'कला', name: 'कला', icon: '🎨' },
  ];

  if (!isOpen) return null;

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('कृपया फक्त इमेज फाईल निवडा');
      return;
    }

    try {
      setUploading(true);
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (res.ok) {
        const data = await res.json();
        setImage(data.url);
        toast.success('इमेज अपलोड झाली!');
      } else {
        throw new Error('Upload failed');
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      toast.error('इमेज अपलोड करण्यात अयशस्वी');
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isSignedIn) {
      toast.error('कृपया पोस्ट करण्यासाठी साइन इन करा');
      return;
    }

    if (!title.trim() || !content.trim()) {
      toast.error('कृपया शीर्षक आणि मजकूर भरा');
      return;
    }

    try {
      setSubmitting(true);

      const hashtagArray = hashtags
        .split(',')
        .map((tag) => tag.trim().replace(/^#/, ''))
        .filter((tag) => tag.length > 0);

      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          content,
          category,
          image: image || undefined,
          hashtags: hashtagArray,
        }),
      });

      if (res.ok) {
        toast.success('पोस्ट यशस्वीरीत्या प्रकाशित झाली!');
        setTitle('');
        setContent('');
        setCategory('कविता');
        setImage('');
        setHashtags('');
        onClose();
        window.location.reload();
      } else {
        const data = await res.json();
        toast.error(data.error || 'पोस्ट करण्यात अयशस्वी');
      }
    } catch (error) {
      console.error('Error creating post:', error);
      toast.error('पोस्ट करण्यात अयशस्वी');
    } finally {
      setSubmitting(false);
    }
  };

  const removeImage = () => {
    setImage('');
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div 
        className="bg-card w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 border-b border-border flex items-center justify-between sticky top-0 bg-card z-10">
          <h2 className="text-xl font-bold font-devanagari">नवीन पोस्ट बनवा</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {!isSignedIn ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground mb-4 font-devanagari">पोस्ट करण्यासाठी कृपया साइन इन करा</p>
              <SignInButton>
                <button className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium font-devanagari">
                  साइन इन
                </button>
              </SignInButton>
            </div>
          ) : (
            <>
              {/* Category Selection */}
              <div>
                <label className="block text-sm font-medium mb-2 font-devanagari">श्रेणी निवडा</label>
                <div className="grid grid-cols-3 gap-3">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCategory(cat.id)}
                      className={`p-3 rounded-lg border transition-all font-devanagari ${
                        category === cat.id
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-border hover:bg-muted'
                      }`}
                    >
                      <span className="text-2xl block mb-1">{cat.icon}</span>
                      <span className="text-sm font-medium">{cat.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Title */}
              <div>
                <label className="block text-sm font-medium mb-2 font-devanagari">शीर्षक</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="तुमच्या पोस्टचे शीर्षक..."
                  className="w-full px-4 py-3 bg-muted text-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary font-devanagari"
                  maxLength={100}
                />
                <p className="text-xs text-muted-foreground mt-1 text-right font-devanagari">
                  {title.length}/100
                </p>
              </div>

              {/* Content */}
              <div>
                <label className="block text-sm font-medium mb-2 font-devanagari">मजकूर</label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="तुमचा मजकूर येथे लिहा..."
                  className="w-full px-4 py-3 bg-muted text-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary resize-none font-devanagari"
                  rows={6}
                  maxLength={5000}
                />
                <p className="text-xs text-muted-foreground mt-1 text-right font-devanagari">
                  {content.length}/5000
                </p>
              </div>

              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium mb-2 font-devanagari">इमेज (पर्यायी)</label>
                <div className="space-y-3">
                  {image ? (
                    <div className="relative rounded-lg overflow-hidden">
                      <img src={image} alt="Uploaded" className="w-full h-48 object-cover" />
                      <button
                        type="button"
                        onClick={removeImage}
                        className="absolute top-2 right-2 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-lg cursor-pointer hover:bg-muted transition-colors">
                      {uploading ? (
                        <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
                      ) : (
                        <>
                          <ImageIcon className="w-8 h-8 text-muted-foreground mb-2" />
                          <span className="text-sm text-muted-foreground font-devanagari">इमेज निवडा किंवा ड्रॉप करा</span>
                        </>
                      )}
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        disabled={uploading}
                      />
                    </label>
                  )}
                </div>
              </div>

              {/* Hashtags */}
              <div>
                <label className="block text-sm font-medium mb-2 font-devanagari">
                  हॅशटॅग्स (अल्पविरामाने वेगळे करा)
                </label>
                <input
                  type="text"
                  value={hashtags}
                  onChange={(e) => setHashtags(e.target.value)}
                  placeholder="#कविता, #मराठी, #साहित्य"
                  className="w-full px-4 py-3 bg-muted text-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary font-devanagari"
                />
                <p className="text-xs text-muted-foreground mt-1 font-devanagari">
                  उदाहरण: कविता, मराठी, साहित्य
                </p>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 px-6 py-3 border border-border rounded-lg font-medium font-devanagari hover:bg-muted transition-colors"
                >
                  रद्द करा
                </button>
                <button
                  type="submit"
                  disabled={submitting || !title.trim() || !content.trim()}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-lg font-medium font-devanagari disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
                >
                  {submitting ? 'लोड...' : 'पोस्ट करा'}
                </button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
}

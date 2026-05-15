'use client';

import { useState, useRef, DragEvent } from 'react';
import { useAuth } from '@/lib/use-auth';
import { SignInButton } from '@/lib/sign-in-button';
import { X, Image as ImageIcon, Loader2, Camera, Sparkles, Hash, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const hashtagSuggestions = ['कविता', 'मराठी', 'साहित्य', 'कथा', 'कला', 'प्रेम', 'निसर्ग', 'जीवन', 'संस्कृती', 'अभिव्यक्ती'];

export function CreatePostModal({ isOpen, onClose }: CreatePostModalProps) {
  const { isSignedIn } = useAuth();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('कविता');
  const [image, setImage] = useState<string>('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [hashtagInput, setHashtagInput] = useState('');
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const categories = [
    { id: 'कविता', name: 'कविता', icon: '✍️', desc: 'कविता, गझल, शायरी' },
    { id: 'कथा', name: 'कथा', icon: '📖', desc: 'लघुकथा, कादंबरी' },
    { id: 'कला', name: 'कला', icon: '🎨', desc: 'चित्र, शिल्प, डिझाइन' },
  ];

  if (!isOpen) return null;

  const processFile = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      toast.error('कृपया फक्त इमेज फाईल निवडा');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast.error('इमेज 10MB पेक्षा कमी असावी');
      return;
    }

    setImageFile(file);
    const reader = new FileReader();
    reader.onload = (e) => setImage(e.target?.result as string);
    reader.readAsDataURL(file);

    try {
      setUploading(true);
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      if (res.ok) {
        const data = await res.json();
        setImage(data.url);
        toast.success('इमेज अपलोड झाली!');
      }
    } catch {
      toast.error('इमेज अपलोड करण्यात अयशस्वी');
    } finally {
      setUploading(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => setDragOver(false);

  const addHashtag = (tag: string) => {
    const clean = tag.replace(/^#/, '').trim();
    if (clean && !hashtags.includes(clean)) {
      setHashtags([...hashtags, clean]);
    }
    setHashtagInput('');
  };

  const removeHashtag = (tag: string) => {
    setHashtags(hashtags.filter(t => t !== tag));
  };

  const handleHashtagKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      if (hashtagInput.trim()) addHashtag(hashtagInput);
    }
    if (e.key === 'Backspace' && !hashtagInput && hashtags.length) {
      removeHashtag(hashtags[hashtags.length - 1]);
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

      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          content,
          category,
          image: image || undefined,
          hashtags,
        }),
      });

      if (res.ok) {
        toast.success('पोस्ट यशस्वीरीत्या प्रकाशित झाली!', { icon: '🎉' });
        setTitle('');
        setContent('');
        setCategory('कविता');
        setImage('');
        setImageFile(null);
        setHashtags([]);
        onClose();
        window.location.reload();
      } else {
        const data = await res.json();
        toast.error(data.error || 'पोस्ट करण्यात अयशस्वी');
      }
    } catch {
      toast.error('पोस्ट करण्यात अयशस्वी');
    } finally {
      setSubmitting(false);
    }
  };

  const removeImage = () => {
    setImage('');
    setImageFile(null);
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-card w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-border flex items-center justify-between sticky top-0 bg-card z-10 rounded-t-2xl">
          <h2 className="text-xl font-bold font-devanagari gradient-text">नवीन पोस्ट बनवा</h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowPreview(!showPreview)}
              className="p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
              title={showPreview ? 'एडिट मोड' : 'प्रीव्ह्यू'}
            >
              {showPreview ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {!isSignedIn ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <p className="text-muted-foreground mb-4 text-lg font-devanagari">पोस्ट करण्यासाठी कृपया साइन इन करा</p>
              <SignInButton className="px-8 py-3 bg-gradient-to-r from-primary to-primary/90 text-primary-foreground rounded-xl font-medium font-devanagari hover:shadow-lg transition-all">
                साइन इन
              </SignInButton>
            </div>
          ) : showPreview ? (
            <div className="space-y-4">
              <div className="bg-muted/30 rounded-xl p-6 border border-border/50">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold font-devanagari mb-4 ${
                  category === 'कविता' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300' :
                  category === 'कथा' ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' :
                  'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300'
                }`}>{category}</span>
                <h3 className="text-2xl font-bold text-foreground font-devanagari mb-3">{title || 'शीर्षक'}</h3>
                <p className="text-foreground/80 whitespace-pre-wrap font-devanagari leading-relaxed">{content || 'मजकूर येथे दिसेल...'}</p>
                {image && (
                  <div className="mt-4 rounded-xl overflow-hidden">
                    <img src={image} alt="" className="w-full h-48 object-cover rounded-xl" />
                  </div>
                )}
                {hashtags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {hashtags.map(tag => (
                      <span key={tag} className="text-primary text-sm font-devanagari">#{tag}</span>
                    ))}
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => setShowPreview(false)}
                className="w-full py-3 rounded-xl bg-muted text-foreground font-medium font-devanagari hover:bg-muted/80 transition-colors"
              >
                एडिट करा
              </button>
            </div>
          ) : (
            <>
              <div>
                <label className="block text-sm font-medium mb-3 text-foreground font-devanagari">श्रेणी निवडा</label>
                <div className="grid grid-cols-3 gap-3">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCategory(cat.id)}
                      className={`p-4 rounded-xl border-2 transition-all font-devanagari text-center ${
                        category === cat.id
                          ? 'border-primary bg-primary/10 text-primary shadow-sm'
                          : 'border-border hover:border-primary/30 hover:bg-muted/50 text-muted-foreground'
                      }`}
                    >
                      <span className="text-3xl block mb-1">{cat.icon}</span>
                      <span className="text-sm font-bold block">{cat.name}</span>
                      <span className="text-xs text-muted-foreground mt-1 block">{cat.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-foreground font-devanagari">शीर्षक</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="तुमच्या पोस्टचे शीर्षक..."
                  className="w-full px-4 py-3.5 bg-muted/50 text-foreground rounded-xl border border-border/50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all font-devanagari"
                  maxLength={100}
                />
                <div className="flex items-center justify-end mt-1.5">
                  <div className={`text-xs font-medium ${title.length > 80 ? 'text-amber-500' : 'text-muted-foreground'}`}>
                    {title.length}/100
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-foreground font-devanagari">मजकूर</label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="तुमचा मजकूर येथे लिहा..."
                  className="w-full px-4 py-3.5 bg-muted/50 text-foreground rounded-xl border border-border/50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none font-devanagari min-h-[160px]"
                  rows={8}
                  maxLength={5000}
                />
                <div className="flex items-center justify-end mt-1.5">
                  <div className={`text-xs font-medium ${content.length > 4000 ? 'text-amber-500' : 'text-muted-foreground'}`}>
                    {content.length}/5000
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-foreground font-devanagari">इमेज (पर्यायी)</label>
                {image ? (
                  <div className="relative rounded-xl overflow-hidden group">
                    <img src={image} alt="Uploaded" className="w-full h-56 object-cover" />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
                    <button
                      type="button"
                      onClick={removeImage}
                      className="absolute top-3 right-3 p-2 bg-black/60 text-white rounded-full hover:bg-black/80 transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    className={`relative flex flex-col items-center justify-center w-full h-40 border-2 border-dashed rounded-xl cursor-pointer transition-all ${
                      dragOver
                        ? 'border-primary bg-primary/5 scale-[1.02]'
                        : 'border-border hover:border-primary/50 hover:bg-muted/30'
                    }`}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    {uploading ? (
                      <div className="flex flex-col items-center gap-3">
                        <Loader2 className="w-10 h-10 animate-spin text-primary" />
                        <span className="text-sm text-muted-foreground font-devanagari">अपलोड होत आहे...</span>
                      </div>
                    ) : (
                      <>
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-3">
                          <ImageIcon className="w-6 h-6 text-primary" />
                        </div>
                        <span className="text-sm text-muted-foreground font-devanagari mb-1">इमेज निवडा किंवा ड्रॅग करा</span>
                        <span className="text-xs text-muted-foreground/60 font-devanagari">JPG, PNG, WEBP (10MB पर्यंत)</span>
                        <div className="flex gap-2 mt-3">
                          <button
                            type="button"
                            onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}
                            className="px-4 py-1.5 rounded-lg bg-muted text-xs text-foreground hover:bg-muted/80 transition-colors font-devanagari"
                          >
                            गॅलरी
                          </button>
                          <button
                            type="button"
                            onClick={(e) => { e.stopPropagation(); cameraInputRef.current?.click(); }}
                            className="px-4 py-1.5 rounded-lg bg-muted text-xs text-foreground hover:bg-muted/80 transition-colors font-devanagari flex items-center gap-1"
                          >
                            <Camera className="w-3 h-3" />
                            कॅमेरा
                          </button>
                        </div>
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
                    <input
                      ref={cameraInputRef}
                      type="file"
                      accept="image/*"
                      capture="environment"
                      onChange={handleImageUpload}
                      className="hidden"
                      disabled={uploading}
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-foreground font-devanagari">हॅशटॅग्स</label>
                <div className="flex flex-wrap gap-2 mb-3">
                  {hashtags.map(tag => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-devanagari"
                    >
                      #{tag}
                      <button type="button" onClick={() => removeHashtag(tag)} className="hover:text-destructive ml-0.5">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="relative">
                  <Hash className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    value={hashtagInput}
                    onChange={(e) => setHashtagInput(e.target.value)}
                    onKeyDown={handleHashtagKeyDown}
                    placeholder="हॅशटॅग टाइप करा व एंटर दाबा..."
                    className="w-full pl-11 pr-4 py-3 bg-muted/50 text-foreground rounded-xl border border-border/50 focus:outline-none focus:ring-2 focus:ring-primary/50 font-devanagari"
                  />
                </div>
                {hashtagInput && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {hashtagSuggestions
                      .filter(s => s.includes(hashtagInput.replace(/^#/, '').toLowerCase()) && !hashtags.includes(s))
                      .slice(0, 5)
                      .map(s => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => addHashtag(s)}
                          className="px-3 py-1 rounded-full bg-muted text-xs text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors font-devanagari"
                        >
                          #{s}
                        </button>
                      ))}
                  </div>
                )}
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 px-6 py-3.5 border-2 border-border rounded-xl font-medium font-devanagari hover:bg-muted transition-colors text-foreground"
                >
                  रद्द करा
                </button>
                <button
                  type="submit"
                  disabled={submitting || !title.trim() || !content.trim()}
                  className="flex-1 px-6 py-3.5 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-xl font-medium font-devanagari disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-primary/25 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <><Loader2 className="w-5 h-5 animate-spin" /> लोड होत आहे...</>
                  ) : (
                    <><Sparkles className="w-5 h-5" /> पोस्ट करा</>
                  )}
                </button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
}

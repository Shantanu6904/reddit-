'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { DEMO_MODE, DEMO_USER } from '@/lib/demo-config';
import { toast } from 'sonner';
import { Mail, Lock, Eye, EyeOff, Sparkles, ArrowLeft } from 'lucide-react';

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleDemoLogin = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      localStorage.setItem('demo_user', JSON.stringify(DEMO_USER));
      toast.success('स्वागत आहे! 🎉');
      router.push('/');
      router.refresh();
    } catch (error) {
      toast.error('लॉगिन अयशस्वी');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (DEMO_MODE) {
      handleDemoLogin();
      return;
    }

    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('साइन इन successful!');
      router.push('/');
    } catch (error) {
      toast.error('साइन इन अयशस्वी');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-secondary/5 p-4">
      <div className="w-full max-w-md">
        {/* Back to Home */}
        <Link 
          href="/"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors font-devanagari"
        >
          <ArrowLeft className="w-4 h-4" />
          मुख्य पान
        </Link>

        {/* Sign In Card */}
        <div className="bg-card border border-border rounded-2xl shadow-xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-foreground font-devanagari mb-2">
              MarathiVerse मध्ये स्वागत आहे
            </h1>
            <p className="text-muted-foreground font-devanagari">
              तुमच्या खात्यात प्रवेश करा
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2 font-devanagari">
                ईमेल
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full pl-12 pr-4 py-3 bg-muted/50 text-foreground rounded-xl border border-border/50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all font-devanagari"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2 font-devanagari">
                पासवर्ड
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-3 bg-muted/50 text-foreground rounded-xl border border-border/50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all font-devanagari"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Forgot Password */}
            <div className="text-right">
              <Link href="/forgot-password" className="text-sm text-primary hover:text-primary/80 font-devanagari">
                पासवर्ड वि�िसरलात?
              </Link>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-primary to-primary/90 text-primary-foreground font-semibold font-devanagari hover:shadow-lg hover:shadow-primary/25 transition-all disabled:opacity-50 active:scale-[0.98]"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  लोड होत आहे...
                </span>
              ) : (
                'साइन इन करा'
              )}
            </button>
          </form>

          {/* Demo Mode Button */}
          {DEMO_MODE && (
            <div className="mt-6 pt-6 border-t border-border">
              <button
                onClick={handleDemoLogin}
                disabled={isLoading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-secondary to-secondary/90 text-secondary-foreground font-semibold font-devanagari hover:shadow-lg hover:shadow-secondary/25 transition-all disabled:opacity-50 active:scale-[0.98]"
              >
                🔥 डेमो मोड मध्ये प्रवेश करा
              </button>
              <p className="text-center text-xs text-muted-foreground mt-3 font-devanagari">
                डेमो मोडमध्ये कोणतीही माहिती आवश्यक नाही
              </p>
            </div>
          )}

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground font-devanagari">किंवा</span>
            </div>
          </div>

          {/* Sign Up Link */}
          <p className="text-center text-muted-foreground font-devanagari">
            खाते नाही?{' '}
            <Link href="/sign-up" className="text-primary hover:text-primary/80 font-semibold">
              साइन अप करा
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

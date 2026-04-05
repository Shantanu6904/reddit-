'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/use-auth';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { Bell, Menu, X, Search, Moon, Sun, Plus, Sparkles, Home, User, Bookmark, Settings } from 'lucide-react';
import { NotificationsDropdown } from './notifications-dropdown';
import { UserButton } from '@/lib/user-button';
import { SignInButton } from '@/lib/sign-in-button';

interface NavbarProps {
  onCreateClick?: () => void;
}

export function Navbar({ onCreateClick }: NavbarProps) {
  const { isSignedIn } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [hasNotifications, setHasNotifications] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mounted, setMounted] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isSignedIn) {
      fetchNotifications();
    }
  }, [isSignedIn]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await fetch('/api/notifications');
      if (res.ok) {
        const data = await res.json();
        setHasNotifications(data.unreadCount > 0);
      }
    } catch (error) {
      console.error('Error fetching notifications:', error);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  const navLinks = [
    { href: '/', icon: Home, label: 'होम' },
    { href: '/explore', icon: Sparkles, label: 'एक्सप्लोर' },
    { href: '/bookmarks', icon: Bookmark, label: 'बुकमार्क्स' },
    { href: '/profile', icon: User, label: 'प्रोफाइल' },
    { href: '/settings', icon: Settings, label: 'सेटिंग्ज' },
  ];

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-background/95 backdrop-blur-lg shadow-lg border-b border-border/50' 
        : 'bg-background border-b border-border'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary via-primary/90 to-secondary flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                <span className="text-xl">🌟</span>
              </div>
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-xl blur opacity-30 group-hover:opacity-50 transition-opacity" />
            </div>
            <div className="hidden sm:block">
              <span className="text-xl font-bold gradient-text font-devanagari">
                MarathiVerse
              </span>
            </div>
          </Link>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 mx-8 max-w-md">
            <div className="relative w-full group">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5 transition-colors group-focus-within:text-primary" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="कविता, कथा, लेखक शोधा..."
                className="w-full pl-12 pr-4 py-2.5 bg-muted/50 hover:bg-muted text-foreground rounded-full border border-border/50 hover:border-primary/30 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:bg-background transition-all text-sm font-devanagari"
              />
            </div>
          </form>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-3">
            {/* Create Post Button */}
            <button
              onClick={onCreateClick}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary to-primary/90 text-primary-foreground hover:shadow-lg hover:shadow-primary/25 hover:scale-105 transition-all text-sm font-semibold font-devanagari active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>नवीन पोस्ट</span>
            </button>

            {/* Notifications */}
            {isSignedIn && (
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-2.5 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Bell className="w-5 h-5" />
                  {hasNotifications && (
                    <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-gradient-to-r from-red-500 to-pink-500 rounded-full animate-pulse" />
                  )}
                </button>
                {showNotifications && (
                  <NotificationsDropdown onClose={() => setShowNotifications(false)} />
                )}
              </div>
            )}

            {/* Theme Toggle */}
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2.5 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-all"
              aria-label="Toggle theme"
              suppressHydrationWarning
            >
              {mounted ? (
                theme === 'dark' ? (
                  <Sun className="w-5 h-5 transition-transform hover:rotate-45" />
                ) : (
                  <Moon className="w-5 h-5 transition-transform hover:-rotate-12" />
                )
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>

            {/* User Profile */}
            {isSignedIn ? (
              <UserButton
                appearance={{
                  elements: {
                    avatarBox: 'w-10 h-10 ring-2 ring-primary/20',
                  },
                }}
              />
            ) : (
              <SignInButton>
                <button className="px-5 py-2.5 rounded-full bg-gradient-to-r from-secondary to-secondary/90 text-secondary-foreground hover:shadow-lg hover:shadow-secondary/25 hover:scale-105 transition-all text-sm font-semibold font-devanagari active:scale-95">
                  साइन इन
                </button>
              </SignInButton>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-xl hover:bg-muted text-foreground transition-all"
            >
              {isOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-screen pb-6' : 'max-h-0'
        }`}>
          {/* Mobile Search */}
          <form onSubmit={handleSearch} className="mt-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="कविता, कथा, लेखक शोधा..."
                className="w-full pl-12 pr-4 py-3 bg-muted text-foreground rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm font-devanagari"
              />
            </div>
          </form>

          {/* Navigation Links */}
          <div className="mt-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-muted transition-colors group"
              >
                <link.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                <span className="font-medium font-devanagari">{link.label}</span>
              </Link>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="mt-6 flex gap-3">
            <button
              onClick={onCreateClick}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-primary to-primary/90 text-primary-foreground hover:shadow-lg transition-all font-semibold font-devanagari"
            >
              <Plus className="w-5 h-5" />
              <span>नवीन पोस्ट</span>
            </button>
            
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-3 rounded-xl bg-muted hover:bg-muted/80 transition-colors"
              suppressHydrationWarning
            >
              {mounted ? (
                theme === 'dark' ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>
          </div>

          {/* User Section */}
          {isSignedIn ? (
            <div className="mt-6 pt-6 border-t border-border">
              <UserButton />
            </div>
          ) : (
            <div className="mt-6 pt-6 border-t border-border">
              <SignInButton>
                <button className="w-full px-4 py-3 rounded-xl bg-gradient-to-r from-secondary to-secondary/90 text-secondary-foreground hover:shadow-lg transition-all text-center font-semibold font-devanagari">
                  साइन इन
                </button>
              </SignInButton>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

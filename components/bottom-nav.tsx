'use client';

import { useState } from 'react';
import { Home, Search, PlusCircle, Bell, User, Sparkles, BookOpen, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface BottomNavProps {
  onCreateClick?: () => void;
  hasNotifications?: boolean;
}

export function BottomNav({ onCreateClick, hasNotifications }: BottomNavProps) {
  const pathname = usePathname();

  const navItems = [
    {
      href: '/',
      icon: Home,
      activeIcon: Home,
      label: 'होम',
      isActive: pathname === '/',
    },
    {
      href: '/explore',
      icon: Search,
      activeIcon: Sparkles,
      label: 'एक्सप्लोर',
      isActive: pathname === '/explore',
    },
    {
      icon: PlusCircle,
      activeIcon: PlusCircle,
      label: 'पोस्ट',
      isButton: true,
    },
    {
      href: '/messages',
      icon: MessageSquare,
      activeIcon: MessageSquare,
      label: 'संदेश',
      isActive: pathname === '/messages' || pathname.startsWith('/messages/'),
    },
    {
      href: '/notifications',
      icon: Bell,
      activeIcon: Bell,
      label: 'सूचना',
      isActive: pathname === '/notifications',
      hasBadge: hasNotifications,
    },
    {
      href: '/profile',
      icon: User,
      activeIcon: BookOpen,
      label: 'प्रोफाइल',
      isActive: pathname === '/profile',
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-lg border-t border-border safe-area-bottom lg:hidden">
      {/* Gradient border top */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="flex items-center justify-around h-[72px] px-2">
        {navItems.map((item, index) => {
          if (item.isButton) {
            return (
              <button
                key={index}
                onClick={onCreateClick}
                className="relative flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-secondary text-primary-foreground shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all active:scale-90 touch-manipulation group"
              >
                <item.icon className="w-7 h-7 group-hover:scale-110 transition-transform" />
                {/* Glow effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary to-secondary blur-lg opacity-30 group-hover:opacity-50 transition-opacity -z-10" />
              </button>
            );
          }

          const Icon = item.isActive ? item.activeIcon : item.icon;

          return (
            <Link
              key={item.href}
              href={item.href || '/'}
              className={`flex flex-col items-center justify-center w-16 h-16 rounded-2xl transition-all touch-manipulation ${
                item.isActive
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <div className="relative">
                <Icon className={`w-6 h-6 transition-all ${item.isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                {item.hasBadge && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-gradient-to-r from-red-500 to-pink-500 rounded-full animate-pulse" />
                )}
              </div>
              <span className={`text-[11px] mt-1 font-medium font-devanagari transition-all ${
                item.isActive ? 'text-primary font-semibold' : ''
              }`}>
                {item.label}
              </span>
              {item.isActive && (
                <div className="absolute -bottom-1 w-1 h-1 bg-primary rounded-full" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

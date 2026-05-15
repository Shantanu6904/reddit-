'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/use-auth';
import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { BottomNav } from '@/components/bottom-nav';
import { useTheme } from 'next-themes';
import { toast } from 'sonner';
import {
  ChevronRight, Moon, Sun, Bell, Shield, Globe, Palette, User, Smartphone,
  Info, LogOut, Trash2, Download, Languages, Eye, EyeOff, Sparkles, ArrowLeft,
  Mail, Settings
} from 'lucide-react';

interface SettingSection {
  title: string;
  items: SettingItem[];
}

interface SettingItem {
  icon: any;
  label: string;
  description: string;
  type: 'toggle' | 'link' | 'select' | 'button';
  value?: boolean | string;
  options?: { label: string; value: string }[];
  action?: () => void;
  href?: string;
  danger?: boolean;
}

export default function SettingsPage() {
  const { isSignedIn, user, signOut } = useAuth();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(true);

  const [settings, setSettings] = useState({
    pushNotifications: true,
    emailNotifications: true,
    soundEnabled: true,
    marathiFont: true,
    autoPlay: false,
    saveHistory: true,
    privateProfile: false,
    showOnlineStatus: true,
  });

  const handleToggle = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
    toast.success('सेटिंग अपडेट केली!', { icon: '⚙️' });
  };

  const handleSignOut = async () => {
    await signOut();
    toast.success('साइन आउट!');
    window.location.href = '/';
  };

  const handleDeleteAccount = () => {
    toast.error('हे फीचर अजून उपलब्ध नाही');
  };

  const settingSections: SettingSection[] = [
    {
      title: 'देखावा',
      items: [
        {
          icon: theme === 'dark' ? Moon : Sun,
          label: 'थीम',
          description: 'डार्क किंवा लाइट मोड निवडा',
          type: 'toggle',
          value: theme === 'dark',
          action: () => setTheme(theme === 'dark' ? 'light' : 'dark'),
        },
        {
          icon: Palette,
          label: 'रंग योजना',
          description: 'केसरी-हिरवी (मराठीवर्स)',
          type: 'link',
          href: '#',
        },
        {
          icon: Languages,
          label: 'मराठी फॉन्ट',
          description: 'मराठी भाषेसाठी ऑप्टिमाइझ',
          type: 'toggle',
          value: settings.marathiFont,
          action: () => handleToggle('marathiFont'),
        },
      ],
    },
    {
      title: 'सूचना',
      items: [
        {
          icon: Bell,
          label: 'पुश नोटिफिकेशन',
          description: 'नवीन पोस्ट, लाईक्स, कमेंट्स',
          type: 'toggle',
          value: settings.pushNotifications,
          action: () => handleToggle('pushNotifications'),
        },
        {
          icon: Mail,
          label: 'ईमेल नोटिफिकेशन',
          description: 'महत्त्वाच्या अपडेट्ससाठी',
          type: 'toggle',
          value: settings.emailNotifications,
          action: () => handleToggle('emailNotifications'),
        },
        {
          icon: Smartphone,
          label: 'साउंड',
          description: 'नोटिफिकेशन आवाज',
          type: 'toggle',
          value: settings.soundEnabled,
          action: () => handleToggle('soundEnabled'),
        },
      ],
    },
    {
      title: 'गोपनीयता',
      items: [
        {
          icon: Shield,
          label: 'प्रोफाइल प्रायव्हेट',
          description: 'फक्त फॉलोवर्सना पोस्ट दिसतील',
          type: 'toggle',
          value: settings.privateProfile,
          action: () => handleToggle('privateProfile'),
        },
        {
          icon: Eye,
          label: 'ऑनलाइन स्टेटस',
          description: 'इतरांना तुमचे ऑनलाइन स्टेटस दिसेल',
          type: 'toggle',
          value: settings.showOnlineStatus,
          action: () => handleToggle('showOnlineStatus'),
        },
        {
          icon: Globe,
          label: 'हिस्ट्री सेव्ह करा',
          description: 'पाहिलेल्या पोस्टचा इतिहास',
          type: 'toggle',
          value: settings.saveHistory,
          action: () => handleToggle('saveHistory'),
        },
      ],
    },
    {
      title: 'खाते',
      items: [
        {
          icon: User,
          label: 'प्रोफाइल',
          description: 'वैयक्तिक माहिती संपादित करा',
          type: 'link',
          href: '/profile',
        },
        {
          icon: Download,
          label: 'डेटा डाउनलोड',
          description: 'तुमचा डेटा डाउनलोड करा',
          type: 'link',
          href: '#',
        },
        {
          icon: Trash2,
          label: 'खाते हटवा',
          description: 'खाते कायमचे हटवा',
          type: 'button',
          danger: true,
          action: handleDeleteAccount,
        },
      ],
    },
  ];

  if (!isSignedIn) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar onCreateClick={() => {}} />
        <main className="flex-1 flex items-center justify-center px-4">
          <div className="text-center max-w-md">
            <Settings className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-4 font-devanagari">सेटिंग्ज पाहण्यासाठी साइन इन करा</h1>
            <Link
              href="/sign-in"
              className="px-8 py-3 bg-gradient-to-r from-primary to-primary/90 text-primary-foreground rounded-xl font-medium font-devanagari hover:shadow-lg transition-all inline-block"
            >
              साइन इन
            </Link>
          </div>
        </main>
        <BottomNav onCreateClick={() => {}} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Navbar onCreateClick={() => {}} />

      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 lg:pb-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold gradient-text font-devanagari mb-2">सेटिंग्ज</h1>
          <p className="text-muted-foreground font-devanagari">तुमचे अनुभव कस्टमाइझ करा</p>
        </div>

        <div className="space-y-8">
          {settingSections.map((section) => (
            <div key={section.title}>
              <h2 className="text-lg font-bold text-foreground font-devanagari mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                {section.title}
              </h2>

              <div className="bg-card border border-border rounded-2xl overflow-hidden divide-y divide-border">
                {section.items.map((item) => (
                  <div key={item.label}>
                    {item.type === 'toggle' ? (
                      <div className="flex items-center justify-between p-4 hover:bg-muted/30 transition-colors">
                        <div className="flex items-start gap-3 flex-1">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center flex-shrink-0">
                            <item.icon className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-semibold text-foreground font-devanagari">{item.label}</p>
                            <p className="text-sm text-muted-foreground font-devanagari">{item.description}</p>
                          </div>
                        </div>
                        <button
                          onClick={item.action}
                          className={`relative w-12 h-6 rounded-full transition-colors ${
                            item.value ? 'bg-primary' : 'bg-muted'
                          }`}
                        >
                          <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                            item.value ? 'translate-x-6' : 'translate-x-0.5'
                          }`} />
                        </button>
                      </div>
                    ) : item.type === 'link' ? (
                      <Link
                        href={item.href || '#'}
                        className="flex items-center justify-between p-4 hover:bg-muted/30 transition-colors"
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center flex-shrink-0">
                            <item.icon className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-semibold text-foreground font-devanagari">{item.label}</p>
                            <p className="text-sm text-muted-foreground font-devanagari">{item.description}</p>
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-muted-foreground" />
                      </Link>
                    ) : (
                      <button
                        onClick={item.action}
                        className={`flex items-center justify-between w-full p-4 hover:bg-muted/30 transition-colors ${
                          item.danger ? 'text-destructive' : ''
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                            item.danger
                              ? 'bg-destructive/10'
                              : 'bg-gradient-to-br from-primary/20 to-secondary/20'
                          }`}>
                            <item.icon className={`w-5 h-5 ${item.danger ? 'text-destructive' : 'text-primary'}`} />
                          </div>
                          <div className="text-left">
                            <p className={`font-semibold font-devanagari ${item.danger ? 'text-destructive' : 'text-foreground'}`}>
                              {item.label}
                            </p>
                            <p className="text-sm text-muted-foreground font-devanagari">{item.description}</p>
                          </div>
                        </div>
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Sign Out & Info */}
        <div className="mt-8 space-y-4">
          <button
            onClick={handleSignOut}
            className="w-full py-4 rounded-2xl border border-border hover:bg-muted/50 transition-colors flex items-center justify-center gap-2 text-muted-foreground hover:text-destructive font-devanagari"
          >
            <LogOut className="w-5 h-5" />
            साइन आउट
          </button>

          <div className="text-center">
            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground font-devanagari">
              <Info className="w-3 h-3" />
              अभिव्यक्ती v1.0.0
              <span className="w-1 h-1 rounded-full bg-muted-foreground" />
              डेमो मोड
            </div>
          </div>
        </div>
      </main>

      <BottomNav onCreateClick={() => {}} />
    </div>
  );
}

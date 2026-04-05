'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/use-auth';
import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { BottomNav } from '@/components/bottom-nav';
import { mockUsers } from '@/lib/mockData';
import { Bell, Heart, MessageCircle, UserPlus, AtSign, Check, Trash2, Settings, Sparkles, Eye, Bookmark } from 'lucide-react';
import { toast } from 'sonner';

interface Notification {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'mention' | 'bookmark';
  actor: {
    id: string;
    name: string;
    handle: string;
    avatar: string;
  };
  content?: string;
  postId?: string;
  postTitle?: string;
  time: string;
  read: boolean;
}

export default function NotificationsPage() {
  const { isSignedIn } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [activeFilter, setActiveFilter] = useState<'all' | 'likes' | 'comments' | 'follows'>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Generate mock notifications
    const mockNotifications: Notification[] = [
      {
        id: '1',
        type: 'like',
        actor: mockUsers[0],
        postTitle: 'साकरे राज्य',
        time: '2 मिनिटांपूर्वी',
        read: false,
      },
      {
        id: '2',
        type: 'comment',
        actor: mockUsers[1],
        content: 'खूप सुंदर कविता आहे! 👍',
        postTitle: 'साकरे राज्य',
        time: '15 मिनिटांपूर्वी',
        read: false,
      },
      {
        id: '3',
        type: 'follow',
        actor: mockUsers[2],
        time: '1 तासापूर्वी',
        read: true,
      },
      {
        id: '4',
        type: 'like',
        actor: mockUsers[3],
        postTitle: 'मायेचे शब्द',
        time: '2 तासांपूर्वी',
        read: true,
      },
      {
        id: '5',
        type: 'mention',
        actor: mockUsers[4],
        content: '@anjalipoet ने तुम्हाला टैग केले',
        postTitle: 'पावसाचे स्वर',
        time: '3 तासांपूर्वी',
        read: true,
      },
      {
        id: '6',
        type: 'bookmark',
        actor: mockUsers[0],
        postTitle: 'आधुनिक पेंटिंग',
        time: 'काल',
        read: true,
      },
      {
        id: '7',
        type: 'comment',
        actor: mockUsers[5],
        content: 'अप्रतिम! 👏',
        postTitle: 'मुंबईची वेळ',
        time: '2 दिवसांपूर्वी',
        read: true,
      },
    ];
    setNotifications(mockNotifications);
    setLoading(false);
  }, []);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'like':
        return <Heart className="w-4 h-4 text-red-500" />;
      case 'comment':
        return <MessageCircle className="w-4 h-4 text-blue-500" />;
      case 'follow':
        return <UserPlus className="w-4 h-4 text-green-500" />;
      case 'mention':
        return <AtSign className="w-4 h-4 text-purple-500" />;
      case 'bookmark':
        return <Bookmark className="w-4 h-4 text-yellow-500" />;
      default:
        return <Bell className="w-4 h-4" />;
    }
  };

  const getNotificationText = (notification: Notification) => {
    switch (notification.type) {
      case 'like':
        return `ने तुमच्या पोस्टला पसंत केले "${notification.postTitle}"`;
      case 'comment':
        return `ने टिप्पणी केली: "${notification.content?.slice(0, 30)}..."`;
      case 'follow':
        return `ने तुम्हाला फॉलो केले`;
      case 'mention':
        return notification.content || `ने तुम्हाला mention केले`;
      case 'bookmark':
        return `ने "${notification.postTitle}" बुकमार्क केले`;
      default:
        return 'ने notification पाठवले';
    }
  };

  const filteredNotifications = notifications.filter(n => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'likes') return n.type === 'like' || n.type === 'bookmark';
    if (activeFilter === 'comments') return n.type === 'comment' || n.type === 'mention';
    if (activeFilter === 'follows') return n.type === 'follow';
    return true;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
    toast.success('सर्व notification वाचले!');
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
    toast.success('Notification हटवले');
  };

  if (!isSignedIn) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar onCreateClick={() => {}} />
        <main className="flex-1 flex items-center justify-center px-4">
          <div className="text-center max-w-md">
            <Bell className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-4 font-devanagari">साइन इन करा</h1>
            <p className="text-muted-foreground font-devanagari">
              notifications पाहण्यासाठी साइन इन करा
            </p>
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
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold gradient-text font-devanagari">
              सूचना
            </h1>
            {unreadCount > 0 && (
              <p className="text-sm text-muted-foreground font-devanagari">
                {unreadCount} नवीन सूचना
              </p>
            )}
          </div>
          <div className="flex gap-2">
            <button
              onClick={markAllAsRead}
              className="p-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
              title="सर्व वाचले"
            >
              <Check className="w-5 h-5" />
            </button>
            <button
              className="p-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
              title="सेटिंग्स"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto hide-scrollbar mb-6 pb-2">
          {[
            { id: 'all', label: 'सर्व', count: notifications.length },
            { id: 'likes', label: '❤️ पसंद', count: notifications.filter(n => n.type === 'like' || n.type === 'bookmark').length },
            { id: 'comments', label: '💬 टिप्पणी', count: notifications.filter(n => n.type === 'comment' || n.type === 'mention').length },
            { id: 'follows', label: '👥 फॉलो', count: notifications.filter(n => n.type === 'follow').length },
          ].map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                activeFilter === filter.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:text-foreground'
              }`}
            >
              <span className="font-devanagari">{filter.label}</span>
              <span className="text-xs bg-background/20 px-2 py-0.5 rounded-full">{filter.count}</span>
            </button>
          ))}
        </div>

        {/* Notifications List */}
        <div className="space-y-2">
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                className={`flex items-start gap-4 p-4 rounded-xl transition-all cursor-pointer hover:shadow-md ${
                  notification.read 
                    ? 'bg-card border border-border' 
                    : 'bg-primary/5 border border-primary/20'
                }`}
              >
                {/* Actor Avatar */}
                <Link href={`/profile`} className="relative flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary p-0.5">
                    <img
                      src={notification.actor.avatar}
                      alt={notification.actor.name}
                      className="rounded-full object-cover w-full h-full"
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 bg-background rounded-full p-1">
                    {getNotificationIcon(notification.type)}
                  </div>
                </Link>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground font-devanagari">
                    <span className="font-semibold">{notification.actor.name}</span>
                    {' '}
                    {getNotificationText(notification)}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1 font-devanagari">
                    {notification.time}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  {!notification.read && (
                    <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                  )}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      deleteNotification(notification.id);
                    }}
                    className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-16">
              <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                <Bell className="w-10 h-10 text-primary" />
              </div>
              <p className="text-muted-foreground font-devanagari mb-2">
                कोणते सूचना नाहीत
              </p>
              <p className="text-sm text-muted-foreground font-devanagari">
                नवीन सूचना येतील तेव्हा तुम्हाला कळेल
              </p>
            </div>
          )}
        </div>
      </main>

      <BottomNav onCreateClick={() => {}} />
    </div>
  );
}

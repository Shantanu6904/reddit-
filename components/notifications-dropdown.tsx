'use client';

import { useState, useEffect } from 'react';
import { X, Heart, MessageCircle, UserPlus } from 'lucide-react';
import Link from 'next/link';

interface Notification {
  id: string;
  type: string;
  read: boolean;
  createdAt: string;
  actor: {
    id: string;
    name: string;
    handle: string;
    avatar: string;
  };
  post?: {
    id: string;
    title: string;
  };
}

interface NotificationsDropdownProps {
  onClose: () => void;
}

export function NotificationsDropdown({ onClose }: NotificationsDropdownProps) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await fetch('/api/notifications');
      if (res.ok) {
        const data = await res.json();
        setNotifications(data.notifications);
      }
    } catch (error) {
      console.error('Error fetching notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'like':
        return <Heart className="w-4 h-4 text-red-500" fill="currentColor" />;
      case 'comment':
        return <MessageCircle className="w-4 h-4 text-blue-500" />;
      case 'follow':
        return <UserPlus className="w-4 h-4 text-green-500" />;
      default:
        return <Bell className="w-4 h-4" />;
    }
  };

  const getNotificationText = (notification: Notification) => {
    switch (notification.type) {
      case 'like':
        return (
          <span className="font-devanagari">
            <strong>{notification.actor.name}</strong> यांनी तुमच्या पोस्टला पसंत केले
          </span>
        );
      case 'comment':
        return (
          <span className="font-devanagari">
            <strong>{notification.actor.name}</strong> यांनी तुमच्या पोस्टवर टिप्पणी केली
          </span>
        );
      case 'follow':
        return (
          <span className="font-devanagari">
            <strong>{notification.actor.name}</strong> यांनी तुम्हाला फॉलो केले
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-card border border-border rounded-lg shadow-lg z-50 max-h-[80vh] overflow-hidden flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between">
        <h3 className="font-semibold font-devanagari">सूचना</h3>
        <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Notifications List */}
      <div className="overflow-y-auto flex-1">
        {loading ? (
          <div className="p-8 text-center text-muted-foreground font-devanagari">लोड होत आहे...</div>
        ) : notifications.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground font-devanagari">कोणत्याही सूचना नाहीत</div>
        ) : (
          notifications.map((notification) => (
            <div
              key={notification.id}
              className={`p-4 border-b border-border hover:bg-muted transition-colors ${
                !notification.read ? 'bg-muted/50' : ''
              }`}
            >
              <div className="flex gap-3">
                <img
                  src={notification.actor.avatar}
                  alt={notification.actor.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    {getNotificationIcon(notification.type)}
                    <span className="text-sm text-muted-foreground font-devanagari">
                      {new Date(notification.createdAt).toLocaleDateString('mr-IN')}
                    </span>
                  </div>
                  <p className="text-sm text-foreground">{getNotificationText(notification)}</p>
                  {notification.post && (
                    <Link
                      href={`/post/${notification.post.id}`}
                      className="text-xs text-primary hover:underline mt-1 block font-devanagari"
                    >
                      {notification.post.title}
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function Bell({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
    </svg>
  );
}

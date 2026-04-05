'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { DEMO_MODE, DEMO_USER } from '@/lib/demo-config';

interface User {
  id: string;
  clerkId: string;
  email: string;
  name: string;
  handle: string;
  avatar: string | null;
  bio: string | null;
  location: string | null;
  website: string | null;
}

interface DemoAuthContextType {
  user: User | null;
  isLoaded: boolean;
  isSignedIn: boolean;
  signOut: () => Promise<void>;
  signIn: (user: User) => void;
}

const DemoAuthContext = createContext<DemoAuthContextType | undefined>(undefined);

export function DemoAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (DEMO_MODE) {
      // Check for existing session
      const savedUser = localStorage.getItem('demo_user');
      if (savedUser) {
        try {
          setUser(JSON.parse(savedUser));
        } catch {
          // Invalid data, use demo user
          setUser(DEMO_USER as User);
        }
      } else {
        // Auto sign in with demo user
        setUser(DEMO_USER as User);
      }
    }
    setIsLoaded(true);
  }, []);

  const signOut = async () => {
    if (DEMO_MODE) {
      localStorage.removeItem('demo_user');
      setUser(null);
    }
  };

  const signIn = (userData: User) => {
    if (DEMO_MODE) {
      localStorage.setItem('demo_user', JSON.stringify(userData));
      setUser(userData);
    }
  };

  return (
    <DemoAuthContext.Provider
      value={{
        user,
        isLoaded,
        isSignedIn: !!user,
        signOut,
        signIn,
      }}
    >
      {children}
    </DemoAuthContext.Provider>
  );
}

export function useDemoAuth() {
  const context = useContext(DemoAuthContext);
  if (context === undefined) {
    throw new Error('useDemoAuth must be used within a DemoAuthProvider');
  }
  return context;
}

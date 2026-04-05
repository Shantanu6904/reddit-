'use client';

import { useDemoAuth } from './demo-auth-provider';
import { DEMO_MODE } from '@/lib/demo-config';

export function useAuth() {
  if (DEMO_MODE) {
    return useDemoAuth();
  }

  return {
    isLoaded: true,
    isSignedIn: false,
    user: null,
    signOut: async () => {},
  };
}

export function useUser() {
  if (DEMO_MODE) {
    const { user } = useDemoAuth();
    return {
      isLoaded: true,
      user: user ? {
        id: user.id,
        fullName: user.name,
        firstName: user.name.split(' ')[0],
        lastName: user.name.split(' ').slice(1).join(' '),
        imageUrl: user.avatar,
        emailAddresses: [{ emailAddress: user.email }],
        username: user.handle.replace('@', ''),
      } : null,
    };
  }

  return { 
    isLoaded: true, 
    user: null 
  };
}

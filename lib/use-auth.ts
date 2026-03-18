'use client';

import { useDemoAuth } from './demo-auth-provider';
import { DEMO_MODE } from '@/lib/demo-config';

// Mock auth object for production mode when Clerk is not configured
const mockAuth = {
  isLoaded: true,
  isSignedIn: false,
  user: null,
  signOut: async () => {},
};

/**
 * Universal auth hook that works in both demo and production mode
 */
export function useAuth() {
  if (DEMO_MODE) {
    return useDemoAuth();
  }

  // Production mode - use Clerk
  try {
    const clerkModule = require('@clerk/nextjs');
    if (clerkModule.useAuth) {
      return clerkModule.useAuth();
    }
  } catch (error) {
    console.warn('Clerk not available, using mock auth', error);
  }
  
  return mockAuth;
}

/**
 * Universal user hook
 */
export function useUser() {
  if (DEMO_MODE) {
    return useDemoAuth();
  }

  // Production mode - use Clerk
  try {
    const clerkModule = require('@clerk/nextjs');
    if (clerkModule.useUser) {
      return clerkModule.useUser();
    }
  } catch (error) {
    console.warn('Clerk not available, using mock user', error);
  }
  
  return { isLoaded: true, user: null };
}

'use client';

import Link from 'next/link';
import { DEMO_MODE } from '@/lib/demo-config';

interface SignInButtonProps {
  className?: string;
  children?: React.ReactNode;
}

export function SignInButton({ className, children }: SignInButtonProps) {
  const buttonText = children || 'साइन इन';

  // In demo mode, always use our custom sign-in page
  if (DEMO_MODE) {
    return (
      <Link 
        href="/sign-in" 
        className={className || "px-5 py-2.5 rounded-full bg-gradient-to-r from-secondary to-secondary/90 text-secondary-foreground hover:shadow-lg hover:shadow-secondary/25 hover:scale-105 transition-all text-sm font-semibold font-devanagari active:scale-95"}
      >
        {buttonText}
      </Link>
    );
  }

  // In production mode, use Clerk's SignInButton
  try {
    const ClerkSignInButton = require('@clerk/nextjs').SignInButton;
    return (
      <ClerkSignInButton mode="redirect" afterSignInUrl="/">
        <button className={className}>
          {buttonText}
        </button>
      </ClerkSignInButton>
    );
  } catch (error) {
    // Fallback if Clerk is not configured
    return (
      <Link 
        href="/sign-in" 
        className={className || "px-5 py-2.5 rounded-full bg-gradient-to-r from-secondary to-secondary/90 text-secondary-foreground hover:shadow-lg hover:shadow-secondary/25 hover:scale-105 transition-all text-sm font-semibold font-devanagari active:scale-95"}
      >
        {buttonText}
      </Link>
    );
  }
}

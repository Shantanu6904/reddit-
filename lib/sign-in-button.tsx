'use client';

import { DEMO_MODE } from '@/lib/demo-config';
import { Button } from '@/components/ui/button';

interface SignInButtonProps {
  mode?: 'modal' | 'redirect';
  afterSignInUrl?: string;
  children?: React.ReactNode;
}

export function SignInButton({ 
  mode = 'redirect',
  afterSignInUrl = '/',
  children 
}: SignInButtonProps) {
  if (!DEMO_MODE) {
    // In production, use Clerk's SignInButton
    const ClerkSignInButton = require('@clerk/nextjs').SignInButton;
    return (
      <ClerkSignInButton mode={mode} afterSignInUrl={afterSignInUrl}>
        {children}
      </ClerkSignInButton>
    );
  }

  // Demo mode: Direct link to sign-in page
  return (
    <Button asChild variant="default">
      <a href="/sign-in">
        {children || 'Sign In'}
      </a>
    </Button>
  );
}

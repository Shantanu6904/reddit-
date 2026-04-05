'use client';

import Link from 'next/link';

interface SignInButtonProps {
  className?: string;
  children?: React.ReactNode;
}

export function SignInButton({ className, children }: SignInButtonProps) {
  const buttonText = children || 'साइन इन';

  return (
    <Link 
      href="/sign-in" 
      className={className || "px-5 py-2.5 rounded-full bg-gradient-to-r from-secondary to-secondary/90 text-secondary-foreground hover:shadow-lg hover:shadow-secondary/25 hover:scale-105 transition-all text-sm font-semibold font-devanagari active:scale-95"}
    >
      {buttonText}
    </Link>
  );
}

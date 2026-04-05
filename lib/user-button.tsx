'use client';

import { DEMO_MODE } from '@/lib/demo-config';
import { useDemoAuth } from './demo-auth-provider';
import { User, LogOut } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';

interface UserButtonProps {
  afterSignOutUrl?: string;
}

export function UserButton({ afterSignOutUrl = '/' }: UserButtonProps) {
  // In demo mode, use custom user button
  if (DEMO_MODE) {
    const { user, signOut } = useDemoAuth();

    if (!user) {
      return (
        <Link href="/sign-in" className="flex items-center gap-2">
          <Avatar className="h-8 w-8">
            <AvatarFallback>
              <User className="h-4 w-4" />
            </AvatarFallback>
          </Avatar>
        </Link>
      );
    }

    const handleSignOut = async () => {
      await signOut();
      window.location.href = afterSignOutUrl;
    };

    return (
      <DropdownMenu>
        <DropdownMenuTrigger className="outline-none">
          <Avatar className="h-8 w-8">
            <AvatarImage src={user.avatar || undefined} alt={user.name} />
            <AvatarFallback>
              <User className="h-4 w-4" />
            </AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium font-devanagari">{user.name}</p>
              <p className="text-xs text-muted-foreground font-devanagari">{user.handle}</p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href="/profile" className="flex items-center font-devanagari">
              <User className="mr-2 h-4 w-4" />
              प्रोफाइल
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={handleSignOut}>
            <LogOut className="mr-2 h-4 w-4" />
            <span className="font-devanagari">साइन आउट</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  // In production mode, try to use Clerk's UserButton
  try {
    const ClerkUserButton = require('@clerk/nextjs').UserButton;
    return <ClerkUserButton afterSignOutUrl={afterSignOutUrl} />;
  } catch (error) {
    // Fallback if Clerk is not configured
    return (
      <Link href="/sign-in" className="flex items-center gap-2">
        <Avatar className="h-8 w-8">
          <AvatarFallback>
            <User className="h-4 w-4" />
          </AvatarFallback>
        </Avatar>
      </Link>
    );
  }
}

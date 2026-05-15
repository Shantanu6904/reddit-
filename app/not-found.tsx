'use client';

import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { Home, Search, ArrowLeft, Sparkles } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 flex flex-col">
      <Navbar onCreateClick={() => {}} />
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="text-center max-w-lg">
          <div className="relative mb-8">
            <div className="text-[120px] sm:text-[160px] font-bold gradient-text leading-none font-devanagari select-none">
              ४०४
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3 font-devanagari">
            हे पान सापडले नाही
          </h1>
          <p className="text-muted-foreground text-lg mb-8 font-devanagari leading-relaxed">
            तुम्ही शोधत असलेले पान अस्तित्वात नाही किंवा ते हलविण्यात आले आहे.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="flex items-center justify-center gap-2 px-8 py-3.5 bg-gradient-to-r from-primary to-primary/90 text-primary-foreground rounded-xl font-medium font-devanagari hover:shadow-lg hover:shadow-primary/25 transition-all"
            >
              <Home className="w-5 h-5" />
              मुख्य पान
            </Link>
            <Link
              href="/explore"
              className="flex items-center justify-center gap-2 px-8 py-3.5 border-2 border-border rounded-xl font-medium font-devanagari hover:bg-muted transition-all text-foreground"
            >
              <Sparkles className="w-5 h-5" />
              एक्सप्लोर करा
            </Link>
            <Link
              href="/search"
              className="flex items-center justify-center gap-2 px-8 py-3.5 border-2 border-border rounded-xl font-medium font-devanagari hover:bg-muted transition-all text-foreground"
            >
              <Search className="w-5 h-5" />
              शोधा
            </Link>
          </div>

          <div className="mt-12">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors font-devanagari"
            >
              <ArrowLeft className="w-4 h-4" />
              मागे जा
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

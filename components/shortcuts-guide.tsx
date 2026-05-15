'use client';

import { useEffect, useState } from 'react';
import { X, Command } from 'lucide-react';
import { SHORTCUTS_DESC } from '@/lib/use-keyboard-shortcuts';

export function ShortcutsGuide() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.shiftKey && e.key === '?') {
        setIsOpen(prev => !prev);
      }
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4" onClick={() => setIsOpen(false)}>
      <div className="bg-card w-full max-w-md rounded-2xl shadow-2xl border border-border" onClick={(e) => e.stopPropagation()}>
        <div className="p-5 border-b border-border flex items-center justify-between">
          <h2 className="text-lg font-bold font-devanagari flex items-center gap-2">
            <Command className="w-5 h-5 text-primary" />
            कीबोर्ड शॉर्टकट्स
          </h2>
          <button onClick={() => setIsOpen(false)} className="p-2 rounded-lg hover:bg-muted transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-5 space-y-3">
          {SHORTCUTS_DESC.map((shortcut) => (
            <div key={shortcut.keys} className="flex items-center justify-between">
              <span className="text-sm text-foreground font-devanagari">{shortcut.marathi}</span>
              <kbd className="px-3 py-1.5 bg-muted rounded-lg text-xs font-mono text-foreground border border-border">
                {shortcut.keys}
              </kbd>
            </div>
          ))}
        </div>
        <div className="p-4 border-t border-border bg-muted/30 rounded-b-2xl">
          <p className="text-xs text-muted-foreground text-center font-devanagari">
            इनपुट फील्डमध्ये शॉर्टकट्स कार्य करणार नाहीत
          </p>
        </div>
      </div>
    </div>
  );
}

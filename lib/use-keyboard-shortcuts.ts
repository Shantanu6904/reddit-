'use client';

import { useEffect } from 'react';

interface ShortcutMap {
  [key: string]: () => void;
}

export function useKeyboardShortcuts(shortcuts: ShortcutMap, enabled = true) {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const tag = target.tagName.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target.isContentEditable) return;

      const key = e.key.toLowerCase();
      const combo = [
        e.metaKey ? 'meta' : '',
        e.ctrlKey ? 'ctrl' : '',
        e.shiftKey ? 'shift' : '',
        e.altKey ? 'alt' : '',
        key,
      ].filter(Boolean).join('+');

      if (shortcuts[combo]) {
        e.preventDefault();
        shortcuts[combo]();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [shortcuts, enabled]);
}

export const SHORTCUTS_DESC = [
  { keys: 'n', label: 'नवीन पोस्ट', marathi: 'नवीन पोस्ट तयार करा' },
  { keys: 's', label: 'शोध', marathi: 'शोध विंडो उघडा' },
  { keys: '/', label: 'शोध', marathi: 'शोध विंडो उघडा' },
  { keys: 'h', label: 'होम', marathi: 'मुख्य पानावर जा' },
  { keys: 'e', label: 'एक्सप्लोर', marathi: 'एक्सप्लोर पानावर जा' },
  { keys: 'p', label: 'प्रोफाइल', marathi: 'प्रोफाइल पानावर जा' },
  { keys: 'b', label: 'बुकमार्क', marathi: 'बुकमार्क केलेल्या पोस्ट पहा' },
  { keys: 'shift+?', label: 'शॉर्टकट्स', marathi: 'सर्व शॉर्टकट्स दाखवा' },
];

'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { categories } from '@/lib/mockData';

interface MobileMenuProps {
  activeCategory: string;
  onCategoryChange: (categoryId: string) => void;
}

export function MobileMenu({ activeCategory, onCategoryChange }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleCategorySelect = (categoryId: string) => {
    onCategoryChange(categoryId);
    setIsOpen(false);
  };

  return (
    <div className="lg:hidden">
      {/* Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-30 p-4 rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl transition-all"
        aria-label="Toggle categories menu"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Menu Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Menu Content */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 bg-sidebar border border-sidebar-border rounded-lg shadow-xl z-20 min-w-48">
          <div className="p-4 space-y-2">
            <h3 className="text-sm font-bold text-foreground px-2 mb-3">वर्ग</h3>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => handleCategorySelect(category.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all font-medium ${
                  activeCategory === category.id
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent/10'
                }`}
              >
                <span className="text-xl">{category.icon}</span>
                <span>{category.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Plus, Sparkles } from 'lucide-react';
import { mockUsers } from '@/lib/mockData';

interface Story {
  id: string;
  name: string;
  avatar: string;
  hasStory: boolean;
  viewed?: boolean;
  storyColor: string;
}

const storyColors = [
  'from-pink-500 via-red-500 to-yellow-500',
  'from-purple-500 via-pink-500 to-purple-500',
  'from-blue-500 via-cyan-500 to-blue-500',
  'from-green-500 via-emerald-500 to-green-500',
  'from-orange-500 via-amber-500 to-orange-500',
];

export function StoriesSection() {
  const [stories, setStories] = useState<Story[]>([
    {
      id: 'new',
      name: 'तुमची',
      avatar: '',
      hasStory: true,
      storyColor: 'from-gray-400 to-gray-500',
    },
    ...mockUsers.map((user, index) => ({
      id: user.id,
      name: user.name,
      avatar: user.avatar,
      hasStory: true,
      viewed: Math.random() > 0.5,
      storyColor: storyColors[index % storyColors.length],
    })),
  ]);
  
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      setCanScrollLeft(container.scrollLeft > 0);
      setCanScrollRight(container.scrollLeft < container.scrollWidth - container.clientWidth - 10);
    };

    container.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;
    const scrollAmount = 200;
    scrollContainerRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  const handleAddStory = () => {
    alert('Story feature coming soon!');
  };

  return (
    <div className="relative mb-6">
      {/* Stories Container */}
      <div 
        ref={scrollContainerRef}
        className="flex gap-3 overflow-x-auto hide-scrollbar scroll-smooth py-2 px-1"
      >
        {/* Add Story Button */}
        <div className="flex flex-col items-center gap-1 flex-shrink-0">
          <button 
            onClick={handleAddStory}
            className="relative w-16 h-16 rounded-full bg-muted border-2 border-dashed border-primary/50 flex items-center justify-center hover:border-primary transition-colors group"
          >
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center group-hover:from-primary/30 group-hover:to-secondary/30 transition-all">
              <Plus className="w-6 h-6 text-primary" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center border-2 border-background">
              <Plus className="w-3 h-3 text-primary-foreground" />
            </div>
          </button>
          <span className="text-xs text-muted-foreground font-devanagari">नवीन</span>
        </div>

        {/* Story Items */}
        {stories.map((story) => (
          <div 
            key={story.id} 
            className="flex flex-col items-center gap-1 flex-shrink-0 cursor-pointer group"
          >
            <div className="relative">
              {/* Story Ring */}
              <div className={`p-0.5 rounded-full bg-gradient-to-tr ${story.viewed ? 'from-gray-400 to-gray-500' : story.storyColor} ${
                story.id === 'new' ? 'bg-gray-300' : ''
              }`}>
                <div className="p-0.5 bg-background rounded-full">
                  <div className={`w-14 h-14 rounded-full overflow-hidden ${
                    story.viewed ? 'grayscale opacity-70' : ''
                  } transition-all group-hover:scale-105 group-hover:grayscale-0 group-hover:opacity-100`}>
                    {story.avatar ? (
                      <img 
                        src={story.avatar} 
                        alt={story.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                        <Sparkles className="w-6 h-6 text-white" />
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Live indicator for unviewed stories */}
              {!story.viewed && story.id !== 'new' && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 px-2 py-0.5 bg-primary text-primary-foreground text-[10px] font-bold rounded-full font-devanagari">
                  NEW
                </div>
              )}
            </div>
            <span className="text-xs text-muted-foreground font-devanagari truncate w-16 text-center group-hover:text-primary transition-colors">
              {story.name.split(' ')[0]}
            </span>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      {canScrollLeft && (
        <button 
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-8 bg-background/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center hover:bg-background transition-colors z-10"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      )}
      
      {canScrollRight && (
        <button 
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-8 bg-background/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center hover:bg-background transition-colors z-10"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}

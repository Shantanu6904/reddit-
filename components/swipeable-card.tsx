'use client';

import { useRef, useState, ReactNode, TouchEvent } from 'react';

interface SwipeableCardProps {
  children: ReactNode;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  onSwipeUp?: () => void;
  leftAction?: ReactNode;
  rightAction?: ReactNode;
  threshold?: number;
  className?: string;
}

export function SwipeableCard({
  children,
  onSwipeLeft,
  onSwipeRight,
  onSwipeUp,
  leftAction,
  rightAction,
  threshold = 80,
  className = '',
}: SwipeableCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [swipeOffset, setSwipeOffset] = useState(0);
  const [swiping, setSwiping] = useState(false);
  const startX = useRef(0);
  const startY = useRef(0);
  const currentX = useRef(0);
  const isHorizontal = useRef(false);

  const handleTouchStart = (e: TouchEvent) => {
    startX.current = e.touches[0].clientX;
    startY.current = e.touches[0].clientY;
    currentX.current = 0;
    isHorizontal.current = false;
    setSwiping(true);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!swiping) return;

    const dx = e.touches[0].clientX - startX.current;
    const dy = e.touches[0].clientY - startY.current;

    if (!isHorizontal.current) {
      if (Math.abs(dx) > Math.abs(dy)) {
        isHorizontal.current = true;
      } else {
        return;
      }
    }

    currentX.current = dx;
    setSwipeOffset(dx);
  };

  const handleTouchEnd = () => {
    setSwiping(false);

    if (Math.abs(currentX.current) > threshold) {
      if (currentX.current > 0 && onSwipeRight) {
        onSwipeRight();
      } else if (currentX.current < 0 && onSwipeLeft) {
        onSwipeLeft();
      }
    }

    if (Math.abs(currentX.current) > threshold * 2) {
      setSwipeOffset(currentX.current > 0 ? 500 : -500);
    } else {
      setSwipeOffset(0);
    }
  };

  const handleSwipeLeftAction = currentX.current < 0 && Math.abs(currentX.current) > threshold;

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Left action (revealed on swipe right) */}
      {rightAction && (
        <div
          className="absolute inset-y-0 left-0 flex items-center justify-center w-24 bg-gradient-to-r from-primary to-secondary text-primary-foreground transition-opacity"
          style={{
            opacity: Math.min(Math.max(swipeOffset / threshold, 0), 1),
          }}
        >
          {rightAction}
        </div>
      )}

      {/* Right action (revealed on swipe left) */}
      {leftAction && (
        <div
          className="absolute inset-y-0 right-0 flex items-center justify-center w-24 bg-gradient-to-l from-destructive to-destructive/80 text-destructive-foreground transition-opacity"
          style={{
            opacity: Math.min(Math.max(Math.abs(swipeOffset) / threshold, 0), 1),
          }}
        >
          {leftAction}
        </div>
      )}

      {/* Card content */}
      <div
        ref={cardRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="relative bg-card transition-transform duration-200"
        style={{
          transform: `translateX(${swipeOffset}px)`,
          transition: swiping ? 'none' : 'transform 0.3s ease-out',
        }}
      >
        {children}
      </div>
    </div>
  );
}

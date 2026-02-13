import { useRef, useCallback } from 'react';

interface SwipeLeftOptions {
  onSwipeLeft: () => void;
  threshold?: number;
}

export function useSwipeLeft({ onSwipeLeft, threshold = 100 }: SwipeLeftOptions) {
  const startXRef = useRef<number | null>(null);
  const startYRef = useRef<number | null>(null);
  const isDraggingRef = useRef(false);

  const handleStart = useCallback((clientX: number, clientY: number) => {
    startXRef.current = clientX;
    startYRef.current = clientY;
    isDraggingRef.current = true;
  }, []);

  const handleMove = useCallback((clientX: number) => {
    if (!isDraggingRef.current || startXRef.current === null) return 0;
    return clientX - startXRef.current;
  }, []);

  const handleEnd = useCallback((clientX: number, clientY: number) => {
    if (!isDraggingRef.current || startXRef.current === null || startYRef.current === null) {
      isDraggingRef.current = false;
      startXRef.current = null;
      startYRef.current = null;
      return;
    }

    const deltaX = clientX - startXRef.current;
    const deltaY = clientY - startYRef.current;
    
    // Check if horizontal swipe is dominant and leftward
    if (Math.abs(deltaX) > Math.abs(deltaY) && deltaX < -threshold) {
      onSwipeLeft();
    }

    isDraggingRef.current = false;
    startXRef.current = null;
    startYRef.current = null;
  }, [onSwipeLeft, threshold]);

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    handleStart(e.clientX, e.clientY);
  }, [handleStart]);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    return handleMove(e.clientX);
  }, [handleMove]);

  const onPointerUp = useCallback((e: React.PointerEvent) => {
    handleEnd(e.clientX, e.clientY);
  }, [handleEnd]);

  const onTouchStart = useCallback((e: React.TouchEvent) => {
    const touch = e.touches[0];
    handleStart(touch.clientX, touch.clientY);
  }, [handleStart]);

  const onTouchMove = useCallback((e: React.TouchEvent) => {
    const touch = e.touches[0];
    return handleMove(touch.clientX);
  }, [handleMove]);

  const onTouchEnd = useCallback((e: React.TouchEvent) => {
    const touch = e.changedTouches[0];
    handleEnd(touch.clientX, touch.clientY);
  }, [handleEnd]);

  return {
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onTouchStart,
    onTouchMove,
    onTouchEnd,
  };
}

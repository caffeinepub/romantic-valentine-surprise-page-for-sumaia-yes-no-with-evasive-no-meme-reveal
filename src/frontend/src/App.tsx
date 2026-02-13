import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Heart, ChevronLeft } from 'lucide-react';
import { useSwipeLeft } from '@/hooks/useSwipeLeft';
import { FinalLoveMessage } from '@/components/FinalLoveMessage';

type AppScreen = 'question' | 'photo' | 'message';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('question');
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [isNoButtonPositioned, setIsNoButtonPositioned] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const yesButtonRef = useRef<HTMLButtonElement>(null);
  const photoContainerRef = useRef<HTMLDivElement>(null);

  const swipeHandlers = useSwipeLeft({
    onSwipeLeft: () => {
      setScreen('message');
    },
    threshold: 100,
  });

  const moveNoButton = () => {
    if (!containerRef.current || !noButtonRef.current || !yesButtonRef.current) return;

    const container = containerRef.current.getBoundingClientRect();
    const noButton = noButtonRef.current.getBoundingClientRect();
    const yesButton = yesButtonRef.current.getBoundingClientRect();

    const padding = 20;
    const minDistance = 150;

    let newX, newY;
    let attempts = 0;
    const maxAttempts = 50;

    do {
      newX = Math.random() * (container.width - noButton.width - padding * 2) + padding;
      newY = Math.random() * (container.height - noButton.height - padding * 2) + padding;

      const distanceFromYes = Math.sqrt(
        Math.pow(newX - (yesButton.left - container.left), 2) +
        Math.pow(newY - (yesButton.top - container.top), 2)
      );

      if (distanceFromYes > minDistance) {
        break;
      }

      attempts++;
    } while (attempts < maxAttempts);

    setNoButtonPosition({ x: newX, y: newY });
    setIsNoButtonPositioned(true);
  };

  const handleNoHover = () => {
    moveNoButton();
  };

  const handleNoPointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    moveNoButton();
  };

  const handleNoTouchStart = (e: React.TouchEvent) => {
    e.preventDefault();
    moveNoButton();
  };

  const handleYesClick = () => {
    setScreen('photo');
  };

  const handlePhotoPointerMove = (e: React.PointerEvent) => {
    const offset = swipeHandlers.onPointerMove(e);
    if (offset < 0) {
      setDragOffset(offset);
    }
  };

  const handlePhotoPointerUp = (e: React.PointerEvent) => {
    swipeHandlers.onPointerUp(e);
    setDragOffset(0);
  };

  const handlePhotoTouchMove = (e: React.TouchEvent) => {
    const offset = swipeHandlers.onTouchMove(e);
    if (offset < 0) {
      setDragOffset(offset);
    }
  };

  const handlePhotoTouchEnd = (e: React.TouchEvent) => {
    swipeHandlers.onTouchEnd(e);
    setDragOffset(0);
  };

  useEffect(() => {
    if (containerRef.current && !isNoButtonPositioned) {
      const timer = setTimeout(() => {
        setIsNoButtonPositioned(true);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isNoButtonPositioned]);

  if (screen === 'message') {
    return <FinalLoveMessage />;
  }

  if (screen === 'photo') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-100 via-rose-50 to-white" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-32 h-32 bg-pink-300 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-20 w-40 h-40 bg-rose-300 rounded-full blur-3xl animate-pulse delay-700" />
          <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-pink-200 rounded-full blur-2xl animate-pulse delay-1000" />
        </div>

        <div className="relative z-10 text-center max-w-2xl mx-auto space-y-8 animate-in fade-in zoom-in duration-700">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold text-rose-600 drop-shadow-lg">
              Good choice! 💕
            </h1>
            <p className="text-2xl md:text-3xl text-pink-700 font-medium">
              I knew you'd say yes, Sumaia! 
            </p>
          </div>

          <div
            ref={photoContainerRef}
            className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-pink-300 bg-white p-2 max-w-full cursor-grab active:cursor-grabbing touch-none select-none"
            onPointerDown={swipeHandlers.onPointerDown}
            onPointerMove={handlePhotoPointerMove}
            onPointerUp={handlePhotoPointerUp}
            onTouchStart={swipeHandlers.onTouchStart}
            onTouchMove={handlePhotoTouchMove}
            onTouchEnd={handlePhotoTouchEnd}
            style={{
              transform: `translateX(${dragOffset}px)`,
              transition: dragOffset === 0 ? 'transform 0.3s ease-out' : 'none',
            }}
          >
            <img
              src="/assets/IMG_5144.jpeg"
              alt="Our special moment"
              className="w-full h-auto rounded-2xl object-cover pointer-events-none"
              draggable={false}
            />
            <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2 shadow-lg">
              <span className="text-sm text-pink-600 font-medium">Swipe left</span>
              <ChevronLeft className="w-5 h-5 text-pink-600 animate-pulse" />
            </div>
          </div>

          <div className="flex justify-center gap-2 pt-4">
            <Heart className="w-8 h-8 text-rose-500 animate-pulse" fill="currentColor" />
            <Heart className="w-8 h-8 text-pink-500 animate-pulse delay-150" fill="currentColor" />
            <Heart className="w-8 h-8 text-rose-500 animate-pulse delay-300" fill="currentColor" />
          </div>
        </div>

        <footer className="absolute bottom-4 left-0 right-0 text-center text-sm text-pink-600/70">
          <p>
            Built with <Heart className="inline w-4 h-4 text-rose-500" fill="currentColor" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== 'undefined' ? window.location.hostname : 'valentine-app'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-rose-600 transition-colors underline"
            >
              caffeine.ai
            </a>
          </p>
          <p className="text-xs mt-1">© {new Date().getFullYear()}</p>
        </footer>
      </div>
    );
  }

  return (
    <div 
      ref={containerRef}
      className="min-h-screen flex items-center justify-center p-8 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-pink-100 via-rose-50 to-white" />
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-32 h-32 bg-pink-300 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-rose-300 rounded-full blur-3xl animate-pulse delay-700" />
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-pink-200 rounded-full blur-2xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 text-center max-w-3xl mx-auto space-y-12">
        <div className="space-y-6 animate-in fade-in slide-in-from-top duration-700">
          <div className="flex justify-center gap-3 mb-8">
            <Heart className="w-12 h-12 text-rose-500 animate-bounce" fill="currentColor" />
            <Heart className="w-16 h-16 text-pink-500 animate-bounce delay-150" fill="currentColor" />
            <Heart className="w-12 h-12 text-rose-500 animate-bounce delay-300" fill="currentColor" />
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-rose-600 drop-shadow-lg leading-tight">
            Sumaia,
          </h1>
          <p className="text-4xl md:text-6xl font-bold text-pink-700 drop-shadow-md">
            will you be my Valentine?
          </p>
        </div>

        <div className="relative h-32 flex items-center justify-center gap-8 animate-in fade-in slide-in-from-bottom duration-700 delay-300">
          <Button
            ref={yesButtonRef}
            onClick={handleYesClick}
            size="lg"
            className="text-2xl px-12 py-8 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-bold rounded-full shadow-xl hover:shadow-2xl transform hover:scale-110 transition-all duration-300 border-4 border-white"
          >
            Yes! 💖
          </Button>

          <Button
            ref={noButtonRef}
            onPointerEnter={handleNoHover}
            onPointerDown={handleNoPointerDown}
            onTouchStart={handleNoTouchStart}
            size="lg"
            variant="outline"
            className="text-2xl px-12 py-8 bg-white hover:bg-gray-50 text-gray-600 font-bold rounded-full shadow-xl border-4 border-pink-300 transition-all duration-200"
            style={
              isNoButtonPositioned
                ? {
                    position: 'absolute',
                    left: `${noButtonPosition.x}px`,
                    top: `${noButtonPosition.y}px`,
                    transition: 'all 0.3s ease-out',
                  }
                : undefined
            }
          >
            No
          </Button>
        </div>

        <p className="text-pink-600 text-lg italic animate-in fade-in duration-700 delay-500">
          Choose wisely... 💕
        </p>
      </div>

      <footer className="absolute bottom-4 left-0 right-0 text-center text-sm text-pink-600/70">
        <p>
          Built with <Heart className="inline w-4 h-4 text-rose-500" fill="currentColor" /> using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== 'undefined' ? window.location.hostname : 'valentine-app'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-rose-600 transition-colors underline"
          >
            caffeine.ai
          </a>
        </p>
        <p className="text-xs mt-1">© {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}

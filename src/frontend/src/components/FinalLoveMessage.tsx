import { Heart } from 'lucide-react';

export function FinalLoveMessage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-pink-100 via-rose-50 to-white" />
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-32 h-32 bg-pink-300 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-rose-300 rounded-full blur-3xl animate-pulse delay-700" />
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-pink-200 rounded-full blur-2xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 text-center max-w-3xl mx-auto space-y-8 animate-in fade-in zoom-in duration-700 px-4">
        <div className="flex justify-center gap-3 mb-6">
          <Heart className="w-10 h-10 text-rose-500 animate-pulse" fill="currentColor" />
          <Heart className="w-12 h-12 text-pink-500 animate-pulse delay-150" fill="currentColor" />
          <Heart className="w-10 h-10 text-rose-500 animate-pulse delay-300" fill="currentColor" />
        </div>

        <div className="space-y-6 bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border-4 border-pink-200">
          <p className="text-2xl md:text-4xl text-rose-600 font-medium leading-relaxed">
            Thank You for choosing me Sumaia.
          </p>
          <p className="text-2xl md:text-4xl text-pink-600 font-medium leading-relaxed">
            Thank you for caring.
          </p>
          <p className="text-2xl md:text-4xl text-rose-600 font-medium leading-relaxed">
            Thank you for loving the way you love.
          </p>
          <p className="text-2xl md:text-4xl text-pink-600 font-medium leading-relaxed">
            Thank you for existing and making this world beautiful for me.
          </p>
          <p className="text-3xl md:text-5xl text-rose-700 font-bold mt-8 leading-relaxed">
            I LOVE YOU, Noor.
          </p>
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

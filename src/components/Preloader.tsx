import { useEffect, useState } from 'react';

const Preloader = ({ onDone }: { onDone: () => void }) => {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFading(true), 3500);
    const t2 = setTimeout(() => onDone(), 4200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onDone]);

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-brand-dark"
      style={{ opacity: fading ? 0 : 1, transition: 'opacity 0.6s ease', pointerEvents: fading ? 'none' : 'auto' }}
    >
      <img
        src="/src/assets/logo.png"
        alt="Dimora Gems"
        className="h-24 w-auto mb-6"
        style={{ animation: 'preloaderPulse 1.2s ease-in-out infinite' }}
      />
      {/* Gold shimmer bar */}
      <div className="w-40 h-px bg-zinc-800 relative overflow-hidden rounded-full">
        <div className="absolute inset-y-0 left-0 w-1/2 bg-brand-gold rounded-full"
          style={{ animation: 'shimmerBar 1.2s ease-in-out infinite' }} />
      </div>
      <p className="text-zinc-600 text-xs uppercase tracking-[0.4em] mt-6">Loading</p>
    </div>
  );
};

export default Preloader;

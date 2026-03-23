import { useEffect, useRef } from 'react';

const Hero = () => {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    if (isMobile) return; // no parallax on mobile

    const onScroll = () => {
      if (bgRef.current) {
        bgRef.current.style.transform = `translateY(${window.scrollY * 0.35}px)`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      className="relative flex items-center justify-center overflow-hidden w-full"
      style={{ height: '100svh', minHeight: '600px' }}
    >
      {/* Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0 w-full h-full"
        style={{ transformOrigin: 'center top' }}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/src/assets/hero-bg.jpg"
          className="absolute inset-0 w-full h-full opacity-40"
          style={{ objectFit: 'cover', objectPosition: 'center', width: '100%', height: '100%' }}
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/20 via-transparent to-brand-dark" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16 md:mt-0">
        <h1 className="mb-6" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
          <span
            className="block animate-drop-in text-4xl md:text-5xl font-light tracking-widest uppercase"
            style={{ animationDelay: '0.1s' }}
          >
            Timeless Elegance
          </span>
          <span
            className="italic font-normal text-brand-gold block animate-drop-in text-3xl md:text-4xl tracking-wide"
            style={{ animationDelay: '0.4s', fontFamily: "'Cormorant Garamond', serif" }}
          >
            in Every Gem
          </span>
        </h1>
        <p
          className="text-lg md:text-xl text-gray-300 mb-10 font-light tracking-wide max-w-2xl mx-auto animate-drop-in"
          style={{ animationDelay: '0.7s' }}
        >
          Handcrafted jewelry made from the world's finest gemstones, curated for the discerning eye.
        </p>
        <a
          className="bg-brand-gold text-brand-dark px-10 py-4 rounded-custom text-sm uppercase tracking-[0.2em] font-bold hover:bg-white transition-all shadow-lg shadow-brand-gold/20"
          href="#collection"
        >
          Explore Collection
        </a>
      </div>
    </section>
  );
};

export default Hero;

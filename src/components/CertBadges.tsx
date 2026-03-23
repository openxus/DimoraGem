import { useEffect, useRef } from 'react';

const badges = [
  {
    icon: (
      <svg className="w-7 h-7 text-brand-gold" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'GIA Certified',
    sub: 'Gemological Institute',
  },
  {
    icon: (
      <svg className="w-7 h-7 text-brand-gold" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1.5M12 19.5V21M4.219 4.219l1.061 1.061M17.72 17.72l1.06 1.06M3 12H1.5M22.5 12H21M4.219 19.781l1.061-1.06M17.72 6.28l1.06-1.061" />
        <circle cx="12" cy="12" r="4.5" strokeLinecap="round" />
      </svg>
    ),
    title: 'Conflict-Free',
    sub: 'Kimberley Process',
  },
  {
    icon: (
      <svg className="w-7 h-7 text-brand-gold" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253" />
      </svg>
    ),
    title: 'Ethically Sourced',
    sub: 'Responsible Mining',
  },
  {
    icon: (
      <svg className="w-7 h-7 text-brand-gold" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
      </svg>
    ),
    title: 'Global Shipping',
    sub: 'Insured & Tracked',
  },
];

const BadgeItem = ({ badge, i }: { badge: typeof badges[0]; i: number }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        } else {
          el.style.opacity = '0';
          el.style.transform = 'translateY(30px)';
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="flex flex-col items-center gap-3 px-4"
      style={{
        opacity: 0,
        transform: 'translateY(30px)',
        transition: `opacity 0.6s ease ${i * 120}ms, transform 0.6s ease ${i * 120}ms`,
      }}
    >
      <div className="w-14 h-14 rounded-full border border-brand-gold/30 flex items-center justify-center bg-brand-gold/5">
        {badge.icon}
      </div>
      <div className="text-center">
        <p className="text-white text-sm font-medium tracking-wide">{badge.title}</p>
        <p className="text-zinc-500 text-xs tracking-widest uppercase mt-0.5">{badge.sub}</p>
      </div>
    </div>
  );
};

const CertBadges = () => (
  <div className="bg-zinc-950 border-y border-zinc-900 py-8 px-6">
    <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
      {badges.map((b, i) => <BadgeItem key={i} badge={b} i={i} />)}
    </div>
  </div>
);

export default CertBadges;

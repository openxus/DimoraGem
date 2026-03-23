import { useEffect, useRef } from 'react';

const testimonials = [
  {
    name: 'Adebayo O.',
    location: 'Lagos, Nigeria',
    text: 'Dimora Gems delivered exactly what was promised — certified, traceable, and stunning. The export process was seamless from start to finish.',
  },
  {
    name: 'Marcus T.',
    location: 'Amsterdam, Netherlands',
    text: 'I have sourced gemstones from across Africa, but Dimora stands apart. Their knowledge, professionalism, and quality are unmatched.',
  },
  {
    name: 'Fatima A.',
    location: 'Dubai, UAE',
    text: 'The consultancy service helped me make a confident investment decision. Clear, honest, and backed by real expertise.',
  },
];

const TestimonialCard = ({ t, i }: { t: typeof testimonials[0]; i: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        } else {
          el.style.opacity = '0';
          el.style.transform = 'translateY(50px)';
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className="border border-zinc-800 rounded-2xl p-6 flex flex-col gap-4 hover:border-brand-gold/40"
      style={{
        opacity: 0,
        transform: 'translateY(50px)',
        transition: `opacity 0.6s cubic-bezier(0.4,0,0.2,1) ${i * 150}ms, transform 0.6s cubic-bezier(0.4,0,0.2,1) ${i * 150}ms`,
      }}
    >
      <svg className="w-7 h-7 text-brand-gold fill-current opacity-60" viewBox="0 0 24 24">
        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
      </svg>
      <p className="text-gray-400 text-sm leading-relaxed flex-1">{t.text}</p>
      <div>
        <p className="text-white text-sm font-medium">{t.name}</p>
        <p className="text-zinc-600 text-xs tracking-widest uppercase mt-0.5">{t.location}</p>
      </div>
    </div>
  );
};

const Testimonials = () => (
  <section className="py-12 px-6 bg-zinc-950 border-y border-zinc-900">
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-light tracking-widest uppercase">What Clients Say</h2>
        <div className="h-px w-24 bg-brand-gold mx-auto mt-4" />
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <TestimonialCard key={i} t={t} i={i} />
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;

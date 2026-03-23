import { useEffect, useRef } from 'react';

const steps = [
  {
    number: '01',
    title: 'Discovery & Mining',
    description:
      'Our geologists partner with ethical mining operations across Nigeria, East Africa, and South America — identifying gem-bearing deposits and extracting raw stones with minimal environmental impact.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Grading & Certification',
    description:
      'Every stone is assessed by certified gemologists for colour, clarity, cut, and carat weight. Exceptional specimens receive independent GIA or IGI certification — your guarantee of authenticity.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Artisan Craftsmanship',
    description:
      'Skilled lapidaries cut and polish each stone to unlock its full brilliance. For bespoke pieces, our master jewellers set the gem in precious metal — every facet placed with intention.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Delivered to You',
    description:
      'Your piece is packaged in our signature box and shipped worldwide with full insurance and tracking. From the earth\'s core to your hands — a billion-year journey, completed.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
      </svg>
    ),
  },
];

const StepCard = ({ step, i }: { step: typeof steps[0]; i: number }) => {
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
          el.style.transform = 'translateY(50px)';
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="relative flex flex-col gap-5 p-7 border border-zinc-800 rounded-2xl hover:border-brand-gold/40 transition-colors duration-300 group"
      style={{
        opacity: 0,
        transform: 'translateY(50px)',
        transition: `opacity 0.7s cubic-bezier(0.4,0,0.2,1) ${i * 150}ms, transform 0.7s cubic-bezier(0.4,0,0.2,1) ${i * 150}ms, border-color 0.3s ease`,
      }}
    >
      {/* Step number watermark */}
      <span className="absolute top-4 right-5 text-6xl font-bold text-zinc-900 select-none group-hover:text-zinc-800 transition-colors">
        {step.number}
      </span>
      <div className="text-brand-gold">{step.icon}</div>
      <div>
        <h3 className="text-white text-lg font-medium mb-2">{step.title}</h3>
        <p className="text-zinc-500 text-sm leading-relaxed josefin-text">{step.description}</p>
      </div>
    </div>
  );
};

const Process = () => (
  <section className="py-12 px-6 bg-brand-dark" id="process">
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h6 className="text-brand-gold uppercase tracking-[0.3em] text-sm font-bold mb-3">From Earth to You</h6>
        <h2 className="text-3xl md:text-4xl font-light tracking-widest uppercase">Our Process</h2>
        <div className="h-px w-24 bg-brand-gold mx-auto mt-4" />
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step, i) => (
          <StepCard key={i} step={step} i={i} />
        ))}
      </div>
    </div>
  </section>
);

export default Process;

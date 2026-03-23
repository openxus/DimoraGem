import { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 500, suffix: '+', label: 'Clients Served' },
  { value: 20,  suffix: '+', label: 'Countries Reached' },
  { value: 10,  suffix: '+', label: 'Years Experience' },
  { value: 1000, suffix: '+', label: 'Minerals Sourced' },
];

const useCountUp = (target: number, duration = 1600, active: boolean) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) { setCount(0); return; }
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [active, target, duration]);

  return count;
};

const StatItem = ({ value, suffix, label, delay, active }: {
  value: number; suffix: string; label: string; delay: number; active: boolean;
}) => {
  const count = useCountUp(value, 1600, active);
  return (
    <div
      style={{
        opacity: active ? 1 : 0,
        transform: active ? 'translateY(0)' : 'translateY(30px)',
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >
      <p className="text-brand-gold text-2xl font-light tracking-widest">
        {count}{suffix}
      </p>
      <p className="text-zinc-500 text-xs uppercase tracking-widest mt-1">{label}</p>
    </div>
  );
};

const StatsBanner = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="bg-brand-gold/10 border-y border-brand-gold/20 py-6 px-6">
      <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {stats.map((s, i) => (
          <StatItem key={s.label} {...s} delay={i * 150} active={active} />
        ))}
      </div>
    </div>
  );
};

export default StatsBanner;

import { useEffect, useRef } from 'react';

const contactCards = [
  {
    label: 'Head Office',
    lines: ['Cafe One, Uptown Mall', 'Barnawa, Kaduna'],
  },
  {
    label: 'Branch Office',
    lines: ['F13 A.M Stores, Aliyu Makama Road', 'Barnawa, Kaduna'],
  },
  {
    label: 'Phone',
    href: 'tel:08101601925',
    linkText: '0810 160 1925',
  },
  {
    label: 'Email',
    href: 'mailto:dimoragemstone@yahoo.com',
    linkText: 'dimoragemstone@yahoo.com',
  },
];

const ContactCard = ({ card, i }: { card: typeof contactCards[0]; i: number }) => {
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
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="border border-zinc-800 rounded-custom p-6 space-y-1 text-left"
      style={{
        opacity: 0,
        transform: 'translateY(50px)',
        transition: `opacity 0.6s cubic-bezier(0.4,0,0.2,1) ${i * 120}ms, transform 0.6s cubic-bezier(0.4,0,0.2,1) ${i * 120}ms`,
      }}
    >
      <p className="text-brand-gold text-xs uppercase tracking-widest mb-2">{card.label}</p>
      {card.lines?.map((line, j) => (
        <p key={j} className="text-gray-300 text-sm">{line}</p>
      ))}
      {card.href && (
        <a href={card.href} className="text-gray-300 text-sm hover:text-brand-gold transition-colors break-all">
          {card.linkText}
        </a>
      )}
    </div>
  );
};

const Contact = () => (
  <section className="py-12 px-6 text-center relative overflow-hidden" id="contact">
    <div className="absolute inset-0 z-0">
      <img src="/src/assets/hero-bg.jpg" alt="" className="w-full h-full object-cover opacity-20" />
      <div className="absolute inset-0 bg-brand-dark/70" />
    </div>
    <div className="relative z-10 max-w-3xl mx-auto">
      <h2 className="text-4xl md:text-5xl font-light mb-8">Begin Your Journey</h2>
      <p className="text-gray-400 mb-12 text-lg">
        Our consultants are available to provide additional details, high-resolution videos, and
        personalized assistance.
      </p>

      <div className="grid sm:grid-cols-2 gap-6 mb-12">
        {contactCards.map((card, i) => (
          <ContactCard key={i} card={card} i={i} />
        ))}
      </div>

      <a
        className="inline-flex items-center gap-4 bg-white text-black px-12 py-5 rounded-custom font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors shadow-xl border border-black"
        href="https://wa.me/2348101601925"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        Connect Via WhatsApp
      </a>
    </div>
  </section>
);

export default Contact;

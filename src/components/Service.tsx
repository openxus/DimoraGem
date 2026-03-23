import { useEffect, useRef, useState } from 'react';

const services = [
  {
    number: 1,
    title: 'Precious Metals',
    description: 'We offer a curated selection of certified precious metals and mineral resources, sourced with integrity, precision, and global standards in mind. Designed for collectors, investors, and industrial buyers, our portfolio reflects both value and authenticity.',
    list: ['Gold', 'Silver', 'Columbite', 'Bismuth Ochre', 'Galena (Lead Ore)', 'Zinc Ore', 'Chalcopyrite', 'Manganese Ore', 'Nickel Ore', 'Iron Ore', 'Wolframite', 'Tantalite', 'Pyrite', 'Hematite', 'Limonite', 'Copper Ore', 'Rutile'],
    footer: 'Each material is carefully vetted to ensure quality, traceability, and long-term value.',
    image: '/src/assets/Dimora Raw/copper ore.jpeg',
  },
  {
    number: 2,
    title: 'Gemstones',
    description: 'At Dimora Gems, gemstones are more than beauty — they are assets. Each stone we offer is ethically sourced, expertly graded, and backed by decades of geological knowledge.',
    list: ['Blue Sapphire', 'Ruby', 'Emerald', 'Tourmaline', 'Aquamarine', 'Amethyst', 'Rose Quartz', 'Citrine', 'Smokey Quartz', 'Red Jasper', 'Agate', 'Jasper', 'Blue Topaz', 'Garnet', 'Tanzanite', 'Moonstone', 'Opal'],
    footer: 'Every gemstone is traceable to its source and available in both raw and finished form.',
    image: '/src/assets/Dimora img/gemstone.jpeg',
  },
  {
    number: 3,
    title: 'Industrial Minerals',
    description: 'Beyond beauty lies utility. Dimora Gems supplies a comprehensive range of industrial minerals that power manufacturing, construction, electronics, and energy sectors globally.',
    list: ['Beryllium Ore', 'Kyanite', 'Spodumene', 'Lepidolite Ore', 'Biotite Mica', 'Lime Stone', 'Graphite', 'Kaoline', 'Talc', 'Flourite', 'Muscovite Mica', 'Gypsum', 'Quartzite', 'Industrial Tourmaline'],
    footer: 'From small-scale procurement to bulk industrial supply — backed by expert knowledge and reliable logistics.',
    image: '/src/assets/Dimora Raw/Graphite.jpg',
  },
  {
    number: 4,
    title: 'Export',
    description: 'Dimora Gems bridges the gap between African mineral wealth and global demand. We handle the full export process — from documentation and compliance to logistics and delivery — ensuring your shipment arrives on time, in full, and within international trade regulations.',
    list: [],
    footer: '',
    image: '/src/assets/Dimora img/export.jpg',
  },
  {
    number: 5,
    title: 'Consultancy',
    description: 'Not sure where to start? Our consultancy service puts decades of industry expertise at your disposal. Whether you need guidance on gemstone valuation, mineral investment strategy, or market entry — our team provides clear, actionable advice tailored to your goals.',
    list: [],
    footer: '',
    image: '/src/assets/Dimora img/consultancy.jpg',
  },
];

const CARD_OFFSET = 16; // px stacking offset per card

const ServiceCard = ({ service, index, total }: { service: typeof services[0]; index: number; total: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const windowH = window.innerHeight;
      // How far past the top has this card been scrolled
      const scrolledPast = -rect.top;
      if (scrolledPast > 0) {
        // Scale down as next cards stack on top
        const shrink = Math.min(scrolledPast / (windowH * 0.6), 1);
        setScale(1 - shrink * 0.06);
      } else {
        setScale(1);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const stickyTop = 80 + index * CARD_OFFSET;

  return (
    <div
      ref={cardRef}
      style={{
        position: 'sticky',
        top: `${stickyTop}px`,
        transform: `scale(${scale})`,
        transformOrigin: 'top center',
        transition: 'transform 0.1s linear',
        zIndex: index + 1,
        marginBottom: index < total - 1 ? '0' : '0',
      }}
    >
      <div
        className="rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950"
        style={{ boxShadow: `0 ${8 + index * 4}px ${32 + index * 8}px rgba(0,0,0,0.6)` }}
      >
        <div className="flex flex-col md:grid md:grid-cols-[1fr_260px]">
          {/* Mobile image — top */}
          <div className="md:hidden w-full h-48 overflow-hidden">
            <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
          </div>

          {/* Text */}
          <div className="p-6 md:p-8 flex flex-col gap-3">
            <span className="text-brand-gold text-xs uppercase tracking-[0.3em]">0{service.number}</span>
            <h3 className="text-2xl font-light text-white">{service.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{service.description}</p>
            {service.list.length > 0 && (
              <>
                <p className="text-gray-500 text-xs uppercase tracking-widest mt-1">Our specialization includes:</p>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
                  {service.list.map(item => (
                    <li key={item} className="text-gray-300 text-xs flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-brand-gold inline-block flex-shrink-0" />{item}
                    </li>
                  ))}
                </ul>
                {service.footer && <p className="text-gray-400 text-xs leading-relaxed mt-1">{service.footer}</p>}
              </>
            )}
          </div>

          {/* Desktop image — right */}
          <div className="hidden md:block overflow-hidden">
            <img src={service.image} alt={service.title} className="w-full h-full object-cover" style={{ minHeight: '280px' }} />
          </div>
        </div>
      </div>
    </div>
  );
};

const HowToOrder = () => (
  <section className="py-12 px-6 bg-zinc-950 border-y border-zinc-900" id="how-to-order">
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-light tracking-widest uppercase">Our Services</h2>
        <div className="h-px w-24 bg-brand-gold mx-auto mt-4" />
      </div>

      {/* Stack container */}
      <div>
        {services.map((service, i) => (
          <ServiceCard key={service.number} service={service} index={i} total={services.length} />
        ))}
      </div>
    </div>
  </section>
);

export default HowToOrder;

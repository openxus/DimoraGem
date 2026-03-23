import type React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';

const About = () => {
  const textRef = useScrollReveal();
  const imgRef = useScrollReveal();

  return (
    <section className="py-12 px-0 md:px-6 bg-white text-brand-dark relative overflow-hidden" id="about">
      {/* Background logo watermark */}
      <div className="absolute inset-0 flex items-start justify-center pointer-events-none pt-4 md:items-center md:justify-start">
        <img src="/src/assets/logo.png" alt="" className="w-[80%] max-w-xs md:w-[50%] md:max-w-lg select-none" style={{ filter: 'brightness(0)', opacity: 0.07 }} />
      </div>
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
        <div ref={textRef as React.RefObject<HTMLDivElement>} className="scroll-reveal space-y-6 px-6 md:px-0">
          <h6 className="text-brand-gold uppercase tracking-[0.3em] text-sm font-bold">Our Heritage</h6>
          <h2 className="text-4xl md:text-5xl font-light leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
            Nature's Masterpieces, <br />Refined by Hand.
          </h2>
          <p className="text-gray-600 leading-relaxed text-lg josefin-text">
            At DIMORA GEMS, we believe every stone tells a billion-year story. Our artisans travel the
            globe to source the most vibrant <strong>Sapphire</strong>, deep <strong>Ruby</strong>, lush{' '}
            <strong>Emerald</strong>, and unique <strong>Tourmaline</strong>.
          </p>
          <p className="text-gray-600 leading-relaxed josefin-text">
            From the crystal clear depths of <strong>Aquamarine</strong> and <strong>Blue Topaz</strong>{' '}
            to the earthy warmth of <strong>Smokey Quartz</strong>, <strong>Citrine</strong>,{' '}
            <strong>Agate</strong>, and <strong>Jasper</strong>. Every piece featuring{' '}
            <strong>Rose Quartz</strong> or <strong>Red Jasper</strong> is meticulously set to capture
            the light of your most precious moments.
          </p>
        </div>

        <div ref={imgRef as React.RefObject<HTMLDivElement>} className="scroll-reveal relative w-full md:w-2/3 lg:w-3/4 mx-auto" style={{ perspective: '1000px', transitionDelay: '0.2s' }}>
          <div className="animate-flip-card w-full aspect-square">
            <div className="flip-front">
              <img alt="Craftsmanship" className="w-full h-full object-cover" src="/src/assets/heritage.png" />
            </div>
            <div className="flip-back">
              <img alt="Heritage Gems" className="w-full h-full object-cover" src="/src/assets/heritage2.jpg" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

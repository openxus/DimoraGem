import { useState } from 'react';

const faqs = [
  {
    q: 'What types of gemstones and minerals does Dimora Gems offer?',
    a: 'We offer a wide range of products including precious metals (Gold, Silver, Columbite, etc.), gemstones (Sapphire, Ruby, Emerald, Tourmaline, and more), and industrial minerals (Graphite, Talc, Fluorite, Kyanite, and others). Browse our Collection section to see the full range.',
  },
  {
    q: 'Are your gemstones and minerals ethically sourced?',
    a: 'Yes. Every product we supply is responsibly sourced, traceable to its origin, and vetted for quality and authenticity. We are committed to ethical mining practices and transparent supply chains.',
  },
  {
    q: 'Do you offer international export?',
    a: 'Absolutely. We handle the full export process — documentation, compliance, logistics, and delivery — to buyers across Europe, Asia, the Middle East, and the Americas. Contact us to discuss your specific requirements.',
  },
  {
    q: 'How do I place an order?',
    a: 'You can browse our collection, add items to your cart, and send your order directly via WhatsApp. Our team will follow up with pricing, availability, and shipping details.',
  },
  {
    q: 'Can I get a consultation before purchasing?',
    a: 'Yes. Our consultancy service is available for individuals, businesses, and institutions. Whether you need help with gemstone valuation, investment strategy, or sourcing partnerships, our experts are ready to assist.',
  },
  {
    q: 'Do you sell both raw and finished gemstones?',
    a: 'Yes. We offer gemstones in both raw (uncut) and finished (polished/cut) forms, giving you full flexibility for personal use, resale, or bespoke jewelry creation.',
  },
  {
    q: 'How can I verify the quality of what I\'m buying?',
    a: 'All our materials are carefully vetted and come with documentation confirming quality and traceability. For high-value purchases, we can provide certification details upon request.',
  },
  {
    q: 'How do I contact Dimora Gems?',
    a: 'You can reach us via WhatsApp at +234 810 160 1925, or through our Contact section on the website. We also respond to inquiries via our social media channels on Instagram, TikTok, and Twitter.',
  },
];

interface FAQProps {
  onClose: () => void;
}

const FAQ = ({ onClose }: FAQProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.85)' }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-zinc-800"
        style={{ background: '#111' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-8 py-6 border-b border-zinc-800" style={{ background: '#111' }}>
          <div>
            <h2 className="text-2xl font-light tracking-widest uppercase text-white">FAQ</h2>
            <div className="h-px w-12 bg-brand-gold mt-2" />
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-white transition-colors text-2xl leading-none"
            aria-label="Close FAQ"
          >
            ×
          </button>
        </div>

        {/* Questions */}
        <div className="px-8 py-6 flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="border border-zinc-800 rounded-xl overflow-hidden cursor-pointer"
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            >
              <div className="flex items-center justify-between px-5 py-4 gap-4">
                <span className="text-sm text-white font-light">{faq.q}</span>
                <span
                  className="text-brand-gold text-lg leading-none flex-shrink-0 transition-transform duration-300"
                  style={{ transform: openIndex === i ? 'rotate(45deg)' : 'rotate(0deg)' }}
                >
                  +
                </span>
              </div>
              <div
                style={{
                  maxHeight: openIndex === i ? '300px' : '0px',
                  overflow: 'hidden',
                  transition: 'max-height 0.4s cubic-bezier(0.4,0,0.2,1)',
                }}
              >
                <p className="px-5 pb-4 text-sm text-gray-400 leading-relaxed">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;

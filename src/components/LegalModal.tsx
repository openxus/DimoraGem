import { useState } from 'react';

type Tab = 'privacy' | 'terms';

interface Props {
  initialTab?: Tab;
  onClose: () => void;
}

const privacy = [
  {
    heading: '1. Information We Collect',
    body: 'When you interact with Dimora Gems — whether through our website, WhatsApp, or direct communication — we may collect your name, contact details (phone number, email address), order preferences, and any special requests you provide. We do not collect payment card information directly.',
  },
  {
    heading: '2. How We Use Your Information',
    body: 'Your information is used solely to process and fulfil your orders, respond to enquiries, provide consultancy services, and improve your experience with us. We do not sell, rent, or share your personal data with third parties for marketing purposes.',
  },
  {
    heading: '3. Data Storage & Security',
    body: 'We take reasonable precautions to protect your personal information. Data shared via WhatsApp is subject to WhatsApp\'s own privacy policy. We retain your information only as long as necessary to fulfil the purpose for which it was collected.',
  },
  {
    heading: '4. Cookies',
    body: 'Our website may use basic cookies to improve functionality and user experience. No tracking or advertising cookies are used without your consent.',
  },
  {
    heading: '5. Your Rights',
    body: 'You have the right to request access to, correction of, or deletion of your personal data at any time. To exercise these rights, contact us via email at dimoragemstone@yahoo.com or via WhatsApp at +234 810 160 1925.',
  },
  {
    heading: '6. Third-Party Links',
    body: 'Our website may contain links to third-party platforms (Instagram, TikTok, Twitter, WhatsApp). We are not responsible for the privacy practices of those platforms.',
  },
  {
    heading: '7. Changes to This Policy',
    body: 'We may update this Privacy Policy from time to time. Continued use of our website or services after changes constitutes acceptance of the updated policy.',
  },
];

const terms = [
  {
    heading: '1. Acceptance of Terms',
    body: 'By accessing our website or placing an order with Dimora Gems, you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.',
  },
  {
    heading: '2. Products & Availability',
    body: 'All gemstones, precious metals, and minerals listed are subject to availability. Product images are representative and may vary slightly from the actual item. We reserve the right to withdraw any product from sale at any time.',
  },
  {
    heading: '3. Ordering & Payment',
    body: 'Orders are placed via WhatsApp. Pricing is confirmed at the time of order and is subject to change without prior notice on the website. Payment terms will be communicated directly by our team upon order confirmation.',
  },
  {
    heading: '4. Customisation Requests',
    body: 'Custom orders (including raw material substitutions and special requests) are accepted at our discretion. Additional lead time and costs may apply. Custom orders are non-refundable once production has commenced.',
  },
  {
    heading: '5. Export & Shipping',
    body: 'International orders are subject to the export regulations of Nigeria and the import regulations of the destination country. The buyer is responsible for any applicable import duties, taxes, or customs fees. Dimora Gems is not liable for delays caused by customs authorities.',
  },
  {
    heading: '6. Returns & Refunds',
    body: 'Due to the nature of gemstones and minerals, all sales are final unless the item received is materially different from what was agreed. Any disputes must be raised within 48 hours of delivery with photographic evidence.',
  },
  {
    heading: '7. Intellectual Property',
    body: 'All content on this website — including images, text, logos, and design — is the property of Dimora Gems and may not be reproduced, distributed, or used without written permission.',
  },
  {
    heading: '8. Limitation of Liability',
    body: 'Dimora Gems shall not be liable for any indirect, incidental, or consequential damages arising from the use of our products or services. Our total liability shall not exceed the value of the order in question.',
  },
  {
    heading: '9. Governing Law',
    body: 'These Terms are governed by the laws of the Federal Republic of Nigeria. Any disputes shall be subject to the exclusive jurisdiction of Nigerian courts.',
  },
  {
    heading: '10. Contact',
    body: 'For any questions regarding these Terms, contact us at dimoragemstone@yahoo.com or via WhatsApp at +234 810 160 1925.',
  },
];

const LegalModal = ({ initialTab = 'privacy', onClose }: Props) => {
  const [tab, setTab] = useState<Tab>(initialTab);
  const content = tab === 'privacy' ? privacy : terms;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.88)' }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[88vh] flex flex-col rounded-2xl border border-zinc-800 overflow-hidden"
        style={{ background: '#111' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 px-8 pt-6 pb-0 border-b border-zinc-800" style={{ background: '#111' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-light tracking-widest uppercase text-white">Legal</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors text-2xl leading-none">×</button>
          </div>
          {/* Tabs */}
          <div className="flex gap-6">
            {(['privacy', 'terms'] as Tab[]).map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`pb-3 text-xs uppercase tracking-widest border-b-2 transition-colors ${tab === t ? 'border-brand-gold text-brand-gold' : 'border-transparent text-zinc-500 hover:text-white'}`}
              >
                {t === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="overflow-y-auto px-8 py-6 flex flex-col gap-6">
          <p className="text-zinc-500 text-xs uppercase tracking-widest">
            Last updated: March 2026 &nbsp;·&nbsp; Dimora Gems
          </p>
          {content.map((section, i) => (
            <div key={i}>
              <h3 className="text-white text-sm font-medium mb-2">{section.heading}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{section.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LegalModal;

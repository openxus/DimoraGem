import { useState } from 'react';
import FAQ from './FAQ';
import LegalModal from './LegalModal';

type LegalTab = 'privacy' | 'terms';

const Footer = () => {
  const [showFAQ, setShowFAQ] = useState(false);
  const [legalTab, setLegalTab] = useState<LegalTab | null>(null);

  return (
    <footer className="bg-brand-dark border-t border-zinc-900 pt-20 pb-10 px-6">
      {showFAQ && <FAQ onClose={() => setShowFAQ(false)} />}
      {legalTab && <LegalModal initialTab={legalTab} onClose={() => setLegalTab(null)} />}
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-16">
        {/* Brand */}
        <div className="col-span-1 md:col-span-2">
          <img src="/src/assets/logo.png" alt="Dimora Gems" className="h-28 w-auto mb-6 animate-logo" />
          <p className="text-gray-500 max-w-sm leading-relaxed mb-8">
            The ultimate destination for rare gemstones and bespoke jewelry design. Crafting luxury
            that transcends generations.
          </p>
          {/* App Store Badges */}
          <div>
            <p className="text-zinc-600 text-xs uppercase tracking-widest mb-4">Download Our App</p>
            <div className="flex flex-wrap gap-3">
              {/* Google Play */}
              <a
                href="#"
                className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 hover:border-brand-gold/50 transition-colors rounded-xl px-4 py-3"
                aria-label="Get it on Google Play"
              >
                <svg className="w-6 h-6 flex-shrink-0" viewBox="0 0 24 24" fill="none">
                  <path d="M3.18 23.76c.3.17.64.24.99.2l12.6-11.52L13.2 8.87 3.18 23.76z" fill="#EA4335"/>
                  <path d="M20.4 10.56l-3.63-2.1-3.57 3.27 3.57 3.27 3.66-2.13a1.5 1.5 0 000-2.31z" fill="#FBBC04"/>
                  <path d="M3.18.24A1.5 1.5 0 002.4 1.5v21l10.8-9.87L3.18.24z" fill="#4285F4"/>
                  <path d="M4.17 24c.35.04.69-.03.99-.2l9.04-8.27-3.57-3.27L4.17 24z" fill="#34A853"/>
                  <path d="M3.18.24l10.02 8.63 3.57-3.27L4.17 0a1.5 1.5 0 00-.99.24z" fill="#4285F4"/>
                </svg>
                <div>
                  <p className="text-zinc-500 text-[9px] uppercase tracking-widest leading-none">Get it on</p>
                  <p className="text-white text-sm font-medium leading-tight mt-0.5">Google Play</p>
                </div>
              </a>
              {/* App Store */}
              <a
                href="#"
                className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 hover:border-brand-gold/50 transition-colors rounded-xl px-4 py-3"
                aria-label="Download on the App Store"
              >
                <svg className="w-6 h-6 flex-shrink-0 fill-white" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                <div>
                  <p className="text-zinc-500 text-[9px] uppercase tracking-widest leading-none">Download on the</p>
                  <p className="text-white text-sm font-medium leading-tight mt-0.5">App Store</p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h5 className="text-brand-gold text-sm font-bold uppercase tracking-widest mb-6">
            Navigation
          </h5>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><a className="hover:text-white transition-colors" href="#about">About Us</a></li>
            <li><a className="hover:text-white transition-colors" href="#collection">Collections</a></li>
            <li><a className="hover:text-white transition-colors" href="#how-to-order">Services</a></li>
            <li>
              <button onClick={() => setLegalTab('privacy')} className="hover:text-white transition-colors text-left">
                Privacy Policy
              </button>
            </li>
            <li>
              <button onClick={() => setLegalTab('terms')} className="hover:text-white transition-colors text-left">
                Terms of Service
              </button>
            </li>
            <li>
              <button onClick={() => setShowFAQ(true)} className="hover:text-white transition-colors text-left">
                FAQ
              </button>
            </li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h5 className="text-brand-gold text-sm font-bold uppercase tracking-widest mb-6">Connect</h5>
          <div className="flex space-x-4">
            {/* Instagram — gradient via SVG linearGradient */}
            <a
              href="https://www.instagram.com/dimoragems?igsh=MWEzMmczeGRweXp4cg%3D%3D&utm_source=qr"
              target="_blank" rel="noopener noreferrer" aria-label="Instagram"
              className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform hover:scale-110"
              style={{ background: 'radial-gradient(circle at 30% 110%, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)' }}
            >
              <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.17.054 1.805.249 2.227.412.558.217.957.477 1.377.896.419.42.679.819.896 1.377.163.422.358 1.057.412 2.227.059 1.266.071 1.646.071 4.85s-.012 3.584-.07 4.85c-.054 1.17-.249 1.805-.412 2.227-.217.558-.477.957-.896 1.377-.42.419-.819.679-1.377.896-.422.163-1.057.358-2.227.412-1.266.059-1.646.071-4.85.071s-3.584-.012-4.85-.07c-1.17-.054-1.805-.249-2.227-.412-.558-.217-.957-.477-1.377-.896-.419-.42-.679-.819-.896-1.377-.163-.422-.358-1.057-.412-2.227-.059-1.266-.071-1.646-.071-4.85s.012-3.584.07-4.85c.054-1.17.249-1.805.412-2.227.217-.558.477-.957.896-1.377.42-.419.819-.679 1.377-.896.422-.163 1.057-.358 2.227-.412 1.266-.059 1.646-.071 4.85-.071zm0-2.163c-3.259 0-3.667.014-4.947.072-1.277.057-2.149.259-2.912.556-.788.306-1.457.716-2.123 1.382s-1.076 1.335-1.382 2.123c-.297.763-.499 1.635-.556 2.912-.058 1.28-.072 1.688-.072 4.947s.014 3.667.072 4.947c.057 1.277.259 2.149.556 2.912.306.788.716 1.457 1.382 2.123s1.335 1.076 2.123 1.382c.763.297 1.635.499 2.912.556 1.28.058 1.688.072 4.947.072s3.667-.014 4.947-.072c1.277-.057 2.149-.259 2.912-.556.788-.306 1.457-.716 2.123-1.382s1.076-1.335 1.382-2.123c.297-.763.499-1.635.556-2.912.058-1.28.072-1.688.072-4.947s-.014-3.667-.072-4.947c-.057-1.277-.259-2.149-.556-2.912-.306-.788-.716-1.457-1.382-2.123s-1.335-1.076-2.123-1.382c-.763-.297-1.635-.499-2.912-.556-1.28-.058-1.688-.072-4.947-.072zM12 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
            {/* TikTok — black with white icon */}
            <a
              href="https://www.tiktok.com/@dimoragems?_r=1&_t=ZS-94ljevrZ8cS"
              target="_blank" rel="noopener noreferrer" aria-label="TikTok"
              className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform hover:scale-110 bg-black border border-zinc-700"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.75a4.85 4.85 0 01-1.01-.06z" fill="white"/>
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.75a4.85 4.85 0 01-1.01-.06z" fill="#69C9D0" style={{mixBlendMode:'screen'}}/>
              </svg>
            </a>
            {/* X (Twitter) — black with white X */}
            <a
              href="https://x.com/dimoragems?s=11"
              target="_blank" rel="noopener noreferrer" aria-label="X / Twitter"
              className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform hover:scale-110 bg-black border border-zinc-700"
            >
              <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto border-t border-zinc-900 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-zinc-600 tracking-widest">
        <p>© 2026 DIMORA GEMS. ALL RIGHTS RESERVED.</p>
        <div className="mt-4 md:mt-0 flex space-x-8">
          <span>SHIPPED WORLDWIDE</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

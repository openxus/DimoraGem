import { useState } from 'react';
import { useCart } from '../context/CartContext';

const links = [
  { label: 'Heritage', href: '#about' },
  { label: 'Collection', href: '#collection' },
  { label: 'Service', href: '#how-to-order' },
  { label: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const { total, setIsOpen } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-brand-dark/80 backdrop-blur-md border-b border-brand-gold/20">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <img src="/src/assets/logo.png" alt="Dimora Gems" className="h-20 w-auto animate-logo" />

        {/* Desktop links */}
        <div className="hidden md:flex space-x-8 text-sm uppercase tracking-widest font-medium border border-brand-gold/40 rounded-full px-8 py-2">
          {links.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              className="relative group animate-drop-in hover:text-brand-gold transition-colors duration-300"
              style={{ animationDelay: `${0.1 + i * 0.1}s` }}
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-brand-gold group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {/* Cart */}
          <button
            aria-label="Cart"
            onClick={() => setIsOpen(true)}
            className="relative text-white hover:text-brand-gold transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
            </svg>
            {total > 0 && (
              <span className="absolute -top-2 -right-2 bg-brand-gold text-brand-dark text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                {total}
              </span>
            )}
          </button>

          {/* Order Now — desktop only */}
          <a
            className="hidden md:inline-flex px-6 py-2 border border-brand-gold text-brand-gold text-xs uppercase tracking-widest hover:bg-brand-gold hover:text-brand-dark transition-all rounded-full"
            href="#collection"
          >
            Order Now
          </a>

          {/* Hamburger — mobile only */}
          <button
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5"
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-px bg-white transition-all duration-300 origin-center ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
            <span className={`block w-6 h-px bg-white transition-all duration-300 ${menuOpen ? 'opacity-0 scale-x-0' : ''}`} />
            <span className={`block w-6 h-px bg-white transition-all duration-300 origin-center ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-400 ease-in-out ${menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
        style={{ background: 'rgba(0,0,0,0.97)', backdropFilter: 'blur(12px)' }}
      >
        <div className="flex flex-col px-6 py-6 gap-6 border-t border-zinc-900">
          {links.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm uppercase tracking-widest text-gray-300 hover:text-brand-gold transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#collection"
            onClick={() => setMenuOpen(false)}
            className="mt-2 text-center px-6 py-3 border border-brand-gold text-brand-gold text-xs uppercase tracking-widest hover:bg-brand-gold hover:text-brand-dark transition-all rounded-full"
          >
            Order Now
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

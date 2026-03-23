import { useState, useMemo } from 'react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import type { Product } from '../types';
import OrderCustomModal from './OrderCustomModal';
import Lightbox from './Lightbox';
import useScrollReveal from '../hooks/useScrollReveal';
import type React from 'react';

type Category = 'finished' | 'raw' | null;
const PAGE_SIZE = 25;

const FingerTip = ({ emoji, title, description, left }: {
  emoji: string; title: string; description: string; left?: boolean;
}) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative flex-shrink-0">
      <button
        onClick={() => setOpen(o => !o)}
        className="text-2xl select-none focus:outline-none"
        style={{ animation: 'fingerPoint 1s ease-in-out infinite', display: 'inline-block' }}
        aria-label={`About ${title}`}
      >
        {emoji}
      </button>
      {open && (
        <div
          className={`absolute z-30 bottom-full mb-3 w-56 bg-zinc-900 border border-brand-gold/40 rounded-xl p-4 shadow-xl ${left ? 'right-0' : 'left-0'}`}
        >
          <button
            onClick={() => setOpen(false)}
            className="absolute top-2 right-3 text-zinc-500 hover:text-white text-lg leading-none"
          >×</button>
          <p className="text-brand-gold text-xs uppercase tracking-widest mb-2">{title}</p>
          <p className="text-gray-400 text-xs leading-relaxed josefin-text">{description}</p>
        </div>
      )}
    </div>
  );
};

const Collection = () => {
  const { addItem } = useCart();
  const [active, setActive] = useState<Category>(null);
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState('');
  const [pendingProduct, setPendingProduct] = useState<Product | null>(null);
  const [lightboxProduct, setLightboxProduct] = useState<Product | null>(null);
  const headingRef = useScrollReveal();

  const toggle = (cat: Category) => {
    if (active === cat) { setActive(null); }
    else { setActive(cat); setPage(0); setSearch(''); }
  };

  const filtered = useMemo(() => {
    const base = active ? products.filter(p => p.category === active) : [];
    if (!search.trim()) return base;
    return base.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
  }, [active, search]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  const lightboxIndex = lightboxProduct ? filtered.findIndex(p => p.id === lightboxProduct.id) : -1;
  const goLightbox = (delta: number) => {
    const next = filtered[(lightboxIndex + delta + filtered.length) % filtered.length];
    if (next) setLightboxProduct(next);
  };

  return (
    <section className="py-12 px-6 bg-brand-dark relative overflow-hidden" id="collection">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <img src="/src/assets/logo.png" alt="" className="w-[70%] max-w-2xl opacity-5 select-none" />
      </div>
      <div className="max-w-7xl mx-auto">
        <div ref={headingRef as React.RefObject<HTMLDivElement>} className="scroll-reveal text-center mb-16">
          <h2 className="text-4xl font-light tracking-widest uppercase mb-4">The Collection</h2>
          <div className="h-px w-24 bg-brand-gold mx-auto" />
        </div>

        <div className="flex flex-col items-center justify-center mb-12">
          {/* Pointer hint — hides once a tab is selected */}
          {!active && (
            <div className="flex items-center gap-3 mb-4">
              <span className="text-brand-gold text-xs uppercase tracking-[0.25em] josefin-text">
                Tap a collection to explore
              </span>
            </div>
          )}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
            {/* Finished Collection button with finger pointer */}
            <div className="relative flex items-center gap-2 w-full sm:w-auto">
              <button
                onClick={() => toggle('finished')}
                className={`px-10 py-4 rounded-full text-sm uppercase tracking-[0.2em] font-bold border transition-all w-full sm:w-auto ${active === 'finished' ? 'bg-brand-gold text-brand-dark border-brand-gold' : 'border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-dark'}`}
              >
                Finished Collection <span className="ml-2">{active === 'finished' ? '▲' : '▼'}</span>
              </button>
              <FingerTip
                emoji="👈"
                title="Finished Collection"
                description="Expertly crafted gemstone jewellery — rings, pendants, and statement pieces ready to wear or gift."
              />
            </div>

            {/* Raw Collection button with finger pointer */}
            <div className="relative flex items-center gap-2 w-full sm:w-auto">
              <FingerTip
                emoji="👉"
                title="Raw Collection"
                description="Uncut, natural gemstones and minerals sourced directly from ethical mines — ideal for collectors and bespoke orders."
                left
              />
              <button
                onClick={() => toggle('raw')}
                className={`px-10 py-4 rounded-full text-sm uppercase tracking-[0.2em] font-bold border transition-all w-full sm:w-auto ${active === 'raw' ? 'bg-brand-gold text-brand-dark border-brand-gold' : 'border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-dark'}`}
              >
                Raw Collection <span className="ml-2">{active === 'raw' ? '▲' : '▼'}</span>
              </button>
            </div>
          </div>
        </div>

        <div className={`overflow-hidden transition-all duration-500 ease-in-out ${active ? 'max-h-[9999px] opacity-100' : 'max-h-0 opacity-0'}`}>
          {/* Search bar */}
          {active && (
            <div className="flex items-center gap-3 max-w-md mx-auto mb-8">
              <div className="relative flex-1">
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
                </svg>
                <input
                  type="text"
                  value={search}
                  onChange={e => { setSearch(e.target.value); setPage(0); }}
                  placeholder="Search by stone name..."
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-full pl-10 pr-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-brand-gold transition-colors"
                />
                {search && (
                  <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors text-lg leading-none">×</button>
                )}
              </div>
            </div>
          )}

          {filtered.length === 0 && search && (
            <p className="text-center text-zinc-500 text-sm tracking-widest py-12">No results for "{search}"</p>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-8">
            {paginated.map((product) => (
              <div key={product.id} className="hover-3d-card relative group bg-zinc-900 border border-zinc-800 rounded-custom overflow-hidden">
                <div className="absolute top-2 left-2 z-20">
                  <span className="bg-brand-gold text-brand-dark text-[10px] font-black px-2 py-1 rounded-sm uppercase tracking-tighter">{product.label}</span>
                </div>
                <div className="aspect-square relative overflow-hidden bg-zinc-800">
                  {product.image ? (
                    <img
                      alt={product.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      src={product.image}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-zinc-600 text-xs uppercase tracking-widest">Image Coming Soon</span>
                    </div>
                  )}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 absolute inset-0 bg-brand-dark/40 backdrop-blur-[2px] flex flex-col items-center justify-center gap-2">
                    <span className="text-white text-xs tracking-widest uppercase">{product.category === 'raw' ? product.name : 'Gemstone'}</span>
                    {product.image && (
                      <button
                        onClick={() => setLightboxProduct(product)}
                        className="text-zinc-300 text-[10px] uppercase tracking-widest hover:text-white transition-colors border border-zinc-600 rounded-full px-3 py-1"
                      >
                        View
                      </button>
                    )}
                    <button
                      onClick={() => product.category === 'finished' ? setPendingProduct(product) : addItem(product)}
                      className="bg-brand-gold text-brand-dark text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-widest hover:bg-white transition-colors"
                    >
                      + Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-4 mt-12">
              <button onClick={() => setPage(p => p - 1)} disabled={page === 0} className="px-6 py-2 border border-brand-gold text-brand-gold text-xs uppercase tracking-widest rounded-full hover:bg-brand-gold hover:text-brand-dark transition-all disabled:opacity-30 disabled:cursor-not-allowed">← Prev</button>
              <span className="text-zinc-500 text-xs tracking-widest">{page + 1} / {totalPages}</span>
              <button onClick={() => setPage(p => p + 1)} disabled={page === totalPages - 1} className="px-6 py-2 border border-brand-gold text-brand-gold text-xs uppercase tracking-widest rounded-full hover:bg-brand-gold hover:text-brand-dark transition-all disabled:opacity-30 disabled:cursor-not-allowed">Next →</button>
            </div>
          )}
        </div>
      </div>

      {pendingProduct && (
        <OrderCustomModal
          product={pendingProduct}
          onConfirm={(rawMaterial, specialRequest) => { addItem(pendingProduct, rawMaterial, specialRequest); setPendingProduct(null); }}
          onClose={() => setPendingProduct(null)}
        />
      )}

      {lightboxProduct && (
        <Lightbox
          product={lightboxProduct}
          onClose={() => setLightboxProduct(null)}
          onPrev={() => goLightbox(-1)}
          onNext={() => goLightbox(1)}
        />
      )}
    </section>
  );
};

export default Collection;

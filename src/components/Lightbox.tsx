import { useEffect } from 'react';
import type { Product } from '../types';

interface Props {
  product: Product;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

const Lightbox = ({ product, onClose, onPrev, onNext }: Props) => {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose, onPrev, onNext]);

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.92)' }}
      onClick={onClose}
    >
      {/* Close */}
      <button
        onClick={onClose}
        className="absolute top-5 right-5 text-white text-3xl leading-none hover:text-brand-gold transition-colors z-10"
      >
        ×
      </button>

      {/* Download */}
      <a
        href={product.image}
        download={product.name}
        onClick={e => e.stopPropagation()}
        className="absolute top-5 right-16 text-white hover:text-brand-gold transition-colors z-10 p-1"
        title="Download image"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M12 4v12m0 0l-4-4m4 4l4-4" />
        </svg>
      </a>

      {/* Prev */}
      <button
        onClick={e => { e.stopPropagation(); onPrev(); }}
        className="absolute left-4 text-white text-3xl hover:text-brand-gold transition-colors z-10 p-2"
      >
        ‹
      </button>

      {/* Image */}
      <div
        className="relative max-w-2xl w-full max-h-[85vh] rounded-2xl overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain"
          style={{ maxHeight: '80vh' }}
        />
        <div className="absolute bottom-0 left-0 right-0 px-6 py-4 bg-gradient-to-t from-black/80 to-transparent flex items-end justify-between">
          <div>
            <p className="text-brand-gold text-xs uppercase tracking-widest">{product.label}</p>
            <p className="text-white text-base font-light mt-0.5">{product.name}</p>
          </div>
          <a
            href={product.image}
            download={product.name}
            onClick={e => e.stopPropagation()}
            className="flex items-center gap-1.5 text-white hover:text-brand-gold transition-colors text-xs uppercase tracking-widest border border-white/30 hover:border-brand-gold rounded-full px-3 py-1.5 mb-1"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M12 4v12m0 0l-4-4m4 4l4-4" />
            </svg>
            Download
          </a>
        </div>
      </div>

      {/* Next */}
      <button
        onClick={e => { e.stopPropagation(); onNext(); }}
        className="absolute right-4 text-white text-3xl hover:text-brand-gold transition-colors z-10 p-2"
      >
        ›
      </button>
    </div>
  );
};

export default Lightbox;

import { useState } from 'react';
import type { Product } from '../types';

const RAW_MATERIALS = [
  'Blue Sapphire', 'Ruby', 'Emerald', 'Tourmaline', 'Aquamarine',
  'Amethyst', 'Rose Quartz', 'Citrine', 'Smokey Quartz', 'Red Jasper',
  'Agate', 'Jasper', 'Blue Topaz', 'Garnet', 'Tanzanite', 'Moonstone', 'Opal',
];

interface Props {
  product: Product;
  onConfirm: (rawMaterial: string, specialRequest: string) => void;
  onClose: () => void;
}

const OrderCustomModal = ({ product, onConfirm, onClose }: Props) => {
  const [rawMaterial, setRawMaterial] = useState('');
  const [specialRequest, setSpecialRequest] = useState('');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.85)' }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-zinc-800 overflow-hidden"
        style={{ background: '#111' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-zinc-800">
          <div>
            <p className="text-brand-gold text-xs uppercase tracking-widest mb-1">Customise Order</p>
            <h3 className="text-white text-base font-light">Gemstone #{product.label}</h3>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-white text-2xl leading-none transition-colors">×</button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 flex flex-col gap-5">
          {/* Raw material swap */}
          <div>
            <label className="text-xs uppercase tracking-widest text-gray-400 block mb-2">
              Gemstone Material <span className="text-zinc-600 normal-case tracking-normal">(optional)</span>
            </label>
            <select
              value={rawMaterial}
              onChange={e => setRawMaterial(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-gold transition-colors"
            >
              <option value="">— Keep original gemstone —</option>
              {RAW_MATERIALS.map(m => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
            <p className="text-zinc-600 text-xs mt-1">Choose a raw material if you'd like the piece made with a different stone.</p>
          </div>

          {/* Special request */}
          <div>
            <label className="text-xs uppercase tracking-widest text-gray-400 block mb-2">
              Special Request <span className="text-zinc-600 normal-case tracking-normal">(optional)</span>
            </label>
            <textarea
              value={specialRequest}
              onChange={e => setSpecialRequest(e.target.value)}
              placeholder="e.g. custom size, engraving, gift wrapping..."
              rows={3}
              className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-brand-gold transition-colors resize-none"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="px-6 pb-6 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-full border border-zinc-700 text-sm text-gray-400 hover:text-white hover:border-zinc-500 transition-colors uppercase tracking-widest"
          >
            Cancel
          </button>
          <button
            onClick={() => onConfirm(rawMaterial, specialRequest)}
            className="flex-1 py-3 rounded-full bg-brand-gold text-black text-sm font-bold uppercase tracking-widest hover:bg-yellow-400 transition-colors"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderCustomModal;

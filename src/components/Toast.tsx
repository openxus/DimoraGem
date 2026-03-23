import { useEffect, useState } from 'react';

export interface ToastMessage {
  id: number;
  text: string;
  image?: string;
}

interface Props {
  toasts: ToastMessage[];
  onRemove: (id: number) => void;
}

const Toast = ({ toasts, onRemove }: Props) => {
  return (
    <div className="fixed top-24 right-4 z-[100] flex flex-col gap-3 pointer-events-none">
      {toasts.map(t => (
        <ToastItem key={t.id} toast={t} onRemove={onRemove} />
      ))}
    </div>
  );
};

const ToastItem = ({ toast, onRemove }: { toast: ToastMessage; onRemove: (id: number) => void }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(() => onRemove(toast.id), 300);
    }, 3000);
    return () => clearTimeout(timer);
  }, [toast.id, onRemove]);

  return (
    <div
      className="pointer-events-auto flex items-center gap-3 bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 shadow-xl min-w-[220px] max-w-[280px]"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateX(0)' : 'translateX(40px)',
        transition: 'opacity 0.3s ease, transform 0.3s ease',
      }}
    >
      {toast.image && (
        <img src={toast.image} alt="" className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
      )}
      <div className="flex-1 min-w-0">
        <p className="text-brand-gold text-[10px] uppercase tracking-widest">Added to cart</p>
        <p className="text-white text-xs truncate mt-0.5">{toast.text}</p>
      </div>
      <span className="text-green-400 text-base flex-shrink-0">✓</span>
    </div>
  );
};

export default Toast;

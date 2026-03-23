import { createContext, useContext, useState, useCallback } from 'react';
import type { ReactNode } from 'react';
import type { Product, CartItem } from '../types';
import type { ToastMessage } from '../components/Toast';

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, rawMaterial?: string, specialRequest?: string) => void;
  removeItem: (id: string) => void;
  updateQty: (id: string, delta: number) => void;
  total: number;
  isOpen: boolean;
  setIsOpen: (v: boolean) => void;
  toasts: ToastMessage[];
  removeToast: (id: number) => void;
}

const CartContext = createContext<CartContextType | null>(null);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addItem = (product: Product, rawMaterial?: string, specialRequest?: string) => {
    setItems(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { ...product, quantity: 1, rawMaterial, specialRequest }];
    });
    setToasts(prev => [...prev, { id: Date.now(), text: product.name, image: product.image }]);
  };

  const removeItem = (id: string) => setItems(prev => prev.filter(i => i.id !== id));

  const updateQty = (id: string, delta: number) => {
    setItems(prev =>
      prev.map(i => i.id === id ? { ...i, quantity: i.quantity + delta } : i)
         .filter(i => i.quantity > 0)
    );
  };

  const removeToast = useCallback((id: number) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const total = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQty, total, isOpen, setIsOpen, toasts, removeToast }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};

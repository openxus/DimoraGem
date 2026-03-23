export interface Product {
  id: string;
  label: string;
  name: string;
  gemType: string;
  detail: string;
  image: string;
  category: 'finished' | 'raw';
}

export interface CartItem extends Product {
  quantity: number;
  rawMaterial?: string;
  specialRequest?: string;
}

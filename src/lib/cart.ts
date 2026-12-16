import { products } from './catalog';
export type CartItem = { id: string; variant: string; name: string; type: string; price: number };
export function readCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = JSON.parse(localStorage.getItem('cart') || '[]');
    if (!Array.isArray(data)) return [];
    return data.slice(0, 100).flatMap(item => {
      const p = products.find(p => p.id === item?.id);
      const v = p?.variants.find(v => v.id === item?.variant);
      return p && v ? [{id:p.id,variant:v.id,name:p.name,type:v.label,price:v.price/100}] : [];
    });
  } catch { return []; }
}
export function saveCart(items: CartItem[]) {
  localStorage.setItem('cart', JSON.stringify(items));
  window.dispatchEvent(new Event('storage'));
}

import { Injectable, computed, effect, signal, inject } from '@angular/core';
import { AuthService } from './auth/auth.service';
import { Product } from './catalog';
export interface CartLine { product: Product; quantity: number; }
export interface DemoOrder { id: string; date: string; total: number; lines: { name: string; quantity: number; price: number }[]; }
export interface OfferDraft { name: string; category: string; price: number; quantity: number; }
function read<T>(key: string, fallback: T): T { try { const value = localStorage.getItem('fruvia.v2.' + key); return value ? JSON.parse(value) as T : fallback; } catch { return fallback; } }
function save(key: string, value: unknown): void { try { localStorage.setItem('fruvia.v2.' + key, JSON.stringify(value)); } catch { /* El modo privado puede impedir almacenamiento. */ } }
@Injectable({ providedIn: 'root' })
export class MarketStore {
  private auth=inject(AuthService); readonly products=signal<Product[]>([]); readonly catalogError=signal('');
 async refresh(){try{const all:Product[]=[];for(let page=1;page<=100;page++){const rows=await this.auth.request<any[]>('GET','/products?page='+page);all.push(...rows.map(p=>({id:p.id,name:p.name,category:p.category,price:p.pricePerKg,stock:p.availableKg,producerId:p.sellerId,description:p.description,art:p.photoUrl})));if(rows.length<30)break;}this.products.set(all);this.catalogError.set('');}catch{this.catalogError.set('No se pudo consultar el catálogo.');}}
 clearCart(){this.quantities.set({});}
  private readonly quantities = signal<Record<string, number>>(read('cart', {}));
  private readonly favorites = signal<string[]>(read('favorites', []));
  readonly orders = signal<DemoOrder[]>(read('orders', []));
  readonly draft = signal<OfferDraft | null>(read('draft', null));
  readonly delivery = signal<'delivery' | 'pickup'>(read('delivery', 'delivery'));
  readonly notice = signal('');
  readonly lines = computed<CartLine[]>(() => this.products().flatMap(product => { const quantity = this.quantities()[product.id] ?? 0; return Number.isFinite(quantity) && quantity > 0 ? [{ product, quantity: Math.min(product.stock, quantity) }] : []; }));
  readonly count = computed(() => this.lines().reduce((sum, line) => sum + line.quantity, 0));
  readonly subtotal = computed(() => this.lines().reduce((sum, line) => sum + line.product.price * line.quantity, 0));
  readonly fee = computed(() => this.lines().length && this.delivery() === 'delivery' ? 0 : 0);
  readonly total = computed(() => this.subtotal() + this.fee());
  constructor() { void this.refresh(); effect(() => save('cart', this.quantities())); effect(() => save('favorites', this.favorites())); effect(() => save('orders', this.orders())); effect(() => save('draft', this.draft())); effect(() => save('delivery', this.delivery())); }
  quantity(id: string): number { return this.lines().find(line => line.product.id === id)?.quantity ?? 0; }
  setQuantity(id: string, value: number): void { const product = this.products().find(p => p.id === id); if (!product || !Number.isFinite(value)) return; const next = Math.min(product.stock, Math.max(0, Math.round(value*1000)/1000)); this.quantities.update(current => { const result = { ...current }; if (next) result[id] = next; else delete result[id]; return result; }); }
  add(id: string, quantity = 1): void { const before = this.quantity(id); this.setQuantity(id, before + quantity); this.notice.set(this.quantity(id) > before ? 'Producto agregado a tu canasta.' : 'Alcanzaste la cantidad disponible.'); }
  isFavorite(id: string): boolean { return this.favorites().includes(id); }
  toggleFavorite(id: string): void { this.favorites.update(items => items.includes(id) ? items.filter(item => item !== id) : [...items, id]); }
  simulateOrder(): boolean { if (!this.lines().length) return false; const order: DemoOrder = { id: 'DEMO-' + Date.now().toString(36).toUpperCase(), date: new Date().toISOString(), total: this.total(), lines: this.lines().map(({ product, quantity }) => ({ name: product.name, quantity, price: product.price })) }; this.orders.update(items => [order, ...items]); this.quantities.set({}); return true; }
}

export type Category = 'Frutas' | 'Verduras';
export interface Product { id: string; name: string; category: Category; price: number; stock: number; producerId: string; description: string; art: string; }
export interface Producer { id: string; name: string; region: string; description: string; x: number; y: number; }
export const PRODUCERS: Producer[] = [
  { id: 'huerta', name: 'Huerta del Valle', region: 'Zona centro · SLP', description: 'Frutas y verduras de temporada, cultivadas con cuidado.', x: 25, y: 34 },
  { id: 'surco', name: 'El Buen Surco', region: 'Zona sur · SLP', description: 'Verduras seleccionadas y cosecha bajo pedido.', x: 67, y: 68 },
  { id: 'sol', name: 'Campo del Sol', region: 'Zona norte · SLP', description: 'Productos frescos y venta directa al hogar.', x: 72, y: 22 }
];
export const PRODUCTS: Product[] = [
  { id: 'jitomate', name: 'Jitomate saladette', category: 'Verduras', price: 24, stock: 30, producerId: 'huerta', description: 'Jitomate de temporada, ideal para salsas, ensaladas y guisos.', art: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=720&q=78' },
  { id: 'aguacate', name: 'Aguacate Hass', category: 'Frutas', price: 58, stock: 18, producerId: 'surco', description: 'Pulpa cremosa y sabor suave. Seleccionado para tu cocina.', art: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=720&q=78' },
  { id: 'zanahoria', name: 'Zanahoria fresca', category: 'Verduras', price: 19, stock: 25, producerId: 'sol', description: 'Zanahoria crujiente, perfecta para jugos y comidas.', art: 'https://images.unsplash.com/photo-1447175008436-054170c2e979?auto=format&fit=crop&w=720&q=78' },
  { id: 'manzana', name: 'Manzana roja', category: 'Frutas', price: 42, stock: 22, producerId: 'huerta', description: 'Manzana dulce, ideal para disfrutar en cualquier momento.', art: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=720&q=78' },
  { id: 'lechuga', name: 'Lechuga romana', category: 'Verduras', price: 28, stock: 15, producerId: 'surco', description: 'Hojas frescas para ensaladas y acompañamientos.', art: 'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&w=720&q=78' },
  { id: 'naranja', name: 'Naranja dulce', category: 'Frutas', price: 26, stock: 35, producerId: 'sol', description: 'Naranja jugosa para consumir fresca o preparar bebidas.', art: 'https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=720&q=78' }
];
export const producerName = (id: string) => PRODUCERS.find(p => p.id === id)?.name ?? 'Productor local';
export const money = (value: number) => new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 2 }).format(value);

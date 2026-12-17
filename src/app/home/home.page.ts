import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { MarketStore } from '../core/market.store';
import { PRODUCERS, producerName } from '../core/catalog';
import { IconComponent } from '../shared/icon.component';
import { ProductCardComponent } from '../shared/product-card.component';
@Component({ selector: 'app-home', standalone: true, imports: [RouterLink, IconComponent, ProductCardComponent], templateUrl: './home.page.html', styleUrls: ['./home.page.css'] })
export class HomePage {
  private readonly router = inject(Router);
  clearFilters(): void { this.sort.set('recommended'); this.query.set(''); void this.router.navigate([], { relativeTo: this.route, queryParams: { q: null, productor: null, categoria: null }, queryParamsHandling: 'merge' }); }
  readonly store = inject(MarketStore);
  private readonly route = inject(ActivatedRoute);
  private readonly params = toSignal(this.route.queryParamMap, { initialValue: this.route.snapshot.queryParamMap });
  readonly data = toSignal(this.route.data, { initialValue: this.route.snapshot.data });
  readonly query = linkedSignal(() => this.params().get('q') ?? '');
  readonly category = computed(() => { const value = this.params().get('categoria'); return value === 'Frutas' || value === 'Verduras' ? value : 'Todo'; });
  readonly sort = signal('recommended');
  readonly searchText = this.query.asReadonly();
  readonly filtered = computed(() => { const q = this.searchText().trim().toLocaleLowerCase('es-MX'); const producer = this.params().get('productor'); let products = this.store.products().filter(p => (!this.data()['favorites'] || this.store.isFavorite(p.id)) && (!producer || p.producerId === producer) && (this.category() === 'Todo' || p.category === this.category()) && (!q || `${p.name} ${p.category} ${producerName(p.producerId)}`.toLocaleLowerCase('es-MX').includes(q))); if (this.sort() === 'low') products = [...products].sort((a,b) => a.price - b.price); if (this.sort() === 'high') products = [...products].sort((a,b) => b.price - a.price); return products; });
  readonly producers = PRODUCERS;
  readonly producerPhotos = ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=700&q=75','https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=700&q=75','https://images.unsplash.com/photo-1500076656116-558758c991c1?auto=format&fit=crop&w=700&q=75'];
  readonly showDiscovery = computed(() => this.isHome() && !this.query().trim() && this.category() === 'Todo' && this.sort() === 'recommended');
  readonly collections = computed(() => {
    const products = this.store.products();
    const byPrice = [...products].sort((a,b) => a.price-b.price);
    const select = (ids: string[]) => ids.flatMap(id => products.filter(product => product.id === id));
    return [
      { title:'Ofertas de hoy', subtitle:'Selección de precios de referencia', items:byPrice.slice(0,4) },
      { title:'Favoritos de la comunidad', subtitle:'Selección editorial · sin estadísticas reales', items:select(['aguacate', 'manzana', 'jitomate', 'naranja']) },
      { title:'Popular en tu área', subtitle:'Recomendaciones locales de muestra', items:select(['zanahoria', 'lechuga', 'naranja', 'jitomate']) },
      { title:'Ahorra en grande', subtitle:'Los precios por kilo más accesibles del catálogo', items:byPrice.slice(0,4) },
      { title:'Tus favoritos', subtitle:'Tu selección personal', items:products.filter(p => this.store.isFavorite(p.id)) }
    ];
  });
  readonly isHome = computed(() => !this.data()['search'] && !this.data()['favorites']);
}

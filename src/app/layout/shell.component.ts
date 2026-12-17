import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { computed } from '@angular/core';
import { AuthService } from '../core/auth/auth.service';
import { MarketStore } from '../core/market.store';
import { IconComponent } from '../shared/icon.component';

@Component({ selector: 'fv-shell', standalone: true, imports: [RouterOutlet, RouterLink, RouterLinkActive, IconComponent], templateUrl: './shell.component.html' })
export class ShellComponent {
  readonly store = inject(MarketStore);
  readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly params = toSignal(this.route.queryParamMap, { initialValue: this.route.snapshot.queryParamMap });
  readonly searchQuery = computed(() => this.params().get('q') ?? '');
  readonly categories = ['Todo', 'Frutas', 'Verduras'];
  readonly category = computed(() => this.params().get('categoria') ?? 'Todo');
  selectCategory(value: string): void { void this.router.navigate([value === 'Todo' && !this.searchQuery() ? '/' : '/buscar'], { queryParams: { categoria: value === 'Todo' ? null : value, q: this.searchQuery() || null } }); }
  readonly drawer = signal(false);
  readonly links = [{ path: '/', label: 'Inicio', icon: 'home' }, { path: '/buscar', label: 'Buscar', icon: 'search' }, { path: '/productores', label: 'Productores', icon: 'map' }, { path: '/favoritos', label: 'Favoritos', icon: 'heart' }, { path: '/pedidos', label: 'Pedidos', icon: 'receipt' }, { path: '/cuenta', label: 'Cuenta', icon: 'user' }];
  readonly mobileLinks = [this.links[0], this.links[1], this.links[2], { path: '/carrito', label: 'Canasta', icon: 'cart' }, this.links[5]];
  search(value: string): void { void this.router.navigate(['/buscar'], { queryParams: { q: value.trim() || null, categoria: this.category() === 'Todo' ? null : this.category() } }); }
}

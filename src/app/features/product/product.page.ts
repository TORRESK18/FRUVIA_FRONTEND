import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { MarketStore } from '../../core/market.store';
import { money, producerName } from '../../core/catalog';
import { IconComponent } from '../../shared/icon.component';
@Component({ standalone: true, imports: [RouterLink, IconComponent], templateUrl: './product.page.html' })
export class ProductPage {
  readonly store = inject(MarketStore); private readonly route = inject(ActivatedRoute);
  private readonly params = toSignal(this.route.paramMap, { initialValue: this.route.snapshot.paramMap });
  readonly product = computed(() => this.store.products().find(p => p.id === this.params().get('id')));
  readonly quantity = signal(1); readonly money = money; readonly producerName = producerName;
  changeQuantity(delta: number): void { this.quantity.update(n => Math.max(1, Math.min(this.remaining(), n + delta))); }
  readonly remaining = computed(() => { const p = this.product(); return p ? p.stock - this.store.quantity(p.id) : 0; });
}

import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { MarketStore } from '../../core/market.store';
import { money } from '../../core/catalog';
import { IconComponent } from '../../shared/icon.component';
@Component({ standalone: true, imports: [RouterLink, ReactiveFormsModule, IconComponent], templateUrl: './seller.page.html' })
export class SellerPage {
  private readonly fb = inject(FormBuilder).nonNullable; private readonly store = inject(MarketStore); private readonly auth = inject(AuthService); private readonly router = inject(Router);
  readonly notice = signal(''); readonly money = money;
  readonly form = this.fb.group({ name: [this.store.draft()?.name ?? '', [Validators.required, Validators.maxLength(80), Validators.pattern(/\S/)]], category: [this.store.draft()?.category === 'Frutas' ? 'Frutas' : 'Verduras', Validators.required], price: [this.store.draft()?.price ?? 24, [Validators.required, Validators.min(1), Validators.max(10000)]], variety:[''],description:[''],appearance:['',Validators.required],ripeness:['',Validators.required],grade:[''],defects:[''],origin:['',Validators.required],photoUrl:[''],harvestDate:['',Validators.required],offerEndsAt:['',Validators.required],quantity: [this.store.draft()?.quantity ?? 10, [Validators.required, Validators.min(1), Validators.max(100000), Validators.pattern(/^\d+$/)]] });
  estimate(): number { const {price, quantity} = this.form.getRawValue(); return Number.isFinite(price * quantity) && price > 0 && quantity > 0 ? price * quantity : 0; }
  saveDraft(): boolean { this.form.markAllAsTouched(); if (this.form.invalid) return false; const draft = this.form.getRawValue(); this.store.draft.set({...draft, name:draft.name.trim()}); this.notice.set('Borrador guardado en este dispositivo.'); return true; }
  async publish(): Promise<void> { if (!this.saveDraft()) return; if (!this.auth.session()) { void this.router.navigate(['/acceso'], {queryParams:{modo:'registro',rol:'producer',volver:'vender'}}); return; } try{const v=this.form.getRawValue();await this.auth.request('POST','/products',{...v,pricePerKg:v.price,availableKg:v.quantity,offerEndsAt:new Date(v.offerEndsAt).toISOString()});this.notice.set('Oferta publicada.');await this.store.refresh();}catch{this.notice.set('No se pudo publicar. Verifica tu perfil y los datos del lote.');} }
}

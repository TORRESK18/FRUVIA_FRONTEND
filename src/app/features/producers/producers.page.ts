import { Component, computed, inject, linkedSignal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { PRODUCERS } from '../../core/catalog';
import { IconComponent } from '../../shared/icon.component';
@Component({ standalone: true, imports: [RouterLink, IconComponent], templateUrl: './producers.page.html' })
export class ProducersPage { readonly producers = PRODUCERS; private readonly route = inject(ActivatedRoute); private readonly params = toSignal(this.route.queryParamMap, { initialValue: this.route.snapshot.queryParamMap }); readonly selected = linkedSignal(() => this.params().get('id') ?? this.producers[0]?.id ?? ''); readonly active = computed(() => this.producers.find(p => p.id === this.selected())); }

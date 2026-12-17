import { Component, input } from '@angular/core';

const PATHS: Record<string, string> = {
  home: 'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z',
  search: 'M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0z',
  cart: 'M2 3h3l3 13h11l3-10H6M9 21h.01M19 21h.01',
  user: 'M20 21v-2a6 6 0 0 0-6-6h-4a6 6 0 0 0-6 6v2M12 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  map: 'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15',
  pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  heart: 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z',
  leaf: 'M20 4C8 3 3 9 5 16s16 5 15-12zM3 21 15 9',
  sprout: 'M12 22V11M12 14C4 14 2 8 2 5c7 0 10 3 10 9zM12 11c0-6 4-9 10-9 0 6-4 9-10 9z',
  bag: 'M5 8h14l2 13H3L5 8zM9 9V6a3 3 0 0 1 6 0v3',
  arrow: 'M5 12h14m-6-6 6 6-6 6', back: 'M19 12H5m6-6-6 6 6 6',
  plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', close: 'M6 6l12 12M18 6 6 18',
  check: 'm5 12 4 4L19 6', clock: 'M12 7v5l3 2M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z',
  truck: 'M1 4h14v13H1zM15 9h4l4 4v4h-8M5 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  menu: 'M4 6h16M4 12h16M4 18h16', eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  eyeoff: 'M3 3l18 18M10 5a12 12 0 0 1 2 0c6 0 10 7 10 7a16 16 0 0 1-3 4M6 6c-3 2-4 6-4 6s4 7 10 7a10 10 0 0 0 4-1',
  receipt: 'M5 3h14v19l-3-2-4 2-4-2-3 2zM8 8h8M8 12h8M8 16h5',
  info: 'M12 11v6M12 7h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z',
  box: 'm3 7 9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10',
  chevron: 'm9 18 6-6-6-6', shield: 'M12 2 3 6v6c0 5 9 10 9 10s9-5 9-10V6zM8 12l3 3 5-6'
};
@Component({ selector: 'fv-icon', standalone: true, template: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path [attr.d]="path()" /></svg>`, styles: [':host{display:inline-flex;width:1.25em;height:1.25em;flex:none}svg{width:100%;height:100%}'] })
export class IconComponent { readonly name = input.required<string>(); path() { return PATHS[this.name()] ?? PATHS['info']; } }

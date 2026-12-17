import { Routes } from '@angular/router';
import { ShellComponent } from './layout/shell.component';

export const routes: Routes = [
  { path: '', component: ShellComponent, children: [
    { path: '', pathMatch: 'full', loadComponent: () => import('./home/home.page').then(m => m.HomePage) },
    { path: 'buscar', loadComponent: () => import('./home/home.page').then(m => m.HomePage), data: { search: true } },
    { path: 'favoritos', loadComponent: () => import('./home/home.page').then(m => m.HomePage), data: { favorites: true } },
    { path: 'producto/:id', loadComponent: () => import('./features/product/product.page').then(m => m.ProductPage) },
    { path: 'productores', loadComponent: () => import('./features/producers/producers.page').then(m => m.ProducersPage) },
    { path: 'carrito', loadComponent: () => import('./features/cart/cart.page').then(m => m.CartPage) },
    { path: 'pedidos', loadComponent: () => import('./features/orders/orders.page').then(m => m.OrdersPage) },
    { path: 'cuenta', loadComponent: () => import('./features/account/account.page').then(m => m.AccountPage) },
    { path: 'vender', loadComponent: () => import('./features/seller/seller.page').then(m => m.SellerPage) },
    { path: 'acceso', loadComponent: () => import('./features/auth/auth.page').then(m => m.AuthPage) }
  ] },
  { path: '**', redirectTo: '' }
];

import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { IconComponent } from '../../shared/icon.component';
@Component({ standalone: true, imports: [RouterLink, IconComponent], templateUrl: './account.page.html' })
export class AccountPage { readonly auth = inject(AuthService); readonly links = [{ path:'/pedidos', icon:'receipt', label:'Mis pedidos', description:'Consulta tus compras y ventas' }, { path:'/favoritos', icon:'heart', label:'Favoritos', description:'Productos que guardaste' }, { path:'/carrito', icon:'cart', label:'Mi canasta', description:'Revisa tu próxima compra' }, { path:'/vender', icon:'sprout', label:'Vender mi cosecha', description:'Conoce las herramientas para productores' }, { path:'/productores', icon:'map', label:'Productores', description:'Descubre el origen de tus alimentos' }]; }

import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
export type AccountRole = 'producer' | 'buyer' | 'both';
export interface LoginRequest { email:string; password:string; }
export interface RegisterRequest extends LoginRequest { name:string; phone:string; role:AccountRole; }
export interface AuthSession { accessToken:string; expiresIn:number; emailNotificationSent:boolean; user:{id:string;fullName:string;email:string;phoneNumber:string;canBuy:boolean;canSell:boolean}; }
export const API_BASE_URL='https://localhost:7240/api';
@Injectable({providedIn:'root'}) export class AuthService {
 private http=inject(HttpClient); private currentSession=signal<AuthSession|null>(null); readonly session=this.currentSession.asReadonly(); readonly configured=true;
 async request<T>(method:string,path:string,body?:unknown):Promise<T>{const token=this.session()?.accessToken;return firstValueFrom(this.http.request<T>(method,API_BASE_URL+path,{body,headers:token?new HttpHeaders({Authorization:'Bearer '+token}):undefined}));}
 async login(r:LoginRequest){const s=await this.request<AuthSession>('POST','/auth/login',r);this.currentSession.set(s);setTimeout(()=>{if(this.session()===s)this.logout();},s.expiresIn*1000);}
 register(r:RegisterRequest){return this.request<{registered:boolean}>('POST','/auth/register',{fullName:r.name,email:r.email,phone:r.phone,password:r.password,canBuy:r.role!=='producer',canSell:r.role!=='buyer'});}
 logout(){this.currentSession.set(null);}
}

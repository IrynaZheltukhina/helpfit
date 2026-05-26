import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AuthService } from './auth.service';
import { environment } from '../../environments/environment';

export interface Order {
  id: number; status: string; created_at: string;
  items: { id: number; name: string; size: string }[];
}

@Injectable({ providedIn: 'root' })
export class OrderService {
  private http = inject(HttpClient);
  private auth = inject(AuthService);

  private headers() { return new HttpHeaders({ Authorization: `Bearer ${this.auth.getToken()}` }); }

  getAll() { return this.http.get<Order[]>(`${environment.apiUrl}/orders`, { headers: this.headers() }); }

  create(data: { surname:string; name:string; patronymic:string; phone:string; city:string; branch:string }) {
    return this.http.post<Order>(`${environment.apiUrl}/orders`, data, { headers: this.headers() });
  }
}

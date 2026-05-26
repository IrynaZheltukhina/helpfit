import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AuthService } from './auth.service';
import { environment } from '../../environments/environment';

export interface CartItem { id: number; product_id: number; name: string; size: string; gender: string; season: string; }

@Injectable({ providedIn: 'root' })
export class CartService {
  private http = inject(HttpClient);
  private auth = inject(AuthService);

  items = signal<CartItem[]>([]);
  count = computed(() => this.items().length);

  private headers(): HttpHeaders {
    return new HttpHeaders({ Authorization: `Bearer ${this.auth.getToken()}` });
  }

  load() {
    this.http.get<CartItem[]>(`${environment.apiUrl}/cart`, { headers: this.headers() })
      .subscribe({ next: items => this.items.set(items), error: () => {} });
  }

  add(productId: number) {
    this.http.post(`${environment.apiUrl}/cart`, { product_id: productId }, { headers: this.headers() })
      .subscribe({ next: () => this.load(), error: () => {} });
  }

  remove(cartItemId: number) {
    this.http.delete(`${environment.apiUrl}/cart/${cartItemId}`, { headers: this.headers() })
      .subscribe({ next: () => this.items.update(l => l.filter(i => i.id !== cartItemId)), error: () => {} });
  }

  clear() {
    this.http.delete(`${environment.apiUrl}/cart`, { headers: this.headers() })
      .subscribe({ next: () => this.items.set([]), error: () => {} });
  }
}

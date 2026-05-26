import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { AuthService } from './auth.service';
import { environment } from '../../environments/environment';

export interface Product {
  id: number; name: string; category: string; size: string;
  gender: string; season: string; image_url: string; favorite?: boolean;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);
  private auth = inject(AuthService);

  getAll(filters: { category?: string; season?: string; size?: string; gender?: string } = {}) {
    let params = new HttpParams();
    if (filters.category) params = params.set('category', filters.category);
    if (filters.season)   params = params.set('season',   filters.season);
    if (filters.size)     params = params.set('size',     filters.size);
    if (filters.gender)   params = params.set('gender',   filters.gender);
    return this.http.get<Product[]>(`${environment.apiUrl}/products`, { params });
  }

  create(data: Partial<Product>) {
    return this.http.post<Product>(`${environment.apiUrl}/products`, data, {
      headers: new HttpHeaders({ Authorization: `Bearer ${this.auth.getToken()}` })
    });
  }
}

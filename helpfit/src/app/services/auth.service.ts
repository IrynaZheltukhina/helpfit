import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';

export interface User { id: number; name: string; surname: string; email: string; phone: string; }
interface AuthResponse { token: string; user: User; }

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private _token = signal<string | null>(null);
  isLoggedIn   = signal(false);
  currentUser  = signal<User | null>(null);

  constructor() {
    const t = localStorage.getItem('hf_token');
    const u = localStorage.getItem('hf_user');
    if (t && u) { this._token.set(t); this.currentUser.set(JSON.parse(u)); this.isLoggedIn.set(true); }
  }

  getToken(): string | null { return this._token(); }

  login(email: string, password: string) {
    return this.http.post<AuthResponse>(`${environment.apiUrl}/auth/login`, { email, password }).pipe(
      tap(r => this._setSession(r))
    );
  }

  register(data: { name:string; surname:string; email:string; phone:string; password:string }) {
    return this.http.post<AuthResponse>(`${environment.apiUrl}/auth/register`, data).pipe(
      tap(r => this._setSession(r))
    );
  }

  logout() {
    this._token.set(null); this.isLoggedIn.set(false); this.currentUser.set(null);
    localStorage.removeItem('hf_token'); localStorage.removeItem('hf_user');
  }

  private _setSession({ token, user }: AuthResponse) {
    this._token.set(token); this.currentUser.set(user); this.isLoggedIn.set(true);
    localStorage.setItem('hf_token', token); localStorage.setItem('hf_user', JSON.stringify(user));
  }
}

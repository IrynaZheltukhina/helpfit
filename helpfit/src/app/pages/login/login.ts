import { Component, inject, signal } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-login',
  imports: [RouterLink, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  auth    = inject(AuthService);
  cart    = inject(CartService);
  router  = inject(Router);
  email   = ''; password = '';
  showPw  = signal(false);
  loading = signal(false);
  error   = signal('');

  submit() {
    if (!this.email || !this.password) { this.error.set('Заповніть всі поля'); return; }
    this.loading.set(true); this.error.set('');
    this.auth.login(this.email, this.password).subscribe({
      next: () => { this.cart.load(); this.router.navigate(['/catalog']); },
      error: (e) => { this.error.set(e.error?.error || 'Невірний email або пароль'); this.loading.set(false); }
    });
  }
}

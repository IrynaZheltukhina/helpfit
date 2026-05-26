import { Component, inject, signal } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  imports: [RouterLink, FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  auth    = inject(AuthService);
  router  = inject(Router);
  name = ''; surname = ''; email = ''; phone = ''; password = ''; confirm = '';
  showPw      = signal(false);
  showConfirm = signal(false);
  agreed      = false;
  loading     = signal(false);
  error       = signal('');

  submit() {
    if (!this.name || !this.surname || !this.email || !this.password) {
      this.error.set("Заповніть всі обов'язкові поля"); return;
    }
    if (this.password !== this.confirm) { this.error.set('Паролі не співпадають'); return; }
    if (!this.agreed) { this.error.set('Погодьтесь з умовами використання'); return; }
    this.loading.set(true); this.error.set('');
    this.auth.register({ name: this.name, surname: this.surname, email: this.email, phone: this.phone, password: this.password }).subscribe({
      next: () => this.router.navigate(['/catalog']),
      error: (e) => { this.error.set(e.error?.error || 'Помилка реєстрації'); this.loading.set(false); }
    });
  }
}

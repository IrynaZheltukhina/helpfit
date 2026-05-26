import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-cart',
  imports: [FormsModule],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class Cart implements OnInit {
  cart      = inject(CartService);
  orderSvc  = inject(OrderService);
  auth      = inject(AuthService);
  surname = ''; name = ''; patronymic = ''; phone = ''; city = 'Харків'; branch = '';
  ordered  = signal(false);
  loading  = signal(false);

  ngOnInit() {
    if (this.auth.isLoggedIn()) this.cart.load();
  }

  submit() {
    if (!this.surname || !this.name || !this.phone || !this.branch) return;
    this.loading.set(true);
    this.orderSvc.create({ surname: this.surname, name: this.name, patronymic: this.patronymic, phone: this.phone, city: this.city, branch: this.branch })
      .subscribe({
        next: () => { this.ordered.set(true); this.loading.set(false); },
        error: () => this.loading.set(false),
      });
  }
}

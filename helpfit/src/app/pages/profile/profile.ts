import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { OrderService, Order } from '../../services/order.service';

@Component({
  selector: 'app-profile',
  imports: [RouterLink],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class Profile implements OnInit {
  auth     = inject(AuthService);
  orderSvc = inject(OrderService);
  orders   = signal<Order[]>([]);

  ngOnInit() {
    if (this.auth.isLoggedIn()) {
      this.orderSvc.getAll().subscribe({ next: o => this.orders.set(o), error: () => {} });
    }
  }

  statusClass(status: string): string {
    const map: Record<string,string> = { 'В дорозі':'badge-blue', 'Отримано':'badge-green', 'Скасується':'badge-orange' };
    return map[status] ?? 'badge-green';
  }

  formatDate(iso: string): string {
    return new Date(iso).toLocaleDateString('uk-UA', { day:'2-digit', month:'2-digit', year:'numeric' });
  }
}

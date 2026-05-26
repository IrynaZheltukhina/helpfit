import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CartService } from '../../services/cart.service';
import { ProductService, Product } from '../../services/product.service';

@Component({
  selector: 'app-catalog',
  imports: [RouterLink],
  templateUrl: './catalog.html',
  styleUrl: './catalog.scss',
})
export class Catalog implements OnInit {
  auth    = inject(AuthService);
  cart    = inject(CartService);
  prodSvc = inject(ProductService);

  products         = signal<Product[]>([]);
  totalCount       = signal(0);
  loading          = signal(true);
  showLoginPrompt  = signal(false);
  promptTimeout: ReturnType<typeof setTimeout> | null = null;

  activeCategory = signal('Всі');
  activeSeason   = signal('Всі');
  activeSize     = signal('Всі');
  activeGender   = signal('Всі');

  categories = ['Всі', 'Повсякденний', 'Верхній одяг', 'Дитячий одяг', 'Взуття'];
  seasons    = ['Всі', 'Зима', 'Весна', 'Літо', 'Осінь', 'Демісезон'];
  sizes      = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  genders    = ['Всі', 'Жінкам', 'Чоловікам', 'Дівчатам', 'Хлопцям'];
  pages      = [1,2,3,4,5,6,7];
  activePage = signal(1);

  // Gender display → DB value map
  private gMap: Record<string,string> = {
    'Жінкам':'Жіноча','Чоловікам':'Чоловіча','Дівчатам':'Дівчатам','Хлопцям':'Хлопцям'
  };

  ngOnInit() { this.loadProducts(); }

  loadProducts() {
    this.loading.set(true);
    const cat    = this.activeCategory() !== 'Всі' ? this.activeCategory() : undefined;
    const season = this.activeSeason()   !== 'Всі' ? this.activeSeason()   : undefined;
    const size   = this.activeSize()     !== 'Всі' ? this.activeSize()     : undefined;
    const gender = this.activeGender()   !== 'Всі' ? (this.gMap[this.activeGender()] ?? this.activeGender()) : undefined;
    this.prodSvc.getAll({ category: cat, season, size, gender }).subscribe({
      next: ps => {
        this.products.set(ps.map(p => ({...p, favorite: false})));
        if (!this.hasFilters()) this.totalCount.set(ps.length);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  setCategory(c: string) { this.activeCategory.set(c);  this.loadProducts(); }
  setSeason(s: string)   { this.activeSeason.set(s); this.loadProducts(); }
  setSize(s: string)     { this.activeSize.set(this.activeSize() === s ? 'Всі' : s); this.loadProducts(); }
  setGender(g: string)   { this.activeGender.set(g);    this.loadProducts(); }
  setPage(n: number)     { this.activePage.set(n); }

  clearFilters() {
    this.activeCategory.set('Всі'); this.activeSeason.set('Всі');
    this.activeSize.set('Всі');     this.activeGender.set('Всі');
    this.loadProducts();
  }
  hasFilters() {
    return this.activeCategory() !== 'Всі' || this.activeSeason() !== 'Всі' ||
           this.activeSize()     !== 'Всі' || this.activeGender() !== 'Всі';
  }

  toggleFav(p: Product, e: Event) {
    e.stopPropagation();
    this.products.update(l => l.map(i => i.id === p.id ? {...i, favorite: !i.favorite} : i));
  }

  addToCart(p: Product) {
    if (!this.auth.isLoggedIn()) {
      this.showLoginPrompt.set(true);
      if (this.promptTimeout) clearTimeout(this.promptTimeout);
      this.promptTimeout = setTimeout(() => this.showLoginPrompt.set(false), 3500);
      return;
    }
    this.cart.add(p.id);
  }
}

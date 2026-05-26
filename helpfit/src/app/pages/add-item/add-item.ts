import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { AuthService } from '../../services/auth.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-add-item',
  imports: [FormsModule],
  templateUrl: './add-item.html',
  styleUrl: './add-item.scss',
})
export class AddItem {
  private http    = inject(HttpClient);
  private auth    = inject(AuthService);
  prodSvc         = inject(ProductService);
  router          = inject(Router);

  itemName      = '';
  previewUrl    = signal<string | null>(null);
  activeCateg   = signal('');
  activeSizes   = signal<string[]>([]);
  activeSeasons = signal<string[]>([]);
  activeGender  = signal('');
  submitted     = signal(false);
  dragover      = signal(false);
  loading       = signal(false);
  error         = signal('');

  private selectedFile: File | null = null;

  categories = ['Всі', 'Повсякденний', 'Верхній одяг', 'Дитячий одяг', 'Взуття'];
  sizes      = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  seasons    = ['Зима', 'Весна', 'Літо', 'Осінь', 'Демісезон'];
  genders    = ['Всі', 'Жінкам', 'Чоловікам', 'Дівчатам', 'Хлопцям'];

  toggleSize(s: string)   { this.activeSizes.update(a => a.includes(s) ? a.filter(x=>x!==s) : [...a,s]); }
  toggleSeason(s: string) { this.activeSeasons.update(a => a.includes(s) ? a.filter(x=>x!==s) : [...a,s]); }

  onDrop(e: DragEvent) {
    e.preventDefault(); this.dragover.set(false);
    const f = e.dataTransfer?.files[0];
    if (f?.type.startsWith('image/')) this.setFile(f);
  }
  onFileChange(e: Event) {
    const f = (e.target as HTMLInputElement).files?.[0];
    if (f) this.setFile(f);
  }
  setFile(f: File) {
    this.selectedFile = f;
    const r = new FileReader();
    r.onload = ev => this.previewUrl.set(ev.target?.result as string);
    r.readAsDataURL(f);
  }

  private headers() {
    return new HttpHeaders({ Authorization: `Bearer ${this.auth.getToken()}` });
  }

  submit() {
    if (!this.itemName || !this.activeCateg()) {
      this.error.set('Вкажіть назву та категорію');
      return;
    }
    this.loading.set(true);
    this.error.set('');

    const doCreate = (imageUrl: string | null) => {
      this.prodSvc.create({
        name:      this.itemName,
        category:  this.activeCateg(),
        size:      this.activeSizes().join(', ') || undefined,
        season:    this.activeSeasons().join(', ') || undefined,
        gender:    this.activeGender() || undefined,
        image_url: imageUrl ?? undefined,
      }).subscribe({
        next: () => {
          this.submitted.set(true);
          this.loading.set(false);
          setTimeout(() => this.router.navigate(['/profile']), 1500);
        },
        error: () => { this.loading.set(false); this.error.set('Помилка збереження'); },
      });
    };

    if (this.selectedFile) {
      const form = new FormData();
      form.append('image', this.selectedFile);
      this.http.post<{ url: string }>(
        `${environment.apiUrl}/upload`, form, { headers: this.headers() }
      ).subscribe({
        next: ({ url }) => doCreate(url),
        error: () => { this.loading.set(false); this.error.set('Помилка завантаження фото'); },
      });
    } else {
      doCreate(null);
    }
  }
}

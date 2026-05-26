import { Routes } from '@angular/router';
import { Home }    from './pages/home/home';
import { Catalog } from './pages/catalog/catalog';
import { Login }   from './pages/login/login';
import { Register }from './pages/register/register';
import { Cart }    from './pages/cart/cart';
import { Profile } from './pages/profile/profile';
import { AddItem } from './pages/add-item/add-item';

export const routes: Routes = [
  { path: '',         component: Home },
  { path: 'catalog',  component: Catalog },
  { path: 'login',    component: Login },
  { path: 'register', component: Register },
  { path: 'cart',     component: Cart },
  { path: 'profile',  component: Profile },
  { path: 'add-item', component: AddItem },
  { path: '**',       redirectTo: '' }
];

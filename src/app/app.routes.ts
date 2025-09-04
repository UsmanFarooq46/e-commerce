import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './features/auth/login/login.component';
import { LayoutComponent } from './shared/layout/layout.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', component: HomeComponent },
      { path: 'home', component: HomeComponent },
      { path: 'shop-all', loadComponent: () => import('./pages/shop-all/shop-all.component').then(m => m.ShopAllComponent) },
      { path: 'skin-care', loadComponent: () => import('./pages/skin-care/skin-care.component').then(m => m.SkinCareComponent) },
      { path: 'hair-care', loadComponent: () => import('./pages/hair-care/hair-care.component').then(m => m.HairCareComponent) },
      { path: 'hair-care-deals', loadComponent: () => import('./pages/hair-care-deals/hair-care-deals.component').then(m => m.HairCareDealsComponent) },
      { path: 'skin-care-deals', loadComponent: () => import('./pages/skin-care-deals/skin-care-deals.component').then(m => m.SkinCareDealsComponent) },
    ]
  },
  { path: 'login', component: LoginComponent },
  { path: 'register', loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent) },
  { path: '**', redirectTo: '' }
];

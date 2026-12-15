import { Routes } from '@angular/router';
import { PublicLayout } from './public/public-layout';
import { Home } from './public/home';
import { SoinsPage } from './public/soins';
import { SoinDetailPage } from './public/soin-detail';
import { CabinetPage } from './public/cabinet';
import { RendezVousPage } from './public/rendez-vous';
import { FaqPage } from './public/faq';
import { ContactPage } from './public/contact';
import { LoginPage } from './admin/login';
import { AdminLayout } from './admin/admin-layout';
import { DashboardPage } from './admin/dashboard';
import { RendezVousAdminPage } from './admin/rendez-vous-admin';
import { SoinsAdminPage } from './admin/soins-admin';
import { EquipeGalerieAdminPage } from './admin/equipe-galerie-admin';
import { FaqAdminPage } from './admin/faq-admin';
import { CabinetSettingsPage } from './admin/cabinet-settings';
import { ComptesPage } from './admin/comptes';
import { authGuard, docteurGuard } from './core/guards';

export const routes: Routes = [
  // ---- Site public ----
  {
    path: '',
    component: PublicLayout,
    children: [
      { path: '', component: Home, title: 'Cabinet Dentaire à Tunis' },
      { path: 'soins', component: SoinsPage },
      { path: 'soins/:slug', component: SoinDetailPage },
      { path: 'cabinet', component: CabinetPage },
      { path: 'rendez-vous', component: RendezVousPage },
      { path: 'faq', component: FaqPage },
      { path: 'contact', component: ContactPage },
    ],
  },
  // ---- Administration ----
  { path: 'admin/login', component: LoginPage },
  { path: 'login', redirectTo: 'admin/login' },
  {
    path: 'admin',
    component: AdminLayout,
    canActivateChild: [authGuard],
    children: [
      { path: '', component: DashboardPage, canActivate: [docteurGuard] },
      { path: 'rendez-vous', component: RendezVousAdminPage },
      { path: 'soins', component: SoinsAdminPage, canActivate: [docteurGuard] },
      { path: 'equipe-galerie', component: EquipeGalerieAdminPage, canActivate: [docteurGuard] },
      { path: 'faq', component: FaqAdminPage, canActivate: [docteurGuard] },
      { path: 'cabinet', component: CabinetSettingsPage, canActivate: [docteurGuard] },
      { path: 'comptes', component: ComptesPage, canActivate: [docteurGuard] },
    ],
  },
  { path: '**', redirectTo: '' },
];

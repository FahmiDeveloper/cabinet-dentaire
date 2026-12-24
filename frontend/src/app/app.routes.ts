import { Routes } from '@angular/router';
import { PublicLayout } from './public/public-layout';
import { HomePage } from './public/home';
import { SoinsPage } from './public/soins';
import { SoinDetailPage } from './public/soin-detail';
import { CabinetPage } from './public/cabinet';
import { RendezVousPage } from './public/rendez-vous';
import { FaqPage } from './public/faq';
import { ContactPage } from './public/contact';
import { LoginPage } from './admin/login';
import { AdminLayout } from './admin/admin-layout';
import { DashboardPage } from './admin/dashboard';
import { RdvAdminPage } from './admin/rdv-admin';
import { SoinsAdminPage } from './admin/soins-admin';
import { EquipeGalerieAdminPage } from './admin/equipe-galerie-admin';
import { FaqAdminPage } from './admin/faq-admin';
import { CabinetAdminPage } from './admin/cabinet-admin';
import { ComptesPage } from './admin/comptes';
import { authGuard, docteurGuard } from './core/guards';

export const routes: Routes = [
  {
    path: '',
    component: PublicLayout,
    children: [
      { path: '', component: HomePage, title: 'Cabinet Dentaire | Dentiste à Tunis' },
      { path: 'soins', component: SoinsPage, title: 'Nos soins | Cabinet Dentaire' },
      { path: 'soins/:slug', component: SoinDetailPage },
      { path: 'cabinet', component: CabinetPage, title: 'Le cabinet & équipe | Cabinet Dentaire' },
      { path: 'rendez-vous', component: RendezVousPage, title: 'Prendre rendez-vous | Cabinet Dentaire' },
      { path: 'faq', component: FaqPage, title: 'Conseils & FAQ | Cabinet Dentaire' },
      { path: 'contact', component: ContactPage, title: 'Contact & accès | Cabinet Dentaire' },
    ],
  },
  { path: 'admin/login', component: LoginPage, title: 'Connexion | Cabinet Dentaire' },
  { path: 'login', redirectTo: 'admin/login' },
  {
    path: 'admin',
    component: AdminLayout,
    canActivateChild: [authGuard],
    children: [
      { path: '', component: DashboardPage, canActivate: [docteurGuard], title: 'Tableau de bord' },
      { path: 'rendez-vous', component: RdvAdminPage, title: 'Demandes de rendez-vous' },
      { path: 'soins', component: SoinsAdminPage, canActivate: [docteurGuard], title: 'Soins' },
      { path: 'equipe-galerie', component: EquipeGalerieAdminPage, canActivate: [docteurGuard], title: 'Équipe & Galerie' },
      { path: 'faq', component: FaqAdminPage, canActivate: [docteurGuard], title: 'FAQ' },
      { path: 'cabinet', component: CabinetAdminPage, canActivate: [docteurGuard], title: 'Cabinet' },
      { path: 'comptes', component: ComptesPage, canActivate: [docteurGuard], title: 'Comptes' },
    ],
  },
  { path: '**', redirectTo: '' },
];

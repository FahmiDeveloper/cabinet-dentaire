import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet, Router } from '@angular/router';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet],
  template: `
  <div class="admin-shell">
    <aside class="admin-side">
      <a class="admin-brand" routerLink="/">
        <div class="brand-mark"><svg viewBox="0 0 24 24" fill="none" width="24" height="24"><path d="M12 3C8 3 5 5.5 5 9.5c0 3.2 1.2 5 2.2 7.3.8 1.9 1.1 4.7 2.5 4.7 1.2 0 1.4-2.8 2.4-4.4 1-1.6 1.4-1.6 1.8 0 1 1.6 1.2 4.4 2.4 4.4 1.4 0 1.7-2.8 2.5-4.7 1-2.3 2.2-4.1 2.2-7.3C19 5.5 16 3 12 3Z" fill="currentColor"/></svg></div>
        <div><div class="name">Denta<span>Care</span></div><div class="sub">Administration</div></div>
      </a>
      <nav class="admin-nav">
        <a *ngIf="auth.isDocteur()" routerLink="/admin" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}"><span class="ico">▦</span>Tableau de bord</a>
        <a routerLink="/admin/rendez-vous" routerLinkActive="active"><span class="ico">📅</span>Rendez-vous</a>
        <a *ngIf="auth.isDocteur()" routerLink="/admin/soins" routerLinkActive="active"><span class="ico">🦷</span>Soins</a>
        <a *ngIf="auth.isDocteur()" routerLink="/admin/equipe-galerie" routerLinkActive="active"><span class="ico">🖼</span>Équipe & Galerie</a>
        <a *ngIf="auth.isDocteur()" routerLink="/admin/faq" routerLinkActive="active"><span class="ico">?</span>FAQ</a>
        <a *ngIf="auth.isDocteur()" routerLink="/admin/cabinet" routerLinkActive="active"><span class="ico">⚙</span>Cabinet</a>
        <a *ngIf="auth.isDocteur()" routerLink="/admin/comptes" routerLinkActive="active"><span class="ico">👤</span>Comptes</a>
      </nav>
      <div class="admin-side-bottom">
        <div class="admin-user">
          <div class="who">{{ auth.user()?.nom }}</div>
          <div class="who-role">{{ auth.user()?.role === 'DOCTEUR' ? 'Docteur' : 'Secrétariat' }}</div>
        </div>
        <button class="btn-logout" (click)="logout()">Se déconnecter</button>
      </div>
    </aside>
    <main class="admin-main">
      <router-outlet />
    </main>
  </div>
  `
})
export class AdminLayout {
  auth = inject(AuthService); router = inject(Router);
  logout() { this.auth.logout(); this.router.navigate(['/admin/login']); }
}

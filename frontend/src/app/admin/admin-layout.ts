import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet, Router } from '@angular/router';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet],
  template: `
  <div class="admin-shell" [class.menu-open]="menuOpen()">
    <aside class="admin-side">
      <a class="admin-brand" routerLink="/" (click)="menuOpen.set(false)">
        <div class="brand-mark"><svg viewBox="0 0 24 24" fill="none" width="24" height="24"><path d="M12 3C8 3 5 5.5 5 9.5c0 3.2 1.2 5 2.2 7.3.8 1.9 1.1 4.7 2.5 4.7 1.2 0 1.4-2.8 2.4-4.4 1-1.6 1.4-1.6 1.8 0 1 1.6 1.2 4.4 2.4 4.4 1.4 0 1.7-2.8 2.5-4.7 1-2.3 2.2-4.1 2.2-7.3C19 5.5 16 3 12 3Z" fill="currentColor"/></svg></div>
        <div><div class="name">Cabinet<span>Dentaire</span></div><div class="sub">Administration</div></div>
      </a>
      <nav class="admin-nav">
        <a *ngIf="auth.isDocteur()" routerLink="/admin" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}" (click)="menuOpen.set(false)"><span class="ico">&#9632;</span>Tableau de bord</a>
        <a routerLink="/admin/rendez-vous" routerLinkActive="active" (click)="menuOpen.set(false)"><span class="ico">&#9993;</span>Rendez-vous</a>
        <a *ngIf="auth.isDocteur()" routerLink="/admin/soins" routerLinkActive="active" (click)="menuOpen.set(false)"><span class="ico">&#10010;</span>Soins</a>
        <a *ngIf="auth.isDocteur()" routerLink="/admin/equipe-galerie" routerLinkActive="active" (click)="menuOpen.set(false)"><span class="ico">&#9733;</span>Équipe &amp; Galerie</a>
        <a *ngIf="auth.isDocteur()" routerLink="/admin/faq" routerLinkActive="active" (click)="menuOpen.set(false)"><span class="ico">?</span>FAQ</a>
        <a *ngIf="auth.isDocteur()" routerLink="/admin/cabinet" routerLinkActive="active" (click)="menuOpen.set(false)"><span class="ico">&#9881;</span>Cabinet</a>
        <a *ngIf="auth.isDocteur()" routerLink="/admin/comptes" routerLinkActive="active" (click)="menuOpen.set(false)"><span class="ico">&#128100;</span>Comptes</a>
      </nav>
      <div class="admin-side-bottom">
        <div class="admin-user">
          <div class="who">{{ auth.user()?.nom }}</div>
          <div class="who-role">{{ auth.user()?.role === 'DOCTEUR' ? 'Docteur' : 'Secrétariat' }}</div>
        </div>
        <button class="btn-logout" (click)="logout()">Se déconnecter</button>
      </div>
    </aside>
    <div class="admin-overlay" (click)="menuOpen.set(false)"></div>
    <main class="admin-main">
      <div class="admin-mobile-bar">
        <button class="admin-menu-toggle" (click)="menuOpen.set(!menuOpen())" aria-label="Ouvrir le menu" [attr.aria-expanded]="menuOpen()">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
        </button>
        <div class="admin-mobile-title">Administration</div>
      </div>
      <router-outlet />
    </main>
  </div>
  `
})
export class AdminLayout {
  auth = inject(AuthService); router = inject(Router);
  menuOpen = signal(false);
  logout() { this.auth.logout(); this.menuOpen.set(false); this.router.navigate(['/admin/login']); }
}

import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ApiService } from '../core/api.service';
import { AuthService } from '../core/auth.service';
import { telLink } from '../core/utils';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
  <div class="notice-bar" *ngIf="cab()?.annonceActive && cab()?.annonceTexte">
    <div class="container"><span>&#8505;&#65039;</span><span>{{ cab()?.annonceTexte }}</span></div>
  </div>
  <header class="site-header" [class.menu-open]="open()">
    <div class="container header-inner">
      <button class="nav-toggle" (click)="open.set(!open())" aria-label="Menu" [attr.aria-expanded]="open()">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
      </button>

      <a class="brand" routerLink="/" (click)="open.set(false)">
        <div class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none"><path d="M12 3C8 3 5 5.5 5 9.5c0 3.2 1.2 5 2.2 7.3.8 1.9 1.1 4.7 2.5 4.7 1.2 0 1.4-2.8 2.4-4.4 1-1.6 1.4-1.6 1.8 0 1 1.6 1.2 4.4 2.4 4.4 1.4 0 1.7-2.8 2.5-4.7 1-2.3 2.2-4.1 2.2-7.3C19 5.5 16 3 12 3Z" fill="currentColor" opacity=".95"/></svg>
        </div>
        <div class="brand-text">
          <div class="brand-name">Cabinet<span>Dentaire</span></div>
          <div class="brand-sub">Soins &amp; sourire</div>
        </div>
      </a>

      <nav class="main-nav" [class.open]="open()">
        <a class="admin-brand site-drawer-brand" routerLink="/" (click)="open.set(false)">
          <div class="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><path d="M12 3C8 3 5 5.5 5 9.5c0 3.2 1.2 5 2.2 7.3.8 1.9 1.1 4.7 2.5 4.7 1.2 0 1.4-2.8 2.4-4.4 1-1.6 1.4-1.6 1.8 0 1 1.6 1.2 4.4 2.4 4.4 1.4 0 1.7-2.8 2.5-4.7 1-2.3 2.2-4.1 2.2-7.3C19 5.5 16 3 12 3Z" fill="currentColor"/></svg>
          </div>
          <div><div class="name">Cabinet<span>Dentaire</span></div><div class="sub">Soins &amp; sourire</div></div>
        </a>
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}" (click)="open.set(false)">Accueil</a>
        <a routerLink="/soins" routerLinkActive="active" (click)="open.set(false)">Nos soins</a>
        <a routerLink="/cabinet" routerLinkActive="active" (click)="open.set(false)">Le cabinet</a>
        <a routerLink="/faq" routerLinkActive="active" (click)="open.set(false)">Conseils</a>
        <a routerLink="/contact" routerLinkActive="active" (click)="open.set(false)">Contact</a>
        <div class="site-drawer-bottom">
          <a class="nav-mobile-account" [routerLink]="accountLink()" (click)="open.set(false)">
            <span class="account-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8c0-4 3-6 7-6s7 2 7 6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
            </span>
            <span>{{ accountLabel() }}</span>
          </a>
          <a class="nav-mobile-cta btn btn-primary btn-sm" routerLink="/rendez-vous" (click)="open.set(false)">Prendre rendez-vous</a>
        </div>
      </nav>

      <div class="header-actions">
        <a class="btn btn-outline btn-sm phone-btn" [href]="telHref()" *ngIf="cab()?.telephone">
          <span aria-hidden="true">&#9742;</span> {{ cab()?.telephone }}
        </a>
        <a class="account-link" [routerLink]="accountLink()" [title]="accountLabel()">
          <span class="account-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8c0-4 3-6 7-6s7 2 7 6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
          </span>
          <span class="account-text">{{ accountLabel() }}</span>
        </a>
        <a class="btn btn-primary btn-sm header-cta" routerLink="/rendez-vous">Prendre rendez-vous</a>
      </div>
    </div>
    <div class="site-overlay" [class.show]="open()" (click)="open.set(false)"></div>
  </header>
  `
})
export class HeaderComponent {
  api = inject(ApiService);
  auth = inject(AuthService);
  open = signal(false);
  cab = this.api.cabinet;
  telHref() { return telLink(this.cab()?.telephone); }
  accountLink(): string {
    if (!this.auth.isLoggedIn()) return '/admin/login';
    return this.auth.isDocteur() ? '/admin' : '/admin/rendez-vous';
  }
  accountLabel(): string {
    const u = this.auth.user();
    if (!u) return 'Connexion';
    const first = (u.nom || 'Compte').trim().split(/\s+/)[0];
    return first;
  }
}

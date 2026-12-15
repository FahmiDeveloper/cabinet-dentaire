import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ApiService } from '../core/api.service';
import { AuthService } from '../core/auth.service';
import { assetUrl, telLink } from '../core/utils';

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    @if (cabinet(); as c) {
      @if (c.annonceActive && c.annonceTexte) {
        <div class="annonce">{{ c.annonceTexte }}</div>
      }
    }
    <header class="header">
      <div class="container bar">
        <a routerLink="/" class="brand" aria-label="Accueil">
          @if (cabinet()?.logoUrl) {
            <img [src]="assetUrl(cabinet()!.logoUrl)" alt="Logo" class="logo" />
          } @else {
            <span class="logo-fallback" aria-hidden="true">
              <svg viewBox="0 0 64 64" width="30" height="30"><path fill="#fff" d="M32 8c-3.6-3.6-7.2-5.4-10.8-5.4C15 2.6 10 7.6 10 14.4c0 4.5 1.8 7.2 3.2 10.8.8 2.1 1.2 4.5 1.6 7.2.4 4 1 9 3.3 9 2 0 1.8-3.2 2.7-7.2.4-1.9 1-3.6 2.2-3.6s1.8 1.7 2.2 3.6c.9 4 .7 7.2 2.7 7.2 2.3 0 2.9-5 3.3-9 .4-2.7.8-5.1 1.6-7.2C40.2 21.6 42 18.9 42 14.4 42 7.6 37 2.6 30.8 2.6 27.2 2.6 35.6 4.4 32 8z" transform="translate(6 6) scale(0.85)"/></svg>
            </span>
          }
          <span class="brand-text">
            <strong>{{ cabinet()?.nomCabinet || 'Cabinet Dentaire' }}</strong>
            <small>{{ cabinet()?.slogan || 'Dentiste à ' + (cabinet()?.ville || 'Tunis') }}</small>
          </span>
        </a>
        <button class="burger" (click)="open.set(!open())" aria-label="Menu">☰</button>
        <nav class="nav" [class.open]="open()">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Accueil</a>
          <a routerLink="/soins" routerLinkActive="active">Nos soins</a>
          <a routerLink="/cabinet" routerLinkActive="active">Le cabinet &amp; l'équipe</a>
          <a routerLink="/faq" routerLinkActive="active">FAQ</a>
          <a routerLink="/contact" routerLinkActive="active">Contact</a>
          @if (cabinet()?.telephone) {
            <a class="nav-tel" [href]="telLink(cabinet()!.telephone)">📞 {{ cabinet()!.telephone }}</a>
          }
          @if (auth.isLoggedIn()) {
            <a [routerLink]="auth.isDocteur() ? '/admin' : '/admin/rendez-vous'" class="btn btn-light btn-sm nav-cta">🔓 Mon espace</a>
          } @else {
            <a routerLink="/admin/login" class="btn btn-light btn-sm nav-cta" title="Espace privé du docteur et du secrétariat">🔒 Connexion</a>
          }
          <a routerLink="/rendez-vous" class="btn btn-primary nav-cta">Prendre rendez-vous</a>
        </nav>
      </div>
    </header>
  `,
  styles: [`
    .annonce { background: #b7791f; color: #fff; text-align: center; padding: 9px 16px; font-weight: 700; font-size: .95rem; }
    .header { position: sticky; top: 0; z-index: 50; background: rgba(255,255,255,.96); backdrop-filter: blur(8px); border-bottom: 1px solid var(--line); }
    .bar { display: flex; align-items: center; justify-content: space-between; gap: 18px; padding-top: 12px; padding-bottom: 12px; flex-wrap: nowrap; }
    .brand { display: flex; align-items: center; gap: 12px; color: var(--ink); flex-shrink: 0; min-width: 0; }
    .brand:hover { text-decoration: none; }
    .logo { height: 46px; width: auto; object-fit: contain; }
    .logo-fallback { width: 46px; height: 46px; border-radius: 12px; background: var(--teal); display: grid; place-items: center; flex-shrink: 0; }
    .brand-text { display: flex; flex-direction: column; line-height: 1.25; min-width: 0; }
    .brand-text strong { font-size: 1.08rem; white-space: nowrap; }
    .brand-text small { color: var(--muted); font-size: .82rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 220px; }
    .nav { display: flex; align-items: center; gap: 18px; font-weight: 700; font-size: .96rem; }
    .nav a { color: var(--ink); white-space: nowrap; padding: 6px 1px; border-bottom: 3px solid transparent; transition: color .15s; }
    .nav a:hover { color: var(--teal); text-decoration: none; }
    .nav a.active { color: var(--teal); border-bottom-color: var(--teal); }
    .nav .btn { border-bottom: none; }
    /* Boutons de la navbar : meme style que ceux du hero (page d'accueil), sans etre ecrases par .nav a */
    .nav a.btn { padding: 11px 20px; font-size: .98rem; line-height: 1.25; border-radius: 999px; white-space: nowrap; }
    .nav a.btn-primary { background: var(--teal); color: #fff; border: 1px solid transparent; }
    .nav a.btn-primary:hover { background: var(--teal-dark); color: #fff; }
    .nav a.btn-light { background: #fff; color: var(--teal-dark); border: 1px solid var(--line); }
    .nav a.btn-light:hover { background: var(--teal-light); color: var(--teal-dark); }
    .nav-tel { color: var(--teal-dark) !important; }
    .burger { display: none; background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--ink); flex-shrink: 0; padding: 6px 10px; }
    @media (max-width: 1280px) {
      .nav { gap: 13px; font-size: .92rem; }
      .brand-text small { display: none; }
    }
    @media (max-width: 1100px) {
      .burger { display: block; }
      .nav { display: none; position: absolute; top: 100%; left: 0; right: 0; background: #fff; flex-direction: column; align-items: stretch; gap: 2px; padding: 14px 20px 20px; border-bottom: 1px solid var(--line); box-shadow: var(--shadow); font-size: 1.02rem; }
      .nav.open { display: flex; }
      .nav a { padding: 11px 4px; border-bottom: 1px solid var(--line); }
      .nav a.active { border-bottom: 1px solid var(--teal); }
      .nav .btn { border-bottom: none; }
      .nav-cta { margin-top: 8px; }
      .header { position: sticky; }
    }
  `],
})
export class Header {
  private api = inject(ApiService);
  auth = inject(AuthService);
  cabinet = this.api.cabinet;
  open = signal(false);
  assetUrl = assetUrl;
  telLink = telLink;
}

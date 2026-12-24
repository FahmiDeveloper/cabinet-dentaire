import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { telLink, whatsappLink } from '../core/utils';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
  <footer class="site-footer">
    <div class="container footer-grid">
      <div class="footer-brand">
        <div class="brand-name">Cabinet<span>Dentaire</span></div>
        <p>{{ cab()?.aPropos || 'Des soins dentaires modernes, doux et personnalisés dans un environnement rassurant.' }}</p>
        <div class="socials">
          <a class="social" *ngIf="cab()?.facebookUrl" [href]="cab()?.facebookUrl" target="_blank" rel="noopener" aria-label="Facebook">f</a>
          <a class="social" *ngIf="cab()?.instagramUrl" [href]="cab()?.instagramUrl" target="_blank" rel="noopener" aria-label="Instagram">ig</a>
          <a class="social" *ngIf="cab()?.whatsapp" [href]="wa()" target="_blank" rel="noopener" aria-label="WhatsApp">w</a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Navigation</h4>
        <ul class="footer-links">
          <li><a routerLink="/">Accueil</a></li>
          <li><a routerLink="/soins">Nos soins</a></li>
          <li><a routerLink="/cabinet">Le cabinet &amp; l'équipe</a></li>
          <li><a routerLink="/rendez-vous">Prendre rendez-vous</a></li>
          <li><a routerLink="/faq">Conseils &amp; FAQ</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Nos soins</h4>
        <ul class="footer-links">
          <li><a routerLink="/soins/implantologie">Implantologie</a></li>
          <li><a routerLink="/soins/orthodontie">Orthodontie</a></li>
          <li><a routerLink="/soins/esthetique-blanchiment">Blanchiment</a></li>
          <li><a routerLink="/soins/urgences">Urgences dentaires</a></li>
          <li><a routerLink="/contact">Nous trouver</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Contact</h4>
        <ul class="footer-contact">
          <li><span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="17" height="17" fill="none"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="10" r="2.5" stroke="currentColor" stroke-width="1.7"/></svg></span><span>{{ cab()?.adresse || 'Adresse du cabinet' }}<br>{{ cab()?.ville || 'Tunis' }}</span></li>
          <li *ngIf="cab()?.telephone"><span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="17" height="17" fill="none"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span><a [href]="tel()">{{ cab()?.telephone }}</a></li>
          <li *ngIf="cab()?.email"><span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="17" height="17" fill="none"><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.7"/><path d="m3 7 9 6 9-6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></span><a [href]="'mailto:'+cab()?.email">{{ cab()?.email }}</a></li>
          <li><span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="17" height="17" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.7"/><path d="M12 7v5l3 2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></span><span style="white-space:pre-line">{{ cab()?.horaires || 'Lun - Ven : 08h30 - 17h30' }}</span></li>
        </ul>
      </div>
    </div>
    <div class="container footer-bottom">
      <span>© {{ year }} {{ cab()?.nomCabinet || 'Cabinet Dentaire' }}. Tous droits réservés.</span>
      <span><a routerLink="/admin/login" style="color:#7fa3a7">Administration</a></span>
    </div>
  </footer>
  `
})
export class FooterComponent {
  api = inject(ApiService);
  cab = this.api.cabinet;
  year = new Date().getFullYear();
  tel() { return telLink(this.cab()?.telephone); }
  wa() { return whatsappLink(this.cab()?.whatsapp); }
}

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
        <div class="brand-name">Denta<span>Care</span></div>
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
          <li><a routerLink="/cabinet">Le cabinet & l'équipe</a></li>
          <li><a routerLink="/rendez-vous">Prendre rendez-vous</a></li>
          <li><a routerLink="/faq">Conseils & FAQ</a></li>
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
          <li><span class="ic">??</span><span>{{ cab()?.adresse || 'Adresse du cabinet' }}<br>{{ cab()?.ville || 'Tunis' }}</span></li>
          <li *ngIf="cab()?.telephone"><span class="ic">?</span><a [href]="tel()">{{ cab()?.telephone }}</a></li>
          <li *ngIf="cab()?.email"><span class="ic">?</span><a [href]="'mailto:'+cab()?.email">{{ cab()?.email }}</a></li>
          <li><span class="ic">??</span><span style="white-space:pre-line">{{ cab()?.horaires || 'Lun - Ven : 08h30 - 17h30' }}</span></li>
        </ul>
      </div>
    </div>
    <div class="container footer-bottom">
      <span>© {{ year }} {{ cab()?.nomCabinet || 'Cabinet Dentaire' }}. Tous droits réservés.</span>
      <span><a routerLink="/admin/login" style="color:#7fa3a7">Espace administration</a></span>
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

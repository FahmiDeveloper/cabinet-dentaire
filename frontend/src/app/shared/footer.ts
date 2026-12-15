import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ApiService } from '../core/api.service';
import { telLink, whatsappLink } from '../core/utils';

@Component({
  selector: 'app-footer',
  imports: [CommonModule, RouterLink],
  template: `
    <footer class="footer">
      <div class="container grid cols">
        <div>
          <strong class="fname">{{ cabinet()?.nomCabinet || 'Cabinet Dentaire' }}</strong>
          <p class="muted-light">{{ cabinet()?.adresse }}<br />{{ cabinet()?.ville }}</p>
          @if (cabinet()?.telephone) { <p><a [href]="telLink(cabinet()!.telephone)">📞 {{ cabinet()!.telephone }}</a></p> }
          @if (cabinet()?.whatsapp) { <p><a [href]="whatsappLink(cabinet()!.whatsapp)" target="_blank" rel="noopener">WhatsApp : {{ cabinet()!.whatsapp }}</a></p> }
          @if (cabinet()?.email) { <p><a [href]="'mailto:' + cabinet()!.email">{{ cabinet()!.email }}</a></p> }
        </div>
        <div>
          <strong>Navigation</strong>
          <nav class="flinks">
            <a routerLink="/">Accueil</a>
            <a routerLink="/soins">Nos soins &amp; spécialités</a>
            <a routerLink="/cabinet">Le cabinet &amp; l'équipe</a>
            <a routerLink="/rendez-vous">Prendre rendez-vous</a>
            <a routerLink="/faq">Questions fréquentes</a>
            <a routerLink="/contact">Contact &amp; accès</a>
          </nav>
        </div>
        <div>
          <strong>Horaires</strong>
          <p class="muted-light pre">{{ cabinet()?.horaires || 'Horaires à venir' }}</p>
          <p><a routerLink="/admin/login" class="admin-link">🔒 Espace docteur / secrétariat (connexion)</a></p>
          @if (cabinet()?.facebookUrl) { <p><a [href]="cabinet()!.facebookUrl" target="_blank" rel="noopener">Facebook</a></p> }
          @if (cabinet()?.instagramUrl) { <p><a [href]="cabinet()!.instagramUrl" target="_blank" rel="noopener">Instagram</a></p> }
        </div>
      </div>
      <div class="container bottom">
        <small>© {{ year }} {{ cabinet()?.nomCabinet || 'Cabinet Dentaire' }} — Dentiste à {{ cabinet()?.ville || 'Tunis' }}. Tous droits réservés.</small>
      </div>
    </footer>
  `,
  styles: [`
    .footer { background: var(--teal-dark); color: #dceef1; padding: 48px 0 20px; margin-top: 0; }
    .footer a { color: #bfe6ec; }
    .footer strong { color: #fff; }
    .cols { grid-template-columns: 1.3fr 1fr 1fr; }
    .fname { font-size: 1.15rem; }
    .muted-light { color: #9fc4cc; }
    .pre { white-space: pre-line; }
    .flinks { display: flex; flex-direction: column; gap: 8px; margin-top: 12px; }
    .bottom { border-top: 1px solid rgba(255,255,255,.18); margin-top: 28px; padding-top: 16px; color: #9fc4cc; }
    @media (max-width: 800px) { .cols { grid-template-columns: 1fr; } }
  `],
})
export class Footer {
  private api = inject(ApiService);
  cabinet = this.api.cabinet;
  year = new Date().getFullYear();
  telLink = telLink;
  whatsappLink = whatsappLink;
}

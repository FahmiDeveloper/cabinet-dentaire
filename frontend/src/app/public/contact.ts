import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ApiService } from '../core/api.service';
import { SeoService } from '../core/seo.service';
import { telLink, whatsappLink, mapsEmbedUrl, mapsDirectionsUrl } from '../core/utils';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
  <section class="page-hero">
    <div class="container">
      <div class="breadcrumb"><a routerLink="/">Accueil</a> <span>/</span> <span>Contact</span></div>
      <div class="kicker">Contact &amp; accès</div>
      <h1>Nous sommes là pour vous</h1>
      <p class="lead">Appelez-nous, écrivez sur WhatsApp ou passez au cabinet. Nous vous répondons avec plaisir.</p>
    </div>
  </section>

  <section class="section">
    <div class="container contact-grid">
      <div class="contact-cards">
        <div class="info-card">
          <div class="info-icon">📍</div>
          <div>
            <h4>Adresse</h4>
            <p>{{ cab()?.adresse }}<br>{{ cab()?.ville }}</p>
            <a [href]="directions()" target="_blank" rel="noopener" class="card-link" style="margin-top:8px">Itinéraire Google Maps →</a>
          </div>
        </div>
        <div class="info-card">
          <div class="info-icon">☎</div>
          <div>
            <h4>Téléphone</h4>
            <p><a [href]="tel()" style="font-weight:700;color:var(--teal-dark);font-size:1.05rem">{{ cab()?.telephone }}</a></p>
            <p class="muted">Cliquez pour appeler</p>
          </div>
        </div>
        <div class="info-card">
          <div class="info-icon">💬</div>
          <div>
            <h4>WhatsApp</h4>
            <p><a [href]="wa()" target="_blank" rel="noopener" style="font-weight:700;color:#1a9a5c">{{ cab()?.whatsapp }}</a></p>
            <p class="muted">Réponse rapide du secrétariat</p>
          </div>
        </div>
        <div class="info-card">
          <div class="info-icon">🕒</div>
          <div>
            <h4>Horaires d'ouverture</h4>
            <p style="white-space:pre-line">{{ cab()?.horaires }}</p>
          </div>
        </div>
        <div class="row mt-8">
          <a routerLink="/rendez-vous" class="btn btn-primary">Prendre rendez-vous</a>
          <a *ngIf="cab()?.whatsapp" [href]="wa()" target="_blank" rel="noopener" class="btn btn-light">Écrire sur WhatsApp</a>
        </div>
      </div>

      <div class="map-wrap">
        <iframe [src]="mapUrl()" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Localisation du cabinet"></iframe>
      </div>
    </div>
  </section>
  `
})
export class ContactPage implements OnInit {
  api = inject(ApiService); seo = inject(SeoService); sanitizer = inject(DomSanitizer);
  cab = this.api.cabinet;
  ngOnInit() { this.seo.set('Contact & accès', 'Contactez le cabinet dentaire : téléphone, WhatsApp, adresse et horaires.'); }
  tel() { return telLink(this.cab()?.telephone); }
  wa() { return whatsappLink(this.cab()?.whatsapp); }
  directions() { return mapsDirectionsUrl(this.cab()?.mapsQuery || this.cab()?.adresse); }
  mapUrl(): SafeResourceUrl { return this.sanitizer.bypassSecurityTrustResourceUrl(mapsEmbedUrl(this.cab()?.mapsQuery || this.cab()?.adresse || 'Tunis')); }
}

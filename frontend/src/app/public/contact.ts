import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { SeoService } from '../core/seo.service';
import { mapsDirectionsUrl, mapsEmbedUrl, telLink, whatsappLink } from '../core/utils';

@Component({
  selector: 'app-contact',
  imports: [CommonModule, RouterLink],
  template: `
    <section class="section">
      <div class="container">
        <p class="kicker">Contact &amp; accès</p>
        <h1>Nous contacter et nous trouver</h1>
        <div class="grid cols">
          <div class="card box">
            <h3>Coordonnées</h3>
            @if (cabinet()?.adresse) { <p>📍 <strong>{{ cabinet()!.adresse }}</strong><br />{{ cabinet()?.ville }}</p> }
            @if (cabinet()?.telephone) { <p>📞 <a [href]="telLink(cabinet()!.telephone)"><strong>{{ cabinet()!.telephone }}</strong></a> <span class="muted">(cliquez pour appeler)</span></p> }
            @if (cabinet()?.whatsapp) { <p>💬 WhatsApp : <a [href]="whatsappLink(cabinet()!.whatsapp)" target="_blank" rel="noopener">{{ cabinet()!.whatsapp }}</a></p> }
            @if (cabinet()?.email) { <p>✉️ <a [href]="'mailto:' + cabinet()!.email">{{ cabinet()!.email }}</a></p> }
            <div class="row">
              <a routerLink="/rendez-vous" class="btn btn-primary btn-sm">Prendre rendez-vous</a>
              @if (cabinet()?.mapsQuery || cabinet()?.adresse) {
                <a [href]="mapsDirectionsUrl(cabinet()?.mapsQuery || cabinet()?.adresse)" target="_blank" rel="noopener" class="btn btn-light btn-sm">Itinéraire Google Maps</a>
              }
            </div>
            <h3 style="margin-top:26px">Horaires d'ouverture</h3>
            <p class="pre muted">{{ cabinet()?.horaires || 'Horaires à venir' }}</p>
            <div class="alert alert-info">En cas d'urgence dentaire (douleur aiguë), appelez le cabinet : un créneau prioritaire vous sera proposé.</div>
          </div>
          <div class="card map">
            <iframe title="Carte — Cabinet Dentaire" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
              [src]="mapsEmbedUrl(cabinet()?.mapsQuery || cabinet()?.adresse)"></iframe>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .cols { grid-template-columns: 1fr 1.2fr; align-items: start; margin-top: 22px; }
    .box { padding: 26px; }
    .pre { white-space: pre-line; }
    .row { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 16px; }
    .map { padding: 0; overflow: hidden; min-height: 380px; }
    .map iframe { width: 100%; height: 100%; min-height: 380px; border: 0; display: block; }
    @media (max-width: 900px) { .cols { grid-template-columns: 1fr; } }
  `],
})
export class ContactPage implements OnInit {
  private api = inject(ApiService);
  private seo = inject(SeoService);
  cabinet = this.api.cabinet;
  telLink = telLink;
  whatsappLink = whatsappLink;
  mapsEmbedUrl = mapsEmbedUrl;
  mapsDirectionsUrl = mapsDirectionsUrl;
  ngOnInit(): void {
    this.seo.set('Contact', 'Adresse, horaires, téléphone et carte Google Maps du cabinet dentaire à Tunis. Appel en un clic et itinéraire.');
    this.api.loadCabinet().subscribe({ error: () => {} });
  }
}

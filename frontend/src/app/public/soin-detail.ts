import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { Soin } from '../core/models';
import { SeoService } from '../core/seo.service';
import { assetUrl, telLink } from '../core/utils';

@Component({
  selector: 'app-soin-detail',
  imports: [CommonModule, RouterLink],
  template: `
    @if (soin(); as s) {
      <section class="section">
        <div class="container">
          <p><a routerLink="/soins">← Tous nos soins</a></p>
          <div class="grid detail">
            <div>
              <h1>{{ s.titre }}</h1>
              <p class="lead">{{ s.descriptionCourte }}</p>
              @if (s.description) { <div class="prose"><h2>Présentation</h2><p class="pre">{{ s.description }}</p></div> }
              @if (s.indications) { <div class="prose"><h2>Quand consulter ?</h2><p class="pre">{{ s.indications }}</p></div> }
              @if (s.deroulement) { <div class="prose"><h2>Déroulement</h2><p class="pre">{{ s.deroulement }}</p></div> }
              <div class="cta">
                <a [routerLink]="['/rendez-vous']" [queryParams]="{ soinId: s.id }" class="btn btn-primary">Prendre rendez-vous pour ce soin</a>
                @if (cabinet()?.telephone) { <a [href]="telLink(cabinet()!.telephone)" class="btn btn-light">📞 Appeler le cabinet</a> }
              </div>
            </div>
            <aside>
              @if (s.imageUrl) { <img class="photo card" [src]="assetUrl(s.imageUrl)" [alt]="s.titre" /> }
              <div class="card aside-box">
                <h3>En résumé</h3>
                <ul class="pre-list">{{ s.descriptionCourte }}</ul>
                <p class="muted">Un doute ? Le secrétariat vous répond et vous propose le créneau adapté (matin ou après-midi).</p>
                <a routerLink="/faq">Questions fréquentes →</a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    } @else if (error()) {
      <section class="section"><div class="container">
        <div class="alert alert-error">{{ error() }}</div>
        <a routerLink="/soins" class="btn btn-light">Voir tous les soins</a>
      </div></section>
    } @else {
      <section class="section"><div class="container"><p class="muted">Chargement du soin…</p></div></section>
    }
  `,
  styles: [`
    .detail { grid-template-columns: 1.3fr .7fr; margin-top: 10px; align-items: start; }
    .lead { font-size: 1.12rem; color: var(--muted); }
    .prose h2 { font-size: 1.4rem; margin: 28px 0 8px; }
    .pre { white-space: pre-line; }
    .cta { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 32px; }
    .photo { width: 100%; height: 260px; object-fit: cover; }
    .aside-box { padding: 22px; margin-top: 18px; }
    .pre-list { white-space: pre-line; font-weight: 700; }
    @media (max-width: 900px) { .detail { grid-template-columns: 1fr; } }
  `],
})
export class SoinDetailPage implements OnInit {
  private api = inject(ApiService);
  private route = inject(ActivatedRoute);
  private seo = inject(SeoService);
  cabinet = this.api.cabinet;
  soin = signal<Soin | null>(null);
  error = signal('');
  assetUrl = assetUrl;
  telLink = telLink;

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug') || '';
    this.api.soin(slug).subscribe({
      next: (s) => {
        this.soin.set(s);
        this.seo.set(s.titre, s.descriptionCourte || `Soin ${s.titre} au cabinet dentaire. Prenez rendez-vous en ligne.`);
      },
      error: () => this.error.set('Ce soin est introuvable ou n\'est plus publié.'),
    });
  }
}

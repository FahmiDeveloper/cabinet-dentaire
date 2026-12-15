import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { Soin } from '../core/models';
import { SoinCard } from '../shared/soin-card';
import { SeoService } from '../core/seo.service';
import { telLink, whatsappLink } from '../core/utils';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink, SoinCard],
  template: `
    <section class="hero">
      <div class="container hero-grid">
        <div>
          <p class="kicker">Cabinet dentaire à {{ cabinet()?.ville || 'Tunis' }}</p>
          <h1>Votre sourire, <span>notre priorité</span></h1>
          <p class="lead">{{ cabinet()?.aPropos || 'Soins dentaires doux et modernes : implantologie, orthodontie, esthétique dentaire et urgences.' }}</p>
          <div class="cta-row">
            <a routerLink="/rendez-vous" class="btn btn-primary">Prendre rendez-vous</a>
            @if (cabinet()?.telephone) {
              <a [href]="telLink(cabinet()!.telephone)" class="btn btn-light">📞 Urgence : appeler le cabinet</a>
            }
          </div>
          <ul class="reassure">
            <li>Sans douleur, en douceur</li>
            <li>Hygiène &amp; stérilisation strictes</li>
            <li>Réponse WhatsApp rapide</li>
          </ul>
        </div>
        <div class="hero-visual card">
          <div class="hero-photo">
            <span class="tooth" aria-hidden="true">🦷</span>
            <div>
              <strong>{{ cabinet()?.nomCabinet || 'Cabinet Dentaire' }}</strong>
              <p class="muted">{{ cabinet()?.adresse }} — {{ cabinet()?.ville }}</p>
              <p class="muted pre">{{ cabinet()?.horaires }}</p>
            </div>
          </div>
          <div class="hero-actions">
            @if (cabinet()?.whatsapp) {
              <a [href]="whatsappLink(cabinet()!.whatsapp)" target="_blank" rel="noopener" class="btn btn-wa">Écrire sur WhatsApp</a>
            }
            <a routerLink="/soins" class="btn btn-light">Découvrir nos soins</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <p class="kicker center">Nos soins phares</p>
        <h2 class="center">Des soins pour toute la famille</h2>
        @if (loading()) { <p class="center muted">Chargement des soins…</p> }
        @if (error()) { <div class="alert alert-error">{{ error() }}</div> }
        <div class="grid cards">
          @for (s of soinsPhares(); track s.id) { <app-soin-card [soin]="s" /> }
        </div>
        <p class="center" style="margin-top:28px"><a routerLink="/soins" class="btn btn-light">Voir tous nos soins</a></p>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <p class="kicker">Comment ça marche</p>
        <h2>Un rendez-vous en moins d'une minute</h2>
        <div class="grid steps">
          <div class="card step"><span class="num">1</span><h3>Choisissez votre soin</h3><p class="muted">Motif de consultation et créneau souhaité (matin ou après-midi).</p></div>
          <div class="card step"><span class="num">2</span><h3>Laissez vos coordonnées</h3><p class="muted">Nom, téléphone et un message si besoin — rien d'autre.</p></div>
          <div class="card step"><span class="num">3</span><h3>Le secrétariat vous rappelle</h3><p class="muted">Nous confirmons votre rendez-vous par téléphone ou WhatsApp.</p></div>
        </div>
        <p style="margin-top:26px"><a routerLink="/rendez-vous" class="btn btn-primary">Demander un rendez-vous</a></p>
      </div>
    </section>

    <section class="section">
      <div class="container grid two">
        <div>
          <p class="kicker">Le cabinet</p>
          <h2>Une équipe à votre écoute</h2>
          <p class="muted">{{ cabinet()?.aPropos }}</p>
          <a routerLink="/cabinet" class="btn btn-light">Rencontrer l'équipe</a>
        </div>
        <div class="card hygiene">
          <h3>Hygiène &amp; stérilisation</h3>
          <ul>
            <li>Instruments stérilisés après chaque patient</li>
            <li>Protocoles d'asepsie rigoureux</li>
            <li>Plateautechnique moderne et entretenu</li>
          </ul>
          <a routerLink="/cabinet">En savoir plus →</a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero { background: linear-gradient(140deg, #e9f5f7 0%, #f7fbfc 55%, #fff 100%); padding: 64px 0 56px; border-bottom: 1px solid var(--line); }
    .hero-grid { display: grid; grid-template-columns: 1.15fr .85fr; gap: 40px; align-items: center; }
    .hero h1 { font-size: clamp(2.2rem, 5vw, 3.6rem); margin: 0 0 16px; }
    .hero h1 span { color: var(--teal); }
    .lead { font-size: 1.15rem; color: var(--muted); max-width: 56ch; }
    .cta-row { display: flex; gap: 12px; flex-wrap: wrap; margin: 26px 0 18px; }
    .reassure { display: flex; gap: 20px; flex-wrap: wrap; list-style: none; padding: 0; margin: 0; color: var(--teal-dark); font-weight: 700; font-size: .93rem; }
    .reassure li::before { content: '✓ '; color: var(--teal); }
    .hero-visual { padding: 26px; }
    .hero-photo { display: flex; gap: 18px; align-items: flex-start; }
    .tooth { font-size: 3.2rem; line-height: 1; }
    .hero-actions { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 20px; border-top: 1px solid var(--line); padding-top: 18px; }
    .cards { grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); margin-top: 34px; }
    .steps { grid-template-columns: repeat(3, 1fr); margin-top: 30px; }
    .step { padding: 24px; }
    .step h3 { margin: 10px 0 6px; }
    .num { display: inline-grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: var(--teal); color: #fff; font-weight: 800; font-size: 1.1rem; }
    .two { grid-template-columns: 1.2fr .8fr; align-items: start; }
    .hygiene { padding: 24px 26px; }
    .hygiene ul { margin: 10px 0 14px; padding-left: 20px; }
    .pre { white-space: pre-line; }
    @media (max-width: 900px) { .hero-grid, .two, .steps { grid-template-columns: 1fr; } }
  `],
})
export class Home implements OnInit {
  private api = inject(ApiService);
  private seo = inject(SeoService);
  cabinet = this.api.cabinet;
  soins = signal<Soin[]>([]);
  soinsPhares = signal<Soin[]>([]);
  loading = signal(true);
  error = signal('');

  ngOnInit(): void {
    this.seo.set('', 'Cabinet dentaire : soins, implantologie, orthodontie, esthétique dentaire et urgences. Prenez rendez-vous en ligne.');
    this.api.loadCabinet().subscribe({ error: () => {} });
    this.api.soins().subscribe({
      next: (list) => {
        this.soins.set(list);
        const featured = list.filter((s) => s.aLaUne);
        this.soinsPhares.set(featured.length ? featured.slice(0, 6) : list.slice(0, 6));
        this.loading.set(false);
      },
      error: () => { this.error.set('Impossible de charger les soins pour le moment.'); this.loading.set(false); },
    });
  }
  telLink = telLink;
  whatsappLink = whatsappLink;
}

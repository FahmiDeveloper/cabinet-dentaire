import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { SeoService } from '../core/seo.service';
import { Soin, Faq, MembreEquipe } from '../core/models';
import { SoinCardComponent } from '../shared/soin-card';
import { telLink, whatsappLink } from '../core/utils';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, SoinCardComponent],
  template: `
  <section class="hero">
    <div class="hero-blob" aria-hidden="true"></div>
    <div class="container hero-grid">
      <div>
        <div class="kicker">Cabinet dentaire à {{ cab()?.ville || 'Tunis' }}</div>
        <h1>Un sourire sain, <span>une confiance retrouvée.</span></h1>
        <p class="lead">{{ cab()?.slogan || 'Des soins dentaires modernes et doux, dans un environnement rassurant. Votre bien-être est au cœur de chaque visite.' }}</p>
        <div class="hero-actions">
          <a routerLink="/rendez-vous" class="btn btn-primary">Prendre rendez-vous</a>
          <a [href]="tel()" class="btn btn-light" *ngIf="cab()?.telephone">📞 Urgence : appeler</a>
        </div>
        <div class="trust-row">
          <div class="trust-item"><div class="trust-icon">🛡️</div><span>Hygiène & stérilisation</span></div>
          <div class="trust-item"><div class="trust-icon">💎</div><span>Technologies modernes</span></div>
          <div class="trust-item"><div class="trust-icon">🤍</div><span>Accueil bienveillant</span></div>
        </div>
      </div>
      <div class="hero-visual">
        <img class="hero-photo" src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=80" alt="Cabinet dentaire moderne et lumineux" />
        <div class="hero-float rating">
          <div class="float-icon">😊</div>
          <div><div class="float-big">Patients sereins</div><div class="float-small">Une prise en charge douce</div></div>
        </div>
        <div class="hero-float patients">
          <div class="float-icon">⭐</div>
          <div><div class="float-big">Soins d'excellence</div><div class="float-small">Pour toute la famille</div></div>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <div class="kicker">Nos spécialités</div>
          <h2>Des soins complets pour chaque sourire</h2>
          <p class="lead">De la prévention à l'esthétique, notre équipe vous accompagne avec des solutions adaptées à vos besoins.</p>
        </div>
        <a routerLink="/soins" class="btn btn-outline">Voir tous les soins</a>
      </div>
      <div class="grid grid-4">
        <app-soin-card *ngFor="let s of featured()" [soin]="s" />
      </div>
    </div>
  </section>

  <section class="section section-alt">
    <div class="container about-grid">
      <div class="about-media">
        <img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1000&q=80" alt="Soins dentaires avec équipement moderne" />
        <div class="about-badge">
          <div class="big">100%</div>
          <div class="small">à votre écoute</div>
        </div>
      </div>
      <div>
        <div class="kicker">Le cabinet</div>
        <h2>Un cabinet moderne, pensé pour votre confort</h2>
        <p class="lead" style="margin-bottom:8px">{{ cab()?.aPropos || 'Nous accueillons chaque patient avec attention, dans un cadre calme et équipé des dernières technologies.' }}</p>
        <ul class="check-list">
          <li><span class="check">✓</span><span>Normes strictes d'hygiène et de stérilisation du matériel.</span></li>
          <li><span class="check">✓</span><span>Équipements modernes pour des diagnostics précis et des soins confortables.</span></li>
          <li><span class="check">✓</span><span>Une équipe bienveillante qui explique chaque geste et vous rassure.</span></li>
          <li><span class="check">✓</span><span>Prise en charge des urgences dentaires sur appel.</span></li>
        </ul>
        <div class="row about-actions" style="margin-top:26px">
          <a routerLink="/cabinet" class="btn btn-primary">Découvrir le cabinet</a>
          <a [href]="wa()" target="_blank" rel="noopener" class="btn btn-whatsapp" *ngIf="cab()?.whatsapp">
            <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9.37 3 4 8.1 4 14.39c0 2.45.73 4.73 2.1 6.7L4.7 27.5l6.63-1.74a12.4 12.4 0 0 0 4.67.9c6.63 0 12-5.1 12-11.38C28 8.1 22.63 3 16 3zm0 20.9c-1.5 0-2.97-.4-4.25-1.14l-.3-.18-3.93 1.03 1.05-3.76-.2-.31a8.86 8.86 0 0 1-1.42-4.85c0-4.9 4.06-8.89 9.05-8.89 4.98 0 9.04 3.99 9.04 8.9 0 4.9-4.06 8.89-9.04 8.89zm4.96-6.64c-.27-.13-1.6-.78-1.85-.87-.25-.1-.43-.13-.61.14-.18.26-.7.86-.86 1.04-.16.18-.32.2-.59.07-.27-.14-1.14-.41-2.17-1.31-.8-.7-1.34-1.57-1.5-1.83-.16-.27-.02-.41.12-.54.12-.12.27-.31.4-.47.14-.16.18-.27.27-.45.1-.18.05-.34-.02-.47-.07-.14-.61-1.45-.84-1.98-.22-.53-.45-.45-.61-.46h-.52c-.18 0-.47.07-.72.34-.25.26-.95.92-.95 2.24 0 1.32.97 2.6 1.1 2.78.14.18 1.9 2.9 4.62 4.06.65.28 1.15.44 1.55.57.65.2 1.24.17 1.7.1.52-.07 1.6-.64 1.83-1.27.23-.62.23-1.16.16-1.27-.07-.11-.25-.18-.52-.31z"/></svg>
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head centered">
        <div>
          <div class="kicker">Comment ça marche</div>
          <h2>Votre rendez-vous en 3 étapes simples</h2>
          <p class="lead">Un parcours fluide, de la prise de contact jusqu'à votre soin.</p>
        </div>
      </div>
      <div class="steps">
        <div class="card step">
          <div class="step-num">1</div>
          <h3>Choisissez votre motif</h3>
          <p>Sélectionnez le soin souhaité et le créneau qui vous convient, en ligne ou par WhatsApp.</p>
        </div>
        <div class="card step">
          <div class="step-num">2</div>
          <h3>Nous confirmons</h3>
          <p>Notre secrétariat vous rappelle rapidement pour confirmer votre rendez-vous.</p>
        </div>
        <div class="card step">
          <div class="step-num">3</div>
          <h3>On s'occupe de vous</h3>
          <p>Installez-vous sereinement : nous prenons soin de votre sourire avec douceur.</p>
        </div>
      </div>
      <div class="center mt-32">
        <a routerLink="/rendez-vous" class="btn btn-primary">Demander un rendez-vous</a>
      </div>
    </div>
  </section>

  <section class="section section-warm">
    <div class="container">
      <div class="section-head">
        <div>
          <div class="kicker">Notre équipe</div>
          <h2>Des professionnels à votre écoute</h2>
          <p class="lead">Une équipe qualifiée et bienveillante pour vous accompagner à chaque étape.</p>
        </div>
        <a routerLink="/cabinet" class="btn btn-outline">Voir le cabinet</a>
      </div>
      <div class="grid grid-3">
        <div class="card person-card" *ngFor="let m of team()">
          <img class="person-photo" [src]="m.photoUrl || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=900&q=80'" [alt]="m.nom" />
          <div class="person-body">
            <span class="role">{{ m.role }}</span>
            <h3 class="mb-0">{{ m.nom }}</h3>
            <p *ngIf="m.bio">{{ m.bio }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section" *ngIf="faqs().length">
    <div class="container">
      <div class="section-head centered">
        <div>
          <div class="kicker">Questions fréquentes</div>
          <h2>On répond à vos questions</h2>
          <p class="lead">Les réponses aux questions que nos patients nous posent le plus souvent.</p>
        </div>
      </div>
      <div class="faq-list">
        <div class="faq-item" *ngFor="let f of faqs(); let i = index" [class.open]="openFaq() === i">
          <button class="faq-q" (click)="openFaq.set(openFaq() === i ? -1 : i)">
            <span>{{ f.question }}</span>
            <span class="faq-icon">+</span>
          </button>
          <div class="faq-a" *ngIf="openFaq() === i">{{ f.reponse }}</div>
        </div>
      </div>
      <div class="center mt-32"><a routerLink="/faq" class="btn btn-outline">Toutes les questions</a></div>
    </div>
  </section>

  <section class="cta-band">
    <div class="cta-orb a" aria-hidden="true"></div>
    <div class="cta-orb b" aria-hidden="true"></div>
    <div class="container cta-inner">
      <div>
        <div class="kicker">Prêt(e) pour un plus beau sourire ?</div>
        <h2>Prenez soin de votre sourire dès aujourd'hui</h2>
        <p>Demandez un rendez-vous en ligne en moins d'une minute, ou contactez-nous directement sur WhatsApp.</p>
      </div>
      <div class="row">
        <a routerLink="/rendez-vous" class="btn btn-primary">Prendre rendez-vous</a>
        <a [href]="wa()" target="_blank" rel="noopener" class="btn btn-whatsapp" *ngIf="cab()?.whatsapp">
          <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9.37 3 4 8.1 4 14.39c0 2.45.73 4.73 2.1 6.7L4.7 27.5l6.63-1.74a12.4 12.4 0 0 0 4.67.9c6.63 0 12-5.1 12-11.38C28 8.1 22.63 3 16 3zm0 20.9c-1.5 0-2.97-.4-4.25-1.14l-.3-.18-3.93 1.03 1.05-3.76-.2-.31a8.86 8.86 0 0 1-1.42-4.85c0-4.9 4.06-8.89 9.05-8.89 4.98 0 9.04 3.99 9.04 8.9 0 4.9-4.06 8.89-9.04 8.89zm4.96-6.64c-.27-.13-1.6-.78-1.85-.87-.25-.1-.43-.13-.61.14-.18.26-.7.86-.86 1.04-.16.18-.32.2-.59.07-.27-.14-1.14-.41-2.17-1.31-.8-.7-1.34-1.57-1.5-1.83-.16-.27-.02-.41.12-.54.12-.12.27-.31.4-.47.14-.16.18-.27.27-.45.1-.18.05-.34-.02-.47-.07-.14-.61-1.45-.84-1.98-.22-.53-.45-.45-.61-.46h-.52c-.18 0-.47.07-.72.34-.25.26-.95.92-.95 2.24 0 1.32.97 2.6 1.1 2.78.14.18 1.9 2.9 4.62 4.06.65.28 1.15.44 1.55.57.65.2 1.24.17 1.7.1.52-.07 1.6-.64 1.83-1.27.23-.62.23-1.16.16-1.27-.07-.11-.25-.18-.52-.31z"/></svg>
          WhatsApp
        </a>
      </div>
    </div>
  </section>
  `
})
export class HomePage implements OnInit {
  api = inject(ApiService);
  seo = inject(SeoService);
  cab = this.api.cabinet;
  featured = signal<Soin[]>([]);
  team = signal<MembreEquipe[]>([]);
  faqs = signal<Faq[]>([]);
  openFaq = signal(0);

  ngOnInit(): void {
    this.api.loadCabinet().subscribe();
    this.seo.set('Accueil', 'Cabinet dentaire à Tunis : implantologie, orthodontie, esthétique dentaire et urgences. Prenez rendez-vous en ligne.');
    this.api.soins(true).subscribe({ next: v => this.featured.set(v.slice(0, 4)), error: () => {} });
    this.api.equipe().subscribe({ next: v => this.team.set(v.slice(0, 3)), error: () => {} });
    this.api.faq().subscribe({ next: v => this.faqs.set(v.slice(0, 4)), error: () => {} });
  }
  tel() { return telLink(this.cab()?.telephone); }
  wa() { return whatsappLink(this.cab()?.whatsapp); }
}

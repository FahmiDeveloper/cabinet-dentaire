import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { SeoService } from '../core/seo.service';
import { Faq } from '../core/models';
import { whatsappLink } from '../core/utils';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
  <section class="page-hero">
    <div class="container">
      <div class="breadcrumb"><a routerLink="/">Accueil</a> <span>/</span> <span>Conseils & FAQ</span></div>
      <div class="kicker">Conseils &amp; questions fréquentes</div>
      <h1>Vos questions, nos réponses</h1>
      <p class="lead">Retrouvez des conseils pratiques et les réponses aux questions les plus fréquentes sur les soins dentaires, l'hygiène et l'organisation du cabinet.</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="faq-list">
        <div class="faq-item" *ngFor="let f of faqs(); let i = index" [class.open]="open() === i">
          <button class="faq-q" (click)="open.set(open() === i ? -1 : i)">
            <span>{{ f.question }}</span>
            <span class="faq-icon">+</span>
          </button>
          <div class="faq-a" *ngIf="open() === i" style="white-space:pre-line">{{ f.reponse }}</div>
        </div>
      </div>

      <div class="card card-pad mt-32" style="max-width:860px;margin-left:auto;margin-right:auto;display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap;background:var(--teal-soft);border-color:#cfeae7">
        <div>
          <h3 class="mb-8">Vous avez une autre question ?</h3>
          <p class="muted mb-0">Notre équipe vous répond avec plaisir par téléphone ou WhatsApp.</p>
        </div>
        <div class="row">
          <a routerLink="/contact" class="btn btn-outline">Nous contacter</a>
          <a *ngIf="cab()?.whatsapp" [href]="wa()" target="_blank" rel="noopener" class="btn btn-primary">WhatsApp</a>
        </div>
      </div>
    </div>
  </section>
  `
})
export class FaqPage implements OnInit {
  api = inject(ApiService); seo = inject(SeoService);
  cab = this.api.cabinet;
  faqs = signal<Faq[]>([]);
  open = signal(0);
  ngOnInit() {
    this.seo.set('Conseils & FAQ', 'Conseils d\'hygiène bucco-dentaire et réponses aux questions fréquentes de nos patients.');
    this.api.faq().subscribe({ next: v => this.faqs.set(v), error: () => {} });
  }
  wa() { return whatsappLink(this.cab()?.whatsapp, 'Bonjour, j\'ai une question.'); }
}

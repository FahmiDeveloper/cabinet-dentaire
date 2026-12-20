import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { SeoService } from '../core/seo.service';
import { Soin } from '../core/models';
import { telLink, whatsappLink } from '../core/utils';

@Component({
  selector: 'app-soin-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
  <ng-container *ngIf="soin() as s">
    <section class="page-hero">
      <div class="container">
        <div class="breadcrumb"><a routerLink="/">Accueil</a> <span>/</span> <a routerLink="/soins">Nos soins</a> <span>/</span> <span>{{ s.titre }}</span></div>
        <div class="kicker">Spécialité</div>
        <h1>{{ s.titre }}</h1>
        <p class="lead">{{ s.descriptionCourte }}</p>
        <div class="row mt-24">
          <a routerLink="/rendez-vous" [queryParams]="{soin: s.id, motif: s.titre}" class="btn btn-primary">Prendre rendez-vous</a>
          <a [href]="wa()" target="_blank" rel="noopener" class="btn btn-light" *ngIf="cab()?.whatsapp">Question sur WhatsApp</a>
        </div>
      </div>
    </section>
    <section class="section">
      <div class="container about-grid">
        <div>
          <img [src]="s.imageUrl || 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=80'" [alt]="s.titre" style="border-radius:24px;box-shadow:var(--shadow-lg);width:100%;aspect-ratio:4/3.5;object-fit:cover;background:#e6efee" />
        </div>
        <div>
          <div class="kicker">À propos de ce soin</div>
          <h2>Comprendre le traitement</h2>
          <p style="color:var(--ink-soft);font-size:1.02rem;line-height:1.85;white-space:pre-line">{{ s.description }}</p>

          <div class="info-card mt-24" *ngIf="s.indications">
            <div class="info-icon">✓</div>
            <div><h4>Indications</h4><p style="white-space:pre-line">{{ s.indications }}</p></div>
          </div>
          <div class="info-card mt-16" *ngIf="s.deroulement">
            <div class="info-icon">→</div>
            <div><h4>Déroulement</h4><p style="white-space:pre-line">{{ s.deroulement }}</p></div>
          </div>
        </div>
      </div>
    </section>
    <section class="cta-band">
      <div class="container cta-inner">
        <div><h2>Besoin de ce soin ?</h2><p>Prenez rendez-vous, notre équipe vous accueille avec attention.</p></div>
        <div class="row">
          <a routerLink="/rendez-vous" [queryParams]="{soin: s.id, motif: s.titre}" class="btn btn-primary">Prendre rendez-vous</a>
          <a [href]="tel()" class="btn btn-outline" *ngIf="cab()?.telephone">Appeler le cabinet</a>
        </div>
      </div>
    </section>
  </ng-container>
  <section class="section" *ngIf="!soin() && !loading()">
    <div class="container empty"><div class="empty-icon">🔎</div><p>Soin introuvable.</p><a routerLink="/soins" class="btn btn-outline mt-16">Voir tous les soins</a></div>
  </section>
  `
})
export class SoinDetailPage implements OnInit {
  private route = inject(ActivatedRoute);
  api = inject(ApiService); seo = inject(SeoService);
  soin = signal<Soin | null>(null); loading = signal(true);
  cab = this.api.cabinet;
  ngOnInit() {
    const slug = this.route.snapshot.paramMap.get('slug') || '';
    this.api.loadCabinet().subscribe();
    this.api.soin(slug).subscribe({
      next: v => { this.soin.set(v); this.loading.set(false); this.seo.set(v.titre, v.descriptionCourte || `Découvrez notre soin : ${v.titre}.`); },
      error: () => this.loading.set(false)
    });
  }
  tel() { return telLink(this.cab()?.telephone); }
  wa() { return whatsappLink(this.cab()?.whatsapp, 'Bonjour, je souhaite des informations sur un soin.'); }
}

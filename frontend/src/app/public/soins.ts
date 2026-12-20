import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { SeoService } from '../core/seo.service';
import { Soin } from '../core/models';
import { SoinCardComponent } from '../shared/soin-card';

@Component({
  selector: 'app-soins',
  standalone: true,
  imports: [CommonModule, RouterLink, SoinCardComponent],
  template: `
  <section class="page-hero">
    <div class="container">
      <div class="breadcrumb"><a routerLink="/">Accueil</a> <span>/</span> <span>Nos soins</span></div>
      <div class="kicker">Nos soins &amp; spécialités</div>
      <h1>Des soins adaptés à chaque besoin</h1>
      <p class="lead">Découvrez nos spécialités dentaires : prévention, soins, esthétique et urgences. Chaque traitement est expliqué clairement pour vous accompagner en toute confiance.</p>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="grid grid-3">
        <app-soin-card *ngFor="let s of soins()" [soin]="s" />
      </div>
      <div class="empty" *ngIf="!loading() && soins().length === 0">
        <div class="empty-icon">🦷</div>
        <p>Les soins seront bientôt disponibles.</p>
      </div>
    </div>
  </section>
  <section class="cta-band">
    <div class="container cta-inner">
      <div>
        <h2>Un besoin particulier ?</h2>
        <p>Expliquez-nous votre situation, nous vous orienterons vers le soin adapté.</p>
      </div>
      <a routerLink="/rendez-vous" class="btn btn-primary">Demander un rendez-vous</a>
    </div>
  </section>
  `
})
export class SoinsPage implements OnInit {
  api = inject(ApiService); seo = inject(SeoService);
  soins = signal<Soin[]>([]); loading = signal(true);
  ngOnInit() {
    this.seo.set('Nos soins', 'Découvrez nos soins dentaires : implantologie, orthodontie, blanchiment, soins conservateurs, urgences et plus.');
    this.api.soins().subscribe({ next: v => { this.soins.set(v); this.loading.set(false); }, error: () => this.loading.set(false) });
  }
}

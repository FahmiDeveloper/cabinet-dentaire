import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { Soin } from '../core/models';
import { SoinCard } from '../shared/soin-card';
import { SeoService } from '../core/seo.service';

@Component({
  selector: 'app-soins',
  imports: [CommonModule, SoinCard],
  template: `
    <section class="section">
      <div class="container">
        <p class="kicker">Nos soins &amp; spécialités</p>
        <h1>Des soins adaptés à chaque sourire</h1>
        <p class="muted intro">Implantologie, orthodontie, blanchiment, soins pédiatriques, chirurgie dentaire, détartrage et urgences — cliquez sur un soin pour le détail et la demande de rendez-vous.</p>
        @if (loading()) { <p class="muted">Chargement…</p> }
        @if (error()) { <div class="alert alert-error">{{ error() }}</div> }
        <div class="grid cards">
          @for (s of soins(); track s.id) { <app-soin-card [soin]="s" /> }
        </div>
        @if (!loading() && !soins().length) { <p class="muted">Aucun soin publié pour le moment.</p> }
      </div>
    </section>
  `,
  styles: [`
    .intro { max-width: 70ch; }
    .cards { grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); margin-top: 30px; }
  `],
})
export class SoinsPage implements OnInit {
  private api = inject(ApiService);
  private seo = inject(SeoService);
  soins = signal<Soin[]>([]);
  loading = signal(true);
  error = signal('');
  ngOnInit(): void {
    this.seo.set('Nos soins', 'Découvrez les soins et spécialités du cabinet dentaire : implantologie, orthodontie, blanchiment, soins pédiatriques, chirurgie dentaire.');
    this.api.soins().subscribe({
      next: (l) => { this.soins.set(l); this.loading.set(false); },
      error: () => { this.error.set('Impossible de charger les soins.'); this.loading.set(false); },
    });
  }
}

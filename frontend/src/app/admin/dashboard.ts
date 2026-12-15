import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AdminService } from '../core/admin.service';
import { Dashboard } from '../core/models';
import { errorMessage } from '../core/interceptors';
import { formatDateTime } from '../core/utils';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterLink],
  template: `
    <h1>Tableau de bord</h1>
    <p class="muted">Vue d'ensemble des demandes de rendez-vous et des soins les plus consultés.</p>
    @if (error()) { <div class="alert alert-error">{{ error() }}</div> }
    @if (loading()) { <p class="muted">Chargement…</p> }
    @if (data(); as d) {
      <div class="grid stats">
        <a routerLink="/admin/rendez-vous" [queryParams]="{ statut: 'NOUVEAU' }" class="card stat warn"><span class="n">{{ d.nouvelles }}</span><span>Nouvelles demandes</span></a>
        <div class="card stat ok"><span class="n">{{ d.confirmees }}</span><span>Rendez-vous confirmés</span></div>
        <div class="card stat"><span class="n">{{ d.reportees }}</span><span>Reportés</span></div>
        <div class="card stat"><span class="n">{{ d.traitees }}</span><span>Traités</span></div>
        <div class="card stat"><span class="n">{{ d.total }}</span><span>Total des demandes</span></div>
      </div>

      <div class="grid two">
        <section class="card box">
          <h2>Soins les plus consultés</h2>
          @for (s of d.soinsPlusConsultes; track s.id) {
            <div class="rowline"><span>{{ s.titre }}</span><strong>{{ s.vues }} vue(s)</strong></div>
          } @empty { <p class="muted">Aucun soin pour le moment.</p> }
        </section>
        <section class="card box">
          <h2>Dernières demandes</h2>
          @for (r of d.dernieresDemandes; track r.id) {
            <div class="rowline">
              <span><strong>{{ r.nomPatient }}</strong> — {{ r.motif || 'Motif non précisé' }}<br /><small class="muted">{{ formatDateTime(r.createdAt) }}</small></span>
              <span class="badge">{{ r.statut }}</span>
            </div>
          } @empty { <p class="muted">Aucune demande pour le moment.</p> }
          <p><a routerLink="/admin/rendez-vous">Voir toutes les demandes →</a></p>
        </section>
      </div>
    }
  `,
  styles: [`
    h1 { margin-top: 0; }
    .stats { grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); margin: 22px 0; }
    .stat { padding: 20px; display: flex; flex-direction: column; gap: 4px; color: var(--ink); }
    a.stat:hover { text-decoration: none; }
    .stat .n { font-size: 2rem; font-weight: 800; color: var(--teal-dark); }
    .stat.warn { border-top: 5px solid #b7791f; }
    .stat.ok { border-top: 5px solid #1e8a4c; }
    .two { grid-template-columns: 1fr 1fr; }
    .box { padding: 22px; }
    .box h2 { font-size: 1.25rem; margin-top: 0; }
    .rowline { display: flex; justify-content: space-between; gap: 14px; padding: 10px 0; border-bottom: 1px solid var(--line); align-items: center; }
    @media (max-width: 860px) { .two { grid-template-columns: 1fr; } }
  `],
})
export class DashboardPage implements OnInit {
  private admin = inject(AdminService);
  data = signal<Dashboard | null>(null);
  loading = signal(true);
  error = signal('');
  formatDateTime = formatDateTime;
  ngOnInit(): void {
    this.admin.dashboard().subscribe({
      next: (d) => { this.data.set(d); this.loading.set(false); },
      error: (e) => { this.error.set(errorMessage(e)); this.loading.set(false); },
    });
  }
}

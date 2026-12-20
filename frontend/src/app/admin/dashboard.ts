import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { Dashboard } from '../core/models';
import { STATUT_LABELS, STATUT_CLASS } from '../core/models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
  <div class="admin-top">
    <div>
      <h1>Tableau de bord</h1>
      <p>Vue d'ensemble de l'activité du cabinet.</p>
    </div>
    <a routerLink="/admin/rendez-vous" class="btn btn-primary btn-sm">Voir les demandes</a>
  </div>

  <div class="stat-cards" *ngIf="d() as x">
    <div class="stat-card"><div class="stat-label">Nouvelles demandes</div><div class="stat-value coral">{{ x.nouvelles }}</div></div>
    <div class="stat-card"><div class="stat-label">Confirmées</div><div class="stat-value teal">{{ x.confirmees }}</div></div>
    <div class="stat-card"><div class="stat-label">Reportées</div><div class="stat-value gold">{{ x.reportees }}</div></div>
    <div class="stat-card"><div class="stat-label">Total demandes</div><div class="stat-value">{{ x.total }}</div></div>
  </div>

  <div class="grid grid-2" style="align-items:start">
    <div class="panel">
      <div class="panel-head"><h2>Dernières demandes</h2><a routerLink="/admin/rendez-vous" class="card-link">Tout voir →</a></div>
      <div class="table-wrap" *ngIf="d()?.dernieresDemandes?.length; else emptyRdv">
        <table>
          <thead><tr><th>Patient</th><th>Motif</th><th>Statut</th></tr></thead>
          <tbody>
            <tr *ngFor="let r of d()?.dernieresDemandes">
              <td><strong>{{ r.nomPatient }}</strong><div class="muted" style="font-size:.8rem">{{ r.telephone }}</div></td>
              <td>{{ r.motif || r.soinTitre || '—' }}</td>
              <td><span class="badge" [ngClass]="klass(r.statut)">{{ label(r.statut) }}</span></td>
            </tr>
          </tbody>
        </table>
      </div>
      <ng-template #emptyRdv><div class="empty"><p>Aucune demande pour le moment.</p></div></ng-template>
    </div>

    <div class="panel">
      <div class="panel-head"><h2>Soins les plus consultés</h2><a routerLink="/admin/soins" class="card-link">Gérer →</a></div>
      <div class="panel-body" *ngIf="d()?.soinsPlusConsultes?.length; else emptySoins">
        <div *ngFor="let s of d()?.soinsPlusConsultes; let i = index" style="display:flex;justify-content:space-between;gap:12px;padding:12px 0;border-bottom:1px solid var(--line-light)">
          <div style="display:flex;gap:12px;align-items:center"><span style="width:28px;height:28px;border-radius:8px;background:var(--teal-soft);color:var(--teal-dark);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:.8rem">{{ i+1 }}</span><strong>{{ s.titre }}</strong></div>
          <span class="muted">{{ s.vues }} vues</span>
        </div>
      </div>
      <ng-template #emptySoins><div class="empty"><p>Aucune donnée.</p></div></ng-template>
    </div>
  </div>
  `
})
export class DashboardPage implements OnInit {
  api = inject(ApiService);
  d = signal<Dashboard | null>(null);
  ngOnInit() { this.api.dashboard().subscribe({ next: v => this.d.set(v), error: () => {} }); }
  label(s: any) { return (STATUT_LABELS as any)[s] || s; }
  klass(s: any) { return (STATUT_CLASS as any)[s] || ''; }
}

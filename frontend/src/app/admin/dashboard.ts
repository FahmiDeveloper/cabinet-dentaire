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
    <div class="stat-card">
      <div class="stat-card-top">
        <div class="stat-label">Nouvelles demandes</div>
        <div class="stat-icon coral">&#9679;</div>
      </div>
      <div class="stat-value-row">
        <div class="stat-value">{{ x.nouvelles }}</div>
        <div class="stat-note">À traiter rapidement</div>
      </div>
    </div>
    <div class="stat-card">
      <div class="stat-card-top">
        <div class="stat-label">Confirmées</div>
        <div class="stat-icon teal">&#10003;</div>
      </div>
      <div class="stat-value-row">
        <div class="stat-value">{{ x.confirmees }}</div>
        <div class="stat-note">Rendez-vous validés</div>
      </div>
    </div>
    <div class="stat-card">
      <div class="stat-card-top">
        <div class="stat-label">Reportées</div>
        <div class="stat-icon gold">&#8634;</div>
      </div>
      <div class="stat-value-row">
        <div class="stat-value">{{ x.reportees }}</div>
        <div class="stat-note">À replanifier</div>
      </div>
    </div>
    <div class="stat-card">
      <div class="stat-card-top">
        <div class="stat-label">Total demandes</div>
        <div class="stat-icon soft">&#9776;</div>
      </div>
      <div class="stat-value-row">
        <div class="stat-value">{{ x.total }}</div>
        <div class="stat-note">Toutes les demandes reçues</div>
      </div>
    </div>
  </div>

  <div class="grid grid-2 dashboard-grid">
    <div class="panel">
      <div class="panel-head">
        <div>
          <h2>Dernières demandes</h2>
          <p class="panel-sub">Les demandes de rendez-vous les plus récentes.</p>
        </div>
        <a routerLink="/admin/rendez-vous" class="card-link">Tout voir &rarr;</a>
      </div>
      <div class="panel-body" *ngIf="d()?.dernieresDemandes?.length; else emptyRdv">
        <div class="recent-list">
          <div class="recent-card" *ngFor="let r of d()?.dernieresDemandes">
            <div class="recent-main">
              <div class="cell-main">{{ r.nomPatient }}</div>
              <div class="cell-sub">{{ r.telephone }}</div>
              <div class="recent-motif">{{ r.motif || r.soinTitre || '-' }}</div>
            </div>
            <span class="badge" [ngClass]="klass(r.statut)">{{ label(r.statut) }}</span>
          </div>
        </div>
      </div>
      <ng-template #emptyRdv><div class="empty"><p>Aucune demande pour le moment.</p></div></ng-template>
    </div>

    <div class="panel">
      <div class="panel-head">
        <div>
          <h2>Soins les plus consultés</h2>
          <p class="panel-sub">Les soins les plus vus sur le site.</p>
        </div>
        <a routerLink="/admin/soins" class="card-link">Gérer &rarr;</a>
      </div>
      <div class="panel-body" *ngIf="d()?.soinsPlusConsultes?.length; else emptySoins">
        <div class="rank-row" *ngFor="let s of d()?.soinsPlusConsultes; let i = index">
          <div class="rank-left">
            <span class="rank-num">{{ i+1 }}</span>
            <div>
              <div class="cell-main">{{ s.titre }}</div>
              <div class="cell-sub">Soin du cabinet</div>
            </div>
          </div>
          <span class="rank-value">{{ s.vues }} vues</span>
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

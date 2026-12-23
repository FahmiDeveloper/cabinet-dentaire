import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../core/api.service';
import { Demande, StatutRdv, STATUT_LABELS, STATUT_CLASS } from '../core/models';
import { errorMessage } from '../core/interceptors';

@Component({
  selector: 'app-rdv-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <div class="admin-page-head">
    <div class="admin-top">
      <div>
        <h1>Demandes de rendez-vous</h1>
        <p>Consultez les demandes reçues et mettez à jour leur statut.</p>
      </div>
    </div>
    <div class="admin-actions-row">
      <div class="row rdv-filters">
        <select class="rdv-filter-select" [(ngModel)]="filter" (ngModelChange)="load()">
          <option value="">Tous les statuts</option>
          <option value="NOUVEAU">Nouveau</option>
          <option value="CONFIRME">Confirmé</option>
          <option value="REPORTE">Reporté</option>
          <option value="TRAITE">Traité</option>
        </select>
        <input class="rdv-search-input" [ngModel]="search()" (ngModelChange)="search.set($event)" placeholder="Rechercher (nom, téléphone, motif)" />
      </div>
    </div>
  </div>

  <div class="alert alert-ok" *ngIf="msg()">{{ msg() }}</div>
  <div class="alert alert-err" *ngIf="err()">{{ err() }}</div>

  <div class="panel">
    <div class="panel-head panel-head-wrap">
      <div>
        <h2>{{ filteredItems().length }} demande(s)</h2>
        <p class="panel-sub">Gérez les demandes reçues depuis le site.</p>
      </div>
      <button class="btn btn-primary btn-sm rdv-refresh-btn" (click)="load()">Actualiser</button>
    </div>
    <div class="panel-body" *ngIf="filteredItems().length; else empty">
      <div class="rdv-cards">
        <article class="rdv-card" *ngFor="let r of filteredItems()">
          <div class="rdv-card-main">
            <div class="rdv-card-top">
              <div class="cell-main">{{ r.nomPatient }}</div>
              <span class="badge" [ngClass]="klass(r.statut)">{{ label(r.statut) }}</span>
            </div>
            <div class="rdv-details-grid">
              <div class="rdv-detail"><span class="detail-label">Téléphone :</span> {{ r.telephone || '—' }}</div>
              <div class="rdv-detail"><span class="detail-label">Motif :</span> {{ r.motif || r.soinTitre || '—' }}</div>
              <div class="rdv-detail" *ngIf="r.message"><span class="detail-label">Message :</span> {{ r.message }}</div>
              <div class="rdv-detail"><span class="detail-label">Créneau :</span> {{ creneauLabel(r.creneau) }}</div>
              <div class="rdv-detail"><span class="detail-label">Date souhaitée :</span> {{ formatDateSouhaitee(r.dateSouhaitee) }}</div>
              <div class="rdv-detail"><span class="detail-label">Reçu le :</span> {{ r.createdAt | date:'dd/MM/yyyy HH:mm' }}</div>
            </div>
          </div>

          <div class="rdv-card-actions">
            <label class="rdv-field">
              <span class="rdv-meta-label">Statut</span>
              <select class="rdv-select" [ngModel]="r.statut" (ngModelChange)="changeStatut(r, $event)">
                <option value="NOUVEAU">Nouveau</option>
                <option value="CONFIRME">Confirmé</option>
                <option value="REPORTE">Reporté</option>
                <option value="TRAITE">Traité</option>
              </select>
            </label>

            <label class="rdv-field rdv-note-field">
              <span class="rdv-meta-label">Note interne</span>
              <div class="note-cell">
                <input [(ngModel)]="r.noteInterne" (ngModelChange)="onNoteChange(r)" placeholder="Note (ex: rappelé)" class="note-input" />
                <button *ngIf="isNoteDirty(r)" class="btn btn-light btn-sm note-ok" (click)="saveNote(r)">OK</button>
              </div>
            </label>

            <div class="rdv-delete-wrap">
              <span class="rdv-meta-label">Action</span>
              <button class="btn btn-light btn-sm btn-danger-soft rdv-delete-btn" (click)="remove(r)">Supprimer</button>
            </div>
          </div>
        </article>
      </div>
    </div>
    <ng-template #empty><div class="empty"><div class="empty-icon">&#9993;</div><p>Aucune demande de rendez-vous pour le moment.</p></div></ng-template>
  </div>
  `
})
export class RdvAdminPage implements OnInit {
  api = inject(ApiService);
  items = signal<Demande[]>([]);
  filter: '' | StatutRdv = '';
  search = signal('');
  msg = signal(''); err = signal('');
  private savedNotes: Record<number, string> = {};
  private dirtyNotes = signal<Record<number, boolean>>({});
  filteredItems = computed(() => {
    const q = this.search().trim().toLowerCase();
    if (!q) return this.items();
    return this.items().filter(r => [r.nomPatient, r.telephone, r.motif, r.soinTitre, r.message]
      .some(v => (v || '').toLowerCase().includes(q)));
  });
  ngOnInit() { this.load(); }
  load() {
    this.api.adminDemandes(this.filter || undefined).subscribe({
      next: v => {
        this.items.set(v);
        const snap: Record<number, string> = {};
        v.forEach(d => snap[d.id] = d.noteInterne || '');
        this.savedNotes = snap;
        this.dirtyNotes.set({});
      },
      error: e => this.err.set(errorMessage(e))
    });
  }
  onNoteChange(r: Demande) {
    const current = (r.noteInterne || '');
    const saved = this.savedNotes[r.id] || '';
    this.dirtyNotes.set({ ...this.dirtyNotes(), [r.id]: current !== saved });
  }
  isNoteDirty(r: Demande): boolean { return !!this.dirtyNotes()[r.id]; }
  creneauLabel(c: any) { return c === 'MATIN' ? 'Matin' : c === 'APRES_MIDI' ? 'Après-midi' : '—'; }
  formatDateSouhaitee(v?: string | null) {
    if (!v) return '\u2014';
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(v);
    if (!m) return v;
    return m[3] + '/' + m[2] + '/' + m[1];
  }
  label(s: any) { return (STATUT_LABELS as any)[s] || s; }
  klass(s: any) { return (STATUT_CLASS as any)[s] || ''; }
  changeStatut(r: Demande, statut: StatutRdv) {
    this.api.updateDemande(r.id, { statut, noteInterne: r.noteInterne }).subscribe({
      next: v => { r.statut = v.statut; this.flash('Statut mis à jour.'); },
      error: e => this.err.set(errorMessage(e))
    });
  }
  saveNote(r: Demande) {
    const note = r.noteInterne || '';
    this.api.updateDemande(r.id, { statut: r.statut, noteInterne: note }).subscribe({
      next: () => {
        r.noteInterne = note;
        this.savedNotes[r.id] = note;
        this.dirtyNotes.set({ ...this.dirtyNotes(), [r.id]: false });
        this.flash('Note enregistrée.');
      },
      error: e => this.err.set(errorMessage(e))
    });
  }
  remove(r: Demande) {
    if (!confirm('Supprimer cette demande ?')) return;
    this.api.deleteDemande(r.id).subscribe({ next: () => { this.items.set(this.items().filter(x => x.id !== r.id)); this.flash('Demande supprimée.'); }, error: e => this.err.set(errorMessage(e)) });
  }
  flash(m: string) { this.msg.set(m); setTimeout(() => this.msg.set(''), 2500); }
}


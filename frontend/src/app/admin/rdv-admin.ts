import { Component, OnInit, inject, signal } from '@angular/core';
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
  <div class="admin-top">
    <div>
      <h1>Demandes de rendez-vous</h1>
      <p>Consultez les demandes reçues et mettez à jour leur statut.</p>
    </div>
    <div class="row">
      <select class="field" style="padding:10px 14px;border:1px solid var(--line);border-radius:10px;font:inherit" [(ngModel)]="filter" (ngModelChange)="load()">
        <option value="">Tous les statuts</option>
        <option value="NOUVEAU">Nouveau</option>
        <option value="CONFIRME">Confirmé</option>
        <option value="REPORTE">Reporté</option>
        <option value="TRAITE">Traité</option>
      </select>
      <button class="btn btn-light btn-sm" (click)="load()">Actualiser</button>
    </div>
  </div>

  <div class="alert alert-ok" *ngIf="msg()">{{ msg() }}</div>
  <div class="alert alert-err" *ngIf="err()">{{ err() }}</div>

  <div class="panel">
    <div class="panel-head"><h2>{{ items().length }} demande(s)</h2></div>
    <div class="table-wrap" *ngIf="items().length; else empty">
      <table>
        <thead><tr><th>Patient</th><th>Motif</th><th>Créneau</th><th>Reçu le</th><th>Statut</th><th>Note interne</th><th>Actions</th></tr></thead>
        <tbody>
          <tr *ngFor="let r of items()">
            <td><strong>{{ r.nomPatient }}</strong><div class="muted" style="font-size:.8rem">{{ r.telephone }}</div></td>
            <td>{{ r.motif || r.soinTitre || '—' }}<div class="muted" style="font-size:.78rem" *ngIf="r.message">{{ r.message }}</div></td>
            <td>{{ creneauLabel(r.creneau) }}<div class="muted" style="font-size:.78rem" *ngIf="r.dateSouhaitee">{{ r.dateSouhaitee }}</div></td>
            <td style="white-space:nowrap">{{ r.createdAt | date:'dd/MM/yyyy HH:mm' }}</td>
            <td>
              <select [ngModel]="r.statut" (ngModelChange)="changeStatut(r, $event)" style="padding:8px 10px;border-radius:10px;border:1px solid var(--line);font:inherit;font-size:.85rem">
                <option value="NOUVEAU">Nouveau</option>
                <option value="CONFIRME">Confirmé</option>
                <option value="REPORTE">Reporté</option>
                <option value="TRAITE">Traité</option>
              </select>
            </td>
            <td style="min-width:240px">
              <div class="note-cell">
                <input [(ngModel)]="r.noteInterne" (ngModelChange)="onNoteChange(r)" placeholder="Note (ex: rappelé)" class="note-input" />
                <button *ngIf="isNoteDirty(r)" class="btn btn-light btn-sm note-ok" (click)="saveNote(r)">OK</button>
              </div>
            </td>
            <td style="white-space:nowrap"><button class="btn btn-light btn-sm btn-danger-soft" (click)="remove(r)">Supprimer</button></td>
          </tr>
        </tbody>
      </table>
    </div>
    <ng-template #empty><div class="empty"><div class="empty-icon">📅</div><p>Aucune demande de rendez-vous pour le moment.</p></div></ng-template>
  </div>
  `
})
export class RdvAdminPage implements OnInit {
  api = inject(ApiService);
  items = signal<Demande[]>([]);
  filter: '' | StatutRdv = '';
  msg = signal(''); err = signal('');
  private savedNotes: Record<number, string> = {};
  private dirtyNotes = signal<Record<number, boolean>>({});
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
        // replace signal object so *ngIf re-evaluates reliably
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

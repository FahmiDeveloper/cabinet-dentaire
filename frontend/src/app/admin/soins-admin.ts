import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../core/api.service';
import { Soin } from '../core/models';
import { errorMessage } from '../core/interceptors';

@Component({
  selector: 'app-soins-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <div class="admin-page-head">
    <div class="admin-top">
      <div><h1>Soins & spécialités</h1><p>Ajoutez, modifiez ou masquez les soins affichés sur le site.</p></div>
    </div>
    <div class="admin-actions-row">
      <div></div>
      <button class="btn btn-primary btn-sm" (click)="newItem()">+ Nouveau soin</button>
    </div>
  </div>
  <div class="alert alert-ok" *ngIf="msg()">{{ msg() }}</div>
  <div class="alert alert-err" *ngIf="err()">{{ err() }}</div>

  <div class="panel mb-24" *ngIf="editing() as f">
    <div class="panel-head"><h2>{{ f.id ? 'Modifier le soin' : 'Nouveau soin' }}</h2></div>
    <div class="panel-body">
      <div class="form-grid">
        <div class="field"><label>Titre *</label><input [(ngModel)]="f.titre" /></div>
        <div class="field"><label>Slug (URL)</label><input [(ngModel)]="f.slug" placeholder="auto depuis le titre" /></div>
        <div class="field full"><label>Description courte</label><input [(ngModel)]="f.descriptionCourte" /></div>
        <div class="field full"><label>Description</label><textarea [(ngModel)]="f.description" rows="4"></textarea></div>
        <div class="field"><label>Indications</label><textarea [(ngModel)]="f.indications" rows="3"></textarea></div>
        <div class="field"><label>Déroulement</label><textarea [(ngModel)]="f.deroulement" rows="3"></textarea></div>
        <div class="field"><label>Image (URL)</label><input [(ngModel)]="f.imageUrl" placeholder="https://..." /></div>
        <div class="field"><label>Icône</label>
          <select [(ngModel)]="f.icone">
            <option value="shield">Bouclier (soins)</option><option value="implant">Implant</option><option value="align">Alignement</option>
            <option value="sparkle">Éclat / esthétique</option><option value="child">Enfant</option><option value="surgery">Chirurgie</option>
            <option value="clean">Hygiène</option><option value="urgent">Urgence</option>
          </select>
        </div>
        <div class="field"><label>Ordre</label><input type="number" [(ngModel)]="f.ordre" /></div>
        <div class="field" style="display:flex;gap:18px;align-items:flex-end;padding-bottom:10px">
          <label style="display:flex;gap:8px;align-items:center;font-weight:600"><input type="checkbox" [(ngModel)]="f.visible" /> Visible</label>
          <label style="display:flex;gap:8px;align-items:center;font-weight:600"><input type="checkbox" [(ngModel)]="f.aLaUne" /> À la une (accueil)</label>
        </div>
      </div>
      <div class="row mt-24">
        <button class="btn btn-primary" (click)="save()">Enregistrer</button>
        <button class="btn btn-light" (click)="editing.set(null)">Annuler</button>
      </div>
    </div>
  </div>

  <div class="panel">
    <div class="panel-head"><h2>{{ items().length }} soin(s)</h2></div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Ordre</th><th>Titre</th><th>Visible</th><th>À la une</th><th>Vues</th><th></th></tr></thead>
        <tbody>
          <tr *ngFor="let s of items()">
            <td>{{ s.ordre }}</td>
            <td><strong>{{ s.titre }}</strong><div class="muted" style="font-size:.8rem">/{{ s.slug }}</div></td>
            <td>{{ s.visible ? 'Oui' : 'Non' }}</td>
            <td>{{ s.aLaUne ? '✓' : '-' }}</td>
            <td>{{ s.vues }}</td>
            <td class="row" style="gap:8px">
              <button class="btn btn-light btn-sm" (click)="edit(s)">Modifier</button>
              <button class="btn btn-light btn-sm" style="color:#c94a3a" (click)="remove(s)">Supprimer</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
  `
})
export class SoinsAdminPage implements OnInit {
  api = inject(ApiService);
  items = signal<Soin[]>([]);
  editing = signal<Partial<Soin> | null>(null);
  msg = signal(''); err = signal('');
  ngOnInit() { this.load(); }
  load() { this.api.adminSoins().subscribe({ next: v => this.items.set(v), error: e => this.err.set(errorMessage(e)) }); }
  newItem() { this.editing.set({ titre:'', slug:'', descriptionCourte:'', description:'', indications:'', deroulement:'', imageUrl:'', icone:'shield', aLaUne:false, visible:true, ordre:0 }); }
  edit(s: Soin) { this.editing.set({ ...s }); }
  save() {
    const v = this.editing(); if (!v || !v.titre) return;
    this.api.saveSoin(v).subscribe({ next: () => { this.msg.set('Soin enregistré.'); this.editing.set(null); this.load(); setTimeout(()=>this.msg.set(''),2500); }, error: e => this.err.set(errorMessage(e)) });
  }
  remove(s: Soin) { if (!confirm('Supprimer ce soin ?')) return; this.api.deleteSoin(s.id).subscribe({ next: () => { this.load(); this.msg.set('Soin supprimé.'); setTimeout(()=>this.msg.set(''),2500); }, error: e => this.err.set(errorMessage(e)) }); }
}

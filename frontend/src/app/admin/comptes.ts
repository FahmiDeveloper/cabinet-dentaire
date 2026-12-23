import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../core/api.service';
import { SessionUser } from '../core/models';
import { errorMessage } from '../core/interceptors';

@Component({
  selector: 'app-comptes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <div class="admin-page-head">
    <div class="admin-top">
      <div><h1>Comptes</h1><p>Gérez les accès (maximum 2 comptes : docteur + secrétariat).</p></div>
    </div>
    <div class="admin-actions-row">
      <div></div>
      <button class="btn btn-primary btn-sm" (click)="newItem()" [disabled]="items().length >= 2">+ Nouveau compte</button>
    </div>
  </div>
  <div class="alert alert-ok" *ngIf="msg()">{{ msg() }}</div>
  <div class="alert alert-err" *ngIf="err()">{{ err() }}</div>

  <div class="panel mb-24" *ngIf="editing() as u">
    <div class="panel-head"><h2>{{ u.id ? 'Modifier le compte' : 'Nouveau compte' }}</h2></div>
    <div class="panel-body">
      <div class="form-grid">
        <div class="field"><label>Nom</label><input [(ngModel)]="u.nom" /></div>
        <div class="field"><label>Email</label><input [(ngModel)]="u.email" type="email" /></div>
        <div class="field"><label>Rôle</label>
          <select [(ngModel)]="u.role"><option value="DOCTEUR">Docteur</option><option value="SECRETARIAT">Secrétariat</option></select>
        </div>
        <div class="field"><label>Mot de passe {{ u.id ? '(laisser vide pour ne pas changer)' : '*' }}</label><input [(ngModel)]="u.password" type="password" /></div>
        <div class="field" style="align-self:end"><label style="display:flex;gap:8px;align-items:center;font-weight:600"><input type="checkbox" [(ngModel)]="u.actif" /> Compte actif</label></div>
      </div>
      <p class="form-note">Le secrétariat peut gérer uniquement les demandes de rendez-vous.</p>
      <div class="row mt-16"><button class="btn btn-primary btn-sm" (click)="save()">Enregistrer</button><button class="btn btn-light btn-sm" (click)="editing.set(null)">Annuler</button></div>
    </div>
  </div>

  <div class="panel">
    <div class="panel-head"><h2>{{ items().length }} / 2 compte(s)</h2></div>
    <div class="table-wrap">
      <table><thead><tr><th>Nom</th><th>Email</th><th>Rôle</th><th>Actif</th><th></th></tr></thead>
        <tbody>
          <tr *ngFor="let u of items()">
            <td><strong>{{ u.nom }}</strong></td><td>{{ u.email }}</td><td>{{ u.role === 'DOCTEUR' ? 'Docteur' : 'Secrétariat' }}</td><td>{{ u.actif ? 'Oui' : 'Non' }}</td>
            <td class="row" style="gap:8px"><button class="btn btn-light btn-sm" (click)="edit(u)">Modifier</button><button class="btn btn-light btn-sm" style="color:#c94a3a" (click)="remove(u)">Supprimer</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
  `
})
export class ComptesPage implements OnInit {
  api = inject(ApiService);
  items = signal<SessionUser[]>([]);
  editing = signal<any | null>(null);
  msg = signal(''); err = signal('');
  ngOnInit() { this.load(); }
  load() { this.api.comptes().subscribe({ next: v => this.items.set(v), error: e => this.err.set(errorMessage(e)) }); }
  newItem() { this.editing.set({ nom:'', email:'', role:'SECRETARIAT', password:'', actif:true }); }
  edit(u: SessionUser) { this.editing.set({ ...u, password:'' }); }
  save() { const v = this.editing(); if (!v?.nom || !v?.email) return; this.api.saveCompte(v).subscribe({ next: () => { this.msg.set('Compte enregistré.'); this.editing.set(null); this.load(); setTimeout(()=>this.msg.set(''),2500); }, error: e => this.err.set(errorMessage(e)) }); }
  remove(u: SessionUser) { if (!confirm('Supprimer ce compte ?')) return; this.api.deleteCompte(u.id).subscribe({ next: () => { this.msg.set('Compte supprimé.'); this.load(); }, error: e => this.err.set(errorMessage(e)) }); }
}

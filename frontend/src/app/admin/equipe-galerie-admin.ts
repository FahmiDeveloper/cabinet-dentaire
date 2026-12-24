import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../core/api.service';
import { MembreEquipe, PhotoGalerie } from '../core/models';
import { errorMessage } from '../core/interceptors';

@Component({
  selector: 'app-equipe-galerie-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <div class="admin-page-head">
    <div class="admin-top">
      <div><h1>Équipe & Galerie</h1><p>Gérez les membres de l'équipe et les photos du cabinet.</p></div>
    </div>
  </div>
  <div class="alert alert-ok" *ngIf="msg()">{{ msg() }}</div>
  <div class="alert alert-err" *ngIf="err()">{{ err() }}</div>

  <div class="panel mb-24">
    <div class="panel-head panel-head-wrap">
      <div><h2>Membres de l'équipe</h2><p class="panel-sub">Ajoutez ou modifiez les membres visibles sur le site.</p></div>
      <button class="btn btn-primary btn-sm" (click)="newMember()">+ Membre</button>
    </div>
    <div class="panel-body" *ngIf="editingM() as m">
      <div class="form-grid equipe-form-grid">
        <div class="field"><label>Nom *</label><input [(ngModel)]="m.nom" /></div>
        <div class="field"><label>Rôle</label><input [(ngModel)]="m.role" placeholder="ex: Chirurgien-dentiste" /></div>
        <div class="field full"><label>Bio</label><textarea [(ngModel)]="m.bio" rows="3"></textarea></div>
        <div class="field"><label>Photo (URL)</label><input [(ngModel)]="m.photoUrl" /></div>
        <div class="field"><label>Ordre</label><input type="number" [(ngModel)]="m.ordre" /></div>
        <div class="field soin-checks-field">
          <span class="field-label-spacer" aria-hidden="true">Options</span>
          <div class="soin-checks">
            <label class="check-inline"><input type="checkbox" [(ngModel)]="m.visible" /> Visible</label>
          </div>
        </div>
      </div>
      <div class="row mt-16"><button class="btn btn-primary btn-sm" (click)="saveMember()">Enregistrer</button><button class="btn btn-light btn-sm" (click)="editingM.set(null)">Annuler</button></div>
    </div>
    <div class="table-wrap desktop-only">
      <table><thead><tr><th>Ordre</th><th>Nom</th><th>Rôle</th><th>Visible</th><th></th></tr></thead>
        <tbody>
          <tr *ngFor="let m of team()">
            <td>{{ m.ordre }}</td><td><strong>{{ m.nom }}</strong></td><td>{{ m.role || '-' }}</td><td>{{ m.visible ? 'Oui' : 'Non' }}</td>
            <td class="row" style="gap:8px"><button class="btn btn-light btn-sm" (click)="editingM.set({...m})">Modifier</button><button class="btn btn-light btn-sm btn-danger-soft" (click)="removeMember(m)">Supprimer</button></td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="panel-body mobile-only" *ngIf="team().length; else noTeam">
      <div class="admin-cards">
        <article class="admin-card" *ngFor="let m of team()">
          <div class="admin-card-main">
            <div class="admin-card-top">
              <div>
                <div class="cell-main">{{ m.nom }}</div>
                <div class="cell-sub"><span class="detail-label">Rôle :</span> {{ m.role || '—' }}</div>
                <div class="cell-sub"><span class="detail-label">Visible :</span> {{ m.visible ? 'Oui' : 'Non' }}</div>
              </div>
            </div>
          </div>
          <div class="admin-card-actions">
            <button class="btn btn-light btn-sm" (click)="editingM.set({...m})">Modifier</button>
            <button class="btn btn-light btn-sm btn-danger-soft" (click)="removeMember(m)">Supprimer</button>
          </div>
        </article>
      </div>
    </div>
    <ng-template #noTeam><div class="empty mobile-only"><p>Aucun membre pour le moment.</p></div></ng-template>
  </div>

  <div class="panel">
    <div class="panel-head panel-head-wrap">
      <div><h2>Galerie photos</h2><p class="panel-sub">Gérez les photos affichées dans la galerie.</p></div>
      <button class="btn btn-primary btn-sm" (click)="newPhoto()">+ Photo</button>
    </div>
    <div class="panel-body" *ngIf="editingP() as p">
      <div class="form-grid equipe-form-grid">
        <div class="field"><label>Titre</label><input [(ngModel)]="p.titre" /></div>
        <div class="field"><label>Catégorie</label>
          <select [(ngModel)]="p.categorie"><option value="CABINET">Cabinet</option><option value="EQUIPE">Équipe</option><option value="EQUIPEMENT">Équipement</option></select>
        </div>
        <div class="field full"><label>Image (URL) *</label><input [(ngModel)]="p.imageUrl" placeholder="https://..." /></div>
        <div class="field"><label>Ordre</label><input type="number" [(ngModel)]="p.ordre" /></div>
        <div class="field soin-checks-field">
          <span class="field-label-spacer" aria-hidden="true">Options</span>
          <div class="soin-checks">
            <label class="check-inline"><input type="checkbox" [(ngModel)]="p.visible" /> Visible</label>
          </div>
        </div>
      </div>
      <div class="row mt-16"><button class="btn btn-primary btn-sm" (click)="savePhoto()">Enregistrer</button><button class="btn btn-light btn-sm" (click)="editingP.set(null)">Annuler</button></div>
    </div>
    <div class="table-wrap desktop-only">
      <table><thead><tr><th>Aperçu</th><th>Titre</th><th>Catégorie</th><th>Visible</th><th></th></tr></thead>
        <tbody>
          <tr *ngFor="let p of photos()">
            <td><img [src]="p.imageUrl" alt="" style="width:72px;height:52px;object-fit:cover;border-radius:8px;background:#eef4f4" /></td>
            <td><strong>{{ p.titre || '-' }}</strong></td><td>{{ p.categorie }}</td><td>{{ p.visible ? 'Oui' : 'Non' }}</td>
            <td class="row" style="gap:8px"><button class="btn btn-light btn-sm" (click)="editingP.set({...p})">Modifier</button><button class="btn btn-light btn-sm btn-danger-soft" (click)="removePhoto(p)">Supprimer</button></td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="panel-body mobile-only" *ngIf="photos().length; else noPhotos">
      <div class="admin-cards">
        <article class="admin-card" *ngFor="let p of photos()">
          <div class="admin-card-main">
            <div class="admin-card-top">
              <div class="admin-card-media">
                <img [src]="p.imageUrl" alt="" class="admin-card-thumb" />
                <div>
                  <div class="cell-main">{{ p.titre || 'Sans titre' }}</div>
                  <div class="cell-sub"><span class="detail-label">Catégorie :</span> {{ p.categorie }}</div>
                  <div class="cell-sub"><span class="detail-label">Visible :</span> {{ p.visible ? 'Oui' : 'Non' }}</div>
                </div>
              </div>
            </div>
          </div>
          <div class="admin-card-actions">
            <button class="btn btn-light btn-sm" (click)="editingP.set({...p})">Modifier</button>
            <button class="btn btn-light btn-sm btn-danger-soft" (click)="removePhoto(p)">Supprimer</button>
          </div>
        </article>
      </div>
    </div>
    <ng-template #noPhotos><div class="empty mobile-only"><p>Aucune photo pour le moment.</p></div></ng-template>
  </div>
  `
})
export class EquipeGalerieAdminPage implements OnInit {
  api = inject(ApiService);
  team = signal<MembreEquipe[]>([]); photos = signal<PhotoGalerie[]>([]);
  editingM = signal<Partial<MembreEquipe> | null>(null);
  editingP = signal<Partial<PhotoGalerie> | null>(null);
  msg = signal(''); err = signal('');
  ngOnInit() { this.load(); }
  load() { this.api.adminEquipe().subscribe({ next: v => this.team.set(v) }); this.api.adminGalerie().subscribe({ next: v => this.photos.set(v) }); }
  newMember() { this.editingM.set({ nom:'', role:'', bio:'', photoUrl:'', ordre:0, visible:true }); }
  saveMember() { const v = this.editingM(); if (!v?.nom) return; this.api.saveMembre(v).subscribe({ next: () => { this.flash('Membre enregistré.'); this.editingM.set(null); this.load(); }, error: e => this.err.set(errorMessage(e)) }); }
  removeMember(m: MembreEquipe) { if (!confirm('Supprimer ce membre ?')) return; this.api.deleteMembre(m.id).subscribe({ next: () => { this.flash('Membre supprimé.'); this.load(); } }); }
  newPhoto() { this.editingP.set({ titre:'', categorie:'CABINET', imageUrl:'', ordre:0, visible:true }); }
  savePhoto() { const v = this.editingP(); if (!v?.imageUrl) return; this.api.savePhoto(v).subscribe({ next: () => { this.flash('Photo enregistrée.'); this.editingP.set(null); this.load(); }, error: e => this.err.set(errorMessage(e)) }); }
  removePhoto(p: PhotoGalerie) { if (!confirm('Supprimer cette photo ?')) return; this.api.deletePhoto(p.id).subscribe({ next: () => { this.flash('Photo supprimée.'); this.load(); } }); }
  flash(m: string) { this.msg.set(m); setTimeout(()=>this.msg.set(''),2500); }
}

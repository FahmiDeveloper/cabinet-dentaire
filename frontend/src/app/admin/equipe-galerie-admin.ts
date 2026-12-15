import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../core/admin.service';
import { MembreEquipe, PhotoGalerie } from '../core/models';
import { errorMessage } from '../core/interceptors';
import { assetUrl, initials } from '../core/utils';

const emptyMembre = (): MembreEquipe => ({ id: 0, nom: '', role: '', bio: '', photoUrl: '', ordre: 0, visible: true });
const emptyPhoto = (): PhotoGalerie => ({ id: 0, titre: '', categorie: 'CABINET', imageUrl: '', ordre: 0, visible: true });

@Component({
  selector: 'app-equipe-galerie-admin',
  imports: [CommonModule, FormsModule],
  template: `
    <h1>Équipe &amp; galerie</h1>
    <p class="muted">Gérez les photos du cabinet, des équipements et de l'équipe (page « Le cabinet &amp; l'équipe »).</p>
    @if (error()) { <div class="alert alert-error">{{ error() }}</div> }
    @if (success()) { <div class="alert alert-success">{{ success() }}</div> }

    <div class="grid layout">
      <section class="card box">
        <h2>{{ membreForm.id ? 'Modifier un membre' : 'Nouveau membre' }}</h2>
        <form (ngSubmit)="saveMembre()" #fm="ngForm">
          <div class="field"><label>Nom *</label><input name="nom" required [(ngModel)]="membreForm.nom" placeholder="Dr … / Assistante …" /></div>
          <div class="field"><label>Rôle</label><input name="role" [(ngModel)]="membreForm.role" placeholder="Chirurgien-dentiste, Assistante…" /></div>
          <div class="field"><label>Bio / parcours</label><textarea name="bio" rows="3" [(ngModel)]="membreForm.bio"></textarea></div>
          <div class="field"><label>Photo</label><input name="photo" [(ngModel)]="membreForm.photoUrl" placeholder="/uploads/… ou URL" /><input type="file" accept="image/*" (change)="onFile($event, 'membre')" />
            @if (membreForm.photoUrl) { <img class="preview" [src]="assetUrl(membreForm.photoUrl)" alt="" /> }</div>
          <div class="field"><label>Ordre</label><input type="number" name="ordre" [(ngModel)]="membreForm.ordre" /></div>
          <label class="check"><input type="checkbox" name="vis" [(ngModel)]="membreForm.visible" /> Visible</label>
          <div class="btnrow"><button class="btn btn-primary" [disabled]="fm.invalid">Enregistrer</button>
            @if (membreForm.id) { <button type="button" class="btn btn-light" (click)="membreForm = emptyMembre()">Annuler</button> }</div>
        </form>
        <div class="items">
          @for (m of membres(); track m.id) {
            <div class="rowline card mini">
              @if (m.photoUrl) { <img [src]="assetUrl(m.photoUrl)" alt="" /> } @else { <span class="avatar">{{ initials(m.nom) }}</span> }
              <span class="grow"><strong>{{ m.nom }}</strong><br /><small class="muted">{{ m.role }} @if (!m.visible) { — masqué }</small></span>
              <button type="button" class="btn btn-light btn-sm" (click)="membreForm = { ...m }">Modifier</button>
              <button type="button" class="btn btn-danger btn-sm" (click)="removeMembre(m)">✕</button>
            </div>
          }
        </div>
      </section>

      <section class="card box">
        <h2>{{ photoForm.id ? 'Modifier une photo' : 'Nouvelle photo' }}</h2>
        <form (ngSubmit)="savePhoto()" #fp="ngForm">
          <div class="field"><label>Titre</label><input name="titre" [(ngModel)]="photoForm.titre" /></div>
          <div class="field"><label>Catégorie</label>
            <select name="cat" [(ngModel)]="photoForm.categorie">
              <option value="CABINET">Le cabinet</option><option value="EQUIPE">L'équipe</option><option value="EQUIPEMENT">Équipements</option>
            </select></div>
          <div class="field"><label>Image *</label><input name="url" required [(ngModel)]="photoForm.imageUrl" placeholder="/uploads/… ou URL" /><input type="file" accept="image/*" (change)="onFile($event, 'photo')" />
            @if (photoForm.imageUrl) { <img class="preview" [src]="assetUrl(photoForm.imageUrl)" alt="" /> }</div>
          <div class="field"><label>Ordre</label><input type="number" name="ordre" [(ngModel)]="photoForm.ordre" /></div>
          <label class="check"><input type="checkbox" name="vis" [(ngModel)]="photoForm.visible" /> Visible</label>
          <div class="btnrow"><button class="btn btn-primary" [disabled]="fp.invalid">Enregistrer</button>
            @if (photoForm.id) { <button type="button" class="btn btn-light" (click)="photoForm = emptyPhoto()">Annuler</button> }</div>
        </form>
        <div class="grid thumbs">
          @for (p of photos(); track p.id) {
            <figure class="thumb">
              <img [src]="assetUrl(p.imageUrl)" [alt]="p.titre || ''" />
              <figcaption>{{ p.titre || p.categorie }} @if (!p.visible) { (masquée) }
                <span class="minirow">
                  <button type="button" class="btn btn-light btn-sm" (click)="photoForm = { ...p }">Modifier</button>
                  <button type="button" class="btn btn-danger btn-sm" (click)="removePhoto(p)">✕</button>
                </span>
              </figcaption>
            </figure>
          }
        </div>
      </section>
    </div>
  `,
  styles: [`
    h1 { margin-top: 0; }
    .layout { grid-template-columns: 1fr 1fr; align-items: start; margin-top: 18px; }
    .box { padding: 24px; }
    .box h2 { margin-top: 0; font-size: 1.3rem; }
    .preview { width: 100%; max-height: 160px; object-fit: cover; border-radius: 12px; margin-top: 8px; }
    .check { display: flex; gap: 8px; align-items: center; font-weight: 700; margin: 6px 0 14px; }
    .check input { width: auto; }
    .btnrow { display: flex; gap: 10px; }
    .items { display: flex; flex-direction: column; gap: 10px; margin-top: 22px; }
    .rowline { display: flex; gap: 10px; align-items: center; padding: 10px 12px; }
    .rowline img, .avatar { width: 46px; height: 46px; border-radius: 50%; object-fit: cover; flex-shrink: 0; }
    .avatar { background: var(--teal-light); display: grid; place-items: center; font-weight: 800; color: var(--teal-dark); }
    .grow { flex: 1; }
    .thumbs { grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); margin-top: 22px; }
    .thumb { margin: 0; }
    .thumb img { width: 100%; height: 110px; object-fit: cover; border-radius: 12px; }
    .thumb figcaption { font-size: .82rem; font-weight: 700; margin-top: 6px; }
    .minirow { display: flex; gap: 6px; margin-top: 6px; }
    @media (max-width: 900px) { .layout { grid-template-columns: 1fr; } }
  `],
})
export class EquipeGalerieAdminPage implements OnInit {
  private admin = inject(AdminService);
  membres = signal<MembreEquipe[]>([]);
  photos = signal<PhotoGalerie[]>([]);
  error = signal('');
  success = signal('');
  membreForm: MembreEquipe = emptyMembre();
  photoForm: PhotoGalerie = emptyPhoto();
  emptyMembre = emptyMembre;
  emptyPhoto = emptyPhoto;
  assetUrl = assetUrl;
  initials = initials;

  ngOnInit(): void { this.load(); }
  load(): void {
    this.admin.allEquipe().subscribe({ next: (l) => this.membres.set(l), error: (e) => this.error.set(errorMessage(e)) });
    this.admin.allPhotos().subscribe({ next: (l) => this.photos.set(l), error: (e) => this.error.set(errorMessage(e)) });
  }
  onFile(ev: Event, target: 'membre' | 'photo'): void {
    const file = (ev.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.admin.uploadImage(file).subscribe({
      next: (url) => { if (target === 'membre') this.membreForm.photoUrl = url; else this.photoForm.imageUrl = url; },
      error: (e) => this.error.set(errorMessage(e, 'Échec du téléversement.')),
    });
  }
  saveMembre(): void {
    const req = this.membreForm.id ? this.admin.updateMembre(this.membreForm) : this.admin.createMembre(this.membreForm);
    req.subscribe({ next: () => { this.success.set('Membre enregistré.'); this.membreForm = emptyMembre(); this.load(); }, error: (e) => this.error.set(errorMessage(e)) });
  }
  removeMembre(m: MembreEquipe): void {
    if (!confirm(`Retirer ${m.nom} de l'équipe ?`)) return;
    this.admin.deleteMembre(m.id).subscribe({ next: () => this.load() });
  }
  savePhoto(): void {
    const req = this.photoForm.id ? this.admin.updatePhoto(this.photoForm) : this.admin.createPhoto(this.photoForm);
    req.subscribe({ next: () => { this.success.set('Photo enregistrée.'); this.photoForm = emptyPhoto(); this.load(); }, error: (e) => this.error.set(errorMessage(e)) });
  }
  removePhoto(p: PhotoGalerie): void {
    if (!confirm(`Supprimer cette photo${p.titre ? ' « ' + p.titre + ' »' : ''} ?`)) return;
    this.admin.deletePhoto(p.id).subscribe({ next: () => this.load() });
  }
}

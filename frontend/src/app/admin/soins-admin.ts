import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AdminService } from '../core/admin.service';
import { Soin } from '../core/models';
import { errorMessage } from '../core/interceptors';
import { assetUrl } from '../core/utils';

const empty = (): Soin => ({
  id: 0, titre: '', slug: '', descriptionCourte: '', description: '', indications: '', deroulement: '',
  imageUrl: '', icone: '', aLaUne: false, visible: true, ordre: 0, vues: 0,
});

@Component({
  selector: 'app-soins-admin',
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <h1>Soins &amp; spécialités</h1>
    <p class="muted">Ajoutez, modifiez ou masquez un soin. Un soin masqué n'apparaît plus sur le site public.</p>
    @if (error()) { <div class="alert alert-error">{{ error() }}</div> }
    @if (success()) { <div class="alert alert-success">{{ success() }}</div> }

    <div class="grid layout">
      <section class="card box">
        <h2>{{ form.id ? 'Modifier un soin' : 'Nouveau soin' }}</h2>
        <form (ngSubmit)="save()" #f="ngForm">
          <div class="field"><label>Titre *</label><input name="titre" required [(ngModel)]="form.titre" placeholder="Ex. : Implantologie" /></div>
          <div class="field"><label>Slug (URL)</label><input name="slug" [(ngModel)]="form.slug" placeholder="Vide = généré depuis le titre" /><span class="hint">Accessible sur /soins/&lt;slug&gt;</span></div>
          <div class="field"><label>Description courte</label><textarea name="dc" rows="2" [(ngModel)]="form.descriptionCourte"></textarea></div>
          <div class="field"><label>Description complète</label><textarea name="d" rows="4" [(ngModel)]="form.description"></textarea></div>
          <div class="field"><label>Indications (quand consulter)</label><textarea name="ind" rows="3" [(ngModel)]="form.indications"></textarea></div>
          <div class="field"><label>Déroulement</label><textarea name="der" rows="3" [(ngModel)]="form.deroulement"></textarea></div>
          <div class="field">
            <label>Photo / illustration</label>
            <input name="img" [(ngModel)]="form.imageUrl" placeholder="/uploads/... ou URL https://…" />
            <input type="file" accept="image/*" (change)="onFile($event)" />
            @if (form.imageUrl) { <img class="preview" [src]="assetUrl(form.imageUrl)" alt="Aperçu" /> }
          </div>
          <div class="row3">
            <div class="field"><label>Ordre</label><input type="number" name="ordre" [(ngModel)]="form.ordre" /></div>
            <label class="check"><input type="checkbox" name="vis" [(ngModel)]="form.visible" /> Visible</label>
            <label class="check"><input type="checkbox" name="une" [(ngModel)]="form.aLaUne" /> À la une (accueil)</label>
          </div>
          <div class="btnrow">
            <button type="submit" class="btn btn-primary" [disabled]="f.invalid || saving()">{{ saving() ? 'Enregistrement…' : 'Enregistrer' }}</button>
            @if (form.id) { <button type="button" class="btn btn-light" (click)="reset()">Annuler / nouveau</button> }
          </div>
        </form>
      </section>

      <section>
        @if (loading()) { <p class="muted">Chargement…</p> }
        <div class="grid list">
          @for (s of soins(); track s.id) {
            <article class="card item" [class.hidden-row]="!s.visible">
              @if (s.imageUrl) { <img [src]="assetUrl(s.imageUrl)" [alt]="s.titre" /> }
              <div class="grow">
                <strong>{{ s.titre }}</strong>
                @if (!s.visible) { <span class="tag">Masqué</span> }
                @if (s.aLaUne) { <span class="tag">À la une</span> }
                <div class="muted small">/{{ s.slug }} — {{ s.vues }} vue(s)</div>
              </div>
              <a [routerLink]="['/soins', s.slug]" target="_blank" class="btn btn-light btn-sm">Voir</a>
              <button type="button" class="btn btn-light btn-sm" (click)="edit(s)">Modifier</button>
              <button type="button" class="btn btn-danger btn-sm" (click)="remove(s)">Supprimer</button>
            </article>
          }
        </div>
        @if (!loading() && !soins().length) { <p class="muted">Aucun soin. Créez le premier avec le formulaire.</p> }
      </section>
    </div>
  `,
  styles: [`
    h1 { margin-top: 0; }
    .layout { grid-template-columns: 1fr 1fr; align-items: start; margin-top: 18px; }
    .box { padding: 24px; }
    .box h2 { margin-top: 0; font-size: 1.3rem; }
    .preview { width: 100%; max-height: 180px; object-fit: cover; border-radius: 12px; margin-top: 8px; }
    .row3 { display: flex; gap: 18px; align-items: end; flex-wrap: wrap; }
    .check { display: flex; gap: 8px; align-items: center; font-weight: 700; padding-bottom: 18px; }
    .check input { width: auto; }
    .btnrow { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 8px; }
    .list { display: flex; flex-direction: column; gap: 12px; }
    .item { padding: 14px 16px; display: flex; gap: 12px; align-items: center; flex-wrap: wrap; }
    .item img { width: 64px; height: 48px; object-fit: cover; border-radius: 10px; }
    .hidden-row { opacity: .65; }
    .grow { flex: 1; min-width: 160px; }
    .small { font-size: .85rem; }
    @media (max-width: 900px) { .layout { grid-template-columns: 1fr; } }
  `],
})
export class SoinsAdminPage implements OnInit {
  private admin = inject(AdminService);
  soins = signal<Soin[]>([]);
  loading = signal(true);
  error = signal('');
  success = signal('');
  saving = signal(false);
  form: Soin = empty();
  assetUrl = assetUrl;

  ngOnInit(): void { this.load(); }
  load(): void {
    this.admin.allSoins().subscribe({ next: (l) => { this.soins.set(l); this.loading.set(false); }, error: (e) => { this.error.set(errorMessage(e)); this.loading.set(false); } });
  }
  reset(): void { this.form = empty(); }
  edit(s: Soin): void { this.form = { ...s }; window.scrollTo({ top: 0, behavior: 'smooth' }); }
  onFile(ev: Event): void {
    const file = (ev.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.admin.uploadImage(file).subscribe({ next: (url) => (this.form.imageUrl = url), error: (e) => this.error.set(errorMessage(e, 'Échec du téléversement de la photo.')) });
  }
  save(): void {
    this.saving.set(true); this.error.set(''); this.success.set('');
    const req = this.form.id ? this.admin.updateSoin(this.form) : this.admin.createSoin(this.form);
    req.subscribe({
      next: () => { this.saving.set(false); this.success.set('Soin enregistré.'); this.reset(); this.load(); },
      error: (e) => { this.saving.set(false); this.error.set(errorMessage(e)); },
    });
  }
  remove(s: Soin): void {
    if (!confirm(`Supprimer le soin « ${s.titre} » ?`)) return;
    this.admin.deleteSoin(s.id).subscribe({ next: () => this.load(), error: (e) => this.error.set(errorMessage(e)) });
  }
}

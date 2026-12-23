import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../core/api.service';
import { Cabinet } from '../core/models';
import { errorMessage } from '../core/interceptors';

@Component({
  selector: 'app-cabinet-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <div class="admin-page-head">
    <div class="admin-top">
      <div><h1>Informations du cabinet</h1><p>Ces informations s'affichent sur le site public (contact, pied de page, WhatsApp...).</p></div>
    </div>
  </div>
  <div class="alert alert-ok" *ngIf="msg()">{{ msg() }}</div>
  <div class="alert alert-err" *ngIf="err()">{{ err() }}</div>

  <div class="panel" *ngIf="form() as c">
    <div class="panel-body">
      <div class="form-grid">
        <div class="field"><label>Nom du cabinet</label><input [(ngModel)]="c.nomCabinet" /></div>
        <div class="field"><label>Ville</label><input [(ngModel)]="c.ville" /></div>
        <div class="field full"><label>Slogan</label><input [(ngModel)]="c.slogan" /></div>
        <div class="field"><label>Téléphone</label><input [(ngModel)]="c.telephone" /></div>
        <div class="field"><label>WhatsApp (numéro)</label><input [(ngModel)]="c.whatsapp" placeholder="+216..." /></div>
        <div class="field"><label>Email</label><input [(ngModel)]="c.email" /></div>
        <div class="field"><label>Adresse</label><input [(ngModel)]="c.adresse" /></div>
        <div class="field full"><label>Horaires (une ligne par créneau)</label><textarea [(ngModel)]="c.horaires" rows="3"></textarea></div>
        <div class="field full"><label>À propos (présentation)</label><textarea [(ngModel)]="c.aPropos" rows="4"></textarea></div>
        <div class="field"><label>Requête Google Maps</label><input [(ngModel)]="c.mapsQuery" placeholder="Adresse pour la carte" /></div>
        <div class="field"><label>URL du logo</label><input [(ngModel)]="c.logoUrl" /></div>
        <div class="field"><label>Facebook (URL)</label><input [(ngModel)]="c.facebookUrl" /></div>
        <div class="field"><label>Instagram (URL)</label><input [(ngModel)]="c.instagramUrl" /></div>
        <div class="field full" style="border-top:1px solid var(--line);padding-top:18px;margin-top:6px">
          <label style="display:flex;gap:10px;align-items:center;font-weight:700"><input type="checkbox" [(ngModel)]="c.annonceActive" /> Afficher le bandeau d'annonce sur le site</label>
        </div>
        <div class="field full"><label>Texte de l'annonce (congés, garde, info...)</label><input [(ngModel)]="c.annonceTexte" placeholder="Ex: Cabinet fermé du 1er au 15 août." /></div>
      </div>
      <div class="cabinet-save-row mt-24" style="display:flex;justify-content:flex-end;align-items:center;gap:12px;width:100%">
        <button class="btn btn-primary" (click)="save()">Enregistrer les informations</button>
      </div>
    </div>
  </div>
  `
})
export class CabinetAdminPage implements OnInit {
  api = inject(ApiService);
  form = signal<Cabinet | null>(null);
  msg = signal(''); err = signal('');
  ngOnInit() { this.api.getCabinetAdmin().subscribe({ next: v => this.form.set({ ...v }), error: e => this.err.set(errorMessage(e)) }); }
  save() { const v = this.form(); if (!v) return; this.api.saveCabinet(v).subscribe({ next: nv => { this.form.set({ ...nv }); this.msg.set('Informations enregistrées.'); setTimeout(()=>this.msg.set(''),2500); }, error: e => this.err.set(errorMessage(e)) }); }
}

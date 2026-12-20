import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { SeoService } from '../core/seo.service';
import { Soin } from '../core/models';
import { telLink, whatsappLink } from '../core/utils';
import { errorMessage } from '../core/interceptors';

@Component({
  selector: 'app-rendez-vous',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
  <section class="page-hero">
    <div class="container">
      <div class="breadcrumb"><a routerLink="/">Accueil</a> <span>/</span> <span>Rendez-vous</span></div>
      <div class="kicker">Prise de rendez-vous</div>
      <h1>Demandez votre rendez-vous en ligne</h1>
      <p class="lead">Remplissez ce formulaire en moins d'une minute. Notre secrétariat vous rappelle pour confirmer le créneau.</p>
    </div>
  </section>

  <section class="section">
    <div class="container contact-grid">
      <div class="form-card">
        <div *ngIf="sent()" class="alert alert-ok">
          <strong>Demande envoyée ✅</strong><br>
          Merci {{ form.nomPatient }} ! Votre demande a bien été reçue. Notre secrétariat vous contactera rapidement pour confirmer le rendez-vous.
          <div class="mt-16"><button class="btn btn-outline btn-sm" (click)="reset()">Nouvelle demande</button></div>
        </div>

        <form *ngIf="!sent()" (ngSubmit)="submit()" #f="ngForm">
          <div class="form-grid">
            <div class="field">
              <label for="nom">Nom complet *</label>
              <input id="nom" name="nom" [(ngModel)]="form.nomPatient" required placeholder="Votre nom et prénom" />
            </div>
            <div class="field">
              <label for="tel">Téléphone *</label>
              <input id="tel" name="tel" [(ngModel)]="form.telephone" required placeholder="+216 ..." />
            </div>
            <div class="field">
              <label for="motif">Motif / soin souhaité</label>
              <select id="motif" name="motif" [(ngModel)]="form.motif">
                <option value="">Choisir un motif...</option>
                <option *ngFor="let s of soins()" [value]="s.titre">{{ s.titre }}</option>
                <option value="Contrôle / consultation">Contrôle / consultation</option>
                <option value="Urgence dentaire">Urgence dentaire</option>
                <option value="Autre">Autre</option>
              </select>
            </div>
            <div class="field">
              <label for="creneau">Créneau souhaité</label>
              <select id="creneau" name="creneau" [(ngModel)]="form.creneau">
                <option [ngValue]="null">Peu importe</option>
                <option value="MATIN">Matin</option>
                <option value="APRES_MIDI">Après-midi</option>
              </select>
            </div>
            <div class="field">
              <label for="date">Date souhaitée (optionnel)</label>
              <input id="date" name="date" type="date" [(ngModel)]="form.dateSouhaitee" />
            </div>
            <div class="field">
              <label for="msg">Message (optionnel)</label>
              <input id="msg" name="msg" [(ngModel)]="form.message" placeholder="Précision utile, confort..." />
            </div>
          </div>
          <div class="alert alert-err mt-16" *ngIf="err()">{{ err() }}</div>
          <button class="btn btn-primary btn-block mt-24" type="submit" [disabled]="sending()">
            {{ sending() ? 'Envoi en cours…' : 'Envoyer ma demande →' }}
          </button>
          <p class="form-note">En envoyant ce formulaire, vous acceptez d'être recontacté(e) par le cabinet pour confirmer le rendez-vous. Vos données restent confidentielles.</p>
        </form>
      </div>

      <div class="contact-cards">
        <div class="card card-pad" style="background:linear-gradient(180deg,#f3fbfa,#fff);">
          <div class="kicker">Besoin d'une réponse rapide ?</div>
          <h3>Contactez-nous directement</h3>
          <p class="muted mb-24">Pour une urgence ou une question rapide, appelez-nous ou écrivez sur WhatsApp.</p>
          <div class="row">
            <a *ngIf="cab()?.telephone" [href]="tel()" class="btn btn-light">📞 Appeler</a>
            <a *ngIf="cab()?.whatsapp" [href]="wa()" target="_blank" rel="noopener" class="btn btn-primary" style="background:#25D366;box-shadow:0 8px 24px rgba(37,211,102,.25)">WhatsApp</a>
          </div>
        </div>
        <div class="info-card">
          <div class="info-icon">🕒</div>
          <div>
            <h4>Horaires d'ouverture</h4>
            <p style="white-space:pre-line">{{ cab()?.horaires }}</p>
          </div>
        </div>
        <div class="info-card">
          <div class="info-icon">📍</div>
          <div>
            <h4>Adresse</h4>
            <p>{{ cab()?.adresse }}<br>{{ cab()?.ville }}</p>
            <a routerLink="/contact" class="card-link" style="margin-top:8px">Voir le plan →</a>
          </div>
        </div>
        <div class="info-card" style="border-color:#f2d9d2;background:#fffaf8">
          <div class="info-icon" style="background:#fff1eb;color:#e86b50">🚑</div>
          <div>
            <h4>Urgence dentaire ?</h4>
            <p>Appelez-nous directement pour une prise en charge prioritaire.</p>
            <a *ngIf="cab()?.telephone" [href]="tel()" style="font-weight:800;color:#d9654a;display:inline-block;margin-top:6px">{{ cab()?.telephone }}</a>
          </div>
        </div>
      </div>
    </div>
  </section>
  `
})
export class RendezVousPage implements OnInit {
  api = inject(ApiService); seo = inject(SeoService); route = inject(ActivatedRoute);
  cab = this.api.cabinet;
  soins = signal<Soin[]>([]);
  sending = signal(false); sent = signal(false); err = signal('');
  form: any = { nomPatient:'', telephone:'', motif:'', soinId:null, creneau:null, dateSouhaitee:null, message:'' };

  ngOnInit() {
    this.seo.set('Prendre rendez-vous', 'Demandez un rendez-vous en ligne en moins d\'une minute. Notre secrétariat vous rappelle pour confirmer.');
    this.api.soins().subscribe({ next: v => {
      this.soins.set(v);
      const sid = this.route.snapshot.queryParamMap.get('soin');
      const motif = this.route.snapshot.queryParamMap.get('motif');
      if (sid) { this.form.soinId = Number(sid); const found = v.find(x=>x.id===Number(sid)); if(found) this.form.motif = found.titre; }
      if (motif && !this.form.motif) this.form.motif = motif;
    }, error: () => {} });
  }

  submit() {
    this.err.set('');
    if (!this.form.nomPatient?.trim() || !this.form.telephone?.trim()) { this.err.set('Merci d\'indiquer votre nom et votre téléphone.'); return; }
    this.sending.set(true);
    const payload = { ...this.form };
    if (!payload.dateSouhaitee) payload.dateSouhaitee = null;
    if (!payload.creneau) payload.creneau = null;
    if (!payload.soinId) payload.soinId = null;
    this.api.createDemande(payload).subscribe({
      next: () => { this.sending.set(false); this.sent.set(true); },
      error: (e) => { this.sending.set(false); this.err.set(errorMessage(e)); }
    });
  }
  reset() { this.sent.set(false); this.form = { nomPatient:'', telephone:'', motif:'', soinId:null, creneau:null, dateSouhaitee:null, message:'' }; }
  tel() { return telLink(this.cab()?.telephone); }
  wa() { return whatsappLink(this.cab()?.whatsapp); }
}

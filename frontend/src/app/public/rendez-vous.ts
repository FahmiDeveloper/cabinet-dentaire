import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../core/api.service';
import { Soin } from '../core/models';
import { SeoService } from '../core/seo.service';
import { errorMessage } from '../core/interceptors';
import { telLink, whatsappLink } from '../core/utils';

@Component({
  selector: 'app-rendez-vous',
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <section class="section">
      <div class="container rd">
        <p class="kicker">Rendez-vous en ligne</p>
        <h1>Demandez votre rendez-vous en moins d'une minute</h1>
        <p class="muted">Remplissez ce formulaire : votre demande arrive directement au secrétariat, qui vous rappelle pour confirmer le créneau. Préférez être rappelé tout de suite ?
          @if (cabinet()?.telephone) { <a [href]="telLink(cabinet()!.telephone)">Appelez-nous</a> }
          @if (cabinet()?.whatsapp) { ou <a [href]="whatsappLink(cabinet()!.whatsapp)" target="_blank" rel="noopener">écrivez sur WhatsApp</a> }.
        </p>

        @if (sent()) {
          <div class="alert alert-success">
            Merci ! Votre demande a bien été envoyée au secrétariat. Nous vous rappellerons au <strong>{{ form.value.telephone }}</strong> pour confirmer votre rendez-vous.
          </div>
        } @else if (error()) {
          <div class="alert alert-error">{{ error() }}</div>
        }

        <form class="card form" [formGroup]="form" (ngSubmit)="submit()" novalidate>
          <div class="field">
            <label for="nom">Votre nom *</label>
            <input id="nom" formControlName="nomPatient" placeholder="Ex. : Amine Ben Salah" autocomplete="name" />
            @if (submitted() && form.controls.nomPatient.invalid) { <span class="error">Votre nom est obligatoire.</span> }
          </div>
          <div class="field">
            <label for="tel">Votre téléphone *</label>
            <input id="tel" formControlName="telephone" placeholder="Ex. : 98 123 456" inputmode="tel" autocomplete="tel" />
            @if (submitted() && form.controls.telephone.invalid) { <span class="error">Un numéro de téléphone valide est obligatoire (il sert à vous rappeler).</span> }
          </div>
          <div class="field">
            <label for="motif">Motif de la consultation</label>
            <select id="motif" formControlName="soinId">
              <option [ngValue]="null">Choisir un soin…</option>
              @for (s of soins(); track s.id) { <option [ngValue]="s.id">{{ s.titre }}</option> }
              <option value="autre">Autre / je ne sais pas encore</option>
            </select>
          </div>
          @if (form.value.soinId === 'autre' || !form.value.soinId) {
            <div class="field">
              <label for="motifLibre">Précisez le motif (optionnel)</label>
              <input id="motifLibre" formControlName="motif" placeholder="Ex. : douleur sur une molaire" />
            </div>
          }
          <fieldset class="field creneaux">
            <legend>Créneau souhaité</legend>
            <label class="radio"><input type="radio" value="MATIN" formControlName="creneau" /> Le matin</label>
            <label class="radio"><input type="radio" value="APRES_MIDI" formControlName="creneau" /> L'après-midi</label>
            <span class="hint">Sans préférence ? Laissez vide, le secrétariat vous proposera.</span>
          </fieldset>
          <div class="field">
            <label for="date">Date souhaitée (optionnel)</label>
            <input id="date" type="date" formControlName="dateSouhaitee" />
          </div>
          <div class="field">
            <label for="msg">Message (optionnel)</label>
            <textarea id="msg" rows="4" formControlName="message" placeholder="Douleur, questions, traitement en cours…"></textarea>
          </div>
          <button type="submit" class="btn btn-primary" [disabled]="sending()">
            {{ sending() ? 'Envoi en cours…' : 'Envoyer ma demande de rendez-vous' }}
          </button>
          <p class="hint">En envoyant ce formulaire, vous acceptez d'être contacté par le cabinet au numéro indiqué.</p>
        </form>
      </div>
    </section>
  `,
  styles: [`
    .rd { max-width: 760px; }
    .form { padding: 28px; margin-top: 22px; }
    .creneaux { border: none; padding: 0; }
    .creneaux legend { font-weight: 700; font-size: .92rem; margin-bottom: 8px; }
    .radio { display: inline-flex; align-items: center; gap: 8px; margin-right: 22px; font-weight: 600; }
    .radio input { width: auto; }
  `],
})
export class RendezVousPage implements OnInit {
  private api = inject(ApiService);
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private seo = inject(SeoService);
  cabinet = this.api.cabinet;
  soins = signal<Soin[]>([]);
  sent = signal(false);
  sending = signal(false);
  submitted = signal(false);
  error = signal('');

  form = this.fb.nonNullable.group({
    nomPatient: ['', [Validators.required, Validators.maxLength(160)]],
    telephone: ['', [Validators.required, Validators.pattern(/^[+0-9][0-9\s().-]{6,19}$/)]],
    soinId: this.fb.control<any>(null),
    motif: [''],
    creneau: this.fb.control<'MATIN' | 'APRES_MIDI' | null>(null),
    dateSouhaitee: [''],
    message: [''],
  });

  ngOnInit(): void {
    this.seo.set('Prendre rendez-vous', 'Demandez un rendez-vous au cabinet dentaire en ligne : motif, créneau matin ou après-midi, téléphone. Réponse rapide du secrétariat.');
    this.api.loadCabinet().subscribe({ error: () => {} });
    this.api.soins().subscribe({
      next: (list) => {
        this.soins.set(list);
        const soinId = this.route.snapshot.queryParamMap.get('soinId');
        if (soinId) this.form.controls.soinId.setValue(Number(soinId));
      },
      error: () => {},
    });
  }

  submit(): void {
    this.submitted.set(true);
    this.error.set('');
    if (this.form.invalid) return;
    const v = this.form.getRawValue();
    const isAutre = v.soinId === 'autre';
    this.sending.set(true);
    this.api.createRdv({
      nomPatient: v.nomPatient,
      telephone: v.telephone,
      soinId: !isAutre && v.soinId ? Number(v.soinId) : undefined,
      motif: isAutre || !v.soinId ? (v.motif || undefined) : undefined,
      creneau: v.creneau || undefined,
      dateSouhaitee: v.dateSouhaitee || undefined,
      message: v.message || undefined,
    }).subscribe({
      next: () => { this.sending.set(false); this.sent.set(true); },
      error: (e) => { this.sending.set(false); this.error.set(errorMessage(e, 'L\'envoi a échoué. Réessayez ou contactez le cabinet par téléphone.')); },
    });
  }
  telLink = telLink;
  whatsappLink = whatsappLink;
}

import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../core/auth.service';
import { errorMessage } from '../core/interceptors';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="wrap">
      <form class="card box" [formGroup]="form" (ngSubmit)="submit()" novalidate>
        <p class="kicker">Espace privé</p>
        <h1>Connexion administration</h1>
        <p class="muted">Docteur et secrétariat : connectez-vous avec l'email et le mot de passe du cabinet.</p>
        @if (error()) { <div class="alert alert-error">{{ error() }}</div> }
        <div class="field">
          <label for="email">Email</label>
          <input id="email" type="email" formControlName="email" autocomplete="username" placeholder="docteur@cabinet.dentaire.tn" />
        </div>
        <div class="field">
          <label for="pwd">Mot de passe</label>
          <input id="pwd" type="password" formControlName="password" autocomplete="current-password" />
          @if (submitted() && form.invalid) { <span class="error">Email et mot de passe obligatoires.</span> }
        </div>
        <button class="btn btn-primary" type="submit" [disabled]="loading()" style="width:100%">
          {{ loading() ? 'Connexion…' : 'Se connecter' }}
        </button>
        <p class="hint" style="margin-top:14px">Compte initial (à changer après la première connexion via « Comptes ») :<br />
          <code>docteur@cabinet.dentaire.tn</code> / <code>docteur123</code></p>
        <p><a routerLink="/">← Retour au site public</a></p>
        <div class="roles">
          <div class="role">
            <strong>🩺 Espace du docteur</strong>
            <span>Tableau de bord, rendez-vous, soins, équipe &amp; galerie, FAQ, informations du cabinet et comptes.</span>
          </div>
          <div class="role">
            <strong>🗂️ Espace du secrétariat</strong>
            <span>Uniquement les demandes de rendez-vous (statuts et notes internes). Le compte secrétariat est créé par le docteur dans « Comptes ».</span>
          </div>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .wrap { min-height: 100vh; display: grid; place-items: center; padding: 24px; background: linear-gradient(140deg, #e9f5f7, #f7fbfc); }
    .box { padding: 34px; width: 100%; max-width: 430px; }
    h1 { font-size: 1.7rem; margin: 4px 0 10px; }
    code { background: var(--teal-light); padding: 2px 6px; border-radius: 6px; }
    .roles { display: grid; gap: 10px; margin-top: 18px; border-top: 1px solid var(--line); padding-top: 18px; }
    .role { background: var(--teal-light); border-radius: 12px; padding: 12px 14px; display: flex; flex-direction: column; gap: 3px; font-size: .92rem; }
    .role span { color: var(--muted); }
  `],
})
export class LoginPage {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  loading = signal(false);
  submitted = signal(false);
  error = signal('');
  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  });
  submit(): void {
    this.submitted.set(true);
    this.error.set('');
    if (this.form.invalid) return;
    this.loading.set(true);
    const { email, password } = this.form.getRawValue();
    this.auth.login(email.trim().toLowerCase(), password).subscribe({
      next: (res) => {
        this.loading.set(false);
        this.router.navigateByUrl(res.user.role === 'SECRETARIAT' ? '/admin/rendez-vous' : '/admin');
      },
      error: (e) => { this.loading.set(false); this.error.set(errorMessage(e, 'Email ou mot de passe incorrect.')); },
    });
  }
}

import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../core/auth.service';
import { errorMessage } from '../core/interceptors';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
  <div class="login-wrap">
    <div class="login-card">
      <a class="brand" routerLink="/">
        <div class="brand-mark"><svg viewBox="0 0 24 24" fill="none" width="26" height="26"><path d="M12 3C8 3 5 5.5 5 9.5c0 3.2 1.2 5 2.2 7.3.8 1.9 1.1 4.7 2.5 4.7 1.2 0 1.4-2.8 2.4-4.4 1-1.6 1.4-1.6 1.8 0 1 1.6 1.2 4.4 2.4 4.4 1.4 0 1.7-2.8 2.5-4.7 1-2.3 2.2-4.1 2.2-7.3C19 5.5 16 3 12 3Z" fill="currentColor"/></svg></div>
        <div><div class="brand-name">Denta<span>Care</span></div><div class="brand-sub">Espace administration</div></div>
      </a>
      <h1>Connexion</h1>
      <p class="sub">Accédez à l'espace de gestion du cabinet.</p>
      <div class="alert alert-err" *ngIf="err()">{{ err() }}</div>
      <form (ngSubmit)="submit()">
        <div class="field mb-16">
          <label for="email">Email</label>
          <input id="email" name="email" type="email" [(ngModel)]="email" required placeholder="docteur@cabinet-dentaire.tn" />
        </div>
        <div class="field mb-24">
          <label for="password">Mot de passe</label>
          <input id="password" name="password" type="password" [(ngModel)]="password" required placeholder="••••••••" />
        </div>
        <button class="btn btn-primary btn-block" type="submit" [disabled]="loading()">{{ loading() ? 'Connexion…' : 'Se connecter' }}</button>
      </form>
      <p class="form-note" style="text-align:center;margin-top:20px"><a routerLink="/">← Retour au site</a></p>
    </div>
  </div>
  `
})
export class LoginPage {
  auth = inject(AuthService); router = inject(Router);
  email = ''; password = ''; loading = signal(false); err = signal('');
  submit() {
    this.err.set(''); this.loading.set(true);
    this.auth.login(this.email, this.password).subscribe({
      next: (res) => { this.loading.set(false); this.router.navigateByUrl(res.user.role === 'DOCTEUR' ? '/admin' : '/admin/rendez-vous'); },
      error: (e) => { this.loading.set(false); this.err.set(errorMessage(e) || 'Identifiants incorrects.'); }
    });
  }
}

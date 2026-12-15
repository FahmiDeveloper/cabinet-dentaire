import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../core/admin.service';
import { Faq } from '../core/models';
import { errorMessage } from '../core/interceptors';

const empty = (): Faq => ({ id: 0, question: '', reponse: '', ordre: 0, visible: true });

@Component({
  selector: 'app-faq-admin',
  imports: [CommonModule, FormsModule],
  template: `
    <h1>Questions fréquentes (FAQ)</h1>
    <p class="muted">Questions affichées sur la page FAQ du site public.</p>
    @if (error()) { <div class="alert alert-error">{{ error() }}</div> }
    @if (success()) { <div class="alert alert-success">{{ success() }}</div> }
    <div class="grid layout">
      <section class="card box">
        <h2>{{ form.id ? 'Modifier' : 'Nouvelle question' }}</h2>
        <form (ngSubmit)="save()" #f="ngForm">
          <div class="field"><label>Question *</label><input name="q" required [(ngModel)]="form.question" /></div>
          <div class="field"><label>Réponse *</label><textarea name="r" required rows="5" [(ngModel)]="form.reponse"></textarea></div>
          <div class="field"><label>Ordre</label><input type="number" name="o" [(ngModel)]="form.ordre" /></div>
          <label class="check"><input type="checkbox" name="v" [(ngModel)]="form.visible" /> Visible</label>
          <div class="btnrow">
            <button class="btn btn-primary" [disabled]="f.invalid">Enregistrer</button>
            @if (form.id) { <button type="button" class="btn btn-light" (click)="form = empty()">Annuler</button> }
          </div>
        </form>
      </section>
      <section>
        @for (q of faqs(); track q.id) {
          <article class="card item" [class.off]="!q.visible">
            <strong>{{ q.question }}</strong>
            <p class="muted">{{ q.reponse }}</p>
            <div class="btnrow">
              <button type="button" class="btn btn-light btn-sm" (click)="form = { ...q }">Modifier</button>
              <button type="button" class="btn btn-danger btn-sm" (click)="remove(q)">Supprimer</button>
            </div>
          </article>
        }
      </section>
    </div>
  `,
  styles: [`
    h1 { margin-top: 0; }
    .layout { grid-template-columns: 1fr 1fr; align-items: start; margin-top: 18px; }
    .box { padding: 24px; } .box h2 { margin-top: 0; }
    .item { padding: 18px 20px; margin-bottom: 12px; }
    .off { opacity: .6; }
    .check { display: flex; gap: 8px; align-items: center; font-weight: 700; margin: 6px 0 14px; }
    .check input { width: auto; }
    .btnrow { display: flex; gap: 10px; flex-wrap: wrap; }
    @media (max-width: 900px) { .layout { grid-template-columns: 1fr; } }
  `],
})
export class FaqAdminPage implements OnInit {
  private admin = inject(AdminService);
  faqs = signal<Faq[]>([]);
  error = signal(''); success = signal('');
  form: Faq = empty();
  empty = empty;
  ngOnInit(): void { this.load(); }
  load(): void { this.admin.allFaq().subscribe({ next: (l) => this.faqs.set(l), error: (e) => this.error.set(errorMessage(e)) }); }
  save(): void {
    const req = this.form.id ? this.admin.updateFaq(this.form) : this.admin.createFaq(this.form);
    req.subscribe({ next: () => { this.success.set('FAQ enregistrée.'); this.form = empty(); this.load(); }, error: (e) => this.error.set(errorMessage(e)) });
  }
  remove(q: Faq): void {
    if (!confirm('Supprimer cette question ?')) return;
    this.admin.deleteFaq(q.id).subscribe({ next: () => this.load() });
  }
}

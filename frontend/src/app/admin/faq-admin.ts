import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../core/api.service';
import { Faq } from '../core/models';
import { errorMessage } from '../core/interceptors';

@Component({
  selector: 'app-faq-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <div class="admin-page-head">
    <div class="admin-top">
      <div><h1>FAQ / Conseils</h1><p>Gérez les questions fréquentes affichées sur le site.</p></div>
    </div>

  </div>
  <div class="alert alert-ok" *ngIf="msg()">{{ msg() }}</div>
  <div class="alert alert-err" *ngIf="err()">{{ err() }}</div>

  <div class="panel mb-24" *ngIf="editing() as f">
    <div class="panel-head"><h2>{{ f.id ? 'Modifier' : 'Nouvelle question' }}</h2></div>
    <div class="panel-body">
      <div class="form-grid equipe-form-grid">
        <div class="field full"><label>Question *</label><input [(ngModel)]="f.question" /></div>
        <div class="field full"><label>Réponse *</label><textarea [(ngModel)]="f.reponse" rows="4"></textarea></div>
        <div class="field"><label>Ordre</label><input type="number" [(ngModel)]="f.ordre" /></div>
        <div class="field soin-checks-field">
          <span class="field-label-spacer" aria-hidden="true">Options</span>
          <div class="soin-checks">
            <label class="check-inline"><input type="checkbox" [(ngModel)]="f.visible" /> Visible</label>
          </div>
        </div>
      </div>
      <div class="row mt-16"><button class="btn btn-primary btn-sm" (click)="save()">Enregistrer</button><button class="btn btn-light btn-sm" (click)="editing.set(null)">Annuler</button></div>
    </div>
  </div>

  <div class="panel">
        <div class="panel-head panel-head-wrap">
      <h2>{{ items().length }} question(s)</h2>
      <button class="btn btn-primary btn-sm" (click)="newItem()">+ Nouvelle question</button>
    </div>
    <div class="table-wrap desktop-only">
      <table><thead><tr><th>Ordre</th><th>Question</th><th>Visible</th><th></th></tr></thead>
        <tbody>
          <tr *ngFor="let f of items()">
            <td>{{ f.ordre }}</td><td><strong>{{ f.question }}</strong></td><td>{{ f.visible ? 'Oui' : 'Non' }}</td>
            <td class="row" style="gap:8px"><button class="btn btn-light btn-sm" (click)="editing.set({...f})">Modifier</button><button class="btn btn-light btn-sm btn-danger-soft" (click)="remove(f)">Supprimer</button></td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="panel-body mobile-only" *ngIf="items().length; else emptyFaq">
      <div class="admin-cards">
        <article class="admin-card" *ngFor="let f of items()">
          <div class="admin-card-main">
            <div class="admin-card-top">
              <div>
                <div class="cell-main">{{ f.question }}</div>
                <div class="cell-sub"><span class="detail-label">Visible :</span> {{ f.visible ? 'Oui' : 'Non' }}</div>
              </div>
            </div>
          </div>
          <div class="admin-card-actions">
            <button class="btn btn-light btn-sm" (click)="editing.set({...f})">Modifier</button>
            <button class="btn btn-light btn-sm btn-danger-soft" (click)="remove(f)">Supprimer</button>
          </div>
        </article>
      </div>
    </div>
    <ng-template #emptyFaq><div class="empty mobile-only"><p>Aucune question pour le moment.</p></div></ng-template>
  </div>
  `
})
export class FaqAdminPage implements OnInit {
  api = inject(ApiService);
  items = signal<Faq[]>([]); editing = signal<Partial<Faq> | null>(null);
  msg = signal(''); err = signal('');
  ngOnInit() { this.load(); }
  load() { this.api.adminFaq().subscribe({ next: v => this.items.set(v), error: e => this.err.set(errorMessage(e)) }); }
  newItem() { this.editing.set({ question:'', reponse:'', ordre:0, visible:true }); }
  save() { const v = this.editing(); if (!v?.question) return; this.api.saveFaq(v).subscribe({ next: () => { this.msg.set('Enregistré.'); this.editing.set(null); this.load(); setTimeout(()=>this.msg.set(''),2500); }, error: e => this.err.set(errorMessage(e)) }); }
  remove(f: Faq) { if (!confirm('Supprimer cette question ?')) return; this.api.deleteFaq(f.id).subscribe({ next: () => { this.load(); } }); }
}

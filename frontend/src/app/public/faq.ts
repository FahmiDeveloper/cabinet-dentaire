import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { Faq } from '../core/models';
import { SeoService } from '../core/seo.service';
import { telLink, whatsappLink } from '../core/utils';

@Component({
  selector: 'app-faq',
  imports: [CommonModule, RouterLink],
  template: `
    <section class="section">
      <div class="container narrow">
        <p class="kicker">Conseils &amp; FAQ</p>
        <h1>Questions fréquentes</h1>
        <p class="muted">Préparation avant un soin, urgences, hygiène bucco-dentaire : les réponses aux questions que nos patients nous posent le plus souvent.</p>
        @if (loading()) { <p class="muted">Chargement…</p> }
        <div class="acc">
          @for (f of faqs(); track f.id) {
            <div class="card item">
              <button type="button" class="q" (click)="toggle(f.id)" [attr.aria-expanded]="openId() === f.id">
                <span>{{ f.question }}</span><span class="chev">{{ openId() === f.id ? '−' : '+' }}</span>
              </button>
              @if (openId() === f.id) { <p class="a pre">{{ f.reponse }}</p> }
            </div>
          }
        </div>
        @if (!loading() && !faqs().length) { <p class="muted">Aucune question publiée pour le moment.</p> }

        <div class="card box">
          <h3>Une autre question ?</h3>
          <p class="muted">Le secrétariat vous répond par téléphone ou sur WhatsApp.</p>
          <div class="row">
            @if (cabinet()?.telephone) { <a [href]="telLink(cabinet()!.telephone)" class="btn btn-primary btn-sm">📞 {{ cabinet()!.telephone }}</a> }
            @if (cabinet()?.whatsapp) { <a [href]="whatsappLink(cabinet()!.whatsapp)" target="_blank" rel="noopener" class="btn btn-wa btn-sm">WhatsApp</a> }
            <a routerLink="/rendez-vous" class="btn btn-light btn-sm">Prendre rendez-vous</a>
          </div>
          <h3 style="margin-top:26px">Conseils d'hygiène bucco-dentaire</h3>
          <ul class="muted">
            <li>Brossage 2 minutes, deux fois par jour (fluoro-dentaire le soir)</li>
            <li>Fil dentaire ou brossettes interdentaires au quotidien</li>
            <li>Visite de contrôle et détartrage une à deux fois par an</li>
          </ul>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .narrow { max-width: 820px; }
    .acc { display: flex; flex-direction: column; gap: 12px; margin: 26px 0; }
    .item { padding: 0; overflow: hidden; }
    .q { width: 100%; display: flex; justify-content: space-between; gap: 14px; align-items: center; background: none; border: none; padding: 18px 20px; font: inherit; font-weight: 800; text-align: left; cursor: pointer; color: var(--ink); }
    .chev { font-size: 1.4rem; color: var(--teal); }
    .a { padding: 0 20px 18px; margin: 0; color: var(--muted); }
    .pre { white-space: pre-line; }
    .box { padding: 26px; }
    .row { display: flex; gap: 10px; flex-wrap: wrap; }
  `],
})
export class FaqPage implements OnInit {
  private api = inject(ApiService);
  private seo = inject(SeoService);
  cabinet = this.api.cabinet;
  faqs = signal<Faq[]>([]);
  loading = signal(true);
  openId = signal<number | null>(null);
  telLink = telLink;
  whatsappLink = whatsappLink;

  ngOnInit(): void {
    this.seo.set('FAQ', 'Questions fréquentes au cabinet dentaire : préparation avant un soin, urgences, hygiène bucco-dentaire et prise en charge.');
    this.api.loadCabinet().subscribe({ error: () => {} });
    this.api.faq().subscribe({
      next: (l) => { this.faqs.set(l); this.loading.set(false); if (l.length) this.openId.set(l[0].id); },
      error: () => this.loading.set(false),
    });
  }
  toggle(id: number): void { this.openId.set(this.openId() === id ? null : id); }
}

import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { MembreEquipe, PhotoGalerie } from '../core/models';
import { SeoService } from '../core/seo.service';
import { assetUrl, initials } from '../core/utils';

@Component({
  selector: 'app-cabinet',
  imports: [CommonModule, RouterLink],
  template: `
    <section class="section">
      <div class="container">
        <p class="kicker">Le cabinet &amp; l'équipe</p>
        <h1>Découvrir le docteur et le cabinet avant de venir</h1>
        @if (cabinet()?.aPropos) { <p class="lead pre">{{ cabinet()!.aPropos }}</p> }

        <h2 class="mt">Notre équipe</h2>
        @if (loading()) { <p class="muted">Chargement…</p> }
        <div class="grid team">
          @for (m of equipe(); track m.id) {
            <article class="card member">
              @if (m.photoUrl) { <img [src]="assetUrl(m.photoUrl)" [alt]="m.nom" /> }
              @else { <span class="avatar">{{ initials(m.nom) }}</span> }
              <h3>{{ m.nom }}</h3>
              @if (m.role) { <p class="tag">{{ m.role }}</p> }
              @if (m.bio) { <p class="muted pre">{{ m.bio }}</p> }
            </article>
          }
        </div>
        @if (!loading() && !equipe().length) { <p class="muted">Présentation de l'équipe à venir.</p> }

        <div class="grid two mt">
          <div class="card box">
            <h3>Normes d'hygiène &amp; de stérilisation</h3>
            <ul>
              <li>Stérilisation des instruments après chaque patient, traçabilité des cycles</li>
              <li>Matériel à usage unique dès que possible</li>
              <li>Surfaces et fauteuils désinfectés entre chaque rendez-vous</li>
              <li>Équipe formée aux protocoles d'asepsie</li>
            </ul>
          </div>
          <div class="card box">
            <h3>Le plateau technique</h3>
            <p class="muted">Radiographie numérique, empreintes et équipements modernes pour des soins précis et confortables. Photos ci-dessous, mises à jour par le cabinet.</p>
            <a routerLink="/rendez-vous" class="btn btn-primary btn-sm">Prendre rendez-vous</a>
          </div>
        </div>

        <h2 class="mt">Galerie du cabinet</h2>
        <div class="filters">
          @for (f of filters; track f.value) {
            <button type="button" class="chip" [class.on]="filter() === f.value" (click)="filter.set(f.value)">{{ f.label }}</button>
          }
        </div>
        <div class="grid gallery">
          @for (p of photosFiltrees(); track p.id) {
            <figure class="card photo">
              <img [src]="assetUrl(p.imageUrl)" [alt]="p.titre || 'Photo du cabinet'" loading="lazy" (error)="onImgError($event)" />
              @if (p.titre) { <figcaption>{{ p.titre }}</figcaption> }
            </figure>
          }
        </div>
        @if (!photosFiltrees().length) { <p class="muted">Aucune photo dans cette catégorie pour le moment.</p> }
      </div>
    </section>
  `,
  styles: [`
    .lead { font-size: 1.1rem; color: var(--muted); max-width: 75ch; }
    .pre { white-space: pre-line; }
    .mt { margin-top: 44px; }
    .team { grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); margin-top: 18px; }
    .member { padding: 24px; text-align: center; }
    .member img { width: 110px; height: 110px; border-radius: 50%; object-fit: cover; margin: 0 auto 12px; display: block; }
    .avatar { width: 110px; height: 110px; border-radius: 50%; background: var(--teal-light); color: var(--teal-dark); display: grid; place-items: center; font-size: 2rem; font-weight: 800; margin: 0 auto 12px; }
    .member h3 { margin: 6px 0; font-size: 1.05rem; }
    .two { grid-template-columns: 1fr 1fr; }
    .box { padding: 24px 26px; }
    .box ul { padding-left: 20px; }
    .filters { display: flex; gap: 8px; flex-wrap: wrap; margin: 14px 0 20px; }
    .chip { border: 1.5px solid var(--line); background: #fff; padding: 8px 16px; border-radius: 999px; font-weight: 700; cursor: pointer; font-family: inherit; }
    .chip.on { background: var(--teal); color: #fff; border-color: var(--teal); }
    .gallery { grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); }
    .photo { margin: 0; overflow: hidden; }
    .photo img { width: 100%; height: 200px; object-fit: cover; display: block; background: var(--teal-light); }
    .photo figcaption { padding: 10px 14px; font-weight: 700; font-size: .92rem; }
    @media (max-width: 800px) { .two { grid-template-columns: 1fr; } }
  `],
})
export class CabinetPage implements OnInit {
  private api = inject(ApiService);
  private seo = inject(SeoService);
  cabinet = this.api.cabinet;
  equipe = signal<MembreEquipe[]>([]);
  photos = signal<PhotoGalerie[]>([]);
  loading = signal(true);
  filter = signal<'ALL' | PhotoGalerie['categorie']>('ALL');
  filters: { value: 'ALL' | PhotoGalerie['categorie']; label: string }[] = [
    { value: 'ALL', label: 'Tout' },
    { value: 'CABINET', label: 'Le cabinet' },
    { value: 'EQUIPE', label: 'L\'équipe' },
    { value: 'EQUIPEMENT', label: 'Équipements' },
  ];
  photosFiltrees = () => this.filter() === 'ALL' ? this.photos() : this.photos().filter((p) => p.categorie === this.filter());
  assetUrl = assetUrl;
  initials = initials;

  ngOnInit(): void {
    this.seo.set('Le cabinet et l\'équipe', 'Découvrez le docteur, l\'équipe du cabinet dentaire, ses normes d\'hygiène et de stérilisation, et la galerie photo des locaux.');
    this.api.loadCabinet().subscribe({ error: () => {} });
    this.api.equipe().subscribe({ next: (l) => { this.equipe.set(l); this.loading.set(false); }, error: () => this.loading.set(false) });
    this.api.galerie().subscribe({ next: (l) => this.photos.set(l), error: () => {} });
  }
  onImgError(ev: Event): void { (ev.target as HTMLElement).style.display = 'none'; }
}

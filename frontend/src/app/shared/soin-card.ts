import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Soin } from '../core/models';
import { assetUrl } from '../core/utils';

@Component({
  selector: 'app-soin-card',
  imports: [CommonModule, RouterLink],
  template: `
    <article class="card soin-card">
      <a [routerLink]="['/soins', soin.slug]" class="imgwrap" aria-label="Voir {{ soin.titre }}">
        @if (soin.imageUrl) {
          <img [src]="assetUrl(soin.imageUrl)" [alt]="soin.titre" loading="lazy" />
        } @else {
          <span class="placeholder">🦷</span>
        }
      </a>
      <div class="body">
        <h3><a [routerLink]="['/soins', soin.slug]">{{ soin.titre }}</a></h3>
        <p class="muted">{{ soin.descriptionCourte }}</p>
        <a [routerLink]="['/soins', soin.slug]" class="more">Découvrir ce soin →</a>
      </div>
    </article>
  `,
  styles: [`
    .soin-card { overflow: hidden; display: flex; flex-direction: column; transition: transform .2s, box-shadow .2s; }
    .soin-card:hover { transform: translateY(-4px); box-shadow: 0 18px 38px rgba(10,79,92,.16); }
    .imgwrap { display: block; height: 190px; background: linear-gradient(135deg, var(--teal-light), #cfe9ee); }
    .imgwrap img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .placeholder { display: grid; place-items: center; height: 100%; font-size: 3.4rem; }
    .body { padding: 20px 22px 24px; }
    .body h3 { margin: 0 0 8px; font-size: 1.25rem; }
    .body h3 a { color: var(--ink); }
    .body h3 a:hover { color: var(--teal); text-decoration: none; }
    .more { font-weight: 800; }
  `],
})
export class SoinCard {
  @Input({ required: true }) soin!: Soin;
  assetUrl = assetUrl;
}

import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ApiService } from './api.service';

/** Referencement de base : titre, description, Open Graph (partage Facebook/WhatsApp). */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private title = inject(Title);
  private meta = inject(Meta);
  private api = inject(ApiService);

  set(pageTitle: string, description: string): void {
    const cab = this.api.cabinet();
    const suffix = cab ? `${cab.nomCabinet} — Dentiste à ${cab.ville || 'Tunis'}` : 'Cabinet Dentaire — Dentiste à Tunis';
    const full = pageTitle ? `${pageTitle} | ${suffix}` : suffix;
    this.title.setTitle(full);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: full });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    if (cab?.logoUrl) this.meta.updateTag({ property: 'og:image', content: cab.logoUrl });
  }
}

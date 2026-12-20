import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { SeoService } from '../core/seo.service';
import { MembreEquipe, PhotoGalerie } from '../core/models';

@Component({
  selector: 'app-cabinet',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
  <section class="page-hero">
    <div class="container">
      <div class="breadcrumb"><a routerLink="/">Accueil</a> <span>/</span> <span>Le cabinet</span></div>
      <div class="kicker">Le cabinet &amp; l'équipe</div>
      <h1>Un lieu pensé pour votre sérénité</h1>
      <p class="lead">Découvrez notre cabinet, notre équipe et notre engagement : des soins de qualité dans un environnement moderne, hygiénique et rassurant.</p>
    </div>
  </section>

  <section class="section">
    <div class="container about-grid">
      <div class="about-media">
        <img src="https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1000&q=80" alt="Accueil du cabinet dentaire" />
        <div class="about-badge"><div class="big">🤍</div><div class="small">Confort & confiance</div></div>
      </div>
      <div>
        <div class="kicker">Notre philosophie</div>
        <h2>La douceur au service de votre sourire</h2>
        <p class="lead" style="margin-bottom:18px">{{ cab()?.aPropos }}</p>
        <ul class="check-list">
          <li><span class="check">✓</span><span><strong>Hygiène irréprochable</strong> — stérilisation rigoureuse du matériel et protocoles stricts.</span></li>
          <li><span class="check">✓</span><span><strong>Plateau technique moderne</strong> — équipements récents pour des soins précis et confortables.</span></li>
          <li><span class="check">✓</span><span><strong>Écoute & pédagogie</strong> — on prend le temps d'expliquer chaque traitement.</span></li>
        </ul>
        <a routerLink="/rendez-vous" class="btn btn-primary mt-16">Prendre rendez-vous</a>
      </div>
    </div>
  </section>

  <section class="section section-alt">
    <div class="container">
      <div class="section-head centered">
        <div>
          <div class="kicker">L'équipe soignante</div>
          <h2>Des visages bienveillants</h2>
          <p class="lead">Une équipe attentive, à votre écoute à chaque visite.</p>
        </div>
      </div>
      <div class="grid grid-3">
        <div class="card person-card" *ngFor="let m of team()">
          <img class="person-photo" [src]="m.photoUrl || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=900&q=80'" [alt]="m.nom" />
          <div class="person-body">
            <span class="role">{{ m.role }}</span>
            <h3 class="mb-0">{{ m.nom }}</h3>
            <p *ngIf="m.bio">{{ m.bio }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head centered">
        <div>
          <div class="kicker">Le cabinet en images</div>
          <h2>Un espace moderne et accueillant</h2>
          <p class="lead">Découvrez nos locaux et notre environnement de soins.</p>
        </div>
      </div>
      <div class="gallery-grid">
        <div class="gallery-item" *ngFor="let p of photos(); let i = index" [class.featured]="i === 0">
          <img [src]="p.imageUrl" [alt]="p.titre || 'Photo du cabinet'" loading="lazy" />
        </div>
      </div>
    </div>
  </section>
  `
})
export class CabinetPage implements OnInit {
  api = inject(ApiService); seo = inject(SeoService);
  cab = this.api.cabinet;
  team = signal<MembreEquipe[]>([]);
  photos = signal<PhotoGalerie[]>([]);
  ngOnInit() {
    this.seo.set('Le cabinet & équipe', 'Découvrez notre cabinet dentaire, notre équipe et nos normes d\'hygiène.');
    this.api.equipe().subscribe({ next: v => this.team.set(v), error: () => {} });
    this.api.galerie().subscribe({ next: v => this.photos.set(v), error: () => {} });
  }
}

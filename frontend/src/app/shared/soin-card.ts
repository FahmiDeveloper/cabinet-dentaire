import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Soin } from '../core/models';

@Component({
  selector: 'app-soin-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
  <a class="card service-card" [routerLink]="['/soins', soin.slug]">
    <div class="hover-accent"></div>
    <div class="service-icon">
      <span [innerHTML]="iconFor(soin.icone)"></span>
    </div>
    <h3>{{ soin.titre }}</h3>
    <p>{{ soin.descriptionCourte }}</p>
    <span class="card-link">En savoir plus <span aria-hidden="true">→</span></span>
  </a>
  `,
})
export class SoinCardComponent {
  @Input({ required: true }) soin!: Soin;
  iconFor(icon: string): string {
    const map: Record<string,string> = {
      shield:'🦷', implant:'🪥', align:'😁', sparkle:'✨', child:'🧸', surgery:'🩺', clean:'💧', urgent:'🚑'
    };
    return map[icon] || '🦷';
  }
}

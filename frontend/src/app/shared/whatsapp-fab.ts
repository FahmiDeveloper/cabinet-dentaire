import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../core/api.service';
import { whatsappLink } from '../core/utils';

@Component({
  selector: 'app-whatsapp-fab',
  standalone: true,
  imports: [CommonModule],
  template: `
  <a *ngIf="cab()?.whatsapp" class="wa-fab" [href]="wa()" target="_blank" rel="noopener" aria-label="Contacter sur WhatsApp">
    <span class="wa-pulse" aria-hidden="true"></span>
    <span class="wa-tooltip">Besoin d'aide ? Écrivez-nous</span>
    <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9.37 3 4 8.1 4 14.39c0 2.45.73 4.73 2.1 6.7L4.7 27.5l6.63-1.74a12.4 12.4 0 0 0 4.67.9c6.63 0 12-5.1 12-11.38C28 8.1 22.63 3 16 3zm0 20.9c-1.5 0-2.97-.4-4.25-1.14l-.3-.18-3.93 1.03 1.05-3.76-.2-.31a8.86 8.86 0 0 1-1.42-4.85c0-4.9 4.06-8.89 9.05-8.89 4.98 0 9.04 3.99 9.04 8.9 0 4.9-4.06 8.89-9.04 8.89zm4.96-6.64c-.27-.13-1.6-.78-1.85-.87-.25-.1-.43-.13-.61.14-.18.26-.7.86-.86 1.04-.16.18-.32.2-.59.07-.27-.14-1.14-.41-2.17-1.31-.8-.7-1.34-1.57-1.5-1.83-.16-.27-.02-.41.12-.54.12-.12.27-.31.4-.47.14-.16.18-.27.27-.45.1-.18.05-.34-.02-.47-.07-.14-.61-1.45-.84-1.98-.22-.53-.45-.45-.61-.46h-.52c-.18 0-.47.07-.72.34-.25.26-.95.92-.95 2.24 0 1.32.97 2.6 1.1 2.78.14.18 1.9 2.9 4.62 4.06.65.28 1.15.44 1.55.57.65.2 1.24.17 1.7.1.52-.07 1.6-.64 1.83-1.27.23-.62.23-1.16.16-1.27-.07-.11-.25-.18-.52-.31z"/></svg>
  </a>
  `
})
export class WhatsappFabComponent {
  api = inject(ApiService);
  cab = this.api.cabinet;
  wa() { return whatsappLink(this.cab()?.whatsapp); }
}

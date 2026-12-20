import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../shared/header';
import { FooterComponent } from '../shared/footer';
import { WhatsappFabComponent } from '../shared/whatsapp-fab';
import { ApiService } from '../core/api.service';

@Component({
  selector: 'app-public-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, HeaderComponent, FooterComponent, WhatsappFabComponent],
  template: `
    <app-header />
    <main><router-outlet /></main>
    <app-footer />
    <app-whatsapp-fab />
  `,
})
export class PublicLayout implements OnInit {
  private api = inject(ApiService);
  ngOnInit(): void { this.api.loadCabinet().subscribe({ error: () => {} }); }
}

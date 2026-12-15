import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { Cabinet, Demande, DemandeRequest, Faq, MembreEquipe, PhotoGalerie, Soin } from './models';

const API = environment.apiUrl + '/api';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  /** Parametres du cabinet charges une fois, partages par tout le site public. */
  cabinet = signal<Cabinet | null>(null);

  loadCabinet(): Observable<Cabinet> {
    if (this.cabinet()) return new Observable<Cabinet>((s) => { s.next(this.cabinet()!); s.complete(); });
    return this.http.get<Cabinet>(`${API}/public/cabinet`).pipe(tap((c) => this.cabinet.set(c)));
  }
  cabinetOrNull(): Cabinet | null { return this.cabinet(); }

  soins(): Observable<Soin[]> { return this.http.get<Soin[]>(`${API}/public/soins`); }
  soin(slug: string): Observable<Soin> { return this.http.get<Soin>(`${API}/public/soins/${slug}`); }
  equipe(): Observable<MembreEquipe[]> { return this.http.get<MembreEquipe[]>(`${API}/public/equipe`); }
  galerie(): Observable<PhotoGalerie[]> { return this.http.get<PhotoGalerie[]>(`${API}/public/galerie`); }
  faq(): Observable<Faq[]> { return this.http.get<Faq[]>(`${API}/public/faq`); }
  createRdv(req: DemandeRequest): Observable<Demande> {
    return this.http.post<Demande>(`${API}/public/rendez-vous`, req);
  }
}

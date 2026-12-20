import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { Cabinet, Demande, DemandeRequest, Faq, MembreEquipe, PhotoGalerie, Soin, Dashboard, SessionUser, StatutRdv } from './models';

const API = environment.apiUrl + '/api';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  cabinet = signal<Cabinet | null>(null);

  loadCabinet(): Observable<Cabinet> {
    const c = this.cabinet();
    if (c) return of(c);
    return this.http.get<Cabinet>(`${API}/public/cabinet`).pipe(tap(v => this.cabinet.set(v)));
  }
  refreshCabinet(): Observable<Cabinet> { return this.http.get<Cabinet>(`${API}/public/cabinet`).pipe(tap(v => this.cabinet.set(v))); }

  soins(featured = false): Observable<Soin[]> { return this.http.get<Soin[]>(`${API}/public/soins${featured ? '?featured=true' : ''}`); }
  soin(slug: string): Observable<Soin> { return this.http.get<Soin>(`${API}/public/soins/${slug}`); }
  equipe(): Observable<MembreEquipe[]> { return this.http.get<MembreEquipe[]>(`${API}/public/equipe`); }
  galerie(): Observable<PhotoGalerie[]> { return this.http.get<PhotoGalerie[]>(`${API}/public/galerie`); }
  faq(): Observable<Faq[]> { return this.http.get<Faq[]>(`${API}/public/faq`); }
  createDemande(req: DemandeRequest): Observable<Demande> { return this.http.post<Demande>(`${API}/public/rendez-vous`, req); }

  // admin
  dashboard(): Observable<Dashboard> { return this.http.get<Dashboard>(`${API}/admin/dashboard`); }
  adminDemandes(statut?: StatutRdv): Observable<Demande[]> { return this.http.get<Demande[]>(`${API}/admin/rendez-vous${statut ? '?statut='+statut : ''}`); }
  updateDemande(id: number, body: { statut: StatutRdv; noteInterne?: string }): Observable<Demande> { return this.http.patch<Demande>(`${API}/admin/rendez-vous/${id}`, body); }
  deleteDemande(id: number) { return this.http.delete(`${API}/admin/rendez-vous/${id}`); }

  adminSoins(): Observable<Soin[]> { return this.http.get<Soin[]>(`${API}/admin/soins`); }
  saveSoin(s: Partial<Soin> & { id?: number }): Observable<Soin> { return s.id ? this.http.put<Soin>(`${API}/admin/soins/${s.id}`, s) : this.http.post<Soin>(`${API}/admin/soins`, s); }
  deleteSoin(id: number) { return this.http.delete(`${API}/admin/soins/${id}`); }

  adminEquipe(): Observable<MembreEquipe[]> { return this.http.get<MembreEquipe[]>(`${API}/admin/equipe`); }
  saveMembre(m: Partial<MembreEquipe> & { id?: number }): Observable<MembreEquipe> { return m.id ? this.http.put<MembreEquipe>(`${API}/admin/equipe/${m.id}`, m) : this.http.post<MembreEquipe>(`${API}/admin/equipe`, m); }
  deleteMembre(id: number) { return this.http.delete(`${API}/admin/equipe/${id}`); }

  adminGalerie(): Observable<PhotoGalerie[]> { return this.http.get<PhotoGalerie[]>(`${API}/admin/galerie`); }
  savePhoto(p: Partial<PhotoGalerie> & { id?: number }): Observable<PhotoGalerie> { return p.id ? this.http.put<PhotoGalerie>(`${API}/admin/galerie/${p.id}`, p) : this.http.post<PhotoGalerie>(`${API}/admin/galerie`, p); }
  deletePhoto(id: number) { return this.http.delete(`${API}/admin/galerie/${id}`); }

  adminFaq(): Observable<Faq[]> { return this.http.get<Faq[]>(`${API}/admin/faq`); }
  saveFaq(f: Partial<Faq> & { id?: number }): Observable<Faq> { return f.id ? this.http.put<Faq>(`${API}/admin/faq/${f.id}`, f) : this.http.post<Faq>(`${API}/admin/faq`, f); }
  deleteFaq(id: number) { return this.http.delete(`${API}/admin/faq/${id}`); }

  getCabinetAdmin(): Observable<Cabinet> { return this.http.get<Cabinet>(`${API}/admin/cabinet`); }
  saveCabinet(c: Cabinet): Observable<Cabinet> { return this.http.put<Cabinet>(`${API}/admin/cabinet`, c).pipe(tap(v => this.cabinet.set(v))); }

  comptes(): Observable<SessionUser[]> { return this.http.get<SessionUser[]>(`${API}/admin/comptes`); }
  saveCompte(u: any): Observable<SessionUser> { return u.id ? this.http.patch<SessionUser>(`${API}/admin/comptes/${u.id}`, u) : this.http.post<SessionUser>(`${API}/admin/comptes`, u); }
  deleteCompte(id: number) { return this.http.delete(`${API}/admin/comptes/${id}`); }

  upload(file: File): Observable<{ url: string }> {
    const fd = new FormData(); fd.append('file', file);
    return this.http.post<{ url: string }>(`${API}/admin/upload`, fd);
  }
}

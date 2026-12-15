import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { Cabinet, Dashboard, Demande, Faq, MembreEquipe, PhotoGalerie, SessionUser, Soin, StatutRdv } from './models';

const API = environment.apiUrl + '/api/admin';

@Injectable({ providedIn: 'root' })
export class AdminService {
  private http = inject(HttpClient);

  dashboard(): Observable<Dashboard> { return this.http.get<Dashboard>(`${API}/dashboard`); }

  demandes(statut?: StatutRdv): Observable<Demande[]> {
    const q = statut ? `?statut=${statut}` : '';
    return this.http.get<Demande[]>(`${API}/rendez-vous${q}`);
  }
  updateDemande(id: number, statut: StatutRdv, noteInterne: string): Observable<Demande> {
    return this.http.patch<Demande>(`${API}/rendez-vous/${id}`, { statut, noteInterne });
  }
  deleteDemande(id: number): Observable<void> { return this.http.delete<void>(`${API}/rendez-vous/${id}`); }

  cabinet(): Observable<Cabinet> { return this.http.get<Cabinet>(`${API}/cabinet`); }
  updateCabinet(c: Cabinet): Observable<Cabinet> { return this.http.put<Cabinet>(`${API}/cabinet`, c); }

  comptes(): Observable<SessionUser[]> { return this.http.get<SessionUser[]>(`${API}/comptes`); }
  createCompte(body: { nom: string; email: string; password: string; role: string }): Observable<SessionUser> {
    return this.http.post<SessionUser>(`${API}/comptes`, body);
  }
  updateCompte(id: number, body: Partial<SessionUser> & { password?: string }): Observable<SessionUser> {
    return this.http.put<SessionUser>(`${API}/comptes/${id}`, body);
  }
  deleteCompte(id: number): Observable<void> { return this.http.delete<void>(`${API}/comptes/${id}`); }

  allSoins(): Observable<Soin[]> { return this.http.get<Soin[]>(`${API}/soins`); }
  createSoin(s: Soin): Observable<Soin> { return this.http.post<Soin>(`${API}/soins`, s); }
  updateSoin(s: Soin): Observable<Soin> { return this.http.put<Soin>(`${API}/soins/${s.id}`, s); }
  deleteSoin(id: number): Observable<void> { return this.http.delete<void>(`${API}/soins/${id}`); }

  allEquipe(): Observable<MembreEquipe[]> { return this.http.get<MembreEquipe[]>(`${API}/equipe`); }
  createMembre(m: MembreEquipe): Observable<MembreEquipe> { return this.http.post<MembreEquipe>(`${API}/equipe`, m); }
  updateMembre(m: MembreEquipe): Observable<MembreEquipe> { return this.http.put<MembreEquipe>(`${API}/equipe/${m.id}`, m); }
  deleteMembre(id: number): Observable<void> { return this.http.delete<void>(`${API}/equipe/${id}`); }

  allPhotos(): Observable<PhotoGalerie[]> { return this.http.get<PhotoGalerie[]>(`${API}/galerie`); }
  createPhoto(p: PhotoGalerie): Observable<PhotoGalerie> { return this.http.post<PhotoGalerie>(`${API}/galerie`, p); }
  updatePhoto(p: PhotoGalerie): Observable<PhotoGalerie> { return this.http.put<PhotoGalerie>(`${API}/galerie/${p.id}`, p); }
  deletePhoto(id: number): Observable<void> { return this.http.delete<void>(`${API}/galerie/${id}`); }

  allFaq(): Observable<Faq[]> { return this.http.get<Faq[]>(`${API}/faq`); }
  createFaq(f: Faq): Observable<Faq> { return this.http.post<Faq>(`${API}/faq`, f); }
  updateFaq(f: Faq): Observable<Faq> { return this.http.put<Faq>(`${API}/faq/${f.id}`, f); }
  deleteFaq(id: number): Observable<void> { return this.http.delete<void>(`${API}/faq/${id}`); }

  /** Televerse une image et retourne son URL publique (/uploads/...). */
  uploadImage(file: File): Observable<string> {
    const fd = new FormData();
    fd.append('file', file);
    return this.http.post<{ url: string }>(`${API}/upload`, fd).pipe(map((r) => r.url));
  }
}

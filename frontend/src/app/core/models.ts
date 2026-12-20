export interface Cabinet {
  id: number; nomCabinet: string; ville: string; slogan: string;
  telephone: string; whatsapp: string; email: string; adresse: string;
  horaires: string; aPropos: string; annonceActive: boolean; annonceTexte: string;
  mapsQuery: string; logoUrl: string; facebookUrl: string; instagramUrl: string;
}
export interface Soin {
  id: number; titre: string; slug: string; descriptionCourte: string; description: string;
  indications: string; deroulement: string; imageUrl: string; icone: string;
  aLaUne: boolean; visible: boolean; ordre: number; vues: number;
}
export type Creneau = 'MATIN' | 'APRES_MIDI';
export type StatutRdv = 'NOUVEAU' | 'CONFIRME' | 'REPORTE' | 'TRAITE';
export interface Demande {
  id: number; nomPatient: string; telephone: string; motif: string; soinId: number | null;
  soinTitre: string | null; creneau: Creneau | null; dateSouhaitee: string | null; message: string;
  statut: StatutRdv; noteInterne: string; createdAt: string;
}
export interface DemandeRequest {
  nomPatient: string; telephone: string; motif?: string; soinId?: number | null;
  creneau?: Creneau | null; dateSouhaitee?: string | null; message?: string;
}
export interface MembreEquipe { id: number; nom: string; role: string; bio: string; photoUrl: string; ordre: number; visible: boolean; }
export interface PhotoGalerie { id: number; titre: string; categorie: 'CABINET'|'EQUIPE'|'EQUIPEMENT'; imageUrl: string; ordre: number; visible: boolean; }
export interface Faq { id: number; question: string; reponse: string; ordre: number; visible: boolean; }
export type Role = 'DOCTEUR' | 'SECRETARIAT';
export interface SessionUser { id: number; nom: string; email: string; role: Role; actif: boolean; }
export interface Dashboard {
  nouvelles: number; confirmees: number; reportees: number; traitees: number; total: number;
  soinsPlusConsultes: Soin[]; dernieresDemandes: Demande[];
}
export const STATUT_LABELS: Record<StatutRdv, string> = { NOUVEAU:'Nouveau', CONFIRME:'Confirmé', REPORTE:'Reporté', TRAITE:'Traité' };
export const STATUT_CLASS: Record<StatutRdv, string> = { NOUVEAU:'st-new', CONFIRME:'st-ok', REPORTE:'st-wait', TRAITE:'st-done' };

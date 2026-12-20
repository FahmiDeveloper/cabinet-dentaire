package tn.cabinet.dentaire.model;

public final class Enums {
    private Enums() {}
    public enum Role { DOCTEUR, SECRETARIAT }
    public enum StatutRdv { NOUVEAU, CONFIRME, REPORTE, TRAITE }
    public enum Creneau { MATIN, APRES_MIDI }
    public enum CategorieGalerie { CABINET, EQUIPE, EQUIPEMENT }
}

package tn.cabinet.dentaire.model;

import jakarta.persistence.*;
import java.time.OffsetDateTime;

@Entity
@Table(name = "cabinet_settings")
public class CabinetSettings {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name = "nom_cabinet", nullable = false)
    private String nomCabinet;
    private String ville;
    private String slogan;
    private String telephone;
    private String whatsapp;
    private String email;
    private String adresse;
    @Column(columnDefinition = "TEXT")
    private String horaires;
    @Column(name = "a_propos", columnDefinition = "TEXT")
    private String aPropos;
    @Column(name = "annonce_active", nullable = false)
    private boolean annonceActive = false;
    @Column(name = "annonce_texte", columnDefinition = "TEXT")
    private String annonceTexte;
    @Column(name = "maps_query")
    private String mapsQuery;
    @Column(name = "logo_url")
    private String logoUrl;
    @Column(name = "facebook_url")
    private String facebookUrl;
    @Column(name = "instagram_url")
    private String instagramUrl;
    @Column(name = "updated_at", insertable = false, updatable = false)
    private OffsetDateTime updatedAt;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getNomCabinet() { return nomCabinet; }
    public void setNomCabinet(String v) { this.nomCabinet = v; }
    public String getVille() { return ville; }
    public void setVille(String v) { this.ville = v; }
    public String getSlogan() { return slogan; }
    public void setSlogan(String v) { this.slogan = v; }
    public String getTelephone() { return telephone; }
    public void setTelephone(String v) { this.telephone = v; }
    public String getWhatsapp() { return whatsapp; }
    public void setWhatsapp(String v) { this.whatsapp = v; }
    public String getEmail() { return email; }
    public void setEmail(String v) { this.email = v; }
    public String getAdresse() { return adresse; }
    public void setAdresse(String v) { this.adresse = v; }
    public String getHoraires() { return horaires; }
    public void setHoraires(String v) { this.horaires = v; }
    public String getAPropos() { return aPropos; }
    public void setAPropos(String v) { this.aPropos = v; }
    public boolean isAnnonceActive() { return annonceActive; }
    public void setAnnonceActive(boolean v) { this.annonceActive = v; }
    public String getAnnonceTexte() { return annonceTexte; }
    public void setAnnonceTexte(String v) { this.annonceTexte = v; }
    public String getMapsQuery() { return mapsQuery; }
    public void setMapsQuery(String v) { this.mapsQuery = v; }
    public String getLogoUrl() { return logoUrl; }
    public void setLogoUrl(String v) { this.logoUrl = v; }
    public String getFacebookUrl() { return facebookUrl; }
    public void setFacebookUrl(String v) { this.facebookUrl = v; }
    public String getInstagramUrl() { return instagramUrl; }
    public void setInstagramUrl(String v) { this.instagramUrl = v; }
}

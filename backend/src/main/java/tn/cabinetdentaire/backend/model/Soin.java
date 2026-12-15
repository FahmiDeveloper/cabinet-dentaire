package tn.cabinetdentaire.backend.model;

import jakarta.persistence.*;
import java.time.OffsetDateTime;

@Entity
@Table(name = "soin")
public class Soin {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false)
    private String titre;
    @Column(unique = true, nullable = false)
    private String slug;
    private String descriptionCourte;
    @Column(columnDefinition = "TEXT")
    private String description;
    @Column(columnDefinition = "TEXT")
    private String indications;
    @Column(columnDefinition = "TEXT")
    private String deroulement;
    private String imageUrl;
    private String icone;
    private boolean aLaUne;
    @Column(nullable = false)
    private boolean visible = true;
    @Column(nullable = false)
    private int ordre;
    @Column(nullable = false)
    private long vues;
    @Column(name = "created_at", insertable = false, updatable = false)
    private OffsetDateTime createdAt;
    @Column(name = "updated_at", insertable = false, updatable = false)
    private OffsetDateTime updatedAt;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitre() { return titre; }
    public void setTitre(String v) { this.titre = v; }
    public String getSlug() { return slug; }
    public void setSlug(String v) { this.slug = v; }
    public String getDescriptionCourte() { return descriptionCourte; }
    public void setDescriptionCourte(String v) { this.descriptionCourte = v; }
    public String getDescription() { return description; }
    public void setDescription(String v) { this.description = v; }
    public String getIndications() { return indications; }
    public void setIndications(String v) { this.indications = v; }
    public String getDeroulement() { return deroulement; }
    public void setDeroulement(String v) { this.deroulement = v; }
    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String v) { this.imageUrl = v; }
    public String getIcone() { return icone; }
    public void setIcone(String v) { this.icone = v; }
    public boolean isALaUne() { return aLaUne; }
    public void setALaUne(boolean v) { this.aLaUne = v; }
    public boolean isVisible() { return visible; }
    public void setVisible(boolean v) { this.visible = v; }
    public int getOrdre() { return ordre; }
    public void setOrdre(int v) { this.ordre = v; }
    public long getVues() { return vues; }
    public void setVues(long v) { this.vues = v; }
}

package tn.cabinetdentaire.backend.model;

import jakarta.persistence.*;
import java.time.OffsetDateTime;
import tn.cabinetdentaire.backend.model.Enums.CategoriePhoto;

@Entity
@Table(name = "photo_galerie")
public class PhotoGalerie {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String titre;
    @Enumerated(EnumType.STRING) @Column(nullable = false)
    private CategoriePhoto categorie = CategoriePhoto.CABINET;
    @Column(nullable = false)
    private String imageUrl;
    @Column(nullable = false)
    private int ordre;
    @Column(nullable = false)
    private boolean visible = true;
    @Column(name = "created_at", insertable = false, updatable = false)
    private OffsetDateTime createdAt;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitre() { return titre; }
    public void setTitre(String v) { this.titre = v; }
    public CategoriePhoto getCategorie() { return categorie; }
    public void setCategorie(CategoriePhoto v) { this.categorie = v; }
    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String v) { this.imageUrl = v; }
    public int getOrdre() { return ordre; }
    public void setOrdre(int v) { this.ordre = v; }
    public boolean isVisible() { return visible; }
    public void setVisible(boolean v) { this.visible = v; }
    public OffsetDateTime getCreatedAt() { return createdAt; }
}

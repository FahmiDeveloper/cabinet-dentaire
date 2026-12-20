package tn.cabinet.dentaire.model;

import jakarta.persistence.*;
import java.time.OffsetDateTime;
import tn.cabinet.dentaire.model.Enums.CategorieGalerie;

@Entity
@Table(name = "photo_galerie")
public class PhotoGalerie {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String titre;
    @Enumerated(EnumType.STRING) @Column(nullable = false)
    private CategorieGalerie categorie = CategorieGalerie.CABINET;
    @Column(name = "image_url", nullable = false)
    private String imageUrl;
    @Column(nullable = false)
    private int ordre = 0;
    @Column(nullable = false)
    private boolean visible = true;
    @Column(name = "created_at", insertable = false, updatable = false)
    private OffsetDateTime createdAt;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitre() { return titre; }
    public void setTitre(String v) { this.titre = v; }
    public CategorieGalerie getCategorie() { return categorie; }
    public void setCategorie(CategorieGalerie v) { this.categorie = v; }
    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String v) { this.imageUrl = v; }
    public int getOrdre() { return ordre; }
    public void setOrdre(int v) { this.ordre = v; }
    public boolean isVisible() { return visible; }
    public void setVisible(boolean v) { this.visible = v; }
}

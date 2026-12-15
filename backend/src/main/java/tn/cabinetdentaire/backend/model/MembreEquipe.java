package tn.cabinetdentaire.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "membre_equipe")
public class MembreEquipe {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false)
    private String nom;
    private String role;
    @Column(columnDefinition = "TEXT")
    private String bio;
    private String photoUrl;
    @Column(nullable = false)
    private int ordre;
    @Column(nullable = false)
    private boolean visible = true;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getNom() { return nom; }
    public void setNom(String v) { this.nom = v; }
    public String getRole() { return role; }
    public void setRole(String v) { this.role = v; }
    public String getBio() { return bio; }
    public void setBio(String v) { this.bio = v; }
    public String getPhotoUrl() { return photoUrl; }
    public void setPhotoUrl(String v) { this.photoUrl = v; }
    public int getOrdre() { return ordre; }
    public void setOrdre(int v) { this.ordre = v; }
    public boolean isVisible() { return visible; }
    public void setVisible(boolean v) { this.visible = v; }
}

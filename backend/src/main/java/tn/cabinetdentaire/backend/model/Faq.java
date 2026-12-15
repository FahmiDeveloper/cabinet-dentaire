package tn.cabinetdentaire.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "faq")
public class Faq {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false)
    private String question;
    @Column(columnDefinition = "TEXT", nullable = false)
    private String reponse;
    @Column(nullable = false)
    private int ordre;
    @Column(nullable = false)
    private boolean visible = true;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getQuestion() { return question; }
    public void setQuestion(String v) { this.question = v; }
    public String getReponse() { return reponse; }
    public void setReponse(String v) { this.reponse = v; }
    public int getOrdre() { return ordre; }
    public void setOrdre(int v) { this.ordre = v; }
    public boolean isVisible() { return visible; }
    public void setVisible(boolean v) { this.visible = v; }
}

package tn.cabinetdentaire.backend.model;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.OffsetDateTime;
import tn.cabinetdentaire.backend.model.Enums.Creneau;
import tn.cabinetdentaire.backend.model.Enums.StatutRdv;

@Entity
@Table(name = "demande_rdv")
public class DemandeRdv {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false)
    private String nomPatient;
    @Column(nullable = false)
    private String telephone;
    private String motif;
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "soin_id")
    private Soin soin;
    @Enumerated(EnumType.STRING)
    private Creneau creneau;
    private LocalDate dateSouhaitee;
    @Column(columnDefinition = "TEXT")
    private String message;
    @Enumerated(EnumType.STRING) @Column(nullable = false)
    private StatutRdv statut = StatutRdv.NOUVEAU;
    @Column(columnDefinition = "TEXT")
    private String noteInterne;
    @Column(name = "created_at", insertable = false, updatable = false)
    private OffsetDateTime createdAt;
    @Column(name = "updated_at", insertable = false, updatable = false)
    private OffsetDateTime updatedAt;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getNomPatient() { return nomPatient; }
    public void setNomPatient(String v) { this.nomPatient = v; }
    public String getTelephone() { return telephone; }
    public void setTelephone(String v) { this.telephone = v; }
    public String getMotif() { return motif; }
    public void setMotif(String v) { this.motif = v; }
    public Soin getSoin() { return soin; }
    public void setSoin(Soin v) { this.soin = v; }
    public Creneau getCreneau() { return creneau; }
    public void setCreneau(Creneau v) { this.creneau = v; }
    public LocalDate getDateSouhaitee() { return dateSouhaitee; }
    public void setDateSouhaitee(LocalDate v) { this.dateSouhaitee = v; }
    public String getMessage() { return message; }
    public void setMessage(String v) { this.message = v; }
    public StatutRdv getStatut() { return statut; }
    public void setStatut(StatutRdv v) { this.statut = v; }
    public String getNoteInterne() { return noteInterne; }
    public void setNoteInterne(String v) { this.noteInterne = v; }
    public OffsetDateTime getCreatedAt() { return createdAt; }
    public OffsetDateTime getUpdatedAt() { return updatedAt; }
}

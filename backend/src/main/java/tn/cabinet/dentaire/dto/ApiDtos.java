package tn.cabinet.dentaire.dto;

import jakarta.validation.constraints.*;
import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.util.List;
import tn.cabinet.dentaire.model.*;
import tn.cabinet.dentaire.model.Enums.*;

public final class ApiDtos {
    private ApiDtos() {}

    public record CabinetDto(Long id, String nomCabinet, String ville, String slogan, String telephone,
        String whatsapp, String email, String adresse, String horaires, String aPropos,
        boolean annonceActive, String annonceTexte, String mapsQuery, String logoUrl,
        String facebookUrl, String instagramUrl) {
        public static CabinetDto of(CabinetSettings s) {
            return new CabinetDto(s.getId(), s.getNomCabinet(), s.getVille(), s.getSlogan(), s.getTelephone(),
                s.getWhatsapp(), s.getEmail(), s.getAdresse(), s.getHoraires(), s.getAPropos(),
                s.isAnnonceActive(), s.getAnnonceTexte(), s.getMapsQuery(), s.getLogoUrl(),
                s.getFacebookUrl(), s.getInstagramUrl());
        }
    }

    public record SoinDto(Long id, String titre, String slug, String descriptionCourte, String description,
        String indications, String deroulement, String imageUrl, String icone, boolean aLaUne,
        boolean visible, int ordre, long vues) {
        public static SoinDto of(Soin s) {
            return new SoinDto(s.getId(), s.getTitre(), s.getSlug(), s.getDescriptionCourte(), s.getDescription(),
                s.getIndications(), s.getDeroulement(), s.getImageUrl(), s.getIcone(), s.isALaUne(),
                s.isVisible(), s.getOrdre(), s.getVues());
        }
    }

    public record SoinRequest(@NotBlank String titre, String slug, String descriptionCourte, String description,
        String indications, String deroulement, String imageUrl, String icone,
        boolean aLaUne, boolean visible, int ordre) {}

    public record DemandeDto(Long id, String nomPatient, String telephone, String motif, Long soinId,
        String soinTitre, Creneau creneau, LocalDate dateSouhaitee, String message, StatutRdv statut,
        String noteInterne, OffsetDateTime createdAt) {
        public static DemandeDto of(DemandeRdv d) {
            return new DemandeDto(d.getId(), d.getNomPatient(), d.getTelephone(), d.getMotif(),
                d.getSoin() != null ? d.getSoin().getId() : null,
                d.getSoin() != null ? d.getSoin().getTitre() : null,
                d.getCreneau(), d.getDateSouhaitee(), d.getMessage(), d.getStatut(), d.getNoteInterne(), d.getCreatedAt());
        }
    }

    public record DemandeRequest(
        @NotBlank(message = "Nom obligatoire") @Size(max = 160) String nomPatient,
        @NotBlank(message = "Téléphone obligatoire")
        @Pattern(regexp = "^[+0-9][0-9\\s().-]{6,19}$", message = "Téléphone invalide") String telephone,
        @Size(max = 160) String motif,
        Long soinId,
        Creneau creneau,
        LocalDate dateSouhaitee,
        @Size(max = 2000) String message) {}

    public record StatutRequest(@NotNull StatutRdv statut, String noteInterne) {}

    public record EquipeDto(Long id, String nom, String role, String bio, String photoUrl, int ordre, boolean visible) {
        public static EquipeDto of(MembreEquipe m) {
            return new EquipeDto(m.getId(), m.getNom(), m.getRole(), m.getBio(), m.getPhotoUrl(), m.getOrdre(), m.isVisible());
        }
    }
    public record EquipeRequest(@NotBlank String nom, String role, String bio, String photoUrl, int ordre, boolean visible) {}

    public record GalerieDto(Long id, String titre, CategorieGalerie categorie, String imageUrl, int ordre, boolean visible) {
        public static GalerieDto of(PhotoGalerie p) {
            return new GalerieDto(p.getId(), p.getTitre(), p.getCategorie(), p.getImageUrl(), p.getOrdre(), p.isVisible());
        }
    }
    public record GalerieRequest(String titre, CategorieGalerie categorie, @NotBlank String imageUrl, int ordre, boolean visible) {}

    public record FaqDto(Long id, String question, String reponse, int ordre, boolean visible) {
        public static FaqDto of(Faq f) { return new FaqDto(f.getId(), f.getQuestion(), f.getReponse(), f.getOrdre(), f.isVisible()); }
    }
    public record FaqRequest(@NotBlank String question, @NotBlank String reponse, int ordre, boolean visible) {}

    public record LoginRequest(@NotBlank @Email String email, @NotBlank String password) {}
    public record UserDto(Long id, String nom, String email, Role role, boolean actif) {
        public static UserDto of(AppUser u) { return new UserDto(u.getId(), u.getNom(), u.getEmail(), u.getRole(), u.isActif()); }
    }
    public record LoginResponse(String token, UserDto user) {}
    public record UserRequest(@NotBlank String nom, @NotBlank @Email String email, String password, Role role, Boolean actif) {}
    public record PasswordRequest(@NotBlank @Size(min = 6) String password) {}

    public record DashboardDto(long nouvelles, long confirmees, long reportees, long traitees, long total,
        List<SoinDto> soinsPlusConsultes, List<DemandeDto> dernieresDemandes) {}
}

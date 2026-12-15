package tn.cabinetdentaire.backend.controller;

import jakarta.validation.Valid;
import java.util.List;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import tn.cabinetdentaire.backend.dto.ApiDtos.*;
import tn.cabinetdentaire.backend.model.*;
import tn.cabinetdentaire.backend.model.Enums.StatutRdv;
import tn.cabinetdentaire.backend.repository.*;

/** Administration : tableau de bord, demandes RDV, cabinet, comptes (max 2). */
@RestController
@RequestMapping("/api/admin")
public class AdminController {
    private final DemandeRepository demandes;
    private final SoinRepository soins;
    private final SettingsRepository settings;
    private final UserRepository users;
    private final PasswordEncoder encoder;

    public AdminController(DemandeRepository demandes, SoinRepository soins, SettingsRepository settings,
                           UserRepository users, PasswordEncoder encoder) {
        this.demandes = demandes; this.soins = soins; this.settings = settings;
        this.users = users; this.encoder = encoder;
    }

    // ---------- Tableau de bord ----------
    @GetMapping("/dashboard")
    DashboardDto dashboard() {
        var dernieres = demandes.findAllByOrderByCreatedAtDesc().stream().limit(8).map(DemandeDto::of).toList();
        var top = soins.findTop5ByOrderByVuesDesc().stream().map(SoinDto::of).toList();
        return new DashboardDto(
            demandes.countByStatut(StatutRdv.NOUVEAU),
            demandes.countByStatut(StatutRdv.CONFIRME),
            demandes.countByStatut(StatutRdv.REPORTE),
            demandes.countByStatut(StatutRdv.TRAITE),
            demandes.count(),
            top, dernieres);
    }

    // ---------- Demandes de rendez-vous ----------
    @GetMapping("/rendez-vous")
    List<DemandeDto> demandes(@RequestParam(required = false) StatutRdv statut) {
        var list = statut == null ? demandes.findAllByOrderByCreatedAtDesc()
            : demandes.findByStatutOrderByCreatedAtDesc(statut);
        return list.stream().map(DemandeDto::of).toList();
    }

    @PatchMapping("/rendez-vous/{id}")
    DemandeDto updateRdv(@PathVariable Long id, @Valid @RequestBody StatutRequest req) {
        DemandeRdv d = demandes.findById(id).orElseThrow(() -> new ApiException.NotFound("Demande introuvable"));
        d.setStatut(req.statut());
        if (req.noteInterne() != null) d.setNoteInterne(req.noteInterne());
        return DemandeDto.of(demandes.save(d));
    }

    @DeleteMapping("/rendez-vous/{id}")
    void deleteRdv(@PathVariable Long id) { demandes.deleteById(id); }

    // ---------- Informations du cabinet (docteur uniquement, voir SecurityConfig) ----------
    @GetMapping("/cabinet")
    CabinetDto cabinet() {
        return settings.findAll().stream().findFirst().map(CabinetDto::of)
            .orElseThrow(() -> new ApiException.NotFound("Parametres introuvables"));
    }

    @PutMapping("/cabinet")
    @Transactional
    CabinetDto updateCabinet(@RequestBody CabinetRequest r) {
        CabinetSettings s = settings.findAll().stream().findFirst().orElseGet(CabinetSettings::new);
        s.setNomCabinet(r.nomCabinet()); s.setVille(r.ville()); s.setSlogan(r.slogan());
        s.setTelephone(r.telephone()); s.setWhatsapp(r.whatsapp()); s.setEmail(r.email());
        s.setAdresse(r.adresse()); s.setHoraires(r.horaires()); s.setAPropos(r.aPropos());
        s.setAnnonceActive(r.annonceActive()); s.setAnnonceTexte(r.annonceTexte());
        s.setMapsQuery(r.mapsQuery()); s.setLogoUrl(r.logoUrl());
        s.setFacebookUrl(r.facebookUrl()); s.setInstagramUrl(r.instagramUrl());
        return CabinetDto.of(settings.save(s));
    }

    // ---------- Comptes : 2 maximum (docteur + secretariat) ----------
    @GetMapping("/comptes")
    List<UserDto> comptes() { return users.findAll().stream().map(UserDto::of).toList(); }

    @PostMapping("/comptes")
    UserDto createCompte(@Valid @RequestBody UserRequest r) {
        if (users.count() >= 2) throw new ApiException.BadRequest("Maximum 2 comptes autorises (docteur + secretariat)");
        if (users.findByEmail(r.email().toLowerCase()).isPresent())
            throw new ApiException.BadRequest("Cet email est deja utilise");
        AppUser u = new AppUser();
        u.setNom(r.nom()); u.setEmail(r.email().toLowerCase());
        u.setPasswordHash(encoder.encode(r.password())); u.setRole(r.role()); u.setActif(true);
        return UserDto.of(users.save(u));
    }

    @PutMapping("/comptes/{id}")
    UserDto updateCompte(@PathVariable Long id, @Valid @RequestBody UserUpdateRequest r) {
        AppUser u = users.findById(id).orElseThrow(() -> new ApiException.NotFound("Compte introuvable"));
        if (r.nom() != null) u.setNom(r.nom());
        if (r.email() != null) u.setEmail(r.email().toLowerCase());
        if (r.role() != null) u.setRole(r.role());
        if (r.actif() != null) u.setActif(r.actif());
        if (r.password() != null && !r.password().isBlank()) u.setPasswordHash(encoder.encode(r.password()));
        return UserDto.of(users.save(u));
    }

    @DeleteMapping("/comptes/{id}")
    void deleteCompte(@PathVariable Long id) {
        if (users.count() <= 1) throw new ApiException.BadRequest("Impossible de supprimer le dernier compte");
        users.deleteById(id);
    }
}

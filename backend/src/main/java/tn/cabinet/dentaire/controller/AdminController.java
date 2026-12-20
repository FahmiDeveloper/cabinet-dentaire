package tn.cabinet.dentaire.controller;

import jakarta.validation.Valid;
import java.util.List;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import tn.cabinet.dentaire.dto.ApiDtos.*;
import tn.cabinet.dentaire.model.*;
import tn.cabinet.dentaire.model.Enums.StatutRdv;
import tn.cabinet.dentaire.repository.*;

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

    @GetMapping("/dashboard")
    public DashboardDto dashboard() {
        var dernieres = demandes.findAllByOrderByCreatedAtDesc().stream().limit(8).map(DemandeDto::of).toList();
        var top = soins.findTop5ByOrderByVuesDesc().stream().map(SoinDto::of).toList();
        return new DashboardDto(
            demandes.countByStatut(StatutRdv.NOUVEAU),
            demandes.countByStatut(StatutRdv.CONFIRME),
            demandes.countByStatut(StatutRdv.REPORTE),
            demandes.countByStatut(StatutRdv.TRAITE),
            demandes.count(), top, dernieres);
    }

    @GetMapping("/rendez-vous")
    public List<DemandeDto> demandes(@RequestParam(required = false) StatutRdv statut) {
        var list = statut == null ? demandes.findAllByOrderByCreatedAtDesc()
            : demandes.findByStatutOrderByCreatedAtDesc(statut);
        return list.stream().map(DemandeDto::of).toList();
    }

    @PatchMapping("/rendez-vous/{id}")
    public DemandeDto updateRdv(@PathVariable Long id, @Valid @RequestBody StatutRequest req) {
        DemandeRdv d = demandes.findById(id).orElseThrow(() -> new ApiException.NotFound("Demande introuvable"));
        d.setStatut(req.statut());
        if (req.noteInterne() != null) d.setNoteInterne(req.noteInterne());
        return DemandeDto.of(demandes.save(d));
    }

    @DeleteMapping("/rendez-vous/{id}")
    public void deleteRdv(@PathVariable Long id) { demandes.deleteById(id); }

    @GetMapping("/cabinet")
    public CabinetDto getCabinet() {
        return settings.findAll().stream().findFirst().map(CabinetDto::of)
            .orElseThrow(() -> new ApiException.NotFound("Paramètres introuvables"));
    }

    @PutMapping("/cabinet")
    public CabinetDto updateCabinet(@RequestBody CabinetDto req) {
        CabinetSettings s = settings.findAll().stream().findFirst().orElseGet(CabinetSettings::new);
        s.setNomCabinet(req.nomCabinet());
        s.setVille(req.ville()); s.setSlogan(req.slogan());
        s.setTelephone(req.telephone()); s.setWhatsapp(req.whatsapp()); s.setEmail(req.email());
        s.setAdresse(req.adresse()); s.setHoraires(req.horaires()); s.setAPropos(req.aPropos());
        s.setAnnonceActive(req.annonceActive()); s.setAnnonceTexte(req.annonceTexte());
        s.setMapsQuery(req.mapsQuery()); s.setLogoUrl(req.logoUrl());
        s.setFacebookUrl(req.facebookUrl()); s.setInstagramUrl(req.instagramUrl());
        return CabinetDto.of(settings.save(s));
    }

    @GetMapping("/comptes")
    public List<UserDto> comptes() { return users.findAll().stream().map(UserDto::of).toList(); }

    @PostMapping("/comptes")
    public UserDto createCompte(@Valid @RequestBody UserRequest req) {
        if (users.count() >= 2) throw new ApiException.BadRequest("Maximum 2 comptes (docteur + secrétariat).");
        if (req.password() == null || req.password().isBlank()) throw new ApiException.BadRequest("Mot de passe obligatoire.");
        String email = req.email().toLowerCase().trim();
        if (users.existsByEmail(email)) throw new ApiException.BadRequest("Cet email existe déjà.");
        AppUser u = new AppUser();
        u.setNom(req.nom()); u.setEmail(email); u.setPasswordHash(encoder.encode(req.password()));
        u.setRole(req.role() == null ? tn.cabinet.dentaire.model.Enums.Role.SECRETARIAT : req.role());
        u.setActif(req.actif() == null || req.actif());
        return UserDto.of(users.save(u));
    }

    @PatchMapping("/comptes/{id}")
    public UserDto updateCompte(@PathVariable Long id, @RequestBody UserRequest req) {
        AppUser u = users.findById(id).orElseThrow(() -> new ApiException.NotFound("Compte introuvable"));
        if (req.nom() != null && !req.nom().isBlank()) u.setNom(req.nom());
        if (req.email() != null && !req.email().isBlank()) {
            String email = req.email().toLowerCase().trim();
            if (!email.equals(u.getEmail()) && users.existsByEmail(email)) throw new ApiException.BadRequest("Email déjà utilisé.");
            u.setEmail(email);
        }
        if (req.password() != null && !req.password().isBlank()) u.setPasswordHash(encoder.encode(req.password()));
        if (req.role() != null) u.setRole(req.role());
        if (req.actif() != null) u.setActif(req.actif());
        return UserDto.of(users.save(u));
    }

    @DeleteMapping("/comptes/{id}")
    public void deleteCompte(@PathVariable Long id) {
        if (users.count() <= 1) throw new ApiException.BadRequest("Impossible de supprimer le dernier compte.");
        users.deleteById(id);
    }
}

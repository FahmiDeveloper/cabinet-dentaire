package tn.cabinetdentaire.backend.controller;

import jakarta.validation.Valid;
import java.util.List;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import tn.cabinetdentaire.backend.dto.ApiDtos.*;
import tn.cabinetdentaire.backend.model.DemandeRdv;
import tn.cabinetdentaire.backend.model.Enums.StatutRdv;
import tn.cabinetdentaire.backend.repository.*;

@RestController
@RequestMapping("/api/public")
public class PublicController {
    private final SettingsRepository settings;
    private final SoinRepository soins;
    private final DemandeRepository demandes;
    private final EquipeRepository equipe;
    private final GalerieRepository galerie;
    private final FaqRepository faq;

    public PublicController(SettingsRepository settings, SoinRepository soins, DemandeRepository demandes,
                            EquipeRepository equipe, GalerieRepository galerie, FaqRepository faq) {
        this.settings = settings; this.soins = soins; this.demandes = demandes;
        this.equipe = equipe; this.galerie = galerie; this.faq = faq;
    }

    @GetMapping("/cabinet")
    CabinetDto cabinet() {
        return settings.findAll().stream().findFirst().map(CabinetDto::of)
            .orElseThrow(() -> new ApiException.NotFound("Parametres du cabinet introuvables"));
    }

    @GetMapping("/soins")
    List<SoinDto> soins() { return soins.findByVisibleTrueOrderByOrdreAsc().stream().map(SoinDto::of).toList(); }

    @GetMapping("/soins/{slug}")
    @Transactional
    SoinDto soin(@PathVariable String slug) {
        var s = soins.findBySlug(slug).filter(x -> x.isVisible())
            .orElseThrow(() -> new ApiException.NotFound("Soin introuvable"));
        s.setVues(s.getVues() + 1); // statistique "soins les plus consultes" (tableau de bord)
        return SoinDto.of(s);
    }

    @GetMapping("/equipe")
    List<EquipeDto> equipe() { return equipe.findByVisibleTrueOrderByOrdreAsc().stream().map(EquipeDto::of).toList(); }

    @GetMapping("/galerie")
    List<PhotoDto> galerie() { return galerie.findByVisibleTrueOrderByOrdreAsc().stream().map(PhotoDto::of).toList(); }

    @GetMapping("/faq")
    List<FaqDto> faq() { return faq.findByVisibleTrueOrderByOrdreAsc().stream().map(FaqDto::of).toList(); }

    /** Formulaire public de demande de rendez-vous (arrive dans l'administration, statut NOUVEAU). */
    @PostMapping("/rendez-vous")
    DemandeDto createRdv(@Valid @RequestBody DemandeRequest req) {
        DemandeRdv d = new DemandeRdv();
        d.setNomPatient(req.nomPatient().trim());
        d.setTelephone(req.telephone().trim());
        d.setCreneau(req.creneau());
        d.setDateSouhaitee(req.dateSouhaitee());
        d.setMessage(req.message());
        d.setStatut(StatutRdv.NOUVEAU);
        if (req.soinId() != null) {
            soins.findById(req.soinId()).ifPresent(s -> {
                d.setSoin(s);
                d.setMotif(s.getTitre());
            });
        }
        if (d.getMotif() == null) d.setMotif(req.motif());
        return DemandeDto.of(demandes.save(d));
    }
}

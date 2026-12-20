package tn.cabinet.dentaire.controller;

import jakarta.validation.Valid;
import java.util.List;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import tn.cabinet.dentaire.dto.ApiDtos.*;
import tn.cabinet.dentaire.model.DemandeRdv;
import tn.cabinet.dentaire.model.Enums.StatutRdv;
import tn.cabinet.dentaire.repository.*;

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
    public CabinetDto cabinet() {
        return settings.findAll().stream().findFirst().map(CabinetDto::of)
            .orElseThrow(() -> new ApiException.NotFound("Paramètres du cabinet introuvables"));
    }

    @GetMapping("/soins")
    public List<SoinDto> listSoins(@RequestParam(required = false) Boolean featured) {
        var list = Boolean.TRUE.equals(featured) ? soins.findByALaUneTrueAndVisibleTrueOrderByOrdreAsc()
                : soins.findByVisibleTrueOrderByOrdreAsc();
        return list.stream().map(SoinDto::of).toList();
    }

    @GetMapping("/soins/{slug}")
    @Transactional
    public SoinDto getSoin(@PathVariable String slug) {
        var s = soins.findBySlug(slug).filter(x -> x.isVisible())
            .orElseThrow(() -> new ApiException.NotFound("Soin introuvable"));
        s.setVues(s.getVues() + 1);
        return SoinDto.of(s);
    }

    @GetMapping("/equipe")
    public List<EquipeDto> equipe() { return equipe.findByVisibleTrueOrderByOrdreAsc().stream().map(EquipeDto::of).toList(); }

    @GetMapping("/galerie")
    public List<GalerieDto> galerie() { return galerie.findByVisibleTrueOrderByOrdreAsc().stream().map(GalerieDto::of).toList(); }

    @GetMapping("/faq")
    public List<FaqDto> faq() { return faq.findByVisibleTrueOrderByOrdreAsc().stream().map(FaqDto::of).toList(); }

    @PostMapping("/rendez-vous")
    public DemandeDto createRdv(@Valid @RequestBody DemandeRequest req) {
        DemandeRdv d = new DemandeRdv();
        d.setNomPatient(req.nomPatient().trim());
        d.setTelephone(req.telephone().trim());
        d.setMotif(req.motif());
        d.setCreneau(req.creneau());
        d.setDateSouhaitee(req.dateSouhaitee());
        d.setMessage(req.message());
        d.setStatut(StatutRdv.NOUVEAU);
        if (req.soinId() != null) {
            d.setSoin(soins.findById(req.soinId()).orElse(null));
        }
        return DemandeDto.of(demandes.save(d));
    }
}

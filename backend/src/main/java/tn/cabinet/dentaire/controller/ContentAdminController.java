package tn.cabinet.dentaire.controller;

import jakarta.validation.Valid;
import java.util.List;
import org.springframework.web.bind.annotation.*;
import tn.cabinet.dentaire.dto.ApiDtos.*;
import tn.cabinet.dentaire.model.*;
import tn.cabinet.dentaire.repository.*;

@RestController
@RequestMapping("/api/admin")
public class ContentAdminController {
    private final SoinRepository soins;
    private final EquipeRepository equipe;
    private final GalerieRepository galerie;
    private final FaqRepository faq;

    public ContentAdminController(SoinRepository soins, EquipeRepository equipe, GalerieRepository galerie, FaqRepository faq) {
        this.soins = soins; this.equipe = equipe; this.galerie = galerie; this.faq = faq;
    }

    private String slugify(String in) {
        if (in == null) return "soin";
        String s = java.text.Normalizer.normalize(in, java.text.Normalizer.Form.NFD)
            .replaceAll("\\p{InCombiningDiacriticalMarks}+", "")
            .toLowerCase().replaceAll("[^a-z0-9]+", "-").replaceAll("(^-|-$)", "");
        return s.isBlank() ? "soin" : s;
    }

    // Soins
    @GetMapping("/soins")
    public List<SoinDto> listSoins() { return soins.findAllByOrderByOrdreAsc().stream().map(SoinDto::of).toList(); }

    @PostMapping("/soins")
    public SoinDto createSoin(@Valid @RequestBody SoinRequest req) {
        Soin s = new Soin(); applySoin(s, req); return SoinDto.of(soins.save(s));
    }
    @PutMapping("/soins/{id}")
    public SoinDto updateSoin(@PathVariable Long id, @Valid @RequestBody SoinRequest req) {
        Soin s = soins.findById(id).orElseThrow(() -> new ApiException.NotFound("Soin introuvable"));
        applySoin(s, req); return SoinDto.of(soins.save(s));
    }
    @DeleteMapping("/soins/{id}")
    public void deleteSoin(@PathVariable Long id) { soins.deleteById(id); }
    private void applySoin(Soin s, SoinRequest req) {
        s.setTitre(req.titre());
        String slug = (req.slug() == null || req.slug().isBlank()) ? slugify(req.titre()) : slugify(req.slug());
        // ensure unique slug (simple)
        String base = slug; int i = 2;
        while (soins.existsBySlug(slug) && (s.getId() == null || !slug.equals(s.getSlug()))) { slug = base + "-" + i++; }
        s.setSlug(slug);
        s.setDescriptionCourte(req.descriptionCourte()); s.setDescription(req.description());
        s.setIndications(req.indications()); s.setDeroulement(req.deroulement());
        s.setImageUrl(req.imageUrl()); s.setIcone(req.icone());
        s.setALaUne(req.aLaUne()); s.setVisible(req.visible()); s.setOrdre(req.ordre());
    }

    // Equipe
    @GetMapping("/equipe")
    public List<EquipeDto> listEquipe() { return equipe.findAllByOrderByOrdreAsc().stream().map(EquipeDto::of).toList(); }
    @PostMapping("/equipe")
    public EquipeDto createEquipe(@Valid @RequestBody EquipeRequest req) {
        MembreEquipe m = new MembreEquipe(); applyEquipe(m, req); return EquipeDto.of(equipe.save(m));
    }
    @PutMapping("/equipe/{id}")
    public EquipeDto updateEquipe(@PathVariable Long id, @Valid @RequestBody EquipeRequest req) {
        MembreEquipe m = equipe.findById(id).orElseThrow(() -> new ApiException.NotFound("Membre introuvable"));
        applyEquipe(m, req); return EquipeDto.of(equipe.save(m));
    }
    @DeleteMapping("/equipe/{id}")
    public void deleteEquipe(@PathVariable Long id) { equipe.deleteById(id); }
    private void applyEquipe(MembreEquipe m, EquipeRequest req) {
        m.setNom(req.nom()); m.setRole(req.role()); m.setBio(req.bio());
        m.setPhotoUrl(req.photoUrl()); m.setOrdre(req.ordre()); m.setVisible(req.visible());
    }

    // Galerie
    @GetMapping("/galerie")
    public List<GalerieDto> listGalerie() { return galerie.findAllByOrderByOrdreAsc().stream().map(GalerieDto::of).toList(); }
    @PostMapping("/galerie")
    public GalerieDto createGalerie(@Valid @RequestBody GalerieRequest req) {
        PhotoGalerie p = new PhotoGalerie(); applyGalerie(p, req); return GalerieDto.of(galerie.save(p));
    }
    @PutMapping("/galerie/{id}")
    public GalerieDto updateGalerie(@PathVariable Long id, @Valid @RequestBody GalerieRequest req) {
        PhotoGalerie p = galerie.findById(id).orElseThrow(() -> new ApiException.NotFound("Photo introuvable"));
        applyGalerie(p, req); return GalerieDto.of(galerie.save(p));
    }
    @DeleteMapping("/galerie/{id}")
    public void deleteGalerie(@PathVariable Long id) { galerie.deleteById(id); }
    private void applyGalerie(PhotoGalerie p, GalerieRequest req) {
        p.setTitre(req.titre()); p.setCategorie(req.categorie() == null ? tn.cabinet.dentaire.model.Enums.CategorieGalerie.CABINET : req.categorie());
        p.setImageUrl(req.imageUrl()); p.setOrdre(req.ordre()); p.setVisible(req.visible());
    }

    // FAQ
    @GetMapping("/faq")
    public List<FaqDto> listFaq() { return faq.findAllByOrderByOrdreAsc().stream().map(FaqDto::of).toList(); }
    @PostMapping("/faq")
    public FaqDto createFaq(@Valid @RequestBody FaqRequest req) { Faq f = new Faq(); applyFaq(f, req); return FaqDto.of(faq.save(f)); }
    @PutMapping("/faq/{id}")
    public FaqDto updateFaq(@PathVariable Long id, @Valid @RequestBody FaqRequest req) {
        Faq f = faq.findById(id).orElseThrow(() -> new ApiException.NotFound("FAQ introuvable"));
        applyFaq(f, req); return FaqDto.of(faq.save(f));
    }
    @DeleteMapping("/faq/{id}")
    public void deleteFaq(@PathVariable Long id) { faq.deleteById(id); }
    private void applyFaq(Faq f, FaqRequest req) { f.setQuestion(req.question()); f.setReponse(req.reponse()); f.setOrdre(req.ordre()); f.setVisible(req.visible()); }
}

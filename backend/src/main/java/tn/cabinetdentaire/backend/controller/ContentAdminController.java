package tn.cabinetdentaire.backend.controller;

import jakarta.validation.Valid;
import java.text.Normalizer;
import java.util.List;
import java.util.Locale;
import org.springframework.web.bind.annotation.*;
import tn.cabinetdentaire.backend.dto.ApiDtos.*;
import tn.cabinetdentaire.backend.model.*;
import tn.cabinetdentaire.backend.repository.*;

@RestController
@RequestMapping("/api/admin")
public class ContentAdminController {
    private final SoinRepository soins;
    private final EquipeRepository equipe;
    private final GalerieRepository galerie;
    private final FaqRepository faq;

    public ContentAdminController(SoinRepository soins, EquipeRepository equipe,
                                  GalerieRepository galerie, FaqRepository faq) {
        this.soins = soins; this.equipe = equipe; this.galerie = galerie; this.faq = faq;
    }

    static String slugify(String s) {
        String n = Normalizer.normalize(s, Normalizer.Form.NFD)
            .replaceAll("[^\\p{ASCII}]", "").toLowerCase(Locale.ROOT)
            .replaceAll("[^a-z0-9]+", "-").replaceAll("(^-|-$)", "");
        return n.isBlank() ? "soin" : n;
    }

    // ---------- Soins ----------
    @GetMapping("/soins")
    List<SoinDto> allSoins() { return soins.findAllByOrderByOrdreAsc().stream().map(SoinDto::of).toList(); }

    @PostMapping("/soins")
    SoinDto createSoin(@Valid @RequestBody SoinRequest r) {
        Soin s = new Soin(); apply(s, r);
        return SoinDto.of(soins.save(s));
    }

    @PutMapping("/soins/{id}")
    SoinDto updateSoin(@PathVariable Long id, @Valid @RequestBody SoinRequest r) {
        Soin s = soins.findById(id).orElseThrow(() -> new ApiException.NotFound("Soin introuvable"));
        apply(s, r);
        return SoinDto.of(soins.save(s));
    }

    private void apply(Soin s, SoinRequest r) {
        s.setTitre(r.titre());
        String slug = (r.slug() == null || r.slug().isBlank()) ? slugify(r.titre()) : slugify(r.slug());
        soins.findBySlug(slug).filter(o -> !o.getId().equals(s.getId()))
            .ifPresent(o -> { throw new ApiException.BadRequest("Slug deja utilise pour un autre soin"); });
        s.setSlug(slug);
        s.setDescriptionCourte(r.descriptionCourte()); s.setDescription(r.description());
        s.setIndications(r.indications()); s.setDeroulement(r.deroulement());
        s.setImageUrl(r.imageUrl()); s.setIcone(r.icone());
        s.setALaUne(r.aLaUne()); s.setVisible(r.visible()); s.setOrdre(r.ordre());
    }

    @DeleteMapping("/soins/{id}")
    void deleteSoin(@PathVariable Long id) { soins.deleteById(id); }

    // ---------- Equipe ----------
    @GetMapping("/equipe")
    List<EquipeDto> allEquipe() { return equipe.findAllByOrderByOrdreAsc().stream().map(EquipeDto::of).toList(); }

    @PostMapping("/equipe")
    EquipeDto createEquipe(@Valid @RequestBody EquipeRequest r) {
        MembreEquipe m = new MembreEquipe(); apply(m, r); return EquipeDto.of(equipe.save(m));
    }
    @PutMapping("/equipe/{id}")
    EquipeDto updateEquipe(@PathVariable Long id, @Valid @RequestBody EquipeRequest r) {
        MembreEquipe m = equipe.findById(id).orElseThrow(() -> new ApiException.NotFound("Membre introuvable"));
        apply(m, r); return EquipeDto.of(equipe.save(m));
    }
    private void apply(MembreEquipe m, EquipeRequest r) {
        m.setNom(r.nom()); m.setRole(r.role()); m.setBio(r.bio());
        m.setPhotoUrl(r.photoUrl()); m.setOrdre(r.ordre()); m.setVisible(r.visible());
    }
    @DeleteMapping("/equipe/{id}")
    void deleteEquipe(@PathVariable Long id) { equipe.deleteById(id); }

    // ---------- Galerie ----------
    @GetMapping("/galerie")
    List<PhotoDto> allPhotos() { return galerie.findAllByOrderByOrdreAsc().stream().map(PhotoDto::of).toList(); }

    @PostMapping("/galerie")
    PhotoDto createPhoto(@Valid @RequestBody PhotoRequest r) {
        PhotoGalerie p = new PhotoGalerie(); apply(p, r); return PhotoDto.of(galerie.save(p));
    }
    @PutMapping("/galerie/{id}")
    PhotoDto updatePhoto(@PathVariable Long id, @Valid @RequestBody PhotoRequest r) {
        PhotoGalerie p = galerie.findById(id).orElseThrow(() -> new ApiException.NotFound("Photo introuvable"));
        apply(p, r); return PhotoDto.of(galerie.save(p));
    }
    private void apply(PhotoGalerie p, PhotoRequest r) {
        p.setTitre(r.titre());
        if (r.categorie() != null) p.setCategorie(r.categorie());
        p.setImageUrl(r.imageUrl()); p.setOrdre(r.ordre()); p.setVisible(r.visible());
    }
    @DeleteMapping("/galerie/{id}")
    void deletePhoto(@PathVariable Long id) { galerie.deleteById(id); }

    // ---------- FAQ ----------
    @GetMapping("/faq")
    List<FaqDto> allFaq() { return faq.findAllByOrderByOrdreAsc().stream().map(FaqDto::of).toList(); }

    @PostMapping("/faq")
    FaqDto createFaq(@Valid @RequestBody FaqRequest r) {
        Faq f = new Faq(); apply(f, r); return FaqDto.of(faq.save(f));
    }
    @PutMapping("/faq/{id}")
    FaqDto updateFaq(@PathVariable Long id, @Valid @RequestBody FaqRequest r) {
        Faq f = faq.findById(id).orElseThrow(() -> new ApiException.NotFound("Question introuvable"));
        apply(f, r); return FaqDto.of(faq.save(f));
    }
    private void apply(Faq f, FaqRequest r) {
        f.setQuestion(r.question()); f.setReponse(r.reponse());
        f.setOrdre(r.ordre()); f.setVisible(r.visible());
    }
    @DeleteMapping("/faq/{id}")
    void deleteFaq(@PathVariable Long id) { faq.deleteById(id); }
}

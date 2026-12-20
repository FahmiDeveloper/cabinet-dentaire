package tn.cabinet.dentaire.repository;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import tn.cabinet.dentaire.model.PhotoGalerie;
public interface GalerieRepository extends JpaRepository<PhotoGalerie, Long> {
    List<PhotoGalerie> findByVisibleTrueOrderByOrdreAsc();
    List<PhotoGalerie> findAllByOrderByOrdreAsc();
}

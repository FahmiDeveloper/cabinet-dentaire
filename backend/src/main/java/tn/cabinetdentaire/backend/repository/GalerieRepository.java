package tn.cabinetdentaire.backend.repository;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import tn.cabinetdentaire.backend.model.PhotoGalerie;
public interface GalerieRepository extends JpaRepository<PhotoGalerie, Long> {
    List<PhotoGalerie> findByVisibleTrueOrderByOrdreAsc();
    List<PhotoGalerie> findAllByOrderByOrdreAsc();
}

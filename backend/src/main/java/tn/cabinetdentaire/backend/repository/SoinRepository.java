package tn.cabinetdentaire.backend.repository;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import tn.cabinetdentaire.backend.model.Soin;
public interface SoinRepository extends JpaRepository<Soin, Long> {
    Optional<Soin> findBySlug(String slug);
    List<Soin> findByVisibleTrueOrderByOrdreAsc();
    List<Soin> findAllByOrderByOrdreAsc();
    List<Soin> findTop5ByOrderByVuesDesc();
}

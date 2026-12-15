package tn.cabinetdentaire.backend.repository;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import tn.cabinetdentaire.backend.model.Faq;
public interface FaqRepository extends JpaRepository<Faq, Long> {
    List<Faq> findByVisibleTrueOrderByOrdreAsc();
    List<Faq> findAllByOrderByOrdreAsc();
}

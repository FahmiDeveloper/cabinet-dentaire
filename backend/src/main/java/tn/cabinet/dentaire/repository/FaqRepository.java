package tn.cabinet.dentaire.repository;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import tn.cabinet.dentaire.model.Faq;
public interface FaqRepository extends JpaRepository<Faq, Long> {
    List<Faq> findByVisibleTrueOrderByOrdreAsc();
    List<Faq> findAllByOrderByOrdreAsc();
}

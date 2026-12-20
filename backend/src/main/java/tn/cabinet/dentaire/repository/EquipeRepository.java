package tn.cabinet.dentaire.repository;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import tn.cabinet.dentaire.model.MembreEquipe;
public interface EquipeRepository extends JpaRepository<MembreEquipe, Long> {
    List<MembreEquipe> findByVisibleTrueOrderByOrdreAsc();
    List<MembreEquipe> findAllByOrderByOrdreAsc();
}

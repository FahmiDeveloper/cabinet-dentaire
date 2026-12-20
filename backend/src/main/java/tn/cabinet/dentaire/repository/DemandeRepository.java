package tn.cabinet.dentaire.repository;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import tn.cabinet.dentaire.model.DemandeRdv;
import tn.cabinet.dentaire.model.Enums.StatutRdv;
public interface DemandeRepository extends JpaRepository<DemandeRdv, Long> {
    List<DemandeRdv> findAllByOrderByCreatedAtDesc();
    List<DemandeRdv> findByStatutOrderByCreatedAtDesc(StatutRdv statut);
    long countByStatut(StatutRdv statut);
}

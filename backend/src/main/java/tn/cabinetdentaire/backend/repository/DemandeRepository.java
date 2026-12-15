package tn.cabinetdentaire.backend.repository;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import tn.cabinetdentaire.backend.model.DemandeRdv;
import tn.cabinetdentaire.backend.model.Enums.StatutRdv;
public interface DemandeRepository extends JpaRepository<DemandeRdv, Long> {
    List<DemandeRdv> findAllByOrderByCreatedAtDesc();
    List<DemandeRdv> findByStatutOrderByCreatedAtDesc(StatutRdv statut);
    long countByStatut(StatutRdv statut);
}

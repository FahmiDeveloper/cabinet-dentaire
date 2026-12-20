package tn.cabinet.dentaire.repository;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import tn.cabinet.dentaire.model.Soin;
public interface SoinRepository extends JpaRepository<Soin, Long> {
    Optional<Soin> findBySlug(String slug);
    List<Soin> findByVisibleTrueOrderByOrdreAsc();
    @Query("select s from Soin s where s.aLaUne = true and s.visible = true order by s.ordre asc")
    List<Soin> findByALaUneTrueAndVisibleTrueOrderByOrdreAsc();
    List<Soin> findTop5ByOrderByVuesDesc();
    List<Soin> findAllByOrderByOrdreAsc();
    boolean existsBySlug(String slug);
}

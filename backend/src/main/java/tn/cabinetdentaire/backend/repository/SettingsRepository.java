package tn.cabinetdentaire.backend.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import tn.cabinetdentaire.backend.model.CabinetSettings;
public interface SettingsRepository extends JpaRepository<CabinetSettings, Long> {}

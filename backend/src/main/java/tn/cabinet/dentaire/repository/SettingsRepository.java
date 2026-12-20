package tn.cabinet.dentaire.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import tn.cabinet.dentaire.model.CabinetSettings;
public interface SettingsRepository extends JpaRepository<CabinetSettings, Long> {}

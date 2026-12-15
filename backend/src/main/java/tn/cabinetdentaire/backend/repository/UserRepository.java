package tn.cabinetdentaire.backend.repository;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import tn.cabinetdentaire.backend.model.AppUser;
public interface UserRepository extends JpaRepository<AppUser, Long> {
    Optional<AppUser> findByEmail(String email);
}

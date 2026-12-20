package tn.cabinet.dentaire.repository;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import tn.cabinet.dentaire.model.AppUser;
public interface UserRepository extends JpaRepository<AppUser, Long> {
    Optional<AppUser> findByEmail(String email);
    boolean existsByEmail(String email);
    long count();
}

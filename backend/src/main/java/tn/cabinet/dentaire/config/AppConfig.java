package tn.cabinet.dentaire.config;

import java.nio.file.Path;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
import tn.cabinet.dentaire.model.AppUser;
import tn.cabinet.dentaire.model.Enums.Role;
import tn.cabinet.dentaire.repository.UserRepository;

@Configuration
public class AppConfig implements WebMvcConfigurer {

    @Value("${app.upload-dir:uploads}")
    private String uploadDir;

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        String location = Path.of(uploadDir).toAbsolutePath().toUri().toString();
        registry.addResourceHandler("/uploads/**").addResourceLocations(location);
    }

    @Bean
    CommandLineRunner seedDoctor(UserRepository users, PasswordEncoder encoder,
            @Value("${app.doctor-email}") String email,
            @Value("${app.doctor-password}") String password,
            @Value("${app.doctor-name}") String name) {
        return args -> {
            if (users.count() == 0) {
                AppUser u = new AppUser();
                u.setNom(name);
                u.setEmail(email.toLowerCase().trim());
                u.setPasswordHash(encoder.encode(password));
                u.setRole(Role.DOCTEUR);
                u.setActif(true);
                users.save(u);
                System.out.println("[Cabinet Dentaire] Compte docteur initial créé : " + email);
            }
        };
    }
}

package tn.cabinetdentaire.backend.security;

import java.util.List;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public PasswordEncoder passwordEncoder() { return new BCryptPasswordEncoder(); }

    @Bean
    public CorsConfigurationSource corsConfigurationSource(
            @Value("${app.cors.allowed-origins:http://localhost:4200}") String origins) {
        CorsConfiguration cfg = new CorsConfiguration();
        cfg.setAllowedOrigins(List.of(origins.split(",")));
        cfg.setAllowedMethods(List.of("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"));
        cfg.setAllowedHeaders(List.of("*"));
        cfg.setAllowCredentials(true);
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", cfg);
        return source;
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http, JwtAuthFilter jwtAuthFilter,
                                           @org.springframework.beans.factory.annotation.Qualifier("corsConfigurationSource")
                                           CorsConfigurationSource corsSource) throws Exception {
        http
            .exceptionHandling(ex -> ex.authenticationEntryPoint(
                (req, res, e) -> res.sendError(jakarta.servlet.http.HttpServletResponse.SC_UNAUTHORIZED, "Non authentifie")))
            .csrf(csrf -> csrf.disable())
            .cors(cors -> cors.configurationSource(corsSource))
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()
                .requestMatchers("/api/public/**", "/api/auth/login", "/uploads/**",
                        "/swagger-ui/**", "/swagger-ui.html", "/v3/api-docs/**", "/error").permitAll()
                // Comptes et parametres du cabinet : docteur uniquement (spec. A8)
                .requestMatchers("/api/admin/comptes/**").hasRole("DOCTEUR")
                .requestMatchers(HttpMethod.PUT, "/api/admin/cabinet").hasRole("DOCTEUR")
                // Contenu du site : docteur uniquement
                .requestMatchers(HttpMethod.POST, "/api/admin/soins/**", "/api/admin/galerie/**",
                        "/api/admin/equipe/**", "/api/admin/faq/**", "/api/admin/upload").hasRole("DOCTEUR")
                .requestMatchers(HttpMethod.PUT, "/api/admin/soins/**", "/api/admin/galerie/**",
                        "/api/admin/equipe/**", "/api/admin/faq/**").hasRole("DOCTEUR")
                .requestMatchers(HttpMethod.PATCH, "/api/admin/soins/**", "/api/admin/galerie/**",
                        "/api/admin/equipe/**", "/api/admin/faq/**").hasRole("DOCTEUR")
                .requestMatchers(HttpMethod.DELETE, "/api/admin/soins/**", "/api/admin/galerie/**",
                        "/api/admin/equipe/**", "/api/admin/faq/**").hasRole("DOCTEUR")
                // Demandes de rendez-vous et tableau de bord : docteur + secretariat
                .requestMatchers("/api/admin/**").authenticated()
                .anyRequest().authenticated())
            .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);
        return http.build();
    }
}

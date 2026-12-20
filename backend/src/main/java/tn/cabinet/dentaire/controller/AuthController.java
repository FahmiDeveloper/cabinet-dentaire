package tn.cabinet.dentaire.controller;

import jakarta.validation.Valid;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import tn.cabinet.dentaire.dto.ApiDtos.*;
import tn.cabinet.dentaire.model.AppUser;
import tn.cabinet.dentaire.repository.UserRepository;
import tn.cabinet.dentaire.security.JwtService;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final UserRepository users;
    private final PasswordEncoder encoder;
    private final JwtService jwt;

    public AuthController(UserRepository users, PasswordEncoder encoder, JwtService jwt) {
        this.users = users; this.encoder = encoder; this.jwt = jwt;
    }

    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest req) {
        AppUser u = users.findByEmail(req.email().toLowerCase().trim())
            .orElseThrow(() -> new ApiException.BadRequest("Email ou mot de passe incorrect"));
        if (!u.isActif() || !encoder.matches(req.password(), u.getPasswordHash())) {
            throw new ApiException.BadRequest("Email ou mot de passe incorrect");
        }
        return new LoginResponse(jwt.generate(u), UserDto.of(u));
    }
}

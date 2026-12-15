package tn.cabinetdentaire.backend.controller;

import jakarta.validation.Valid;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import tn.cabinetdentaire.backend.dto.ApiDtos.*;
import tn.cabinetdentaire.backend.repository.UserRepository;
import tn.cabinetdentaire.backend.security.JwtService;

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
    AuthResponse login(@Valid @RequestBody LoginRequest req) {
        var user = users.findByEmail(req.email().toLowerCase())
            .orElseThrow(() -> new ApiException.BadRequest("Email ou mot de passe incorrect"));
        if (!user.isActif() || !encoder.matches(req.password(), user.getPasswordHash())) {
            throw new ApiException.BadRequest("Email ou mot de passe incorrect");
        }
        return new AuthResponse(jwt.generateToken(user), UserDto.of(user));
    }
}

package com.campusfix.security;
import java.util.*;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
@Service
public class JwtService {
    private final SecretKey key;
    private final long expiryMs;
    public JwtService(@Value("${jwt.secret}") String secret, @Value("${jwt.expiry-ms}") long expiryMs,
                      @Value("${app.strict-secrets:false}") boolean strict) {
        if (strict && (secret.startsWith("dev-only") || secret.length() < 32))
            throw new IllegalStateException("Set JWT_SECRET to a random text of at least 32 characters");
        this.key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
        this.expiryMs = expiryMs;
    }
    public String generate(String email) {
        long now = System.currentTimeMillis();
        return Jwts.builder().subject(email).issuedAt(new Date(now)).expiration(new Date(now + expiryMs)).signWith(key).compact();
    }
    /** Throws JwtException if the token is invalid or expired. */
    public String extractEmail(String token) {
        return Jwts.parser().verifyWith(key).build().parseSignedClaims(token).getPayload().getSubject();
    }
}

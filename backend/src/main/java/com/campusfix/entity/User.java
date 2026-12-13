package com.campusfix.entity;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import com.campusfix.enums.*;
@Entity @Table(name="users") @Getter @Setter @NoArgsConstructor
public class User {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false) private String name;
    @Column(nullable=false, unique=true) private String email;
    @Column(nullable=false) private String password;
    @Enumerated(EnumType.STRING) @Column(nullable=false, length=20) private Role role;
    private LocalDateTime createdAt = LocalDateTime.now();
}

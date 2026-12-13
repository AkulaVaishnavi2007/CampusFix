package com.campusfix.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.*;
import com.campusfix.entity.*;
import com.campusfix.enums.*;
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    boolean existsByEmail(String email);
}

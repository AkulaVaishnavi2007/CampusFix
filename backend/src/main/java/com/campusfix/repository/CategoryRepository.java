package com.campusfix.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import com.campusfix.entity.*;
public interface CategoryRepository extends JpaRepository<Category, Long> {
    boolean existsByCategoryNameIgnoreCase(String categoryName);
}

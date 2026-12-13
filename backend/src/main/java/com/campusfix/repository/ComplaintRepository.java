package com.campusfix.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.*;
import com.campusfix.entity.*;
import com.campusfix.enums.*;
public interface ComplaintRepository extends JpaRepository<Complaint, Long> {
    List<Complaint> findByUserId(Long userId);
    List<Complaint> findByAssignedStaffId(Long staffId);
    List<Complaint> findByCategoryId(Long categoryId);
    boolean existsByCategoryId(Long categoryId);
    long countByStatus(ComplaintStatus status);
}

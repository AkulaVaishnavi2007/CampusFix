package com.campusfix.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.*;
import com.campusfix.entity.*;
public interface ComplaintHistoryRepository extends JpaRepository<ComplaintHistory, Long> {
    List<ComplaintHistory> findByComplaintIdOrderByIdAsc(Long complaintId);
    void deleteByComplaintId(Long complaintId);
}

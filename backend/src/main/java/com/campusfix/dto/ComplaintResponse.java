package com.campusfix.dto;
import java.time.LocalDateTime;
import com.campusfix.entity.*;
import com.campusfix.enums.*;
public record ComplaintResponse(Long id, String title, String description, String location, String imageUrl,
    ComplaintStatus status, String category, String reportedBy, String assignedStaff,
    LocalDateTime createdAt, LocalDateTime updatedAt) {
    public static ComplaintResponse from(Complaint c) {
        return new ComplaintResponse(c.getId(), c.getTitle(), c.getDescription(), c.getLocation(), c.getImageUrl(),
            c.getStatus(), c.getCategory().getCategoryName(), c.getUser().getName(),
            c.getAssignedStaff() == null ? null : c.getAssignedStaff().getName(), c.getCreatedAt(), c.getUpdatedAt());
    }
}

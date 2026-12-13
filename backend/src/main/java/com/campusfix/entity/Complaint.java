package com.campusfix.entity;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import com.campusfix.enums.*;
@Entity @Table(name="complaints") @Getter @Setter @NoArgsConstructor
public class Complaint {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false) private String title;
    @Column(nullable=false, length=2000) private String description;
    @Column(nullable=false) private String location;
    private String imageUrl;
    @Enumerated(EnumType.STRING) @Column(nullable=false, length=20) private ComplaintStatus status = ComplaintStatus.PENDING;
    private LocalDateTime createdAt = LocalDateTime.now();
    private LocalDateTime updatedAt = LocalDateTime.now();
    @ManyToOne(fetch=FetchType.LAZY, optional=false) @JoinColumn(name="user_id") private User user;
    @ManyToOne(fetch=FetchType.LAZY, optional=false) @JoinColumn(name="category_id") private Category category;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="assigned_staff_id") private User assignedStaff;
    @PreUpdate void touch() { updatedAt = LocalDateTime.now(); }
}

package com.campusfix.entity;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import com.campusfix.enums.*;
@Entity @Table(name="complaint_history") @Getter @Setter @NoArgsConstructor
public class ComplaintHistory {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @ManyToOne(fetch=FetchType.LAZY, optional=false) @JoinColumn(name="complaint_id") private Complaint complaint;
    @Enumerated(EnumType.STRING) @Column(length=20) private ComplaintStatus oldStatus;
    @Enumerated(EnumType.STRING) @Column(length=20) private ComplaintStatus newStatus;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="updated_by") private User updatedBy;
    private LocalDateTime updatedAt = LocalDateTime.now();
    private String remarks;
}

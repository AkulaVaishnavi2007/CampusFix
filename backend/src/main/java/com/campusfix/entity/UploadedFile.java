package com.campusfix.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import lombok.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

/** An uploaded complaint photo, stored in MySQL so it survives restarts and redeploys. */
@Entity @Table(name = "uploaded_files") @Getter @Setter @NoArgsConstructor
public class UploadedFile {
    @Id @Column(length = 100) private String name;
    @Column(nullable = false, length = 50) private String contentType;
    @JdbcTypeCode(SqlTypes.VARBINARY) @Column(nullable = false, length = 16777215) private byte[] data;
    private LocalDateTime createdAt = LocalDateTime.now();
}

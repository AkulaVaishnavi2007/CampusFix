# CampusFix ER diagram
```mermaid
erDiagram
    USERS ||--o{ COMPLAINTS : "reports (user_id)"
    USERS |o--o{ COMPLAINTS : "is assigned (assigned_staff_id)"
    CATEGORIES ||--o{ COMPLAINTS : "classifies (category_id)"
    COMPLAINTS ||--|{ COMPLAINT_HISTORY : "has (complaint_id)"
    USERS |o--o{ COMPLAINT_HISTORY : "changed by (updated_by)"
    USERS {
        bigint id PK
        varchar name
        varchar email UK
        varchar password
        varchar role
        datetime created_at
    }
    CATEGORIES {
        bigint id PK
        varchar category_name UK
        varchar description
    }
    COMPLAINTS {
        bigint id PK
        varchar title
        varchar description
        varchar location
        varchar image_url
        varchar status
        datetime created_at
        datetime updated_at
        bigint user_id FK
        bigint category_id FK
        bigint assigned_staff_id FK
    }
    COMPLAINT_HISTORY {
        bigint id PK
        bigint complaint_id FK
        varchar old_status
        varchar new_status
        bigint updated_by FK
        datetime updated_at
        varchar remarks
    }
```
One user reports many complaints. A complaint is assigned to at most one staff user (also a row in `users`). One category has many complaints. Each complaint has one or more history rows.

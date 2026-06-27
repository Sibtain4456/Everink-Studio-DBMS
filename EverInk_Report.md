# EverInk: Advanced Tattoo Studio Management System
## DBMS Mini Project Report

---

### 1. Abstract
The **EverInk Studio Management System** is a sophisticated database-driven application designed to streamline the operational workflow of a professional tattoo studio. Built on a robust 3-tier architecture using Flask, SQLite, and modern web technologies, the system moves beyond simple CRUD operations to implement high-performance data management. It focuses on maintaining relational integrity, optimizing query performance through strategic indexing, and ensuring transaction atomicity (ACID compliance) for booking management.

---

### 2. Introduction
In the creative industry, administrative overhead often compromises artistic throughput. Manual appointment tracking leads to scheduling conflicts, data redundancy, and poor financial visibility. This project implements a Relational Database Management System (RDBMS) to automate the lifecycle of a tattoo studio. By centralizing artist availability, client records, and session history, the system provides a single source of truth for business intelligence.

---

### 3. Problem Statement & Motivation
#### 3.1 The Manual Bottleneck
Small-to-medium studios often rely on ledger books or disparate spreadsheets. This leads to:
- **Data Inconsistency**: Duplicate client records with different contact details.
- **Lost Revenue**: Inability to track popular artists or high-demand service windows.
- **Referential Frailty**: Deleting an artist record might orphan their appointment history.

#### 3.2 Professional Solution
EverInk addresses these by enforcing **Referential Integrity** and **Normalization**. The system provides real-time analytics on revenue and artist performance, ensuring that data is not just stored, but utilized for strategic scaling.

---

### 4. System Architecture
The system follows a strict **3-Tier Architecture**:
1.  **Presentation Tier (Client Side)**: HTML5, CSS3 (Vanilla), and JavaScript. Handles user interactions and asynchronous API requests.
2.  **Application Tier (Server Side)**: Flask (Python). Implements the business logic, handles routing, and manages the database session lifecycle.
3.  **Data Tier (Database Side)**: SQLite3. Stores relational data with strict schema enforcement.

---

### 5. Database Design & Schema
#### 5.1 Entity-Relationship (ER) Modeling
The core of the system is a 3-table normalized schema designed to resolve the Many-to-Many relationship between Clients and Artists via an associative entity (Appointments).

```mermaid
erDiagram
    CLIENT ||--o{ APPOINTMENT : books
    ARTIST ||--o{ APPOINTMENT : performs

    CLIENT {
        int Client_ID PK
        string Name NOT_NULL
        string Phone UNIQUE
    }

    ARTIST {
        int Artist_ID PK
        string Artist_Name UNIQUE
        string Specialty
        decimal Base_Fee CHECK
    }

    APPOINTMENT {
        int App_ID PK
        int Client_ID FK
        int Artist_ID FK
        int Quantity_Sessions
        decimal Total_Cost
        timestamp App_Date
    }
```

#### 5.2 Schema Constraints
- **Primary Keys (PK)**: Ensure entity uniqueness (e.g., `Client_ID`).
- **Foreign Keys (FK)**: Enforce referential integrity to prevent orphaning appointments.
- **CHECK Constraints**: `Total_Cost > 0` ensures financial data validity.
- **UNIQUE Constraints**: Prevents duplicate entry of sensitive unique data like Phone numbers.

---

### 6. DBMS Advanced Concepts Applied
#### 6.1 Normalization (1NF to 3NF)
- **1NF (First Normal Form)**: All attributes contain atomic values (no comma-separated lists of appointments).
- **2NF (Second Normal Form)**: The schema is in 1NF and all non-key attributes are fully dependent on the PK. For instance, `Artist_Name` depends solely on `Artist_ID`.
- **3NF (Third Normal Form)**: Eliminates transitive dependencies. `Total_Cost` in the `Appointment` table is recorded as a snapshot. Although it could be derived from `Artist.Base_Fee * Sessions`, storing it ensures that historical data remains accurate even if an artist changes their fee in the future (Time-variant data handling).

#### 6.2 Indexing & Performance Optimization
To ensure the system remains responsive as the dataset grows, we implement **B-Tree Indices**:
```sql
CREATE INDEX idx_client ON Appointments(Client_ID);
CREATE INDEX idx_artist ON Appointments(Artist_ID);
```
*Impact*: These indices reduce the complexity of JOIN operations from O(N) linear scans to O(log N) binary searches, which is critical for the "Revenue Dashboard" and "Artist Popularity" reports.

#### 6.3 ACID Properties & Transaction Management
In the booking logic, we utilize explicit transaction handling:
- **Atomicity**: The system ensures that if a client is added but the appointment record fails, the entire operation is rolled back.
- **Consistency**: Database constraints (FK/CHECK) are validated before any commit.
- **Isolation**: SQLite handles locking to prevent race conditions during concurrent bookings.
- **Durability**: Using `conn.commit()`, we ensure that once a booking is confirmed, it is written to non-volatile storage.

---

### 7. Implementation Analysis
The backend utilizes Python’s `sqlite3` library with a `row_factory` for efficient mapping.
**Sample Optimized Query (Popular Artist):**
```sql
SELECT a.Artist_Name 
FROM Artists a 
JOIN Appointments o ON a.Artist_ID = o.Artist_ID 
GROUP BY a.Artist_ID 
ORDER BY SUM(o.Quantity_Sessions) DESC 
LIMIT 1;
```
This query demonstrates effective use of **Aggregations** and **JOINs** to derive business insights directly from the data layer.

---

### 8. Critical Analysis & Limitations
1.  **Concurrency Limitations**: SQLite supports multiple readers but only one concurrent writer. High-volume studios with multiple front-desk staff might eventually require migration to PostgreSQL.
2.  **Scalability**: The 3-table structure is optimized for speed, but lacks a "Sessions" table for granular multi-day tattoo tracking.
3.  **Security**: The current implementation lacks JWT-based authentication for artists, relying on session-less API calls.

---

### 9. Conclusion
The EverInk Management System demonstrates a professional approach to RDBMS design. By applying the principles of normalization, referential integrity, and query optimization, I have developed a system that is not only functional but architecturally sound. This project provides hands-on experience in balancing database theory with pragmatic engineering constraints, resulting in a system capable of handling real-world studio data with high reliability.

---

### 10. Future Scope
- **Trigger Implementation**: Automate stock reduction (ink/needles) upon appointment completion.
- **View Layer**: Create a "Monthly Revenue View" for the accountant.
- **Microservices**: Decouple the analytics engine from the core transactional engine for better performance.

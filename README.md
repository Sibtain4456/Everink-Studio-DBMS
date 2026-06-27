\# Everink Studio - DBMS Project



Everink Studio is a full-stack Database Management System (DBMS) designed for tattoo or creative studios to manage clients, artists, and appointments seamlessly. It features a responsive dark-themed dashboard frontend integrated with a Python Flask backend powered by a SQLite database.



\## 🚀 Features

\* \*\*Interactive Dashboard:\*\* High-level view of Total Revenue, Lead Artists, and total active session bookings.

\* \*\*Dynamic Booking System:\*\* Live calculations of session costs based on chosen artist's base rates ($\\text{Base Fee} \\times \\text{Sessions}$).

\* \*\*Real-time Statistics:\*\* Auto-updating booking logs and graphical representation of revenue growth.

\* \*\*Database Architecture:\*\* Structured relational tables keeping clients, professional artists, and appointments thoroughly mapped.



\---



\## 🛠️ Project Architecture \& Tech Stack

\* \*\*Frontend:\*\* HTML5, CSS3 (Custom Dark Theme UI), JavaScript (Asynchronous API handling via fetch)

\* \*\*Backend:\*\* Python 3.10+, Flask Framework

\* \*\*Database:\*\* SQLite 3



\### Relational Schema Blueprint

The backend utilizes an optimized structural layout:

\* \*\*Clients:\*\* Captures member profile metrics (`Member ID`, `Full Name`, `Contact Information`).

\* \*\*Artists:\*\* Tracks artist profile profiles (`Artist ID`, `Name`, `Specialty`, `Base Fee`).

\* \*\*Appointments:\*\* Junction log tracking bookings dynamically mapping clients directly to their scheduled artist.



\---



\## 💻 Setup \& Installation Instructions



\### 1. Clone the Repository

```bash

git clone \[https://github.com/Sibtain4456/Everink-Studio-DBMS.git](https://github.com/Sibtain4456/Everink-Studio-DBMS.git)

cd Everink-Studio-DBMS


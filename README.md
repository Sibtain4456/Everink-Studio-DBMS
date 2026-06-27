\# Everink Studio | College DBMS Course Project



This repository contains a full-stack Database Management System (DBMS) developed as an academic course project. The application is designed for tattoo and creative studios to seamlessly manage client records, artist assignments, and session bookings, demonstrating core relational database principles, structural design, and interface integration.



\* \*\*Course:\*\* Database Management Systems (DBMS)

\* \*\*Project Type:\*\* Academic Evaluation / Laboratory Submission

\* \*\*Developer:\*\* Mohd Sibtain Raza Khan

\---



\## 💻 Tech Stack

\* \*\*Frontend:\*\* HTML5, CSS3 (Custom Dark Theme UI), JavaScript (Asynchronous Fetch API)

\* \*\*Backend Framework:\*\* Python 3.10+, Flask

\* \*\*Database Engine:\*\* SQLite 3



\---



\## 🗄️ Relational Database Design



The system manages data across three core entities using an optimized relational structure:



\* \*\*Clients Table:\*\* Tracks member information (`Member ID`, `Full Name`, `Contact Information`).

\* \*\*Artists Table:\*\* Stores resident professional data (`Artist ID`, `Name`, `Specialty`, `Base Fee`).

\* \*\*Appointments Table:\*\* A transaction/junction log mapping clients to their selected artists. It dynamically calculates costs using the formula:

&#x20; $$\\text{Total Cost} = \\text{Base Fee} \\times \\text{Number of Sessions}$$



\---



\## 🚀 Key Functional Modules

\* \*\*Live Dashboard Metrics:\*\* Displays aggregate data including Total Revenue, Lead Artist, and Total Bookings directly compiled via SQL queries.

\* \*\*Dynamic Booking Form:\*\* Submits transaction payloads asynchronously without breaking the page state.

\* \*\*Data Directories:\*\* Dedicated views rendering structural data arrays directly from the relational tables for both registered Artists and Clients.



\---



\## 🛠️ Installation \& Setup



\### 1. Clone the Project

```bash

git clone \[https://github.com/Sibtain4456/Everink-Studio-DBMS.git](https://github.com/Sibtain4456/Everink-Studio-DBMS.git)

cd Everink-Studio-DBMS


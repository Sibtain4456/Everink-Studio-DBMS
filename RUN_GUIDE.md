# BABA FALOODA - Implementation Guide

This project is divided into three components: Database Design, Documentation, and the Application Dashboard.

## 1. Running the Web Application (Frontend)
The frontend is a standalone responsive dashboard. You do not need a server to run it.
- **Step 1**: Navigate to the `frontend` folder.
- **Step 2**: Double-click on `index.html` to open it in your web browser (Chrome/Edge/Firefox).
- **Functionality**:
    - **Dashboard**: View live stats and recent orders.
    - **New Order**: Place a new order; it will automatically update the dashboard and sales.
    - **Inventory**: Check which ingredients are running low.

## 2. Testing the SQL Queries (Database)
The SQL files are written in standard SQL (compatible with SQLite, MySQL, and PostgreSQL).
- **To view schema**: Open `schema.sql` in any text editor.
- **To run queries**: 
    1. If you have **SQLite** installed:
       ```bash
       sqlite3 baba_falooda.db < schema.sql
       sqlite3 baba_falooda.db < seeds.sql
       sqlite3 baba_falooda.db < queries.sql
       ```
    2. Alternatively, you can copy-paste the code from `queries.sql` into online tools like [SQLFiddle](http://sqlfiddle.com/) or [DB-Fiddle](https://www.db-fiddle.com/).

## 3. Reviewing the Report
- Open `report.md` in a Markdown viewer.
- This file contains your official project structure, ER Diagram, and 3NF Normalization details, which are required for the lab submission.

## 4. (Optional) Advanced: Run with a Dev Server
If you want to run it like a professional developer:
1. Install the "Live Server" extension in VS Code.
2. Right-click `index.html` and select "Open with Live Server".

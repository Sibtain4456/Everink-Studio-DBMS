# BABA FALOODA - Presentation Preparation Guide

This guide ensures your team is ready to answer the 6 specific questions required for your presentation.

---

### 1. The Frontend of the Project
**Answer**: The frontend is built using **HTML5, Vanilla CSS3, and JavaScript (ES6+)**. 
- **HTML**: Provides the structure (Sidebar, Navigation, Tables).
- **CSS**: Handles the "Premium Dashboard" look, using **Flexbox/Grid**, smooth gradients, and **Glassmorphism** for a modern feel.
- **JavaScript**: Handles the dynamic behavior. It intercepts button clicks, makes API calls to the Python backend, and updates the table data without refreshing the whole page.

### 2. The Main Python File (main.py)
**Answer**: `main.py` is the **Flask-based Backend Server**.
- It acts as the "brain" of the application.
- It contains **API Routes** (like `/api/orders`, `/api/stock`) that listen for requests from the frontend.
- It interacts directly with the SQLite database to fetch or save information.
- It also serves the frontend files (HTML/CSS) to the browser.

### 3. How the Frontend and Backend are Connected
**Answer**: They are connected via a **REST API Interface**.
- **The Bridge**: When you click "Place Order" in the frontend, the JavaScript `fetch()` function sends a **POST request** to the `/api/order` route in `main.py`.
- **Data Exchange**: Data is sent back and forth in **JSON format** (JavaScript Object Notation), which is a lightweight format both Python and JavaScript understand easily.

### 4. How Data is Stored in the Database (.db file)
**Answer**: Data is stored in an **SQLite Relational Database** named `baba_falooda.db`.
- It is a single-file database, making it portable and easy to present.
- Information is organized into **6 Normalized Tables**: Customers, Menu, Orders, Order_Details, Payment, and Stock.
- It uses **Primary Keys** (Unique IDs) and **Foreign Keys** (Links between tables) to maintain relationships.

### 5. The SQL Query Logic Used in the Project
**Answer**: We use standard SQL queries within our Python code:
- **CREATE**: Used during initialization to set up the tables.
- **INSERT**: Used when a new customer is registered or a new order is placed.
- **SELECT**: Used for analytical reports (e.g., `SUM(Amount)` for total sales, or `GROUP BY` for finding the most popular item).
- **JOINs**: Used to combine data (e.g., joining `Orders` and `Customers` to show which name belongs to which order).

### 6. How the Connection is Established Between Application and Database
**Answer**: The connection is established using the **`sqlite3` library** in Python.
- In `main.py`, we use the command `sqlite3.connect('baba_falooda.db')`.
- We use a **Connection Object** to talk to the file and a **Cursor Object** to execute the actual SQL commands and retrieve results.
- We also use `conn.commit()` to ensure any changes (like a new order) are permanently saved to the disk.

---

### Pro-Tip for Presentation:
- **Live Demo**: Show the **New Order** page first. Add an order, then immediately go to the **Orders** and **Customers** tabs to show how the data was saved and is now being retrieved!

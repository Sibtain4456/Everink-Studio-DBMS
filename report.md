# BABA FALOODA - Management System Project Report (Simplified)

## 1. Project Abstract
The "BABA FALOODA" Management System is a streamlined DBMS-based solution designed to manage the core operations of a falooda shop. The system tracks customer records, menu prices, and sales transactions using a normalized three-table architecture. This simplicity ensures fast performance and easy maintenance while providing critical business insights.

## 2. Introduction
In a busy food establishment, manual record-keeping is inefficient. This project implements a Relational Database Management System (RDBMS) to automate order tracking. By using a focused three-table schema, we ensure data integrity and provide automated sales reporting for small-scale business owners.

## 3. Objectives
- To design a simplified 3-table normalized schema.
- To maintain customer contact details.
- To manage menu items and pricing.
- To automate total price calculations for every order.
- To provide analytical reports like "Total Revenue" and "Popular Item".

## 4. Entity-Relationship (ER) Diagram
```mermaid
erDiagram
    CUSTOMER ||--o{ ORDERS : places
    MENU ||--o{ ORDERS : included_in

    CUSTOMER {
        int Customer_ID PK
        string Name
        string Phone
    }

    MENU {
        int Item_ID PK
        string Item_Name
        float Price
    }

    ORDERS {
        int Order_ID PK
        int Customer_ID FK
        int Item_ID FK
        int Quantity
        float Total_Price
        datetime Order_Date
    }
```

## 5. Relational Schema
- **Customers** (<u>Customer_ID</u>, Name, Phone)
- **Menu** (<u>Item_ID</u>, Item_Name, Price)
- **Orders** (<u>Order_ID</u>, *Customer_ID*, *Item_ID*, Quantity, Total_Price, Order_Date)

## 6. Normalization
- **1NF**: All columns contain atomic values.
- **2NF**: All non-key attributes (Name, Phone, Item_Name, Price) are fully functionally dependent on their respective primary keys.
- **3NF**: In the `Orders` table, all data depends on the Order_ID. While `Total_Price` can be derived from `Menu.Price * Quantity`, storing it simplifies order history queries and maintains a snapshot of the price at the time of purchase.

## 7. Features Implemented
- **Revenue Dashboard**: Calculation of total sales across all orders.
- **Popularity Tracking**: Identifying which falooda is ordered the most.
- **Automated Billing**: Calculating the total cost based on quantity and menu price during the order process.

## 8. Conclusion
The simplified BABA FALOODA Management System demonstrates the efficiency of a 3-table RDBMS structure. It balances database normalization with implementation simplicity, making it an ideal foundational tool for managing sales in a retail environment.

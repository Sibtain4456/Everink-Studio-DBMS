-- BABA FALOODA - Advanced SQL Queries

-- 1. Daily Sales Report
SELECT 
    DATE(Order_Date) as Sale_Date, 
    COUNT(DISTINCT Orders.Order_ID) as Total_Orders,
    SUM(Payment.Amount) as Total_Revenue
FROM Orders
JOIN Payment ON Orders.Order_ID = Payment.Order_ID
GROUP BY Sale_Date
ORDER BY Sale_Date DESC;

-- 2. Most Popular/Selling Falooda Item
SELECT 
    m.Item_Name, 
    SUM(od.Quantity) as Total_Sold
FROM Menu m
JOIN Order_Details od ON m.Item_ID = od.Item_ID
GROUP BY m.Item_ID
ORDER BY Total_Sold DESC
LIMIT 1;

-- 3. Low Stock Alert (Items less than 10 units/kg/liters)
SELECT * FROM Stock 
WHERE Quantity < 10.0;

-- 4. Customer Order History
SELECT 
    c.Name, 
    o.Order_ID, 
    o.Order_Date, 
    p.Amount, 
    p.Payment_Mode
FROM Customers c
JOIN Orders o ON c.Customer_ID = o.Customer_ID
JOIN Payment p ON o.Order_ID = p.Order_ID
WHERE c.Name = 'Rahul Sharma';

-- 5. Total Sales by Payment Mode
SELECT 
    Payment_Mode, 
    SUM(Amount) as Total_Received
FROM Payment
GROUP BY Payment_Mode;

-- 6. Update Stock after use (Example)
UPDATE Stock 
SET Quantity = Quantity - 2.5, Last_Updated = CURRENT_TIMESTAMP 
WHERE Ingredient_Name = 'Milk';

-- 7. Delete an Order (Cascades to Details and Payment)
-- DELETE FROM Orders WHERE Order_ID = 4;

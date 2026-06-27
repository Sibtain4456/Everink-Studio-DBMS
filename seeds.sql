-- Sample Data for EverInk Studio

-- 1. Populate Artists
INSERT INTO Artists (Artist_Name, Specialty, Base_Fee) VALUES 
('Marco Rossi', 'Hyper-Realism', 5000.00),
('Elena Vance', 'Fineline / Minimalist', 3500.00),
('Jax Thorne', 'Traditional Japanese', 4500.00),
('Sasha Grey', 'Geometric / Dotwork', 4000.00),
('Zane Miller', 'Lettering / Script', 3000.00);

-- 2. Populate Clients
INSERT INTO Clients (Name, Phone) VALUES 
('Alex Johnson', '9876543210'),
('Sarah Smith', '9123456789'),
('Mike Ross', '9988776655');

-- 3. Populate Appointments 
-- (App_ID, Client_ID, Artist_ID, Quantity_Sessions, Total_Cost)
INSERT INTO Appointments (Client_ID, Artist_ID, Quantity_Sessions, Total_Cost) VALUES 
(1, 1, 2, 10000.00),
(2, 4, 1, 4000.00),
(3, 2, 3, 10500.00),
(1, 4, 1, 4000.00),
(2, 3, 2, 9000.00);

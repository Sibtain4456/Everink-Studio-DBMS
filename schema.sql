-- 1. Reset Tables
DROP TABLE IF EXISTS Appointments;
DROP TABLE IF EXISTS Clients;
DROP TABLE IF EXISTS Artists;

-- 2. Artists Table (Service Providers)
CREATE TABLE Artists (
    Artist_ID INTEGER PRIMARY KEY AUTOINCREMENT,
    Artist_Name VARCHAR(100) UNIQUE NOT NULL,
    Specialty VARCHAR(100),
    Base_Fee DECIMAL(10, 2) NOT NULL CHECK (Base_Fee > 0)
);

-- 3. Clients Table
CREATE TABLE Clients (
    Client_ID INTEGER PRIMARY KEY AUTOINCREMENT,
    Name VARCHAR(100) NOT NULL,
    Phone VARCHAR(15) UNIQUE NOT NULL
);

-- 4. Appointments Table (Transaction Logic)
CREATE TABLE Appointments (
    App_ID INTEGER PRIMARY KEY AUTOINCREMENT,
    Client_ID INTEGER NOT NULL,
    Artist_ID INTEGER NOT NULL,
    Quantity_Sessions INTEGER NOT NULL CHECK (Quantity_Sessions > 0),
    Total_Cost DECIMAL(10, 2) NOT NULL,
    App_Date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (Client_ID) REFERENCES Clients(Client_ID),
    FOREIGN KEY (Artist_ID) REFERENCES Artists(Artist_ID)
);

-- 5. Performance Indices
CREATE INDEX idx_client ON Appointments(Client_ID);
CREATE INDEX idx_artist ON Appointments(Artist_ID);

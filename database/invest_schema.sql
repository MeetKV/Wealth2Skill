-- Investment Tables

CREATE TABLE IF NOT EXISTS investments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    type ENUM('sip', 'ipo', 'mutual_fund') NOT NULL,
    name VARCHAR(255) NOT NULL,
    amount DECIMAL(12,2) NOT NULL,
    current_value DECIMAL(12,2),
    returns_percent DECIMAL(5,2) DEFAULT 0,
    status ENUM('active', 'completed', 'cancelled') DEFAULT 'active',
    started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS sip_plans (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    min_amount DECIMAL(10,2) DEFAULT 500,
    expected_returns VARCHAR(20) DEFAULT '12-15%',
    risk_level VARCHAR(20) DEFAULT 'moderate',
    category VARCHAR(50),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS ipo_listings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    company_name VARCHAR(255) NOT NULL,
    price_range VARCHAR(50),
    lot_size INT DEFAULT 1,
    open_date DATE,
    close_date DATE,
    status ENUM('upcoming', 'open', 'closed') DEFAULT 'upcoming',
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed SIP Plans
INSERT INTO sip_plans (name, min_amount, expected_returns, risk_level, category, description) VALUES
('Growth Equity Fund', 500, '14-18%', 'high', 'Equity', 'High-growth equity fund focusing on mid and small-cap stocks'),
('Balanced Advantage Fund', 1000, '10-14%', 'moderate', 'Hybrid', 'Balanced fund with dynamic asset allocation between equity and debt'),
('Blue Chip Fund', 2000, '12-16%', 'moderate', 'Equity', 'Large-cap focused fund investing in India top 100 companies'),
('Debt Savings Fund', 500, '7-9%', 'low', 'Debt', 'Conservative debt fund with focus on capital preservation'),
('Tech Innovation Fund', 1000, '15-20%', 'high', 'Sectoral', 'Technology sector fund investing in IT and digital companies');

-- Seed IPO Listings
INSERT INTO ipo_listings (company_name, price_range, lot_size, open_date, close_date, status, description) VALUES
('TechStart India Ltd', '₹250 - ₹280', 50, '2025-03-20', '2025-03-23', 'upcoming', 'Leading AI and machine learning solutions provider'),
('GreenEnergy Solar', '₹180 - ₹200', 75, '2025-03-15', '2025-03-18', 'open', 'Renewable energy company manufacturing solar panels'),
('FinServe Digital', '₹320 - ₹350', 40, '2025-03-10', '2025-03-13', 'closed', 'Digital banking and payment solutions company'),
('HealthPlus Pharma', '₹450 - ₹480', 30, '2025-03-25', '2025-03-28', 'upcoming', 'Pharmaceutical company specializing in biotech drugs');

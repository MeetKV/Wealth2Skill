-- Jobs Table
CREATE TABLE IF NOT EXISTS jobs (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    client VARCHAR(255) NOT NULL,
    budget DECIMAL(10, 2) NOT NULL,
    deadline VARCHAR(50),
    description TEXT,
    skills_required TEXT, -- storing as comma-separated string for simplicity
    type ENUM('fixed', 'hourly') DEFAULT 'fixed',
    difficulty VARCHAR(20) DEFAULT 'Intermediate',
    status ENUM('open', 'closed') DEFAULT 'open',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Job Applications (and active jobs) Table
CREATE TABLE IF NOT EXISTS job_applications (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    job_id INT NOT NULL,
    status ENUM('pending', 'in-progress', 'completed', 'rejected') DEFAULT 'pending',
    progress INT DEFAULT 0,
    applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (job_id) REFERENCES jobs(id),
    UNIQUE KEY user_job (user_id, job_id)
);

-- Seed Data: Jobs
INSERT INTO jobs (title, client, budget, deadline, description, skills_required, type, difficulty) VALUES 
('React Dashboard Development', 'TechCorp Solutions', 35000, '5 days left', 'Build a responsive admin dashboard using React and Tailwind CSS.', 'React,Tailwind,Chart.js', 'fixed', 'Intermediate'),
('Python Data Analysis Script', 'Analytics Pro', 20000, '10 days left', 'Write a Python script to analyze large CSV datasets and generate reports.', 'Python,Pandas,NumPy', 'fixed', 'Beginner'),
('Mobile App UI Design', 'FitLife App', 28000, '2 weeks left', 'Design 15 screens for a fitness tracking mobile application.', 'Figma,UI/UX,Mobile Design', 'fixed', 'Intermediate'),
('E-commerce Website Setup', 'ShopEasy', 45000, '1 month left', 'Full setup of a Shopify store with custom theme modifications.', 'Shopify,HTML,CSS', 'fixed', 'Advanced'),
('SEO Content Writing', 'ContentHub', 12000, '3 days left', 'Write 5 SEO-optimized blog posts about digital marketing.', 'Writing,SEO,Marketing', 'fixed', 'Beginner'),
('Node.js API Integration', 'FinTech Inc', 50000, '2 weeks left', 'Integrate payment gateway API into existing Node.js backend.', 'Node.js,Express,API', 'fixed', 'Advanced');

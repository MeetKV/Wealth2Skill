CREATE TABLE IF NOT EXISTS courses (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    instructor VARCHAR(255) NOT NULL,
    rating DECIMAL(3, 1) DEFAULT 4.5,
    students INT DEFAULT 0,
    duration VARCHAR(50),
    price DECIMAL(10, 2),
    original_price DECIMAL(10, 2),
    image VARCHAR(50),
    category VARCHAR(50),
    level VARCHAR(50),
    is_bestseller BOOLEAN DEFAULT FALSE,
    is_new BOOLEAN DEFAULT FALSE,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS enrollments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    course_id INT NOT NULL,
    progress INT DEFAULT 0,
    status ENUM('in-progress', 'completed') DEFAULT 'in-progress',
    enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_accessed TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    UNIQUE KEY user_course (user_id, course_id)
);

-- Seed Initial Courses (Mock data from frontend moved to DB)
INSERT INTO courses (id, title, instructor, rating, students, duration, price, original_price, image, category, level, is_bestseller, is_new) VALUES
(1, 'Complete React Developer Course', 'John Smith', 4.8, 15420, '42 hours', 2999, 4999, '⚛️', 'programming', 'Intermediate', TRUE, FALSE),
(2, 'Python for Data Science & Machine Learning', 'Sarah Johnson', 4.9, 28500, '56 hours', 3499, 5999, '🐍', 'data', 'Beginner', TRUE, FALSE),
(3, 'UI/UX Design Masterclass', 'Emily Davis', 4.7, 8920, '28 hours', 1999, 3999, '🎨', 'design', 'All Levels', FALSE, TRUE),
(4, 'Digital Marketing Complete Guide', 'Mike Wilson', 4.6, 12340, '35 hours', 2499, 4499, '📣', 'marketing', 'Beginner', FALSE, FALSE),
(5, 'Financial Analysis & Investing', 'Robert Chen', 4.8, 9870, '32 hours', 2799, 4999, '💰', 'finance', 'Intermediate', TRUE, FALSE),
(6, 'Artificial Intelligence Fundamentals', 'Dr. Lisa Wang', 4.9, 7650, '48 hours', 3999, 6999, '🤖', 'ai', 'Advanced', FALSE, TRUE)
ON DUPLICATE KEY UPDATE title=VALUES(title);

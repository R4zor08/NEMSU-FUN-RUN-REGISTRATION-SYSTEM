-- Drop database if it exists and create a new one
DROP DATABASE IF EXISTS nemsu_fun_run;
CREATE DATABASE nemsu_fun_run;
USE nemsu_fun_run;

-- Create tables
CREATE TABLE user (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(120) NOT NULL UNIQUE,
    password_hash VARCHAR(256) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    contact_number VARCHAR(20),
    gender VARCHAR(10),
    profile_picture VARCHAR(255),
    role VARCHAR(20) DEFAULT 'participant',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE admin (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(80) NOT NULL UNIQUE,
    password_hash VARCHAR(256) NOT NULL,
    name VARCHAR(100) NOT NULL,
    role VARCHAR(20) DEFAULT 'administrator',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE registration (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    category VARCHAR(10) NOT NULL,
    registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    payment_status VARCHAR(20) DEFAULT 'pending',
    bib_number VARCHAR(10) UNIQUE,
    tshirt_size VARCHAR(5) DEFAULT 'M',
    FOREIGN KEY (user_id) REFERENCES user(id)
);

-- Create default admin user with password 'admin123'
-- Note: In production, use a proper password hashing function
-- This plain text password is just for demonstration
-- The Flask app will properly hash passwords
INSERT INTO admin (username, name, role, password_hash) 
VALUES ('admin', 'Admin User', 'administrator', 
        'pbkdf2:sha256:600000$3xgIHKpQHT6NbdRL$fea8a47b163bb3ce8854620441ddd2e315c0b7c75acd66c6140a73259af72d04');  -- 'admin123' hashed

-- Create indexes for better query performance
CREATE INDEX idx_registration_user_id ON registration(user_id);
CREATE INDEX idx_registration_category ON registration(category);
CREATE INDEX idx_user_email ON user(email); 
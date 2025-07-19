-- Create database and user for MySQL
CREATE DATABASE IF NOT EXISTS atypikhouse_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER IF NOT EXISTS 'atypikhouse'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON atypikhouse_db.* TO 'atypikhouse'@'localhost';
FLUSH PRIVILEGES;

-- Use the database
USE atypikhouse_db;

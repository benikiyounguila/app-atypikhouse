-- Create database and user
CREATE DATABASE atypikhouse_db;
CREATE USER atypikhouse WITH ENCRYPTED PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE atypikhouse_db TO atypikhouse;

-- Connect to the database
\c atypikhouse_db;

-- Create extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis";

-- Grant permissions
GRANT ALL ON SCHEMA public TO atypikhouse;

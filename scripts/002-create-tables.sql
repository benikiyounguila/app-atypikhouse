-- Use the database
USE atypikhouse_db;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(36) PRIMARY KEY,
    firstName VARCHAR(50) NOT NULL,
    lastName VARCHAR(50) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NULL,
    role ENUM('tenant', 'owner', 'admin', 'moderator') DEFAULT 'tenant',
    isActive BOOLEAN DEFAULT TRUE,
    isEmailVerified BOOLEAN DEFAULT FALSE,
    avatar VARCHAR(255) NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create properties table
CREATE TABLE IF NOT EXISTS properties (
    id VARCHAR(36) PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    type ENUM('treehouse', 'yurt', 'cabin', 'dome', 'container', 'cave', 'boat', 'other') NOT NULL,
    pricePerNight DECIMAL(10,2) NOT NULL,
    maxGuests INT NOT NULL,
    bedrooms INT NOT NULL,
    bathrooms INT NOT NULL,
    images TEXT NULL, -- JSON array stored as text
    address TEXT NOT NULL,
    city VARCHAR(100) NOT NULL,
    postalCode VARCHAR(10) NOT NULL,
    country VARCHAR(100) NOT NULL,
    latitude DECIMAL(10,8) NOT NULL,
    longitude DECIMAL(11,8) NOT NULL,
    status ENUM('active', 'inactive', 'pending', 'rejected') DEFAULT 'pending',
    isAvailable BOOLEAN DEFAULT TRUE,
    ownerId VARCHAR(36) NOT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (ownerId) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_owner (ownerId),
    INDEX idx_type (type),
    INDEX idx_status (status),
    INDEX idx_city (city),
    INDEX idx_price (pricePerNight),
    INDEX idx_location (latitude, longitude)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create bookings table
CREATE TABLE IF NOT EXISTS bookings (
    id VARCHAR(36) PRIMARY KEY,
    checkInDate DATE NOT NULL,
    checkOutDate DATE NOT NULL,
    numberOfGuests INT NOT NULL,
    totalPrice DECIMAL(10,2) NOT NULL,
    status ENUM('pending', 'confirmed', 'cancelled', 'completed') DEFAULT 'pending',
    specialRequests TEXT NULL,
    tenantId VARCHAR(36) NOT NULL,
    propertyId VARCHAR(36) NOT NULL,
    paymentIntentId VARCHAR(255) NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (tenantId) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (propertyId) REFERENCES properties(id) ON DELETE CASCADE,
    INDEX idx_tenant (tenantId),
    INDEX idx_property (propertyId),
    INDEX idx_dates (checkInDate, checkOutDate),
    INDEX idx_status (status),
    INDEX idx_payment (paymentIntentId)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create reviews table
CREATE TABLE IF NOT EXISTS reviews (
    id VARCHAR(36) PRIMARY KEY,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT NOT NULL,
    authorId VARCHAR(36) NOT NULL,
    propertyId VARCHAR(36) NOT NULL,
    bookingId VARCHAR(36) NULL,
    isModerated BOOLEAN DEFAULT FALSE,
    isApproved BOOLEAN DEFAULT TRUE,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (authorId) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (propertyId) REFERENCES properties(id) ON DELETE CASCADE,
    FOREIGN KEY (bookingId) REFERENCES bookings(id) ON DELETE SET NULL,
    INDEX idx_author (authorId),
    INDEX idx_property (propertyId),
    INDEX idx_booking (bookingId),
    INDEX idx_rating (rating),
    INDEX idx_moderation (isModerated, isApproved)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create equipment_types table
CREATE TABLE IF NOT EXISTS equipment_types (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT NULL,
    icon VARCHAR(50) NULL,
    category VARCHAR(50) NULL,
    isActive BOOLEAN DEFAULT TRUE,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_name (name),
    INDEX idx_category (category),
    INDEX idx_active (isActive)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create property_equipments table (many-to-many)
CREATE TABLE IF NOT EXISTS property_equipments (
    id VARCHAR(36) PRIMARY KEY,
    propertyId VARCHAR(36) NOT NULL,
    equipmentTypeId VARCHAR(36) NOT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (propertyId) REFERENCES properties(id) ON DELETE CASCADE,
    FOREIGN KEY (equipmentTypeId) REFERENCES equipment_types(id) ON DELETE CASCADE,
    UNIQUE KEY unique_property_equipment (propertyId, equipmentTypeId),
    INDEX idx_property (propertyId),
    INDEX idx_equipment (equipmentTypeId)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create dynamic_field_types table
CREATE TABLE IF NOT EXISTS dynamic_field_types (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    fieldType ENUM('text', 'numeric', 'boolean') NOT NULL,
    isRequired BOOLEAN DEFAULT FALSE,
    propertyType ENUM('treehouse', 'yurt', 'cabin', 'dome', 'container', 'cave', 'boat', 'other') NOT NULL,
    description TEXT NULL,
    options TEXT NULL, -- JSON for select options
    validation TEXT NULL, -- JSON for validation rules
    displayOrder INT DEFAULT 0,
    isActive BOOLEAN DEFAULT TRUE,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_property_type (propertyType),
    INDEX idx_field_type (fieldType),
    INDEX idx_active (isActive),
    INDEX idx_order (displayOrder)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create property_dynamic_fields table
CREATE TABLE IF NOT EXISTS property_dynamic_fields (
    id VARCHAR(36) PRIMARY KEY,
    propertyId VARCHAR(36) NOT NULL,
    fieldTypeId VARCHAR(36) NOT NULL,
    value TEXT NULL, -- Can store text, number, or boolean as string
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (propertyId) REFERENCES properties(id) ON DELETE CASCADE,
    FOREIGN KEY (fieldTypeId) REFERENCES dynamic_field_types(id) ON DELETE CASCADE,
    UNIQUE KEY unique_property_field (propertyId, fieldTypeId),
    INDEX idx_property (propertyId),
    INDEX idx_field_type (fieldTypeId)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create notifications table
CREATE TABLE IF NOT EXISTS notifications (
    id VARCHAR(36) PRIMARY KEY,
    userId VARCHAR(36) NOT NULL,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    type ENUM('booking', 'payment', 'review', 'system', 'property', 'user') NOT NULL,
    relatedId VARCHAR(36) NULL, -- ID of related entity (booking, property, etc.)
    isRead BOOLEAN DEFAULT FALSE,
    isEmailSent BOOLEAN DEFAULT FALSE,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user (userId),
    INDEX idx_type (type),
    INDEX idx_read (isRead),
    INDEX idx_created (createdAt)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create property_availability table
CREATE TABLE IF NOT EXISTS property_availability (
    id VARCHAR(36) PRIMARY KEY,
    propertyId VARCHAR(36) NOT NULL,
    date DATE NOT NULL,
    isAvailable BOOLEAN DEFAULT TRUE,
    priceOverride DECIMAL(10,2) NULL, -- Override default price for specific dates
    reason VARCHAR(255) NULL, -- Reason for unavailability
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (propertyId) REFERENCES properties(id) ON DELETE CASCADE,
    UNIQUE KEY unique_property_date (propertyId, date),
    INDEX idx_property (propertyId),
    INDEX idx_date (date),
    INDEX idx_available (isAvailable)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create payment_transactions table
CREATE TABLE IF NOT EXISTS payment_transactions (
    id VARCHAR(36) PRIMARY KEY,
    bookingId VARCHAR(36) NOT NULL,
    stripePaymentIntentId VARCHAR(255) NULL,
    paypalOrderId VARCHAR(255) NULL,
    amount DECIMAL(10,2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'EUR',
    status ENUM('pending', 'processing', 'succeeded', 'failed', 'cancelled', 'refunded') DEFAULT 'pending',
    paymentMethod ENUM('stripe', 'paypal') NOT NULL,
    metadata TEXT NULL, -- JSON for additional payment data
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (bookingId) REFERENCES bookings(id) ON DELETE CASCADE,
    INDEX idx_booking (bookingId),
    INDEX idx_stripe (stripePaymentIntentId),
    INDEX idx_paypal (paypalOrderId),
    INDEX idx_status (status),
    INDEX idx_method (paymentMethod)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create user_sessions table (for JWT token management)
CREATE TABLE IF NOT EXISTS user_sessions (
    id VARCHAR(36) PRIMARY KEY,
    userId VARCHAR(36) NOT NULL,
    token VARCHAR(500) NOT NULL,
    deviceInfo TEXT NULL,
    ipAddress VARCHAR(45) NULL,
    expiresAt TIMESTAMP NOT NULL,
    isActive BOOLEAN DEFAULT TRUE,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user (userId),
    INDEX idx_token (token(255)),
    INDEX idx_expires (expiresAt),
    INDEX idx_active (isActive)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create audit_logs table (for security and compliance)
CREATE TABLE IF NOT EXISTS audit_logs (
    id VARCHAR(36) PRIMARY KEY,
    userId VARCHAR(36) NULL,
    action VARCHAR(100) NOT NULL,
    entityType VARCHAR(50) NOT NULL, -- users, properties, bookings, etc.
    entityId VARCHAR(36) NULL,
    oldValues TEXT NULL, -- JSON
    newValues TEXT NULL, -- JSON
    ipAddress VARCHAR(45) NULL,
    userAgent TEXT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (userId) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_user (userId),
    INDEX idx_action (action),
    INDEX idx_entity (entityType, entityId),
    INDEX idx_created (createdAt)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create system_settings table
CREATE TABLE IF NOT EXISTS system_settings (
    id VARCHAR(36) PRIMARY KEY,
    settingKey VARCHAR(100) NOT NULL UNIQUE,
    settingValue TEXT NOT NULL,
    description TEXT NULL,
    category VARCHAR(50) NULL,
    isPublic BOOLEAN DEFAULT FALSE, -- Can be accessed by frontend
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_key (settingKey),
    INDEX idx_category (category),
    INDEX idx_public (isPublic)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

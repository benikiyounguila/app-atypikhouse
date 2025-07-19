-- Use the database
USE atypikhouse_db;

-- Additional indexes for performance optimization
CREATE INDEX idx_properties_search ON properties(city, type, pricePerNight, maxGuests, status);
CREATE INDEX idx_bookings_calendar ON bookings(propertyId, checkInDate, checkOutDate, status);
CREATE INDEX idx_reviews_property_rating ON reviews(propertyId, rating, isApproved);
CREATE INDEX idx_notifications_user_unread ON notifications(userId, isRead, createdAt);

-- Full-text search indexes
ALTER TABLE properties ADD FULLTEXT(title, description);
ALTER TABLE reviews ADD FULLTEXT(comment);

-- Add constraints for data integrity
ALTER TABLE bookings ADD CONSTRAINT chk_booking_dates CHECK (checkOutDate > checkInDate);
ALTER TABLE bookings ADD CONSTRAINT chk_booking_guests CHECK (numberOfGuests > 0);
ALTER TABLE bookings ADD CONSTRAINT chk_booking_price CHECK (totalPrice > 0);

ALTER TABLE properties ADD CONSTRAINT chk_property_price CHECK (pricePerNight > 0);
ALTER TABLE properties ADD CONSTRAINT chk_property_guests CHECK (maxGuests > 0);
ALTER TABLE properties ADD CONSTRAINT chk_property_rooms CHECK (bedrooms >= 0 AND bathrooms >= 0);

ALTER TABLE reviews ADD CONSTRAINT chk_review_rating CHECK (rating >= 1 AND rating <= 5);

-- Add triggers for automatic updates
DELIMITER //

-- Trigger to update property average rating when a review is added/updated
CREATE TRIGGER update_property_rating AFTER INSERT ON reviews
FOR EACH ROW
BEGIN
    UPDATE properties 
    SET updatedAt = NOW()
    WHERE id = NEW.propertyId;
END//

-- Trigger to prevent overlapping bookings
CREATE TRIGGER prevent_booking_overlap BEFORE INSERT ON bookings
FOR EACH ROW
BEGIN
    DECLARE overlap_count INT DEFAULT 0;
    
    SELECT COUNT(*) INTO overlap_count
    FROM bookings 
    WHERE propertyId = NEW.propertyId 
    AND status IN ('confirmed', 'pending')
    AND (
        (NEW.checkInDate BETWEEN checkInDate AND checkOutDate) OR
        (NEW.checkOutDate BETWEEN checkInDate AND checkOutDate) OR
        (checkInDate BETWEEN NEW.checkInDate AND NEW.checkOutDate)
    );
    
    IF overlap_count > 0 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Booking dates overlap with existing reservation';
    END IF;
END//

-- Trigger to create notification when booking status changes
CREATE TRIGGER booking_status_notification AFTER UPDATE ON bookings
FOR EACH ROW
BEGIN
    IF OLD.status != NEW.status THEN
        INSERT INTO notifications (id, userId, title, message, type, relatedId, createdAt, updatedAt)
        VALUES (
            UUID(),
            NEW.tenantId,
            CONCAT('Réservation ', NEW.status),
            CONCAT('Le statut de votre réservation a changé: ', NEW.status),
            'booking',
            NEW.id,
            NOW(),
            NOW()
        );
    END IF;
END//

DELIMITER ;

-- Create views for common queries
CREATE VIEW property_details AS
SELECT 
    p.*,
    u.firstName as ownerFirstName,
    u.lastName as ownerLastName,
    u.email as ownerEmail,
    COALESCE(AVG(r.rating), 0) as averageRating,
    COUNT(r.id) as reviewCount,
    COUNT(DISTINCT b.id) as bookingCount
FROM properties p
LEFT JOIN users u ON p.ownerId = u.id
LEFT JOIN reviews r ON p.id = r.propertyId AND r.isApproved = true
LEFT JOIN bookings b ON p.id = b.propertyId
GROUP BY p.id;

CREATE VIEW booking_details AS
SELECT 
    b.*,
    p.title as propertyTitle,
    p.city as propertyCity,
    p.type as propertyType,
    t.firstName as tenantFirstName,
    t.lastName as tenantLastName,
    t.email as tenantEmail,
    o.firstName as ownerFirstName,
    o.lastName as ownerLastName,
    o.email as ownerEmail
FROM bookings b
JOIN properties p ON b.propertyId = p.id
JOIN users t ON b.tenantId = t.id
JOIN users o ON p.ownerId = o.id;

-- Grant permissions (adjust according to your user setup)
-- GRANT SELECT, INSERT, UPDATE, DELETE ON atypikhouse_db.* TO 'atypikhouse'@'localhost';
-- FLUSH PRIVILEGES;

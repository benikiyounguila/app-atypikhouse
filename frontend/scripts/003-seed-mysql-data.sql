-- Use the database
USE atypikhouse_db;

-- Insert sample users
INSERT INTO users (id, firstName, lastName, email, password, role, isActive, isEmailVerified, createdAt, updatedAt) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'Admin', 'User', 'admin@atypikhouse.com', '$2b$12$LQv3c1yqBwEHFx2IcyCOa.wGcnrxuAiOa.wGcnrxuAiOa.wGcnrxuA', 'admin', true, true, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440002', 'Jean', 'Dupont', 'jean.dupont@example.com', '$2b$12$LQv3c1yqBwEHFx2IcyCOa.wGcnrxuAiOa.wGcnrxuAiOa.wGcnrxuA', 'owner', true, true, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440003', 'Marie', 'Martin', 'marie.martin@example.com', '$2b$12$LQv3c1yqBwEHFx2IcyCOa.wGcnrxuAiOa.wGcnrxuAiOa.wGcnrxuA', 'tenant', true, true, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440004', 'Pierre', 'Moreau', 'pierre.moreau@example.com', '$2b$12$LQv3c1yqBwEHFx2IcyCOa.wGcnrxuAiOa.wGcnrxuAiOa.wGcnrxuA', 'owner', true, true, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440005', 'Sophie', 'Dubois', 'sophie.dubois@example.com', '$2b$12$LQv3c1yqBwEHFx2IcyCOa.wGcnrxuAiOa.wGcnrxuAiOa.wGcnrxuA', 'tenant', true, true, NOW(), NOW());

-- Insert sample properties
INSERT INTO properties (id, title, description, type, pricePerNight, maxGuests, bedrooms, bathrooms, images, address, city, postalCode, country, latitude, longitude, status, isAvailable, ownerId, createdAt, updatedAt) VALUES
('550e8400-e29b-41d4-a716-446655440101', 'Cabane dans les arbres magique', 'Une cabane perchée dans un chêne centenaire avec vue panoramique sur la forêt. Parfaite pour une escapade romantique ou des vacances en famille au cœur de la nature.', 'treehouse', 120.00, 4, 1, 1, '["treehouse1.jpg","treehouse2.jpg","treehouse3.jpg"]', '123 Chemin de la Forêt', 'Fontainebleau', '77300', 'France', 48.4084, 2.7019, 'active', true, '550e8400-e29b-41d4-a716-446655440002', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440102', 'Yourte mongole authentique', 'Yourte traditionnelle avec tout le confort moderne au cœur de la nature. Expérience unique dans un cadre exceptionnel avec vue sur les montagnes.', 'yurt', 85.00, 6, 1, 1, '["yurt1.jpg","yurt2.jpg","yurt3.jpg"]', '456 Route des Montagnes', 'Chamonix', '74400', 'France', 45.9237, 6.8694, 'active', true, '550e8400-e29b-41d4-a716-446655440002', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440103', 'Dôme géodésique moderne', 'Dôme futuriste avec design contemporain et équipements haut de gamme. Vue à 360° sur la campagne environnante.', 'dome', 150.00, 2, 1, 1, '["dome1.jpg","dome2.jpg"]', '789 Chemin des Étoiles', 'Millau', '12100', 'France', 44.0996, 3.0781, 'active', true, '550e8400-e29b-41d4-a716-446655440004', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440104', 'Container aménagé design', 'Container maritime transformé en logement design avec terrasse privée. Écologique et original.', 'container', 75.00, 3, 1, 1, '["container1.jpg","container2.jpg"]', '321 Avenue de la Mer', 'La Rochelle', '17000', 'France', 46.1603, -1.1511, 'pending', true, '550e8400-e29b-41d4-a716-446655440004', NOW(), NOW());

-- Insert sample equipment types
INSERT INTO equipment_types (id, name, description, icon, category, isActive, createdAt, updatedAt) VALUES
('550e8400-e29b-41d4-a716-446655440201', 'WiFi', 'Connexion internet sans fil haut débit', '📶', 'connectivity', true, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440202', 'Cuisine équipée', 'Cuisine avec réfrigérateur, plaques de cuisson, micro-ondes', '🍳', 'kitchen', true, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440203', 'Parking privé', 'Place de parking privée sécurisée', '🚗', 'parking', true, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440204', 'Jacuzzi', 'Bain à remous extérieur avec vue', '🛁', 'wellness', true, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440205', 'Climatisation', 'Système de climatisation réversible', '❄️', 'comfort', true, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440206', 'Cheminée', 'Cheminée ou poêle à bois', '🔥', 'comfort', true, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440207', 'Terrasse', 'Terrasse privée avec mobilier de jardin', '🏡', 'outdoor', true, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440208', 'Barbecue', 'Barbecue à disposition', '🔥', 'outdoor', true, NOW(), NOW());

-- Insert property equipments (many-to-many relationships)
INSERT INTO property_equipments (id, propertyId, equipmentTypeId, createdAt) VALUES
('550e8400-e29b-41d4-a716-446655440301', '550e8400-e29b-41d4-a716-446655440101', '550e8400-e29b-41d4-a716-446655440201', NOW()), -- Cabane + WiFi
('550e8400-e29b-41d4-a716-446655440302', '550e8400-e29b-41d4-a716-446655440101', '550e8400-e29b-41d4-a716-446655440202', NOW()), -- Cabane + Cuisine
('550e8400-e29b-41d4-a716-446655440303', '550e8400-e29b-41d4-a716-446655440101', '550e8400-e29b-41d4-a716-446655440207', NOW()), -- Cabane + Terrasse
('550e8400-e29b-41d4-a716-446655440304', '550e8400-e29b-41d4-a716-446655440102', '550e8400-e29b-41d4-a716-446655440201', NOW()), -- Yourte + WiFi
('550e8400-e29b-41d4-a716-446655440305', '550e8400-e29b-41d4-a716-446655440102', '550e8400-e29b-41d4-a716-446655440206', NOW()), -- Yourte + Cheminée
('550e8400-e29b-41d4-a716-446655440306', '550e8400-e29b-41d4-a716-446655440103', '550e8400-e29b-41d4-a716-446655440204', NOW()), -- Dôme + Jacuzzi
('550e8400-e29b-41d4-a716-446655440307', '550e8400-e29b-41d4-a716-446655440103', '550e8400-e29b-41d4-a716-446655440205', NOW()); -- Dôme + Climatisation

-- Insert sample dynamic field types
INSERT INTO dynamic_field_types (id, name, fieldType, isRequired, propertyType, description, displayOrder, isActive, createdAt, updatedAt) VALUES
('550e8400-e29b-41d4-a716-446655440401', 'Hauteur de la cabane', 'numeric', false, 'treehouse', 'Hauteur de la cabane par rapport au sol (en mètres)', 1, true, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440402', 'Accès handicapé', 'boolean', true, 'treehouse', 'La cabane est-elle accessible aux personnes à mobilité réduite ?', 2, true, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440403', 'Type d\'arbre', 'text', false, 'treehouse', 'Essence de l\'arbre porteur', 3, true, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440404', 'Diamètre de la yourte', 'numeric', false, 'yurt', 'Diamètre de la yourte (en mètres)', 1, true, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440405', 'Chauffage traditionnel', 'boolean', false, 'yurt', 'Présence d\'un poêle à bois traditionnel', 2, true, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440406', 'Diamètre du dôme', 'numeric', false, 'dome', 'Diamètre du dôme géodésique (en mètres)', 1, true, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440407', 'Matériau de construction', 'text', false, 'dome', 'Matériau principal utilisé pour la construction', 2, true, NOW(), NOW());

-- Insert sample property dynamic fields
INSERT INTO property_dynamic_fields (id, propertyId, fieldTypeId, value, createdAt, updatedAt) VALUES
('550e8400-e29b-41d4-a716-446655440501', '550e8400-e29b-41d4-a716-446655440101', '550e8400-e29b-41d4-a716-446655440401', '8', NOW(), NOW()), -- Cabane hauteur
('550e8400-e29b-41d4-a716-446655440502', '550e8400-e29b-41d4-a716-446655440101', '550e8400-e29b-41d4-a716-446655440402', 'false', NOW(), NOW()), -- Cabane accès handicapé
('550e8400-e29b-41d4-a716-446655440503', '550e8400-e29b-41d4-a716-446655440101', '550e8400-e29b-41d4-a716-446655440403', 'Chêne centenaire', NOW(), NOW()), -- Cabane type arbre
('550e8400-e29b-41d4-a716-446655440504', '550e8400-e29b-41d4-a716-446655440102', '550e8400-e29b-41d4-a716-446655440404', '6', NOW(), NOW()), -- Yourte diamètre
('550e8400-e29b-41d4-a716-446655440505', '550e8400-e29b-41d4-a716-446655440102', '550e8400-e29b-41d4-a716-446655440405', 'true', NOW(), NOW()), -- Yourte chauffage
('550e8400-e29b-41d4-a716-446655440506', '550e8400-e29b-41d4-a716-446655440103', '550e8400-e29b-41d4-a716-446655440406', '5', NOW(), NOW()), -- Dôme diamètre
('550e8400-e29b-41d4-a716-446655440507', '550e8400-e29b-41d4-a716-446655440103', '550e8400-e29b-41d4-a716-446655440407', 'Bois et verre', NOW(), NOW()); -- Dôme matériau

-- Insert sample bookings
INSERT INTO bookings (id, checkInDate, checkOutDate, numberOfGuests, totalPrice, status, tenantId, propertyId, createdAt, updatedAt) VALUES
('550e8400-e29b-41d4-a716-446655440601', '2024-03-15', '2024-03-18', 2, 360.00, 'confirmed', '550e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440101', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440602', '2024-04-10', '2024-04-14', 4, 340.00, 'pending', '550e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440102', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440603', '2024-05-20', '2024-05-22', 2, 300.00, 'confirmed', '550e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440103', NOW(), NOW());

-- Insert sample reviews
INSERT INTO reviews (id, rating, comment, authorId, propertyId, bookingId, isModerated, isApproved, createdAt, updatedAt) VALUES
('550e8400-e29b-41d4-a716-446655440701', 5, 'Expérience magique ! La cabane est magnifique et la vue sur la forêt est à couper le souffle. Jean est un hôte formidable, très accueillant. Je recommande vivement !', '550e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440101', '550e8400-e29b-41d4-a716-446655440601', true, true, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440702', 4, 'Séjour très agréable dans cette yourte authentique. Le cadre est exceptionnel et le confort au rendez-vous. Seul petit bémol : un peu bruyant le matin avec les oiseaux, mais c\'est la nature !', '550e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440102', NULL, true, true, NOW(), NOW());

-- Insert sample notifications
INSERT INTO notifications (id, userId, title, message, type, relatedId, isRead, createdAt, updatedAt) VALUES
('550e8400-e29b-41d4-a716-446655440801', '550e8400-e29b-41d4-a716-446655440002', 'Nouvelle réservation', 'Vous avez reçu une nouvelle réservation pour votre cabane dans les arbres magique', 'booking', '550e8400-e29b-41d4-a716-446655440601', true, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440802', '550e8400-e29b-41d4-a716-446655440003', 'Réservation confirmée', 'Votre réservation pour la cabane dans les arbres magique a été confirmée', 'booking', '550e8400-e29b-41d4-a716-446655440601', false, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440803', '550e8400-e29b-41d4-a716-446655440002', 'Nouveau commentaire', 'Vous avez reçu un nouveau commentaire 5 étoiles pour votre propriété', 'review', '550e8400-e29b-41d4-a716-446655440701', false, NOW(), NOW());

-- Insert system settings
INSERT INTO system_settings (id, settingKey, settingValue, description, category, isPublic, createdAt, updatedAt) VALUES
('550e8400-e29b-41d4-a716-446655440901', 'site_name', 'AtypikHouse', 'Nom du site web', 'general', true, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440902', 'site_description', 'Plateforme de location d\'habitats atypiques', 'Description du site', 'general', true, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440903', 'commission_rate', '0.10', 'Taux de commission (10%)', 'business', false, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440904', 'max_upload_size', '5242880', 'Taille maximale des fichiers (5MB)', 'technical', false, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440905', 'maintenance_mode', 'false', 'Mode maintenance activé/désactivé', 'technical', false, NOW(), NOW());

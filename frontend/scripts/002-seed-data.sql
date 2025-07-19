-- Insert sample users
INSERT INTO users (id, "firstName", "lastName", email, password, role, "isActive", "isEmailVerified", "createdAt", "updatedAt") VALUES
('550e8400-e29b-41d4-a716-446655440001', 'Admin', 'User', 'admin@atypikhouse.com', '$2b$12$LQv3c1yqBwEHFx2IcyCOa.wGcnrxuAiOa.wGcnrxuAiOa.wGcnrxuA', 'admin', true, true, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440002', 'Jean', 'Dupont', 'jean.dupont@example.com', '$2b$12$LQv3c1yqBwEHFx2IcyCOa.wGcnrxuAiOa.wGcnrxuAiOa.wGcnrxuA', 'owner', true, true, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440003', 'Marie', 'Martin', 'marie.martin@example.com', '$2b$12$LQv3c1yqBwEHFx2IcyCOa.wGcnrxuAiOa.wGcnrxuAiOa.wGcnrxuA', 'tenant', true, true, NOW(), NOW());

-- Insert sample properties
INSERT INTO properties (id, title, description, type, "pricePerNight", "maxGuests", bedrooms, bathrooms, images, address, city, "postalCode", country, latitude, longitude, status, "isAvailable", "ownerId", "createdAt", "updatedAt") VALUES
('550e8400-e29b-41d4-a716-446655440101', 'Cabane dans les arbres magique', 'Une cabane perchée dans un chêne centenaire avec vue panoramique sur la forêt', 'treehouse', 120.00, 4, 1, 1, '{"image1.jpg","image2.jpg"}', '123 Chemin de la Forêt', 'Fontainebleau', '77300', 'France', 48.4084, 2.7019, 'active', true, '550e8400-e29b-41d4-a716-446655440002', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440102', 'Yourte mongole authentique', 'Yourte traditionnelle avec tout le confort moderne au cœur de la nature', 'yurt', 85.00, 6, 1, 1, '{"yurt1.jpg","yurt2.jpg"}', '456 Route des Montagnes', 'Chamonix', '74400', 'France', 45.9237, 6.8694, 'active', true, '550e8400-e29b-41d4-a716-446655440002', NOW(), NOW());

-- Insert sample equipment types
INSERT INTO equipment_types (id, name, description, "createdAt", "updatedAt") VALUES
('550e8400-e29b-41d4-a716-446655440201', 'WiFi', 'Connexion internet sans fil', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440202', 'Cuisine équipée', 'Cuisine avec réfrigérateur, plaques de cuisson, micro-ondes', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440203', 'Parking', 'Place de parking privée', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440204', 'Jacuzzi', 'Bain à remous extérieur', NOW(), NOW());

-- Insert sample dynamic field types
INSERT INTO dynamic_field_types (id, name, "fieldType", "isRequired", "propertyType", description, "createdAt", "updatedAt") VALUES
('550e8400-e29b-41d4-a716-446655440301', 'Hauteur de la cabane', 'numeric', false, 'treehouse', 'Hauteur de la cabane par rapport au sol (en mètres)', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440302', 'Accès handicapé', 'boolean', true, 'treehouse', 'La cabane est-elle accessible aux personnes à mobilité réduite ?', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440303', 'Diamètre de la yourte', 'numeric', false, 'yurt', 'Diamètre de la yourte (en mètres)', NOW(), NOW());

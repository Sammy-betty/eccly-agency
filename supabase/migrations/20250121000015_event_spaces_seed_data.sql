-- Event Spaces Seed Data
-- This migration inserts initial data for event spaces and bookings

-- Insert event spaces
INSERT INTO event_spaces (tenant_id, name, type, description, capacity, location, floor, area_sqft, hourly_rate, daily_rate, setup_fee, equipment, amenities, features, is_active, requires_approval, created_by) VALUES
('00000000-0000-0000-0000-000000000001', 'Grand Conference Hall', 'conference-hall', 'Large conference hall with professional setup', 200, 'Main Building', '2nd Floor', 2500.00, 150.00, 1200.00, 200.00, 
 ARRAY['Projector', 'Sound System', 'Microphones', 'Stage', 'Lighting'], 
 ARRAY['Air Conditioning', 'WiFi', 'Parking', 'Catering Kitchen'], 
 ARRAY['Wheelchair Accessible', 'Natural Lighting', 'Soundproof'], 
 true, true, '00000000-0000-0000-0000-000000000001'),

('00000000-0000-0000-0000-000000000001', 'Executive Meeting Room', 'meeting-room', 'Executive meeting room with premium amenities', 12, 'Executive Wing', '3rd Floor', 400.00, 75.00, 500.00, 50.00, 
 ARRAY['Smart TV', 'Video Conferencing', 'Whiteboard'], 
 ARRAY['Coffee Service', 'WiFi', 'Climate Control'], 
 ARRAY['Soundproof', 'Natural Lighting', 'Executive Seating'], 
 true, false, '00000000-0000-0000-0000-000000000001'),

('00000000-0000-0000-0000-000000000001', 'Training Center', 'training-room', 'Modern training facility with interactive setup', 30, 'Learning Center', '1st Floor', 800.00, 100.00, 700.00, 100.00, 
 ARRAY['Interactive Whiteboard', 'Projector', 'Computers', 'Flip Charts'], 
 ARRAY['WiFi', 'Coffee Break Area', 'Parking'], 
 ARRAY['Flexible Seating', 'Natural Lighting', 'Sound System'], 
 true, false, '00000000-0000-0000-0000-000000000001'),

('00000000-0000-0000-0000-000000000001', 'Rooftop Garden', 'outdoor-space', 'Beautiful rooftop space for outdoor events', 50, 'Rooftop', '5th Floor', 1200.00, 200.00, 1500.00, 300.00, 
 ARRAY['Outdoor Sound System', 'Lighting', 'Tent Setup'], 
 ARRAY['Garden Views', 'City Views', 'Outdoor Seating'], 
 ARRAY['Weather Protection', 'Accessible', 'Scenic Views'], 
 true, true, '00000000-0000-0000-0000-000000000001'),

('00000000-0000-0000-0000-000000000001', 'Auditorium', 'auditorium', 'Professional auditorium for presentations and events', 150, 'Main Building', '1st Floor', 1800.00, 120.00, 900.00, 150.00, 
 ARRAY['Stage', 'Sound System', 'Lighting', 'Projector', 'Microphones'], 
 ARRAY['Air Conditioning', 'WiFi', 'Parking', 'Restrooms'], 
 ARRAY['Wheelchair Accessible', 'Professional Acoustics', 'Tiered Seating'], 
 true, true, '00000000-0000-0000-0000-000000000001');

-- Insert event bookings
INSERT INTO event_bookings (tenant_id, space_id, title, description, event_type, start_time, end_time, status, expected_attendees, booked_by, contact_email, contact_phone, setup_requirements, total_cost, deposit_amount, deposit_paid, notes) VALUES
('00000000-0000-0000-0000-000000000001', 
 (SELECT id FROM event_spaces WHERE name = 'Grand Conference Hall' LIMIT 1), 
 'Annual Company Conference', 'Annual company conference with keynote speakers', 'conference', 
 '2024-02-15 09:00:00', '2024-02-15 17:00:00', 'confirmed', 150, '00000000-0000-0000-0000-000000000001', 
 'events@company.com', '+1-555-0123', 'Stage setup, AV equipment, catering', 1400.00, 500.00, true, 
 'Annual company event'),

('00000000-0000-0000-0000-000000000001', 
 (SELECT id FROM event_spaces WHERE name = 'Executive Meeting Room' LIMIT 1), 
 'Board Meeting', 'Monthly board meeting', 'meeting', 
 '2024-01-25 14:00:00', '2024-01-25 16:00:00', 'confirmed', 8, '00000000-0000-0000-0000-000000000001', 
 'board@company.com', '+1-555-0124', 'Video conferencing setup', 200.00, 100.00, true, 
 'Monthly board meeting'),

('00000000-0000-0000-0000-000000000001', 
 (SELECT id FROM event_spaces WHERE name = 'Training Center' LIMIT 1), 
 'Employee Training Workshop', 'Software training workshop for employees', 'training', 
 '2024-01-30 10:00:00', '2024-01-30 16:00:00', 'pending', 25, '00000000-0000-0000-0000-000000000001', 
 'training@company.com', '+1-555-0125', 'Computer setup, projector, handouts', 700.00, 200.00, false, 
 'Software training session'),

('00000000-0000-0000-0000-000000000001', 
 (SELECT id FROM event_spaces WHERE name = 'Rooftop Garden' LIMIT 1), 
 'Summer Networking Event', 'Summer networking event for clients', 'networking', 
 '2024-06-15 18:00:00', '2024-06-15 22:00:00', 'confirmed', 40, '00000000-0000-0000-0000-000000000001', 
 'networking@company.com', '+1-555-0126', 'Outdoor setup, lighting, catering', 1100.00, 400.00, true, 
 'Summer networking event');

-- Insert event attendees
INSERT INTO event_attendees (booking_id, name, email, phone, company, role, checked_in) VALUES
((SELECT id FROM event_bookings WHERE title = 'Annual Company Conference' LIMIT 1), 'John Smith', 'john@company.com', '+1-555-1001', 'Tech Corp', 'CEO', false),
((SELECT id FROM event_bookings WHERE title = 'Annual Company Conference' LIMIT 1), 'Sarah Johnson', 'sarah@company.com', '+1-555-1002', 'Tech Corp', 'CTO', false),
((SELECT id FROM event_bookings WHERE title = 'Annual Company Conference' LIMIT 1), 'Mike Wilson', 'mike@company.com', '+1-555-1003', 'Tech Corp', 'CFO', false),
((SELECT id FROM event_bookings WHERE title = 'Board Meeting' LIMIT 1), 'Alice Brown', 'alice@company.com', '+1-555-1004', 'Tech Corp', 'Board Member', false),
((SELECT id FROM event_bookings WHERE title = 'Board Meeting' LIMIT 1), 'Bob Davis', 'bob@company.com', '+1-555-1005', 'Tech Corp', 'Board Member', false);

-- Insert event equipment bookings (commented out for now due to dependency issues)
-- INSERT INTO event_equipment_bookings (booking_id, equipment_name, quantity, hourly_rate, total_cost) VALUES
-- ((SELECT id FROM event_bookings WHERE title = 'Annual Company Conference' LIMIT 1), 'Projector', 2, 25.00, 200.00),
-- ((SELECT id FROM event_bookings WHERE title = 'Annual Company Conference' LIMIT 1), 'Sound System', 1, 50.00, 400.00),
-- ((SELECT id FROM event_bookings WHERE title = 'Executive Meeting Room' LIMIT 1), 'Smart TV', 1, 15.00, 30.00),
-- ((SELECT id FROM event_bookings WHERE title = 'Training Center' LIMIT 1), 'Interactive Whiteboard', 1, 30.00, 240.00);

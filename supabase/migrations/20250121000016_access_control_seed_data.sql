-- Access Control Seed Data
-- This migration inserts initial data for access control and security

-- Insert access zones
INSERT INTO access_zones (tenant_id, name, description, location, floor, zone_type, access_level_required, is_active, created_by) VALUES
('00000000-0000-0000-0000-000000000001', 'Main Entrance', 'Main building entrance and lobby', 'Main Building', 'Ground Floor', 'public', 'full_access', true, '00000000-0000-0000-0000-000000000001'),
('00000000-0000-0000-0000-000000000001', 'Executive Floor', 'Executive offices and meeting rooms', 'Main Building', '3rd Floor', 'restricted', 'full_access', true, '00000000-0000-0000-0000-000000000001'),
('00000000-0000-0000-0000-000000000001', 'Server Room', 'Data center and server infrastructure', 'Main Building', 'Basement', 'sensitive', 'full_access', true, '00000000-0000-0000-0000-000000000001'),
('00000000-0000-0000-0000-000000000001', 'Conference Halls', 'Conference and event spaces', 'Main Building', '2nd Floor', 'general', 'full_access', true, '00000000-0000-0000-0000-000000000001'),
('00000000-0000-0000-0000-000000000001', 'Parking Garage', 'Employee and visitor parking', 'Parking Building', 'All Floors', 'public', 'guest_access', true, '00000000-0000-0000-0000-000000000001'),
('00000000-0000-0000-0000-000000000001', 'Rooftop', 'Rooftop garden and outdoor space', 'Main Building', '5th Floor', 'restricted', 'full_access', true, '00000000-0000-0000-0000-000000000001');

-- Insert access permissions for existing users
INSERT INTO access_permissions (tenant_id, user_id, access_type, access_level, status, granted_by, expires_at, access_code, permissions, notes) VALUES
('00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', 'keycard', 'full_access', 'active', '00000000-0000-0000-0000-000000000001', NULL, 'ADMIN001', '{"zones": ["all"], "hours": "24/7"}', 'Admin full access'),
('00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000002', 'keycard', 'full_access', 'active', '00000000-0000-0000-0000-000000000001', '2024-12-31 23:59:59', 'EMP001', '{"zones": ["main_entrance", "conference_halls", "parking"], "hours": "business_hours"}', 'Employee access'),
('00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000003', 'keycard', 'full_access', 'active', '00000000-0000-0000-0000-000000000001', '2024-12-31 23:59:59', 'EMP002', '{"zones": ["main_entrance", "conference_halls", "parking"], "hours": "business_hours"}', 'Employee access'),
('00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000004', 'keycard', 'full_access', 'active', '00000000-0000-0000-0000-000000000001', '2024-12-31 23:59:59', 'EMP003', '{"zones": ["main_entrance", "conference_halls", "parking"], "hours": "business_hours"}', 'Employee access'),
('00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000005', 'keycard', 'restricted_access', 'active', '00000000-0000-0000-0000-000000000001', '2024-12-31 23:59:59', 'EMP004', '{"zones": ["main_entrance", "parking"], "hours": "business_hours"}', 'Restricted employee access'),
('00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000006', 'keycard', 'full_access', 'active', '00000000-0000-0000-0000-000000000001', '2024-12-31 23:59:59', 'EMP005', '{"zones": ["main_entrance", "conference_halls", "parking"], "hours": "business_hours"}', 'Employee access'),
('00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000007', 'qr_code', 'guest_access', 'active', '00000000-0000-0000-0000-000000000001', '2024-12-31 23:59:59', 'GUEST001', '{"zones": ["main_entrance", "parking"], "hours": "business_hours"}', 'Virtual office member access');

-- Insert access schedules
INSERT INTO access_schedules (permission_id, day_of_week, start_time, end_time, is_active) VALUES
((SELECT id FROM access_permissions WHERE access_code = 'ADMIN001'), 0, '00:00:00', '23:59:59', true), -- Sunday
((SELECT id FROM access_permissions WHERE access_code = 'ADMIN001'), 1, '00:00:00', '23:59:59', true), -- Monday
((SELECT id FROM access_permissions WHERE access_code = 'ADMIN001'), 2, '00:00:00', '23:59:59', true), -- Tuesday
((SELECT id FROM access_permissions WHERE access_code = 'ADMIN001'), 3, '00:00:00', '23:59:59', true), -- Wednesday
((SELECT id FROM access_permissions WHERE access_code = 'ADMIN001'), 4, '00:00:00', '23:59:59', true), -- Thursday
((SELECT id FROM access_permissions WHERE access_code = 'ADMIN001'), 5, '00:00:00', '23:59:59', true), -- Friday
((SELECT id FROM access_permissions WHERE access_code = 'ADMIN001'), 6, '00:00:00', '23:59:59', true), -- Saturday

((SELECT id FROM access_permissions WHERE access_code = 'EMP001'), 1, '08:00:00', '18:00:00', true), -- Monday
((SELECT id FROM access_permissions WHERE access_code = 'EMP001'), 2, '08:00:00', '18:00:00', true), -- Tuesday
((SELECT id FROM access_permissions WHERE access_code = 'EMP001'), 3, '08:00:00', '18:00:00', true), -- Wednesday
((SELECT id FROM access_permissions WHERE access_code = 'EMP001'), 4, '08:00:00', '18:00:00', true), -- Thursday
((SELECT id FROM access_permissions WHERE access_code = 'EMP001'), 5, '08:00:00', '18:00:00', true), -- Friday

((SELECT id FROM access_permissions WHERE access_code = 'EMP002'), 1, '08:00:00', '18:00:00', true), -- Monday
((SELECT id FROM access_permissions WHERE access_code = 'EMP002'), 2, '08:00:00', '18:00:00', true), -- Tuesday
((SELECT id FROM access_permissions WHERE access_code = 'EMP002'), 3, '08:00:00', '18:00:00', true), -- Wednesday
((SELECT id FROM access_permissions WHERE access_code = 'EMP002'), 4, '08:00:00', '18:00:00', true), -- Thursday
((SELECT id FROM access_permissions WHERE access_code = 'EMP002'), 5, '08:00:00', '18:00:00', true), -- Friday

((SELECT id FROM access_permissions WHERE access_code = 'EMP003'), 1, '08:00:00', '18:00:00', true), -- Monday
((SELECT id FROM access_permissions WHERE access_code = 'EMP003'), 2, '08:00:00', '18:00:00', true), -- Tuesday
((SELECT id FROM access_permissions WHERE access_code = 'EMP003'), 3, '08:00:00', '18:00:00', true), -- Wednesday
((SELECT id FROM access_permissions WHERE access_code = 'EMP003'), 4, '08:00:00', '18:00:00', true), -- Thursday
((SELECT id FROM access_permissions WHERE access_code = 'EMP003'), 5, '08:00:00', '18:00:00', true), -- Friday

((SELECT id FROM access_permissions WHERE access_code = 'EMP004'), 1, '09:00:00', '17:00:00', true), -- Monday
((SELECT id FROM access_permissions WHERE access_code = 'EMP004'), 2, '09:00:00', '17:00:00', true), -- Tuesday
((SELECT id FROM access_permissions WHERE access_code = 'EMP004'), 3, '09:00:00', '17:00:00', true), -- Wednesday
((SELECT id FROM access_permissions WHERE access_code = 'EMP004'), 4, '09:00:00', '17:00:00', true), -- Thursday
((SELECT id FROM access_permissions WHERE access_code = 'EMP004'), 5, '09:00:00', '17:00:00', true), -- Friday

((SELECT id FROM access_permissions WHERE access_code = 'EMP005'), 1, '08:00:00', '18:00:00', true), -- Monday
((SELECT id FROM access_permissions WHERE access_code = 'EMP005'), 2, '08:00:00', '18:00:00', true), -- Tuesday
((SELECT id FROM access_permissions WHERE access_code = 'EMP005'), 3, '08:00:00', '18:00:00', true), -- Wednesday
((SELECT id FROM access_permissions WHERE access_code = 'EMP005'), 4, '08:00:00', '18:00:00', true), -- Thursday
((SELECT id FROM access_permissions WHERE access_code = 'EMP005'), 5, '08:00:00', '18:00:00', true), -- Friday

((SELECT id FROM access_permissions WHERE access_code = 'GUEST001'), 1, '09:00:00', '17:00:00', true), -- Monday
((SELECT id FROM access_permissions WHERE access_code = 'GUEST001'), 2, '09:00:00', '17:00:00', true), -- Tuesday
((SELECT id FROM access_permissions WHERE access_code = 'GUEST001'), 3, '09:00:00', '17:00:00', true), -- Wednesday
((SELECT id FROM access_permissions WHERE access_code = 'GUEST001'), 4, '09:00:00', '17:00:00', true), -- Thursday
((SELECT id FROM access_permissions WHERE access_code = 'GUEST001'), 5, '09:00:00', '17:00:00', true); -- Friday

-- Insert guest access records
INSERT INTO guest_access (tenant_id, guest_name, guest_email, guest_phone, company, host_user_id, access_type, access_code, expires_at, zones_allowed, purpose, status, created_by) VALUES
('00000000-0000-0000-0000-000000000001', 'Jane Doe', 'jane@client.com', '+1-555-2001', 'Client Corp', '00000000-0000-0000-0000-000000000001', 'temporary_pass', 'TEMP001', '2024-01-25 17:00:00', 
 ARRAY[(SELECT id FROM access_zones WHERE name = 'Main Entrance'), (SELECT id FROM access_zones WHERE name = 'Conference Halls')], 
 'Client meeting', 'active', '00000000-0000-0000-0000-000000000001'),

('00000000-0000-0000-0000-000000000001', 'Bob Smith', 'bob@vendor.com', '+1-555-2002', 'Vendor Inc', '00000000-0000-0000-0000-000000000001', 'temporary_pass', 'TEMP002', '2024-01-26 12:00:00', 
 ARRAY[(SELECT id FROM access_zones WHERE name = 'Main Entrance'), (SELECT id FROM access_zones WHERE name = 'Parking Garage')], 
 'Vendor delivery', 'active', '00000000-0000-0000-0000-000000000001');

-- Insert access logs
INSERT INTO access_logs (tenant_id, user_id, zone_id, access_type, access_code, action, success, timestamp) VALUES
('00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000002', 
 (SELECT id FROM access_zones WHERE name = 'Main Entrance'), 'keycard', 'EMP001', 'granted', true, '2024-01-22 08:30:00'),
('00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000003', 
 (SELECT id FROM access_zones WHERE name = 'Main Entrance'), 'keycard', 'EMP002', 'granted', true, '2024-01-22 08:45:00'),
('00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000004', 
 (SELECT id FROM access_zones WHERE name = 'Conference Halls'), 'keycard', 'EMP003', 'granted', true, '2024-01-22 09:15:00'),
('00000000-0000-0000-0000-000000000001', NULL, 
 (SELECT id FROM access_zones WHERE name = 'Main Entrance'), 'keycard', 'INVALID001', 'denied', false, '2024-01-22 10:30:00');

-- Insert security incidents
INSERT INTO security_incidents (tenant_id, incident_type, severity, description, location, reported_by, status, created_at) VALUES
('00000000-0000-0000-0000-000000000001', 'unauthorized_access', 'medium', 'Attempted access with invalid keycard', 'Main Entrance', '00000000-0000-0000-0000-000000000001', 'investigating', '2024-01-22 10:30:00'),
('00000000-0000-0000-0000-000000000001', 'suspicious_activity', 'low', 'Person loitering in parking garage', 'Parking Garage', '00000000-0000-0000-0000-000000000001', 'open', '2024-01-21 19:45:00');

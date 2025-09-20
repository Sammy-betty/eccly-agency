-- Seed data for workspace bookings system

-- First, ensure the default user profile exists
INSERT INTO user_profiles (id, email, full_name, role, created_at, updated_at)
VALUES ('00000000-0000-0000-0000-000000000001', 'admin@example.com', 'Admin User', 'admin', NOW(), NOW())
ON CONFLICT (id) DO NOTHING;

-- Insert workspace resources
INSERT INTO workspace_resources (tenant_id, name, type, description, capacity, location, floor, hourly_rate, daily_rate, equipment, features, amenities, is_active, requires_approval, created_by) VALUES
('00000000-0000-0000-0000-000000000001', 'Conference Room A', 'meeting-room', 'Modern conference room with video conferencing capabilities', 8, 'East Wing', '2nd Floor', 25.00, 200.00, 
 ARRAY['Projector', 'Whiteboard', 'Video Conferencing', 'WiFi', 'Air Conditioning'], 
 ARRAY['Natural Light', 'Sound Proofing', 'Adjustable Lighting'], 
 ARRAY['Coffee Machine', 'Water Dispenser', 'Notepads'], 
 true, false, '00000000-0000-0000-0000-000000000001'),

('00000000-0000-0000-0000-000000000001', 'Executive Boardroom', 'meeting-room', 'Premium boardroom for executive meetings and client presentations', 12, 'Executive Suite', '3rd Floor', 50.00, 400.00,
 ARRAY['Large Display', 'Video Conferencing', 'Audio System', 'Catering Setup', 'Presentation Tools'],
 ARRAY['Premium Furniture', 'City View', 'Private Entrance', 'Climate Control'],
 ARRAY['Premium Coffee', 'Catering Service', 'Executive Lounge Access'],
 true, true, '00000000-0000-0000-0000-000000000001'),

('00000000-0000-0000-0000-000000000001', 'Focus Pod 1', 'focus-pod', 'Private workspace for individual focused work', 1, 'Quiet Zone', '1st Floor', 15.00, 120.00,
 ARRAY['Monitor', 'Adjustable Desk', 'Ergonomic Chair', 'Docking Station'],
 ARRAY['Sound Isolation', 'Privacy Glass', 'Personal Climate Control'],
 ARRAY['Personal Storage', 'Charging Station'],
 true, false, '00000000-0000-0000-0000-000000000001'),

('00000000-0000-0000-0000-000000000001', 'Focus Pod 2', 'focus-pod', 'Private workspace for individual focused work', 1, 'Quiet Zone', '1st Floor', 15.00, 120.00,
 ARRAY['Monitor', 'Adjustable Desk', 'Ergonomic Chair', 'Docking Station'],
 ARRAY['Sound Isolation', 'Privacy Glass', 'Personal Climate Control'],
 ARRAY['Personal Storage', 'Charging Station'],
 true, false, '00000000-0000-0000-0000-000000000001'),

('00000000-0000-0000-0000-000000000001', 'Focus Pod 3', 'focus-pod', 'Private workspace for individual focused work', 1, 'Quiet Zone', '1st Floor', 15.00, 120.00,
 ARRAY['Monitor', 'Adjustable Desk', 'Ergonomic Chair', 'Docking Station'],
 ARRAY['Sound Isolation', 'Privacy Glass', 'Personal Climate Control'],
 ARRAY['Personal Storage', 'Charging Station'],
 true, false, '00000000-0000-0000-0000-000000000001'),

('00000000-0000-0000-0000-000000000001', 'Hot Desk 15', 'desk', 'Flexible hot desk in open workspace area', 1, 'Open Area', '1st Floor', 10.00, 80.00,
 ARRAY['Monitor', 'Keyboard', 'Mouse', 'Docking Station', 'Power Outlets'],
 ARRAY['Flexible Seating', 'Storage Locker', 'Natural Light'],
 ARRAY['Shared Printer', 'Coffee Station', 'Lounge Area'],
 true, false, '00000000-0000-0000-0000-000000000001'),

('00000000-0000-0000-0000-000000000001', 'Hot Desk 16', 'desk', 'Flexible hot desk in open workspace area', 1, 'Open Area', '1st Floor', 10.00, 80.00,
 ARRAY['Monitor', 'Keyboard', 'Mouse', 'Docking Station', 'Power Outlets'],
 ARRAY['Flexible Seating', 'Storage Locker', 'Natural Light'],
 ARRAY['Shared Printer', 'Coffee Station', 'Lounge Area'],
 true, false, '00000000-0000-0000-0000-000000000001'),

('00000000-0000-0000-0000-000000000001', 'Phone Booth 1', 'phone-booth', 'Private phone booth for confidential calls', 1, 'All Floors', 'Multiple', 8.00, 64.00,
 ARRAY['Phone', 'Charging Ports', 'Ventilation', 'Noise Cancelling'],
 ARRAY['Privacy', 'Compact Design', 'Sound Isolation'],
 ARRAY['Air Conditioning', 'LED Lighting'],
 true, false, '00000000-0000-0000-0000-000000000001'),

('00000000-0000-0000-0000-000000000001', 'Phone Booth 2', 'phone-booth', 'Private phone booth for confidential calls', 1, 'All Floors', 'Multiple', 8.00, 64.00,
 ARRAY['Phone', 'Charging Ports', 'Ventilation', 'Noise Cancelling'],
 ARRAY['Privacy', 'Compact Design', 'Sound Isolation'],
 ARRAY['Air Conditioning', 'LED Lighting'],
 true, false, '00000000-0000-0000-0000-000000000001'),

('00000000-0000-0000-0000-000000000001', 'Creative Lab', 'collaboration-space', 'Flexible creative space for brainstorming and design work', 6, 'Creative Wing', '2nd Floor', 30.00, 240.00,
 ARRAY['Interactive Whiteboard', 'Moveable Furniture', 'Art Supplies', 'Large Monitor'],
 ARRAY['Flexible Layout', 'Natural Light', 'Inspiration Wall', 'Creative Tools'],
 ARRAY['Coffee Bar', 'Snack Station', 'Music System'],
 true, false, '00000000-0000-0000-0000-000000000001'),

('00000000-0000-0000-0000-000000000001', 'Training Room', 'training-room', 'Large training room for workshops and presentations', 20, 'Training Center', '1st Floor', 40.00, 320.00,
 ARRAY['Projector', 'Whiteboard', 'Flip Charts', 'Audio System', 'Microphones'],
 ARRAY['Theater Seating', 'Climate Control', 'Professional Lighting'],
 ARRAY['Catering Setup', 'Breakout Areas', 'Parking Access'],
 true, true, '00000000-0000-0000-0000-000000000001'),

('00000000-0000-0000-0000-000000000001', 'Event Space', 'event-space', 'Large event space for company events and client meetings', 50, 'Event Hall', 'Ground Floor', 100.00, 800.00,
 ARRAY['Stage', 'Sound System', 'Lighting', 'Catering Kitchen', 'Bar Setup'],
 ARRAY['High Ceilings', 'Professional Setup', 'Parking', 'Accessibility'],
 ARRAY['Full Catering', 'Event Planning', 'Security', 'Cleaning Service'],
 true, true, '00000000-0000-0000-0000-000000000001');

-- Insert resource availability (Monday to Friday, 8 AM to 6 PM for most resources)
INSERT INTO resource_availability (resource_id, day_of_week, start_time, end_time, is_available) 
SELECT 
  r.id,
  day_num,
  '08:00:00'::time,
  '18:00:00'::time,
  true
FROM workspace_resources r
CROSS JOIN generate_series(1, 5) AS day_num -- Monday to Friday
WHERE r.type IN ('meeting-room', 'focus-pod', 'desk', 'phone-booth', 'collaboration-space');

-- Insert some sample workspace bookings
INSERT INTO workspace_bookings (tenant_id, resource_id, title, description, start_time, end_time, status, priority, booked_by, attendees, attendee_count, equipment_requested, special_requirements, project_id, notes) VALUES
('00000000-0000-0000-0000-000000000001', 
 (SELECT id FROM workspace_resources WHERE name = 'Conference Room A' LIMIT 1),
 'Team Sprint Planning', 
 'Weekly sprint planning for the development team',
 '2024-01-22 09:00:00+00', 
 '2024-01-22 11:00:00+00', 
 'confirmed', 
 'high', 
 '00000000-0000-0000-0000-000000000001',
 ARRAY['Sarah Johnson', 'Alex Thompson', 'Emily Davis', 'Mike Wilson'],
 4,
 ARRAY['Projector', 'Whiteboard'],
 'Please prepare sprint backlog items',
 (SELECT id FROM projects WHERE name = 'Website Redesign' LIMIT 1),
 'Regular weekly meeting'),

('00000000-0000-0000-0000-000000000001',
 (SELECT id FROM workspace_resources WHERE name = 'Hot Desk 15' LIMIT 1),
 'Daily Work Station',
 'Hot desk booking for remote work day',
 '2024-01-22 08:00:00+00',
 '2024-01-22 18:00:00+00',
 'confirmed',
 'medium',
 '00000000-0000-0000-0000-000000000001',
 ARRAY['David Kim'],
 1,
 ARRAY['Monitor', 'Keyboard', 'Mouse'],
 'Prefer window seat',
 NULL,
 'Regular hot desk booking'),

('00000000-0000-0000-0000-000000000001',
 (SELECT id FROM workspace_resources WHERE name = 'Executive Boardroom' LIMIT 1),
 'Client Presentation',
 'Q1 review presentation for TechCorp',
 '2024-01-23 14:00:00+00',
 '2024-01-23 16:00:00+00',
 'pending',
 'critical',
 '00000000-0000-0000-0000-000000000001',
 ARRAY['Mike Wilson', 'Sarah Johnson', 'External Clients'],
 5,
 ARRAY['Large Display', 'Video Conferencing', 'Catering'],
 'Setup 30 minutes early',
 (SELECT id FROM projects WHERE name = 'Mobile App Development' LIMIT 1),
 'Important client meeting'),

('00000000-0000-0000-0000-000000000001',
 (SELECT id FROM workspace_resources WHERE name = 'Focus Pod 3' LIMIT 1),
 'Design Review Session',
 'Solo design work and review session',
 '2024-01-22 13:00:00+00',
 '2024-01-22 17:00:00+00',
 'confirmed',
 'medium',
 '00000000-0000-0000-0000-000000000001',
 ARRAY['Emily Davis'],
 1,
 ARRAY['Large Monitor', 'Drawing Tablet'],
 'Need quiet environment',
 (SELECT id FROM projects WHERE name = 'Website Redesign' LIMIT 1),
 'Focused design work'),

('00000000-0000-0000-0000-000000000001',
 (SELECT id FROM workspace_resources WHERE name = 'Phone Booth 2' LIMIT 1),
 'Client Call',
 'Important client discussion',
 '2024-01-22 15:30:00+00',
 '2024-01-22 16:30:00+00',
 'confirmed',
 'high',
 '00000000-0000-0000-0000-000000000001',
 ARRAY['Alex Thompson'],
 1,
 ARRAY['Phone', 'Noise Cancelling'],
 'Privacy required',
 (SELECT id FROM projects WHERE name = 'Mobile App Development' LIMIT 1),
 'Confidential client discussion'),

('00000000-0000-0000-0000-000000000001',
 (SELECT id FROM workspace_resources WHERE name = 'Creative Lab' LIMIT 1),
 'Brainstorming Session',
 'Product feature brainstorming with design team',
 '2024-01-24 10:00:00+00',
 '2024-01-24 12:00:00+00',
 'confirmed',
 'medium',
 '00000000-0000-0000-0000-000000000001',
 ARRAY['Lisa Chen', 'Emily Davis', 'Sarah Johnson'],
 3,
 ARRAY['Whiteboard', 'Sticky Notes', 'Markers'],
 'Creative environment setup',
 (SELECT id FROM projects WHERE name = 'Website Redesign' LIMIT 1),
 'Product ideation session'),

('00000000-0000-0000-0000-000000000001',
 (SELECT id FROM workspace_resources WHERE name = 'Training Room' LIMIT 1),
 'New Employee Onboarding',
 'Comprehensive onboarding session for new hires',
 '2024-01-25 09:00:00+00',
 '2024-01-25 17:00:00+00',
 'confirmed',
 'high',
 '00000000-0000-0000-0000-000000000001',
 ARRAY['HR Team', 'New Employees'],
 8,
 ARRAY['Projector', 'Flip Charts', 'Catering'],
 'Full day training session',
 NULL,
 'Monthly onboarding program'),

('00000000-0000-0000-0000-000000000001',
 (SELECT id FROM workspace_resources WHERE name = 'Event Space' LIMIT 1),
 'Company All-Hands Meeting',
 'Quarterly all-hands meeting with company updates',
 '2024-01-26 14:00:00+00',
 '2024-01-26 16:00:00+00',
 'confirmed',
 'critical',
 '00000000-0000-0000-0000-000000000001',
 ARRAY['All Employees', 'Leadership Team'],
 45,
 ARRAY['Stage', 'Sound System', 'Catering', 'Bar Setup'],
 'Full event setup required',
 NULL,
 'Q1 company meeting');

-- Insert some booking approvals for bookings that require approval
INSERT INTO booking_approvals (booking_id, approver_id, status, comments, approved_at)
SELECT 
  b.id,
  '00000000-0000-0000-0000-000000000001',
  'approved',
  'Approved for client presentation',
  NOW()
FROM workspace_bookings b
JOIN workspace_resources r ON b.resource_id = r.id
WHERE r.name = 'Executive Boardroom' AND b.title = 'Client Presentation';

INSERT INTO booking_approvals (booking_id, approver_id, status, comments, approved_at)
SELECT 
  b.id,
  '00000000-0000-0000-0000-000000000001',
  'approved',
  'Approved for training session',
  NOW()
FROM workspace_bookings b
JOIN workspace_resources r ON b.resource_id = r.id
WHERE r.name = 'Training Room' AND b.title = 'New Employee Onboarding';

INSERT INTO booking_approvals (booking_id, approver_id, status, comments, approved_at)
SELECT 
  b.id,
  '00000000-0000-0000-0000-000000000001',
  'approved',
  'Approved for company event',
  NOW()
FROM workspace_bookings b
JOIN workspace_resources r ON b.resource_id = r.id
WHERE r.name = 'Event Space' AND b.title = 'Company All-Hands Meeting';

-- Insert some resource maintenance records
INSERT INTO resource_maintenance (resource_id, title, description, start_time, end_time, maintenance_type, created_by)
SELECT 
  r.id,
  'Weekly Cleaning',
  'Regular weekly cleaning and sanitization',
  '2024-01-21 18:00:00+00',
  '2024-01-21 20:00:00+00',
  'cleaning',
  '00000000-0000-0000-0000-000000000001'
FROM workspace_resources r
WHERE r.type = 'meeting-room';

INSERT INTO resource_maintenance (resource_id, title, description, start_time, end_time, maintenance_type, created_by)
SELECT 
  r.id,
  'Equipment Update',
  'Update video conferencing equipment',
  '2024-01-28 08:00:00+00',
  '2024-01-28 12:00:00+00',
  'scheduled',
  '00000000-0000-0000-0000-000000000001'
FROM workspace_resources r
WHERE r.name = 'Conference Room A';

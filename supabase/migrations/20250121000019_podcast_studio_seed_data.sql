-- Insert podcast studios
INSERT INTO podcast_studios (name, description, location, capacity, hourly_rate, setup_fee, amenities, equipment_included) VALUES
('Studio A - Professional Recording', 'High-end recording studio with acoustic treatment and professional equipment', 'Building A, Floor 2', 4, 150.00, 50.00, 
 ARRAY['Acoustic Treatment', 'Soundproof Booth', 'Climate Control', 'Refreshments'], 
 ARRAY['Professional Microphones', 'Audio Interface', 'Mixing Board', 'Headphones']),

('Studio B - Podcast Production', 'Dedicated podcast studio with multiple recording setups', 'Building A, Floor 2', 6, 120.00, 30.00,
 ARRAY['Multiple Recording Stations', 'Video Recording', 'Live Streaming', 'Green Screen'],
 ARRAY['Podcast Microphones', 'Audio Mixer', 'Video Cameras', 'Lighting Kit']),

('Studio C - Audio Editing Suite', 'Quiet editing suite with high-end monitors and software', 'Building B, Floor 1', 2, 80.00, 20.00,
 ARRAY['Quiet Environment', 'High-end Monitors', 'Professional Software', 'Reference Speakers'],
 ARRAY['Audio Editing Software', 'Professional Monitors', 'Audio Interface', 'MIDI Controller']);

-- Insert podcast equipment
INSERT INTO podcast_equipment (name, type, brand, model, description, condition, is_available, rental_rate, studio_id) VALUES
('Shure SM7B Microphone', 'microphone', 'Shure', 'SM7B', 'Professional dynamic microphone perfect for podcasting', 'excellent', true, 25.00, 
 (SELECT id FROM podcast_studios WHERE name = 'Studio A - Professional Recording')),

('Rode PodMic', 'microphone', 'Rode', 'PodMic', 'Dynamic microphone designed specifically for podcasting', 'excellent', true, 15.00,
 (SELECT id FROM podcast_studios WHERE name = 'Studio B - Podcast Production')),

('Audio-Technica ATH-M50x', 'headphones', 'Audio-Technica', 'ATH-M50x', 'Professional studio monitor headphones', 'excellent', true, 10.00,
 (SELECT id FROM podcast_studios WHERE name = 'Studio A - Professional Recording')),

('Focusrite Scarlett 18i8', 'audio_interface', 'Focusrite', 'Scarlett 18i8', 'Professional audio interface with 8 inputs', 'excellent', true, 20.00,
 (SELECT id FROM podcast_studios WHERE name = 'Studio A - Professional Recording')),

('Yamaha MG10XU Mixer', 'mixer', 'Yamaha', 'MG10XU', '10-channel analog mixer with USB interface', 'excellent', true, 30.00,
 (SELECT id FROM podcast_studios WHERE name = 'Studio B - Podcast Production')),

('Sony A7 III Camera', 'camera', 'Sony', 'A7 III', 'Professional mirrorless camera for video recording', 'excellent', true, 50.00,
 (SELECT id FROM podcast_studios WHERE name = 'Studio B - Podcast Production')),

('Elgato Key Light', 'lighting', 'Elgato', 'Key Light', 'Professional LED panel for video lighting', 'excellent', true, 15.00,
 (SELECT id FROM podcast_studios WHERE name = 'Studio B - Podcast Production')),

('MacBook Pro M1', 'computer', 'Apple', 'MacBook Pro M1', 'High-performance laptop for audio editing', 'excellent', true, 40.00,
 (SELECT id FROM podcast_studios WHERE name = 'Studio C - Audio Editing Suite')),

('Pro Tools Ultimate', 'software', 'Avid', 'Pro Tools Ultimate', 'Professional audio editing software', 'excellent', true, 25.00,
 (SELECT id FROM podcast_studios WHERE name = 'Studio C - Audio Editing Suite'));

-- Insert podcast services
INSERT INTO podcast_services (name, type, description, base_price, hourly_rate, is_active) VALUES
('Podcast Recording', 'recording', 'Professional podcast recording with engineer', 0.00, 150.00, true),
('Audio Editing', 'editing', 'Professional audio editing and post-production', 0.00, 100.00, true),
('Audio Mixing', 'mixing', 'Professional audio mixing and balancing', 0.00, 120.00, true),
('Audio Mastering', 'mastering', 'Final mastering for broadcast quality', 0.00, 80.00, true),
('Podcast Consultation', 'consultation', 'Expert consultation on podcast strategy and production', 0.00, 200.00, true),
('Equipment Rental', 'equipment_rental', 'Rental of professional podcast equipment', 0.00, 0.00, true),
('Full Production Package', 'full_production', 'Complete podcast production from recording to publishing', 500.00, 0.00, true);

-- Insert sample podcast bookings
INSERT INTO podcast_bookings (studio_id, client_name, client_email, client_phone, service_type, start_time, end_time, duration_hours, status, total_cost, deposit_paid, payment_status, project_description, special_requirements, equipment_requested, notes) VALUES
((SELECT id FROM podcast_studios WHERE name = 'Studio A - Professional Recording'), 
 'Tech Talk Podcast', 'contact@techtalk.com', '+1-555-0101', 'recording',
 '2024-02-15 10:00:00+00', '2024-02-15 12:00:00+00', 2.0, 'confirmed', 350.00, 175.00, 'partial',
 'Weekly tech news podcast recording', 'Need 4 microphones for panel discussion', 
 ARRAY['Shure SM7B Microphone', 'Audio-Technica ATH-M50x'], 'Panel of 4 tech experts'),

((SELECT id FROM podcast_studios WHERE name = 'Studio B - Podcast Production'), 
 'Business Insights', 'info@businessinsights.com', '+1-555-0102', 'full_production',
 '2024-02-16 14:00:00+00', '2024-02-16 16:00:00+00', 2.0, 'confirmed', 500.00, 500.00, 'paid',
 'Business interview podcast with video recording', 'Need video recording and live streaming setup',
 ARRAY['Sony A7 III Camera', 'Elgato Key Light', 'Yamaha MG10XU Mixer'], 'High-profile business executive interview'),

((SELECT id FROM podcast_studios WHERE name = 'Studio C - Audio Editing Suite'), 
 'Creative Stories', 'hello@creativestories.com', '+1-555-0103', 'editing',
 '2024-02-17 09:00:00+00', '2024-02-17 17:00:00+00', 8.0, 'confirmed', 800.00, 400.00, 'partial',
 'Audio editing for narrative podcast series', 'Need high-quality editing with sound effects',
 ARRAY['Pro Tools Ultimate', 'MacBook Pro M1'], '10-episode series editing'),

((SELECT id FROM podcast_studios WHERE name = 'Studio A - Professional Recording'), 
 'Health & Wellness', 'contact@healthwellness.com', '+1-555-0104', 'recording',
 '2024-02-18 11:00:00+00', '2024-02-18 13:00:00+00', 2.0, 'pending', 350.00, 0.00, 'pending',
 'Health and wellness podcast recording', 'Need quiet environment for meditation segments',
 ARRAY['Shure SM7B Microphone'], 'Includes guided meditation segments'),

((SELECT id FROM podcast_studios WHERE name = 'Studio B - Podcast Production'), 
 'Sports Analysis', 'team@sportsanalysis.com', '+1-555-0105', 'recording',
 '2024-02-19 15:00:00+00', '2024-02-19 17:00:00+00', 2.0, 'confirmed', 270.00, 135.00, 'partial',
 'Weekly sports analysis podcast', 'Need multiple microphones for sports panel',
 ARRAY['Rode PodMic', 'Yamaha MG10XU Mixer'], 'Panel of 3 sports analysts');

-- Insert equipment bookings
INSERT INTO podcast_equipment_bookings (booking_id, equipment_id, quantity, rental_duration_hours, rental_cost) VALUES
((SELECT id FROM podcast_bookings WHERE client_name = 'Tech Talk Podcast'), 
 (SELECT id FROM podcast_equipment WHERE name = 'Shure SM7B Microphone'), 4, 2.0, 200.00),

((SELECT id FROM podcast_bookings WHERE client_name = 'Tech Talk Podcast'), 
 (SELECT id FROM podcast_equipment WHERE name = 'Audio-Technica ATH-M50x'), 4, 2.0, 80.00),

((SELECT id FROM podcast_bookings WHERE client_name = 'Business Insights'), 
 (SELECT id FROM podcast_equipment WHERE name = 'Sony A7 III Camera'), 1, 2.0, 100.00),

((SELECT id FROM podcast_bookings WHERE client_name = 'Business Insights'), 
 (SELECT id FROM podcast_equipment WHERE name = 'Elgato Key Light'), 2, 2.0, 60.00),

((SELECT id FROM podcast_bookings WHERE client_name = 'Creative Stories'), 
 (SELECT id FROM podcast_equipment WHERE name = 'Pro Tools Ultimate'), 1, 8.0, 200.00),

((SELECT id FROM podcast_bookings WHERE client_name = 'Creative Stories'), 
 (SELECT id FROM podcast_equipment WHERE name = 'MacBook Pro M1'), 1, 8.0, 320.00);

-- Insert podcast projects
INSERT INTO podcast_projects (booking_id, project_name, client_name, project_type, status, start_date, due_date, estimated_hours, actual_hours, project_description, deliverables, progress_notes) VALUES
((SELECT id FROM podcast_bookings WHERE client_name = 'Tech Talk Podcast'), 
 'Tech Talk Weekly Series', 'Tech Talk Podcast', 'recording', 'in_progress', '2024-02-15', '2024-03-15', 20.0, 8.0,
 'Weekly tech news podcast series', ARRAY['Audio Recording', 'Basic Editing', 'Show Notes'], 'Recording episodes 1-4 completed'),

((SELECT id FROM podcast_bookings WHERE client_name = 'Business Insights'), 
 'Executive Interview Series', 'Business Insights', 'full_production', 'planning', '2024-02-16', '2024-04-16', 40.0, 0.0,
 'High-profile business executive interview series', ARRAY['Video Recording', 'Audio Editing', 'Video Editing', 'Marketing Materials'], 'Pre-production phase'),

((SELECT id FROM podcast_bookings WHERE client_name = 'Creative Stories'), 
 'Narrative Podcast Series', 'Creative Stories', 'editing', 'in_progress', '2024-02-17', '2024-03-17', 60.0, 24.0,
 '10-episode narrative podcast series with sound effects', ARRAY['Audio Editing', 'Sound Design', 'Music Integration', 'Final Mix'], 'Episodes 1-3 completed, working on episode 4');

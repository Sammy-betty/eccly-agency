-- Seed data for projects, tasks, and calendar events
-- First, create a default user profile if it doesn't exist
INSERT INTO user_profiles (id, email, full_name, role, created_at, updated_at)
VALUES ('00000000-0000-0000-0000-000000000001', 'admin@example.com', 'Admin User', 'admin', NOW(), NOW())
ON CONFLICT (id) DO NOTHING;

-- Insert projects (using correct tenant ID and user profile)
INSERT INTO projects (tenant_id, name, description, status, priority, start_date, end_date, budget, progress, created_by) VALUES
('00000000-0000-0000-0000-000000000001', 'Website Redesign', 'Complete redesign of company website with modern UI/UX', 'active', 'high', '2024-01-15', '2024-03-15', 25000.00, 65, '00000000-0000-0000-0000-000000000001'),
('00000000-0000-0000-0000-000000000001', 'Mobile App Development', 'iOS and Android app for customer portal', 'active', 'high', '2024-02-01', '2024-05-01', 50000.00, 30, '00000000-0000-0000-0000-000000000001'),
('00000000-0000-0000-0000-000000000001', 'Marketing Campaign Q1', 'Digital marketing campaign for Q1 2024', 'planning', 'medium', '2024-03-01', '2024-03-31', 15000.00, 0, '00000000-0000-0000-0000-000000000001'),
('00000000-0000-0000-0000-000000000001', 'Database Migration', 'Migrate legacy database to cloud infrastructure', 'on_hold', 'medium', '2024-01-01', '2024-02-28', 30000.00, 45, '00000000-0000-0000-0000-000000000001'),
('00000000-0000-0000-0000-000000000001', 'Customer Support Portal', 'Build self-service portal for customers', 'completed', 'low', '2023-11-01', '2023-12-31', 20000.00, 100, '00000000-0000-0000-0000-000000000001');

-- Insert project_tasks (simplified without foreign key references)
INSERT INTO project_tasks (tenant_id, project_id, title, description, status, priority, due_date, estimated_hours, actual_hours, created_by) VALUES
('00000000-0000-0000-0000-000000000001', (SELECT id FROM projects WHERE name = 'Website Redesign' LIMIT 1), 'Design Homepage Layout', 'Create wireframes and mockups for new homepage', 'completed', 'high', '2024-01-20', 8.0, 8.5, '00000000-0000-0000-0000-000000000001'),
('00000000-0000-0000-0000-000000000001', (SELECT id FROM projects WHERE name = 'Website Redesign' LIMIT 1), 'Implement Responsive Design', 'Code responsive CSS for all screen sizes', 'in_progress', 'high', '2024-02-05', 16.0, 10.0, '00000000-0000-0000-0000-000000000001'),
('00000000-0000-0000-0000-000000000001', (SELECT id FROM projects WHERE name = 'Website Redesign' LIMIT 1), 'Content Migration', 'Migrate existing content to new structure', 'todo', 'medium', '2024-02-15', 12.0, 0, '00000000-0000-0000-0000-000000000001'),
('00000000-0000-0000-0000-000000000001', (SELECT id FROM projects WHERE name = 'Mobile App Development' LIMIT 1), 'Setup Development Environment', 'Configure iOS and Android development environments', 'completed', 'medium', '2024-02-05', 4.0, 4.0, '00000000-0000-0000-0000-000000000001'),
('00000000-0000-0000-0000-000000000001', (SELECT id FROM projects WHERE name = 'Mobile App Development' LIMIT 1), 'Design App UI/UX', 'Create app wireframes and user flow diagrams', 'in_progress', 'high', '2024-02-20', 20.0, 12.0, '00000000-0000-0000-0000-000000000001'),
('00000000-0000-0000-0000-000000000001', (SELECT id FROM projects WHERE name = 'Mobile App Development' LIMIT 1), 'Implement User Authentication', 'Build login and registration functionality', 'todo', 'high', '2024-03-01', 16.0, 0, '00000000-0000-0000-0000-000000000001'),
('00000000-0000-0000-0000-000000000001', (SELECT id FROM projects WHERE name = 'Marketing Campaign Q1' LIMIT 1), 'Market Research', 'Analyze target audience and competitors', 'todo', 'medium', '2024-03-05', 8.0, 0, '00000000-0000-0000-0000-000000000001'),
('00000000-0000-0000-0000-000000000001', (SELECT id FROM projects WHERE name = 'Marketing Campaign Q1' LIMIT 1), 'Create Campaign Assets', 'Design banners, ads, and promotional materials', 'todo', 'medium', '2024-03-10', 12.0, 0, '00000000-0000-0000-0000-000000000001'),
('00000000-0000-0000-0000-000000000001', NULL, 'Update Documentation', 'Update project documentation and user guides', 'todo', 'low', '2024-02-28', 6.0, 0, '00000000-0000-0000-0000-000000000001'),
('00000000-0000-0000-0000-000000000001', NULL, 'Team Meeting Preparation', 'Prepare agenda and materials for weekly team meeting', 'todo', 'medium', '2024-02-12', 2.0, 0, '00000000-0000-0000-0000-000000000001');

-- Insert calendar events (simplified)
INSERT INTO calendar_events (tenant_id, title, description, start_time, end_time, all_day, event_type, location, created_by) VALUES
('00000000-0000-0000-0000-000000000001', 'Project Kickoff Meeting', 'Initial meeting to discuss project requirements and timeline', '2024-02-15 10:00:00+00', '2024-02-15 11:30:00+00', false, 'meeting', 'Conference Room A', '00000000-0000-0000-0000-000000000001'),
('00000000-0000-0000-0000-000000000001', 'Design Review Session', 'Review and approve homepage design mockups', '2024-02-20 14:00:00+00', '2024-02-20 16:00:00+00', false, 'meeting', 'Design Studio', '00000000-0000-0000-0000-000000000001'),
('00000000-0000-0000-0000-000000000001', 'Mobile App Demo', 'Demonstrate app prototype to stakeholders', '2024-02-25 15:00:00+00', '2024-02-25 16:30:00+00', false, 'meeting', 'Boardroom', '00000000-0000-0000-0000-000000000001'),
('00000000-0000-0000-0000-000000000001', 'Website Launch Deadline', 'Final deadline for website redesign completion', '2024-03-15 23:59:59+00', '2024-03-15 23:59:59+00', true, 'deadline', NULL, '00000000-0000-0000-0000-000000000001'),
('00000000-0000-0000-0000-000000000001', 'Weekly Team Standup', 'Regular weekly team synchronization meeting', '2024-02-12 09:00:00+00', '2024-02-12 09:30:00+00', false, 'meeting', 'Virtual', '00000000-0000-0000-0000-000000000001'),
('00000000-0000-0000-0000-000000000001', 'Marketing Strategy Session', 'Plan Q1 marketing campaign strategy', '2024-03-01 10:00:00+00', '2024-03-01 12:00:00+00', false, 'meeting', 'Marketing Office', '00000000-0000-0000-0000-000000000001'),
('00000000-0000-0000-0000-000000000001', 'Client Presentation', 'Present project progress to client', '2024-02-28 14:00:00+00', '2024-02-28 15:30:00+00', false, 'meeting', 'Client Office', '00000000-0000-0000-0000-000000000001'),
('00000000-0000-0000-0000-000000000001', 'Code Review Session', 'Review responsive design implementation', '2024-02-22 11:00:00+00', '2024-02-22 12:00:00+00', false, 'meeting', 'Development Room', '00000000-0000-0000-0000-000000000001');

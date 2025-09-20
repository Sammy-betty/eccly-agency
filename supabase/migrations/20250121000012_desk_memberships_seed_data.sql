-- Desk Memberships Seed Data
-- This migration inserts initial data for membership plans and desk memberships

-- First, ensure the default user profile exists
INSERT INTO user_profiles (id, email, full_name, role, created_at, updated_at)
VALUES ('00000000-0000-0000-0000-000000000001', 'admin@example.com', 'Admin User', 'admin', NOW(), NOW())
ON CONFLICT (id) DO NOTHING;

-- Insert membership plans
INSERT INTO membership_plans (tenant_id, name, type, description, features, pricing, max_capacity, is_active, requires_approval, created_by) VALUES
('00000000-0000-0000-0000-000000000001', 'Hot Desk', 'hot-desk', 'Flexible desk access in shared workspace', 
 ARRAY['Shared workspace access', 'WiFi included', 'Coffee/tea', 'Meeting room access'], 
 '{"daily": 29, "weekly": 89, "monthly": 299, "quarterly": 799, "annually": 2999}', 
 1, true, false, '00000000-0000-0000-0000-000000000001'),

('00000000-0000-0000-0000-000000000001', 'Dedicated Desk', 'dedicated-desk', 'Your own desk in shared office space', 
 ARRAY['Personal desk space', 'Storage locker', '24/7 access', 'Meeting room credits'], 
 '{"monthly": 499, "quarterly": 1399, "annually": 4999}', 
 1, true, false, '00000000-0000-0000-0000-000000000001'),

('00000000-0000-0000-0000-000000000001', 'Private Office', 'private-office', 'Fully private office space', 
 ARRAY['Private office', 'Door lock', 'Phone booth', 'Unlimited meeting rooms'], 
 '{"monthly": 899, "quarterly": 2399, "annually": 8999}', 
 1, true, true, '00000000-0000-0000-0000-000000000001'),

('00000000-0000-0000-0000-000000000001', 'Virtual Office', 'virtual-office', 'Business address and mail handling', 
 ARRAY['Business address', 'Mail handling', 'Phone answering', 'Meeting room access'], 
 '{"monthly": 99, "quarterly": 279, "annually": 999}', 
 1, true, false, '00000000-0000-0000-0000-000000000001');

-- Insert additional user profiles for members
INSERT INTO user_profiles (id, email, full_name, role, created_at, updated_at) VALUES
('00000000-0000-0000-0000-000000000002', 'sarah@company.com', 'Sarah Johnson', 'staff', NOW(), NOW()),
('00000000-0000-0000-0000-000000000003', 'alex@techstart.com', 'Alex Thompson', 'staff', NOW(), NOW()),
('00000000-0000-0000-0000-000000000004', 'emily@design.co', 'Emily Davis', 'staff', NOW(), NOW()),
('00000000-0000-0000-0000-000000000005', 'mike@consulting.net', 'Mike Wilson', 'staff', NOW(), NOW()),
('00000000-0000-0000-0000-000000000006', 'lisa@startup.io', 'Lisa Chen', 'staff', NOW(), NOW()),
('00000000-0000-0000-0000-000000000007', 'david@agency.com', 'David Kim', 'staff', NOW(), NOW())
ON CONFLICT (id) DO NOTHING;

-- Insert desk memberships
INSERT INTO desk_memberships (tenant_id, member_id, plan_id, status, start_date, end_date, billing_period, price, payment_status, assigned_location, check_in_count, last_check_in, notes, created_by) VALUES
('00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000002', 
 (SELECT id FROM membership_plans WHERE name = 'Hot Desk' LIMIT 1), 
 'active', '2024-01-01', '2024-01-31', 'monthly', 299.00, 'paid', 'Hot Desk Pool', 18, '2024-01-20 09:30:00', 'Regular user', '00000000-0000-0000-0000-000000000001'),

('00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000003', 
 (SELECT id FROM membership_plans WHERE name = 'Dedicated Desk' LIMIT 1), 
 'active', '2024-01-01', '2024-03-31', 'quarterly', 1399.00, 'paid', 'Desk 15A', 22, '2024-01-22 08:15:00', 'Long-term member', '00000000-0000-0000-0000-000000000001'),

('00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000004', 
 (SELECT id FROM membership_plans WHERE name = 'Private Office' LIMIT 1), 
 'active', '2024-01-15', '2024-02-14', 'monthly', 899.00, 'paid', 'Office 3B', 8, '2024-01-21 10:00:00', 'Design team lead', '00000000-0000-0000-0000-000000000001'),

('00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000005', 
 (SELECT id FROM membership_plans WHERE name = 'Hot Desk' LIMIT 1), 
 'pending', '2024-01-22', '2024-01-28', 'weekly', 89.00, 'pending', 'Pending Assignment', 0, NULL, 'New member', '00000000-0000-0000-0000-000000000001'),

('00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000006', 
 (SELECT id FROM membership_plans WHERE name = 'Dedicated Desk' LIMIT 1), 
 'active', '2024-01-01', '2024-12-31', 'annually', 4999.00, 'paid', 'Desk 8B', 15, '2024-01-19 14:30:00', 'Annual member', '00000000-0000-0000-0000-000000000001'),

('00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000007', 
 (SELECT id FROM membership_plans WHERE name = 'Virtual Office' LIMIT 1), 
 'active', '2024-01-01', '2024-12-31', 'annually', 999.00, 'paid', 'Virtual', 0, NULL, 'Remote member', '00000000-0000-0000-0000-000000000001');

-- Insert some check-in records
INSERT INTO membership_check_ins (membership_id, check_in_time, check_out_time, location, notes) VALUES
((SELECT id FROM desk_memberships WHERE member_id = '00000000-0000-0000-0000-000000000002' LIMIT 1), 
 '2024-01-20 09:30:00', '2024-01-20 17:30:00', 'Hot Desk Pool', 'Regular workday'),

((SELECT id FROM desk_memberships WHERE member_id = '00000000-0000-0000-0000-000000000003' LIMIT 1), 
 '2024-01-22 08:15:00', '2024-01-22 18:00:00', 'Desk 15A', 'Full day work'),

((SELECT id FROM desk_memberships WHERE member_id = '00000000-0000-0000-0000-000000000004' LIMIT 1), 
 '2024-01-21 10:00:00', '2024-01-21 16:30:00', 'Office 3B', 'Design session'),

((SELECT id FROM desk_memberships WHERE member_id = '00000000-0000-0000-0000-000000000006' LIMIT 1), 
 '2024-01-19 14:30:00', '2024-01-19 19:00:00', 'Desk 8B', 'Late afternoon work');

-- Insert payment records
INSERT INTO membership_payments (membership_id, amount, payment_date, due_date, status, payment_method, transaction_id, notes) VALUES
((SELECT id FROM desk_memberships WHERE member_id = '00000000-0000-0000-0000-000000000002' LIMIT 1), 
 299.00, '2024-01-01', '2024-01-01', 'paid', 'credit_card', 'txn_001', 'Monthly payment'),

((SELECT id FROM desk_memberships WHERE member_id = '00000000-0000-0000-0000-000000000003' LIMIT 1), 
 1399.00, '2024-01-01', '2024-01-01', 'paid', 'bank_transfer', 'txn_002', 'Quarterly payment'),

((SELECT id FROM desk_memberships WHERE member_id = '00000000-0000-0000-0000-000000000004' LIMIT 1), 
 899.00, '2024-01-15', '2024-01-15', 'paid', 'credit_card', 'txn_003', 'Monthly payment'),

((SELECT id FROM desk_memberships WHERE member_id = '00000000-0000-0000-0000-000000000005' LIMIT 1), 
 89.00, '2024-01-22', '2024-01-22', 'pending', 'credit_card', 'txn_004', 'Weekly payment - pending'),

((SELECT id FROM desk_memberships WHERE member_id = '00000000-0000-0000-0000-000000000006' LIMIT 1), 
 4999.00, '2024-01-01', '2024-01-01', 'paid', 'bank_transfer', 'txn_005', 'Annual payment'),

((SELECT id FROM desk_memberships WHERE member_id = '00000000-0000-0000-0000-000000000007' LIMIT 1), 
 999.00, '2024-01-01', '2024-01-01', 'paid', 'credit_card', 'txn_006', 'Annual virtual office payment');

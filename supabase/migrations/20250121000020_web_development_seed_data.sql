-- Insert web clients
INSERT INTO web_clients (company_name, contact_name, email, phone, website, industry, company_size, status, notes) VALUES
('TechStart Inc', 'Sarah Johnson', 'sarah@techstart.com', '+1-555-0201', 'www.techstart.com', 'Technology', '10-50', 'active', 'Fast-growing startup looking for modern web solutions'),
('RetailMax', 'Mike Chen', 'mike@retailmax.com', '+1-555-0202', 'www.retailmax.com', 'Retail', '100-500', 'active', 'E-commerce platform needs complete overhaul'),
('HealthCare Plus', 'Dr. Emily Rodriguez', 'emily@healthcareplus.com', '+1-555-0203', 'www.healthcareplus.com', 'Healthcare', '50-100', 'active', 'HIPAA-compliant patient portal development'),
('EduTech Solutions', 'David Kim', 'david@edutech.com', '+1-555-0204', 'www.edutech.com', 'Education', '20-50', 'completed', 'Learning management system completed successfully'),
('FinanceFlow', 'Lisa Thompson', 'lisa@financeflow.com', '+1-555-0205', 'www.financeflow.com', 'Finance', '100-500', 'prospect', 'Financial dashboard and reporting system needed'),
('Creative Agency', 'Alex Martinez', 'alex@creativeagency.com', '+1-555-0206', 'www.creativeagency.com', 'Marketing', '10-50', 'active', 'Portfolio website and client portal development');

-- Insert web technologies
INSERT INTO web_technologies (name, type, description, version, is_active, documentation_url) VALUES
('React', 'frontend', 'JavaScript library for building user interfaces', '18.2.0', true, 'https://reactjs.org/docs'),
('Next.js', 'framework', 'React framework for production', '13.4.0', true, 'https://nextjs.org/docs'),
('TypeScript', 'frontend', 'Typed superset of JavaScript', '5.0.0', true, 'https://www.typescriptlang.org/docs'),
('Node.js', 'backend', 'JavaScript runtime for server-side development', '18.17.0', true, 'https://nodejs.org/docs'),
('Express.js', 'framework', 'Web application framework for Node.js', '4.18.0', true, 'https://expressjs.com/'),
('PostgreSQL', 'database', 'Open source relational database', '15.0', true, 'https://www.postgresql.org/docs'),
('MongoDB', 'database', 'NoSQL document database', '6.0', true, 'https://docs.mongodb.com'),
('Supabase', 'service', 'Open source Firebase alternative', '1.0', true, 'https://supabase.com/docs'),
('Tailwind CSS', 'library', 'Utility-first CSS framework', '3.3.0', true, 'https://tailwindcss.com/docs'),
('Docker', 'tool', 'Containerization platform', '24.0', true, 'https://docs.docker.com'),
('AWS', 'service', 'Amazon Web Services cloud platform', 'Latest', true, 'https://docs.aws.amazon.com'),
('Stripe', 'service', 'Payment processing platform', 'Latest', true, 'https://stripe.com/docs');

-- Insert web projects
INSERT INTO web_projects (client_id, project_name, description, project_type, status, priority, start_date, due_date, estimated_hours, budget, technologies, features, requirements, deliverables) VALUES
((SELECT id FROM web_clients WHERE company_name = 'TechStart Inc'), 
 'SaaS Platform Development', 'Modern SaaS platform for project management with real-time collaboration', 'web_app', 'in_progress', 'high', '2024-01-15', '2024-06-15', 800.0, 50000.00,
 ARRAY['React', 'Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS'],
 ARRAY['User Authentication', 'Real-time Collaboration', 'Project Management', 'File Sharing', 'Analytics Dashboard'],
 'Modern, responsive design with real-time features and mobile support',
 ARRAY['Frontend Application', 'Backend API', 'Database Schema', 'Deployment Setup', 'Documentation']),

((SELECT id FROM web_clients WHERE company_name = 'RetailMax'), 
 'E-commerce Platform', 'Complete e-commerce solution with inventory management and payment processing', 'ecommerce', 'planning', 'high', '2024-03-01', '2024-08-01', 1200.0, 75000.00,
 ARRAY['Next.js', 'TypeScript', 'PostgreSQL', 'Stripe', 'AWS'],
 ARRAY['Product Catalog', 'Shopping Cart', 'Payment Processing', 'Inventory Management', 'Admin Dashboard', 'Order Tracking'],
 'Scalable e-commerce platform with mobile-first design and secure payments',
 ARRAY['E-commerce Website', 'Admin Panel', 'Payment Integration', 'Inventory System', 'Analytics Dashboard']),

((SELECT id FROM web_clients WHERE company_name = 'HealthCare Plus'), 
 'Patient Portal', 'HIPAA-compliant patient portal with appointment scheduling and medical records', 'web_app', 'in_progress', 'urgent', '2024-02-01', '2024-05-01', 600.0, 40000.00,
 ARRAY['React', 'Node.js', 'PostgreSQL', 'AWS'],
 ARRAY['Patient Registration', 'Appointment Scheduling', 'Medical Records', 'Secure Messaging', 'Prescription Management'],
 'HIPAA-compliant, secure, and user-friendly patient portal',
 ARRAY['Patient Portal', 'Admin Interface', 'Security Implementation', 'Compliance Documentation']),

((SELECT id FROM web_clients WHERE company_name = 'EduTech Solutions'), 
 'Learning Management System', 'Comprehensive LMS with course creation, student tracking, and assessments', 'web_app', 'completed', 'medium', '2023-09-01', '2024-01-15', 1000.0, 60000.00,
 ARRAY['React', 'Node.js', 'MongoDB', 'AWS'],
 ARRAY['Course Creation', 'Student Management', 'Assessment Tools', 'Progress Tracking', 'Video Streaming'],
 'Feature-rich LMS with mobile support and analytics',
 ARRAY['LMS Platform', 'Mobile App', 'Admin Dashboard', 'Analytics System', 'Documentation']),

((SELECT id FROM web_clients WHERE company_name = 'FinanceFlow'), 
 'Financial Dashboard', 'Real-time financial dashboard with reporting and analytics', 'web_app', 'planning', 'high', '2024-04-01', '2024-07-01', 500.0, 35000.00,
 ARRAY['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
 ARRAY['Real-time Data', 'Financial Reports', 'Data Visualization', 'Export Features', 'User Management'],
 'Secure financial dashboard with real-time data and comprehensive reporting',
 ARRAY['Dashboard Application', 'Reporting System', 'Data Integration', 'Security Implementation']),

((SELECT id FROM web_clients WHERE company_name = 'Creative Agency'), 
 'Portfolio Website', 'Modern portfolio website with client portal and project showcase', 'website', 'in_progress', 'medium', '2024-02-15', '2024-04-15', 200.0, 15000.00,
 ARRAY['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase'],
 ARRAY['Portfolio Showcase', 'Client Portal', 'Contact Forms', 'Blog System', 'SEO Optimization'],
 'Modern, responsive portfolio with client portal functionality',
 ARRAY['Portfolio Website', 'Client Portal', 'Content Management', 'SEO Implementation']);

-- Insert web tasks
INSERT INTO web_tasks (project_id, task_name, description, status, priority, assigned_to, estimated_hours, start_date, due_date, tags, progress_notes) VALUES
((SELECT id FROM web_projects WHERE project_name = 'SaaS Platform Development'), 
 'User Authentication Setup', 'Implement user registration, login, and authentication system', 'completed', 'high', 'John Developer', 40.0, '2024-01-15', '2024-01-25', ARRAY['authentication', 'security'], 'Completed with Supabase Auth integration'),

((SELECT id FROM web_projects WHERE project_name = 'SaaS Platform Development'), 
 'Database Schema Design', 'Design and implement database schema for project management', 'completed', 'high', 'Jane Designer', 32.0, '2024-01-20', '2024-01-30', ARRAY['database', 'schema'], 'PostgreSQL schema with RLS policies implemented'),

((SELECT id FROM web_projects WHERE project_name = 'SaaS Platform Development'), 
 'Project Management UI', 'Build project management interface with drag-and-drop functionality', 'in_progress', 'high', 'John Developer', 80.0, '2024-02-01', '2024-02-28', ARRAY['frontend', 'ui'], 'Kanban board and project views in progress'),

((SELECT id FROM web_projects WHERE project_name = 'SaaS Platform Development'), 
 'Real-time Collaboration', 'Implement real-time features for team collaboration', 'todo', 'high', 'Mike Engineer', 60.0, '2024-03-01', '2024-03-20', ARRAY['realtime', 'websockets'], 'Planning WebSocket implementation'),

((SELECT id FROM web_projects WHERE project_name = 'E-commerce Platform'), 
 'Product Catalog Design', 'Design and implement product catalog with search and filtering', 'todo', 'high', 'Sarah Frontend', 100.0, '2024-03-01', '2024-03-25', ARRAY['frontend', 'catalog'], 'Starting design phase'),

((SELECT id FROM web_projects WHERE project_name = 'E-commerce Platform'), 
 'Payment Integration', 'Integrate Stripe payment processing system', 'todo', 'high', 'Alex Backend', 40.0, '2024-04-01', '2024-04-15', ARRAY['payments', 'stripe'], 'Waiting for Stripe account setup'),

((SELECT id FROM web_projects WHERE project_name = 'Patient Portal'), 
 'HIPAA Compliance Setup', 'Implement HIPAA-compliant security measures and data encryption', 'in_progress', 'urgent', 'Security Team', 80.0, '2024-02-01', '2024-02-28', ARRAY['security', 'hipaa'], 'Encryption and audit logging in progress'),

((SELECT id FROM web_projects WHERE project_name = 'Patient Portal'), 
 'Appointment Scheduling', 'Build appointment scheduling system with calendar integration', 'todo', 'high', 'UI Team', 60.0, '2024-03-01', '2024-03-20', ARRAY['scheduling', 'calendar'], 'Calendar component design completed'),

((SELECT id FROM web_projects WHERE project_name = 'Portfolio Website'), 
 'Homepage Design', 'Design and implement modern homepage with hero section', 'completed', 'medium', 'Design Team', 24.0, '2024-02-15', '2024-02-20', ARRAY['design', 'homepage'], 'Modern design with animations completed'),

((SELECT id FROM web_projects WHERE project_name = 'Portfolio Website'), 
 'Client Portal Setup', 'Implement client portal with project access and communication', 'in_progress', 'medium', 'Full Stack Team', 40.0, '2024-02-25', '2024-03-10', ARRAY['portal', 'client'], 'Authentication and basic portal structure done');

-- Insert web deliverables
INSERT INTO web_deliverables (project_id, deliverable_name, description, type, status, due_date, version, notes) VALUES
((SELECT id FROM web_projects WHERE project_name = 'SaaS Platform Development'), 
 'Authentication System', 'Complete user authentication and authorization system', 'code', 'completed', '2024-01-25', '1.0', 'Supabase Auth integration with role-based access'),

((SELECT id FROM web_projects WHERE project_name = 'SaaS Platform Development'), 
 'Database Schema', 'Complete database schema with relationships and constraints', 'documentation', 'completed', '2024-01-30', '1.0', 'PostgreSQL schema with RLS policies'),

((SELECT id FROM web_projects WHERE project_name = 'SaaS Platform Development'), 
 'Project Management UI', 'User interface for project management features', 'design', 'in_progress', '2024-02-28', '0.7', 'Kanban board and project views in development'),

((SELECT id FROM web_projects WHERE project_name = 'E-commerce Platform'), 
 'Technical Specification', 'Detailed technical specification document', 'documentation', 'completed', '2024-02-15', '1.0', 'Complete technical requirements and architecture'),

((SELECT id FROM web_projects WHERE project_name = 'E-commerce Platform'), 
 'UI/UX Design Mockups', 'Complete design mockups for all pages', 'design', 'in_progress', '2024-03-01', '0.8', 'Homepage and product pages completed'),

((SELECT id FROM web_projects WHERE project_name = 'Patient Portal'), 
 'Security Audit Report', 'HIPAA compliance and security audit report', 'documentation', 'in_progress', '2024-02-28', '0.6', 'Initial security assessment completed'),

((SELECT id FROM web_projects WHERE project_name = 'Portfolio Website'), 
 'Homepage Implementation', 'Fully functional homepage with animations', 'code', 'completed', '2024-02-20', '1.0', 'Responsive design with smooth animations'),

((SELECT id FROM web_projects WHERE project_name = 'Portfolio Website'), 
 'Client Portal MVP', 'Minimum viable product for client portal', 'code', 'in_progress', '2024-03-10', '0.5', 'Basic authentication and project access implemented');

-- Insert web time entries
INSERT INTO web_time_entries (project_id, task_id, description, hours_worked, date_worked, hourly_rate, total_cost) VALUES
((SELECT id FROM web_projects WHERE project_name = 'SaaS Platform Development'), 
 (SELECT id FROM web_tasks WHERE task_name = 'User Authentication Setup'), 
 'Implemented Supabase authentication with email/password and social login', 8.0, '2024-01-16', 100.00, 800.00),

((SELECT id FROM web_projects WHERE project_name = 'SaaS Platform Development'), 
 (SELECT id FROM web_tasks WHERE task_name = 'User Authentication Setup'), 
 'Added role-based access control and user management', 6.0, '2024-01-17', 100.00, 600.00),

((SELECT id FROM web_projects WHERE project_name = 'SaaS Platform Development'), 
 (SELECT id FROM web_tasks WHERE task_name = 'Database Schema Design'), 
 'Designed database schema for projects, tasks, and users', 8.0, '2024-01-22', 120.00, 960.00),

((SELECT id FROM web_projects WHERE project_name = 'SaaS Platform Development'), 
 (SELECT id FROM web_tasks WHERE task_name = 'Database Schema Design'), 
 'Implemented RLS policies and database constraints', 6.0, '2024-01-23', 120.00, 720.00),

((SELECT id FROM web_projects WHERE project_name = 'SaaS Platform Development'), 
 (SELECT id FROM web_tasks WHERE task_name = 'Project Management UI'), 
 'Built project dashboard with project listing and creation', 10.0, '2024-02-05', 100.00, 1000.00),

((SELECT id FROM web_projects WHERE project_name = 'Patient Portal'), 
 (SELECT id FROM web_tasks WHERE task_name = 'HIPAA Compliance Setup'), 
 'Implemented data encryption and secure data handling', 12.0, '2024-02-10', 150.00, 1800.00),

((SELECT id FROM web_projects WHERE project_name = 'Patient Portal'), 
 (SELECT id FROM web_tasks WHERE task_name = 'HIPAA Compliance Setup'), 
 'Set up audit logging and access controls', 8.0, '2024-02-12', 150.00, 1200.00),

((SELECT id FROM web_projects WHERE project_name = 'Portfolio Website'), 
 (SELECT id FROM web_tasks WHERE task_name = 'Homepage Design'), 
 'Designed and implemented homepage with animations', 8.0, '2024-02-16', 80.00, 640.00),

((SELECT id FROM web_projects WHERE project_name = 'Portfolio Website'), 
 (SELECT id FROM web_tasks WHERE task_name = 'Client Portal Setup'), 
 'Set up basic client portal structure and authentication', 6.0, '2024-02-26', 100.00, 600.00);

-- Insert web invoices
INSERT INTO web_invoices (project_id, invoice_number, issue_date, due_date, amount, tax_amount, total_amount, status, notes) VALUES
((SELECT id FROM web_projects WHERE project_name = 'SaaS Platform Development'), 
 'INV-2024-001', '2024-01-31', '2024-02-15', 5000.00, 500.00, 5500.00, 'paid', 'Q1 2024 milestone payment'),

((SELECT id FROM web_projects WHERE project_name = 'Patient Portal'), 
 'INV-2024-002', '2024-02-15', '2024-03-01', 3000.00, 300.00, 3300.00, 'sent', 'Security implementation milestone'),

((SELECT id FROM web_projects WHERE project_name = 'Portfolio Website'), 
 'INV-2024-003', '2024-02-20', '2024-03-05', 1500.00, 150.00, 1650.00, 'paid', 'Homepage completion payment'),

((SELECT id FROM web_projects WHERE project_name = 'EduTech Solutions'), 
 (SELECT id FROM web_projects WHERE project_name = 'Learning Management System'), 
 'INV-2023-045', '2024-01-15', '2024-01-30', 15000.00, 1500.00, 16500.00, 'paid', 'Final project completion payment');

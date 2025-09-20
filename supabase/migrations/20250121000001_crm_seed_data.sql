-- Seed data for CRM system
-- This migration populates the database with realistic sample data

-- Insert a default tenant
INSERT INTO public.tenants (id, name, slug, domain, subscription_status, subscription_plan) VALUES
(
  '00000000-0000-0000-0000-000000000001',
  'AgencyEccly CRM',
  'agencyeccly-crm',
  'localhost:3005',
  'active',
  'pro'
);

-- Insert a default user profile
INSERT INTO public.user_profiles (id, email, full_name, role) VALUES
(
  '00000000-0000-0000-0000-000000000002',
  'admin@agencyeccly.com',
  'Admin User',
  'owner'
);

-- Insert tenant member
INSERT INTO public.tenant_members (tenant_id, user_id, role, status) VALUES
(
  '00000000-0000-0000-0000-000000000001',
  '00000000-0000-0000-0000-000000000002',
  'owner',
  'active'
);

-- Insert sample companies
INSERT INTO public.companies (tenant_id, name, website, industry, size, description, phone, email, address_line1, city, state, postal_code, country) VALUES
(
  '00000000-0000-0000-0000-000000000001',
  'TechCorp Solutions',
  'https://techcorp.com',
  'Technology',
  '50-200',
  'Leading provider of enterprise software solutions',
  '+1-555-0123',
  'info@techcorp.com',
  '123 Tech Street',
  'San Francisco',
  'CA',
  '94105',
  'USA'
),
(
  '00000000-0000-0000-0000-000000000001',
  'Global Manufacturing Inc',
  'https://globalmfg.com',
  'Manufacturing',
  '500+',
  'International manufacturing company specializing in automotive parts',
  '+1-555-0456',
  'contact@globalmfg.com',
  '456 Industrial Blvd',
  'Detroit',
  'MI',
  '48201',
  'USA'
),
(
  '00000000-0000-0000-0000-000000000001',
  'StartupXYZ',
  'https://startupxyz.com',
  'Technology',
  '10-50',
  'Innovative startup developing AI-powered applications',
  '+1-555-0789',
  'hello@startupxyz.com',
  '789 Innovation Drive',
  'Austin',
  'TX',
  '73301',
  'USA'
),
(
  '00000000-0000-0000-0000-000000000001',
  'RetailCorp',
  'https://retailcorp.com',
  'Retail',
  '200-500',
  'National retail chain with focus on customer experience',
  '+1-555-0321',
  'support@retailcorp.com',
  '321 Commerce Way',
  'New York',
  'NY',
  '10001',
  'USA'
),
(
  '00000000-0000-0000-0000-000000000001',
  'Healthcare Partners',
  'https://healthcarepartners.com',
  'Healthcare',
  '100-200',
  'Regional healthcare provider with multiple facilities',
  '+1-555-0654',
  'info@healthcarepartners.com',
  '654 Medical Center',
  'Boston',
  'MA',
  '02101',
  'USA'
);

-- Insert sample contacts
INSERT INTO public.contacts (tenant_id, company_id, first_name, last_name, email, phone, job_title, department, notes) VALUES
(
  '00000000-0000-0000-0000-000000000001',
  (SELECT id FROM public.companies WHERE name = 'TechCorp Solutions'),
  'John',
  'Smith',
  'john.smith@techcorp.com',
  '+1-555-0124',
  'CTO',
  'Technology',
  'Decision maker for all technology purchases. Very interested in our solutions.'
),
(
  '00000000-0000-0000-0000-000000000001',
  (SELECT id FROM public.companies WHERE name = 'TechCorp Solutions'),
  'Sarah',
  'Johnson',
  'sarah.johnson@techcorp.com',
  '+1-555-0125',
  'VP of Sales',
  'Sales',
  'Key stakeholder in the sales process. Very responsive to emails.'
),
(
  '00000000-0000-0000-0000-000000000001',
  (SELECT id FROM public.companies WHERE name = 'Global Manufacturing Inc'),
  'Mike',
  'Wilson',
  'mike.wilson@globalmfg.com',
  '+1-555-0457',
  'Operations Director',
  'Operations',
  'Looking to modernize their manufacturing processes. Budget approved for Q2.'
),
(
  '00000000-0000-0000-0000-000000000001',
  (SELECT id FROM public.companies WHERE name = 'StartupXYZ'),
  'Emily',
  'Davis',
  'emily@startupxyz.com',
  '+1-555-0790',
  'Founder & CEO',
  'Executive',
  'Very interested in our AI solutions. Fast decision maker, but budget conscious.'
),
(
  '00000000-0000-0000-0000-000000000001',
  (SELECT id FROM public.companies WHERE name = 'RetailCorp'),
  'David',
  'Brown',
  'david.brown@retailcorp.com',
  '+1-555-0322',
  'IT Director',
  'Information Technology',
  'Responsible for all IT infrastructure decisions. Very technical background.'
),
(
  '00000000-0000-0000-0000-000000000001',
  (SELECT id FROM public.companies WHERE name = 'Healthcare Partners'),
  'Lisa',
  'Garcia',
  'lisa.garcia@healthcarepartners.com',
  '+1-555-0655',
  'Chief Information Officer',
  'IT',
  'Focus on compliance and security. Very thorough in evaluation process.'
);

-- Insert sample products
INSERT INTO public.products (tenant_id, name, description, category, price, cost, is_active) VALUES
(
  '00000000-0000-0000-0000-000000000001',
  'Enterprise CRM Suite',
  'Complete customer relationship management solution with advanced analytics',
  'Software',
  50000.00,
  15000.00,
  true
),
(
  '00000000-0000-0000-0000-000000000001',
  'Marketing Automation Platform',
  'AI-powered marketing automation with lead scoring and campaign management',
  'Software',
  25000.00,
  8000.00,
  true
),
(
  '00000000-0000-0000-0000-000000000001',
  'Business Intelligence Dashboard',
  'Real-time analytics and reporting dashboard for business insights',
  'Software',
  15000.00,
  5000.00,
  true
),
(
  '00000000-0000-0000-0000-000000000001',
  'Custom Development Services',
  'Tailored software development and integration services',
  'Services',
  150.00,
  75.00,
  true
),
(
  '00000000-0000-0000-0000-000000000001',
  'Training and Support Package',
  'Comprehensive training and ongoing support for all products',
  'Services',
  5000.00,
  2000.00,
  true
);

-- Insert sample deals
INSERT INTO public.deals (tenant_id, title, description, company_id, contact_id, owner_id, stage, status, value, probability, expected_close_date, lead_source, priority, notes) VALUES
(
  '00000000-0000-0000-0000-000000000001',
  'Enterprise CRM Implementation',
  'Full implementation of our Enterprise CRM Suite for TechCorp Solutions',
  (SELECT id FROM public.companies WHERE name = 'TechCorp Solutions'),
  (SELECT id FROM public.contacts WHERE email = 'john.smith@techcorp.com'),
  '00000000-0000-0000-0000-000000000002',
  'negotiation',
  'active',
  50000.00,
  85,
  '2024-03-15',
  'referral',
  'high',
  'Very interested prospect. Budget approved, just working on final terms.'
),
(
  '00000000-0000-0000-0000-000000000001',
  'Manufacturing Process Optimization',
  'Custom solution for Global Manufacturing to optimize their production processes',
  (SELECT id FROM public.companies WHERE name = 'Global Manufacturing Inc'),
  (SELECT id FROM public.contacts WHERE email = 'mike.wilson@globalmfg.com'),
  '00000000-0000-0000-0000-000000000002',
  'proposal',
  'active',
  75000.00,
  70,
  '2024-04-30',
  'cold_call',
  'high',
  'Large opportunity with significant potential. Multiple stakeholders involved.'
),
(
  '00000000-0000-0000-0000-000000000001',
  'AI-Powered Marketing Platform',
  'Marketing automation solution for StartupXYZ to scale their growth',
  (SELECT id FROM public.companies WHERE name = 'StartupXYZ'),
  (SELECT id FROM public.contacts WHERE email = 'emily@startupxyz.com'),
  '00000000-0000-0000-0000-000000000002',
  'qualified',
  'active',
  25000.00,
  60,
  '2024-02-28',
  'website',
  'medium',
  'Startup with limited budget but high growth potential. Need to demonstrate ROI.'
),
(
  '00000000-0000-0000-0000-000000000001',
  'Retail Analytics Dashboard',
  'Business intelligence solution for RetailCorp to improve decision making',
  (SELECT id FROM public.companies WHERE name = 'RetailCorp'),
  (SELECT id FROM public.contacts WHERE email = 'david.brown@retailcorp.com'),
  '00000000-0000-0000-0000-000000000002',
  'closed_won',
  'won',
  30000.00,
  100,
  '2024-01-15',
  'email_campaign',
  'medium',
  'Successfully closed! Implementation scheduled for next month.'
),
(
  '00000000-0000-0000-0000-000000000001',
  'Healthcare Compliance System',
  'Secure and compliant solution for Healthcare Partners patient data management',
  (SELECT id FROM public.companies WHERE name = 'Healthcare Partners'),
  (SELECT id FROM public.contacts WHERE email = 'lisa.garcia@healthcarepartners.com'),
  '00000000-0000-0000-0000-000000000002',
  'lead',
  'active',
  100000.00,
  30,
  '2024-06-30',
  'trade_show',
  'urgent',
  'High-value opportunity but long sales cycle. Compliance requirements are complex.'
),
(
  '00000000-0000-0000-0000-000000000001',
  'Website Redesign Project',
  'Complete website redesign and development for TechCorp Solutions',
  (SELECT id FROM public.companies WHERE name = 'TechCorp Solutions'),
  (SELECT id FROM public.contacts WHERE email = 'sarah.johnson@techcorp.com'),
  '00000000-0000-0000-0000-000000000002',
  'closed_lost',
  'lost',
  20000.00,
  0,
  '2024-01-10',
  'referral',
  'low',
  'Lost to competitor. They offered a lower price but less functionality.'
);

-- Insert sample deal products
INSERT INTO public.deal_products (deal_id, product_id, quantity, unit_price, discount_percent) VALUES
(
  (SELECT id FROM public.deals WHERE title = 'Enterprise CRM Implementation'),
  (SELECT id FROM public.products WHERE name = 'Enterprise CRM Suite'),
  1,
  50000.00,
  0
),
(
  (SELECT id FROM public.deals WHERE title = 'Enterprise CRM Implementation'),
  (SELECT id FROM public.products WHERE name = 'Training and Support Package'),
  1,
  5000.00,
  10
),
(
  (SELECT id FROM public.deals WHERE title = 'Manufacturing Process Optimization'),
  (SELECT id FROM public.products WHERE name = 'Custom Development Services'),
  500,
  150.00,
  0
),
(
  (SELECT id FROM public.deals WHERE title = 'AI-Powered Marketing Platform'),
  (SELECT id FROM public.products WHERE name = 'Marketing Automation Platform'),
  1,
  25000.00,
  0
),
(
  (SELECT id FROM public.deals WHERE title = 'Retail Analytics Dashboard'),
  (SELECT id FROM public.products WHERE name = 'Business Intelligence Dashboard'),
  1,
  15000.00,
  0
),
(
  (SELECT id FROM public.deals WHERE title = 'Retail Analytics Dashboard'),
  (SELECT id FROM public.products WHERE name = 'Training and Support Package'),
  1,
  5000.00,
  0
),
(
  (SELECT id FROM public.deals WHERE title = 'Retail Analytics Dashboard'),
  (SELECT id FROM public.products WHERE name = 'Custom Development Services'),
  100,
  150.00,
  0
);

-- Insert sample deal activities
INSERT INTO public.deal_activities (tenant_id, deal_id, user_id, type, subject, description, activity_date) VALUES
(
  '00000000-0000-0000-0000-000000000001',
  (SELECT id FROM public.deals WHERE title = 'Enterprise CRM Implementation'),
  '00000000-0000-0000-0000-000000000002',
  'call',
  'Initial Discovery Call',
  'Had a great initial call with John Smith. He is very interested in our CRM solution and has budget approved for Q1.',
  '2024-01-15 10:00:00'
),
(
  '00000000-0000-0000-0000-000000000001',
  (SELECT id FROM public.deals WHERE title = 'Enterprise CRM Implementation'),
  '00000000-0000-0000-0000-000000000002',
  'meeting',
  'Product Demo',
  'Conducted comprehensive product demo for the entire team. Very positive feedback. They want to move to proposal stage.',
  '2024-01-20 14:00:00'
),
(
  '00000000-0000-0000-0000-000000000001',
  (SELECT id FROM public.deals WHERE title = 'Enterprise CRM Implementation'),
  '00000000-0000-0000-0000-000000000002',
  'email',
  'Proposal Sent',
  'Sent detailed proposal with pricing and implementation timeline. Waiting for their response.',
  '2024-01-25 09:00:00'
),
(
  '00000000-0000-0000-0000-000000000001',
  (SELECT id FROM public.deals WHERE title = 'Manufacturing Process Optimization'),
  '00000000-0000-0000-0000-000000000002',
  'call',
  'Cold Call Follow-up',
  'Made initial cold call to Mike Wilson. He was receptive and agreed to a discovery meeting next week.',
  '2024-01-10 11:00:00'
),
(
  '00000000-0000-0000-0000-000000000001',
  (SELECT id FROM public.deals WHERE title = 'AI-Powered Marketing Platform'),
  '00000000-0000-0000-0000-000000000002',
  'note',
  'Lead Qualification',
  'Emily Davis filled out our website form. She is the CEO of a growing startup and very interested in marketing automation.',
  '2024-01-12 16:00:00'
),
(
  '00000000-0000-0000-0000-000000000001',
  (SELECT id FROM public.deals WHERE title = 'Retail Analytics Dashboard'),
  '00000000-0000-0000-0000-000000000002',
  'stage_change',
  'Deal Closed Won',
  'Successfully closed the deal! Contract signed and implementation scheduled for next month.',
  '2024-01-15 17:00:00'
);

-- Insert sample leads
INSERT INTO public.leads (tenant_id, first_name, last_name, email, phone, company, job_title, source, status, score, notes, assigned_to) VALUES
(
  '00000000-0000-0000-0000-000000000001',
  'Alex',
  'Thompson',
  'alex.thompson@newtech.com',
  '+1-555-0900',
  'NewTech Solutions',
  'VP of Engineering',
  'website',
  'new',
  75,
  'Downloaded our whitepaper on AI in business. Very engaged with our content.',
  (SELECT id FROM public.user_profiles LIMIT 1)
),
(
  '00000000-0000-0000-0000-000000000001',
  'Maria',
  'Rodriguez',
  'maria@innovatecorp.com',
  '+1-555-0901',
  'InnovateCorp',
  'Marketing Director',
  'social_media',
  'contacted',
  60,
  'Engaged with our LinkedIn posts about marketing automation. Requested a demo.',
  (SELECT id FROM public.user_profiles LIMIT 1)
),
(
  '00000000-0000-0000-0000-000000000001',
  'James',
  'Chen',
  'james.chen@datatech.com',
  '+1-555-0902',
  'DataTech Analytics',
  'CTO',
  'referral',
  'qualified',
  85,
  'Referred by existing customer. Very interested in our BI solutions. Budget confirmed.',
  (SELECT id FROM public.user_profiles LIMIT 1)
),
(
  '00000000-0000-0000-0000-000000000001',
  'Rachel',
  'Williams',
  'rachel@growthco.com',
  '+1-555-0903',
  'GrowthCo',
  'Founder',
  'email_campaign',
  'converted',
  90,
  'Converted from lead to opportunity. Very high potential deal.',
  (SELECT id FROM public.user_profiles LIMIT 1)
);

-- Insert sample tasks
INSERT INTO public.tasks (tenant_id, deal_id, contact_id, assigned_to, title, description, due_date, priority, status) VALUES
(
  '00000000-0000-0000-0000-000000000001',
  (SELECT id FROM public.deals WHERE title = 'Enterprise CRM Implementation'),
  (SELECT id FROM public.contacts WHERE email = 'john.smith@techcorp.com'),
  '00000000-0000-0000-0000-000000000002',
  'Follow up on proposal',
  'Call John Smith to discuss the proposal and answer any questions',
  '2024-01-30 10:00:00',
  'high',
  'pending'
),
(
  '00000000-0000-0000-0000-000000000001',
  (SELECT id FROM public.deals WHERE title = 'Manufacturing Process Optimization'),
  (SELECT id FROM public.contacts WHERE email = 'mike.wilson@globalmfg.com'),
  '00000000-0000-0000-0000-000000000002',
  'Schedule discovery meeting',
  'Set up a discovery meeting with Mike Wilson to understand their requirements',
  '2024-02-05 14:00:00',
  'medium',
  'pending'
),
(
  '00000000-0000-0000-0000-000000000001',
  (SELECT id FROM public.deals WHERE title = 'AI-Powered Marketing Platform'),
  (SELECT id FROM public.contacts WHERE email = 'emily@startupxyz.com'),
  '00000000-0000-0000-0000-000000000002',
  'Prepare ROI analysis',
  'Create detailed ROI analysis for Emily Davis to show value of our solution',
  '2024-02-10 16:00:00',
  'medium',
  'pending'
),
(
  '00000000-0000-0000-0000-000000000001',
  NULL,
  (SELECT id FROM public.contacts WHERE email = 'alex.thompson@newtech.com'),
  '00000000-0000-0000-0000-000000000002',
  'Initial qualification call',
  'Call Alex Thompson to qualify the lead and understand their needs',
  '2024-01-28 11:00:00',
  'high',
  'completed'
);

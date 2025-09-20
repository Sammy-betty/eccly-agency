-- Seed campaigns data
INSERT INTO public.campaigns (
  id,
  tenant_id,
  name,
  description,
  type,
  status,
  priority,
  start_date,
  end_date,
  budget,
  spent,
  target_audience,
  goals,
  success_metrics,
  assigned_to,
  created_by
) VALUES 
(
  '550e8400-e29b-41d4-a716-446655440001',
  '00000000-0000-0000-0000-000000000001',
  'Q1 Product Launch Campaign',
  'Comprehensive marketing campaign to launch our new AI-powered CRM features. Multi-channel approach targeting enterprise customers.',
  'multi_channel',
  'active',
  'high',
  '2024-01-01',
  '2024-03-31',
  15000.00,
  8500.00,
  'Enterprise customers, C-level executives, IT decision makers',
  'Generate 500 qualified leads, achieve 5% conversion rate, increase brand awareness',
  'Lead generation, conversion rate, cost per acquisition, brand awareness metrics',
  '00000000-0000-0000-0000-000000000002',
  '00000000-0000-0000-0000-000000000002'
),
(
  '550e8400-e29b-41d4-a716-446655440002',
  '00000000-0000-0000-0000-000000000001',
  'Summer Sale Email Campaign',
  'Email marketing campaign promoting summer discounts and special offers to existing customers.',
  'email_marketing',
  'paused',
  'medium',
  '2024-01-15',
  '2024-02-28',
  8000.00,
  6200.00,
  'Existing customers, newsletter subscribers',
  'Increase sales by 25%, boost customer retention, promote new features',
  'Email open rate, click-through rate, conversion rate, revenue generated',
  '00000000-0000-0000-0000-000000000002',
  '00000000-0000-0000-0000-000000000002'
),
(
  '550e8400-e29b-41d4-a716-446655440003',
  '00000000-0000-0000-0000-000000000001',
  'Webinar Series: Digital Transformation',
  'Educational webinar series targeting business leaders interested in digital transformation solutions.',
  'webinar',
  'completed',
  'high',
  '2023-12-01',
  '2023-12-31',
  12000.00,
  11800.00,
  'Business leaders, CTOs, digital transformation professionals',
  'Establish thought leadership, generate qualified leads, educate market',
  'Registration rate, attendance rate, lead quality, follow-up conversions',
  '00000000-0000-0000-0000-000000000002',
  '00000000-0000-0000-0000-000000000002'
),
(
  '550e8400-e29b-41d4-a716-446655440004',
  '00000000-0000-0000-0000-000000000001',
  'Holiday Promotions Campaign',
  'Multi-channel holiday campaign with special promotions and limited-time offers.',
  'multi_channel',
  'draft',
  'medium',
  '2024-02-01',
  '2024-02-14',
  20000.00,
  0.00,
  'All customer segments, prospects, social media followers',
  'Boost holiday sales, increase customer engagement, promote seasonal products',
  'Sales volume, customer engagement, social media metrics, conversion rates',
  '00000000-0000-0000-0000-000000000002',
  '00000000-0000-0000-0000-000000000002'
),
(
  '550e8400-e29b-41d4-a716-446655440005',
  '00000000-0000-0000-0000-000000000001',
  'LinkedIn Lead Generation',
  'Targeted LinkedIn advertising campaign to generate B2B leads in the technology sector.',
  'social_media',
  'active',
  'high',
  '2024-01-10',
  '2024-04-10',
  10000.00,
  3200.00,
  'Technology professionals, IT managers, software developers',
  'Generate 200 qualified leads, increase LinkedIn engagement, build brand presence',
  'Lead generation, cost per lead, engagement rate, click-through rate',
  '00000000-0000-0000-0000-000000000002',
  '00000000-0000-0000-0000-000000000002'
),
(
  '550e8400-e29b-41d4-a716-446655440006',
  '00000000-0000-0000-0000-000000000001',
  'Content Marketing Blog Series',
  'Educational blog content series about CRM best practices and industry insights.',
  'content_marketing',
  'active',
  'medium',
  '2024-01-01',
  '2024-06-30',
  5000.00,
  1800.00,
  'Marketing professionals, business owners, CRM users',
  'Increase organic traffic, establish expertise, generate inbound leads',
  'Website traffic, organic search rankings, lead generation, engagement metrics',
  '00000000-0000-0000-0000-000000000002',
  '00000000-0000-0000-0000-000000000002'
);

-- Seed campaign metrics (sample data for performance tracking)
INSERT INTO public.campaign_metrics (
  campaign_id,
  date,
  contacts_count,
  sent_count,
  opened_count,
  clicked_count,
  converted_count,
  unsubscribed_count,
  revenue,
  cost
) VALUES 
-- Q1 Product Launch Campaign metrics
('550e8400-e29b-41d4-a716-446655440001', '2024-01-15', 2500, 7500, 3200, 850, 125, 25, 45000.00, 1200.00),
('550e8400-e29b-41d4-a716-446655440001', '2024-01-22', 2500, 7800, 3400, 920, 140, 30, 52000.00, 1300.00),
('550e8400-e29b-41d4-a716-446655440001', '2024-01-29', 2500, 8200, 3600, 980, 155, 35, 58000.00, 1400.00),

-- Summer Sale Email Campaign metrics
('550e8400-e29b-41d4-a716-446655440002', '2024-01-20', 1800, 5400, 2100, 420, 68, 15, 22000.00, 800.00),
('550e8400-e29b-41d4-a716-446655440002', '2024-01-27', 1800, 5600, 2200, 450, 72, 18, 24000.00, 850.00),

-- Webinar Series metrics
('550e8400-e29b-41d4-a716-446655440003', '2023-12-05', 3200, 9600, 4800, 1440, 280, 50, 85000.00, 2000.00),
('550e8400-e29b-41d4-a716-446655440003', '2023-12-12', 3200, 9800, 4900, 1470, 290, 55, 87000.00, 2100.00),
('550e8400-e29b-41d4-a716-446655440003', '2023-12-19', 3200, 10000, 5000, 1500, 300, 60, 90000.00, 2200.00),

-- LinkedIn Lead Generation metrics
('550e8400-e29b-41d4-a716-446655440005', '2024-01-15', 1200, 0, 0, 0, 45, 0, 15000.00, 800.00),
('550e8400-e29b-41d4-a716-446655440005', '2024-01-22', 1200, 0, 0, 0, 52, 0, 18000.00, 900.00),

-- Content Marketing metrics
('550e8400-e29b-41d4-a716-446655440006', '2024-01-15', 800, 0, 0, 0, 25, 0, 8000.00, 300.00),
('550e8400-e29b-41d4-a716-446655440006', '2024-01-22', 800, 0, 0, 0, 28, 0, 9500.00, 350.00);

-- Seed some campaign contacts (linking campaigns to existing contacts)
INSERT INTO public.campaign_contacts (campaign_id, contact_id) 
SELECT 
  '550e8400-e29b-41d4-a716-446655440001' as campaign_id,
  id as contact_id
FROM public.contacts 
WHERE tenant_id = '00000000-0000-0000-0000-000000000001'
LIMIT 10;

INSERT INTO public.campaign_contacts (campaign_id, contact_id) 
SELECT 
  '550e8400-e29b-41d4-a716-446655440002' as campaign_id,
  id as contact_id
FROM public.contacts 
WHERE tenant_id = '00000000-0000-0000-0000-000000000001'
LIMIT 5;

-- Seed campaign activities (sample interactions)
INSERT INTO public.campaign_activities (
  campaign_id,
  contact_id,
  activity_type,
  activity_data
) VALUES 
('550e8400-e29b-41d4-a716-446655440001', (SELECT id FROM public.contacts LIMIT 1), 'sent', '{"email_subject": "Introducing Our New AI-Powered CRM Features", "template": "product_launch_v1"}'),
('550e8400-e29b-41d4-a716-446655440001', (SELECT id FROM public.contacts LIMIT 1), 'opened', '{"opened_at": "2024-01-15T10:30:00Z", "device": "desktop"}'),
('550e8400-e29b-41d4-a716-446655440001', (SELECT id FROM public.contacts LIMIT 1), 'clicked', '{"link_url": "https://example.com/demo", "link_text": "Schedule Demo"}'),
('550e8400-e29b-41d4-a716-446655440002', (SELECT id FROM public.contacts OFFSET 1 LIMIT 1), 'sent', '{"email_subject": "Summer Sale - 25% Off All Plans", "template": "summer_sale_v1"}'),
('550e8400-e29b-41d4-a716-446655440002', (SELECT id FROM public.contacts OFFSET 1 LIMIT 1), 'opened', '{"opened_at": "2024-01-20T14:15:00Z", "device": "mobile"}');

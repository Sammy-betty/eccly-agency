-- Seed automations data
INSERT INTO public.automations (
  id,
  tenant_id,
  name,
  description,
  type,
  status,
  trigger_type,
  trigger_conditions,
  steps,
  created_by,
  assigned_to
) VALUES 
(
  '660e8400-e29b-41d4-a716-446655440001',
  '00000000-0000-0000-0000-000000000001',
  'Welcome Email Series',
  'Send welcome emails to new contacts over 5 days with onboarding content and product information.',
  'email_sequence',
  'active',
  'contact_added',
  '{"conditions": [{"field": "contact_source", "operator": "equals", "value": "website"}]}',
  '[
    {
      "step": 1,
      "type": "email",
      "delay": 0,
      "template": "welcome_email_1",
      "subject": "Welcome to Our Platform!",
      "content": "Thank you for joining us..."
    },
    {
      "step": 2,
      "type": "email",
      "delay": 1,
      "template": "welcome_email_2",
      "subject": "Getting Started Guide",
      "content": "Here is your getting started guide..."
    },
    {
      "step": 3,
      "type": "email",
      "delay": 3,
      "template": "welcome_email_3",
      "subject": "Product Features Overview",
      "content": "Discover our key features..."
    },
    {
      "step": 4,
      "type": "email",
      "delay": 5,
      "template": "welcome_email_4",
      "subject": "Success Tips & Best Practices",
      "content": "Tips to maximize your success..."
    },
    {
      "step": 5,
      "type": "email",
      "delay": 7,
      "template": "welcome_email_5",
      "subject": "Need Help? We are Here!",
      "content": "Our support team is ready to help..."
    }
  ]',
  '00000000-0000-0000-0000-000000000002',
  '00000000-0000-0000-0000-000000000002'
),
(
  '660e8400-e29b-41d4-a716-446655440002',
  '00000000-0000-0000-0000-000000000001',
  'Lead Nurturing Campaign',
  'Nurture high-scoring leads with personalized content and follow-up sequences.',
  'multi_channel',
  'active',
  'lead_score_threshold',
  '{"conditions": [{"field": "lead_score", "operator": "greater_than", "value": 70}]}',
  '[
    {
      "step": 1,
      "type": "email",
      "delay": 0,
      "template": "high_value_lead_email",
      "subject": "Exclusive Offer for High-Value Prospects",
      "content": "As a high-value prospect, we have a special offer..."
    },
    {
      "step": 2,
      "type": "task",
      "delay": 1,
      "action": "create_task",
      "task_type": "call",
      "description": "Call high-value lead within 24 hours"
    },
    {
      "step": 3,
      "type": "email",
      "delay": 2,
      "template": "case_study_email",
      "subject": "Success Story: How [Company] Increased Revenue by 300%",
      "content": "Read how similar companies achieved success..."
    },
    {
      "step": 4,
      "type": "email",
      "delay": 5,
      "template": "demo_invitation",
      "subject": "Schedule Your Personalized Demo",
      "content": "See how our solution can help your business..."
    },
    {
      "step": 5,
      "type": "task",
      "delay": 7,
      "action": "create_task",
      "task_type": "follow_up",
      "description": "Follow up on demo invitation"
    }
  ]',
  '00000000-0000-0000-0000-000000000002',
  '00000000-0000-0000-0000-000000000002'
),
(
  '660e8400-e29b-41d4-a716-446655440003',
  '00000000-0000-0000-0000-000000000001',
  'Follow-up Reminder',
  'Create follow-up tasks when deals move to proposal stage.',
  'task_creation',
  'paused',
  'deal_stage_changed',
  '{"conditions": [{"field": "deal_stage", "operator": "equals", "value": "proposal"}]}',
  '[
    {
      "step": 1,
      "type": "task",
      "delay": 0,
      "action": "create_task",
      "task_type": "follow_up",
      "description": "Follow up on proposal within 48 hours"
    },
    {
      "step": 2,
      "type": "notification",
      "delay": 0,
      "action": "notify_team",
      "message": "Deal moved to proposal stage - follow up required"
    },
    {
      "step": 3,
      "type": "email",
      "delay": 1,
      "template": "proposal_follow_up",
      "subject": "Proposal Follow-up",
      "content": "Following up on the proposal we sent..."
    }
  ]',
  '00000000-0000-0000-0000-000000000002',
  '00000000-0000-0000-0000-000000000002'
),
(
  '660e8400-e29b-41d4-a716-446655440004',
  '00000000-0000-0000-0000-000000000001',
  'Abandoned Cart Recovery',
  'Re-engage prospects who have not responded to quotes within 3 days.',
  'email_sequence',
  'draft',
  'quote_not_responded',
  '{"conditions": [{"field": "quote_status", "operator": "equals", "value": "sent"}, {"field": "days_since_quote", "operator": "greater_than", "value": 3}]}',
  '[
    {
      "step": 1,
      "type": "email",
      "delay": 0,
      "template": "quote_reminder_1",
      "subject": "Your Quote is Ready - Do not Miss Out!",
      "content": "We sent you a quote 3 days ago..."
    },
    {
      "step": 2,
      "type": "email",
      "delay": 2,
      "template": "quote_reminder_2",
      "subject": "Limited Time Offer - Quote Expires Soon",
      "content": "Your quote includes a special discount..."
    },
    {
      "step": 3,
      "type": "email",
      "delay": 5,
      "template": "quote_reminder_3",
      "subject": "Final Reminder - Quote Expires Tomorrow",
      "content": "This is your final reminder about the quote..."
    },
    {
      "step": 4,
      "type": "task",
      "delay": 7,
      "action": "create_task",
      "task_type": "call",
      "description": "Call prospect about expired quote"
    }
  ]',
  '00000000-0000-0000-0000-000000000002',
  '00000000-0000-0000-0000-000000000002'
),
(
  '660e8400-e29b-41d4-a716-446655440005',
  '00000000-0000-0000-0000-000000000001',
  'Lead Scoring Automation',
  'Automatically update lead scores based on engagement and behavior.',
  'lead_scoring',
  'active',
  'email_opened',
  '{"conditions": [{"field": "email_type", "operator": "equals", "value": "marketing"}]}',
  '[
    {
      "step": 1,
      "type": "lead_scoring",
      "delay": 0,
      "action": "update_score",
      "score_change": 5,
      "reason": "Email opened"
    },
    {
      "step": 2,
      "type": "conditional",
      "delay": 0,
      "condition": "score >= 80",
      "action": "trigger_automation",
      "automation_id": "660e8400-e29b-41d4-a716-446655440002"
    }
  ]',
  '00000000-0000-0000-0000-000000000002',
  '00000000-0000-0000-0000-000000000002'
),
(
  '660e8400-e29b-41d4-a716-446655440006',
  '00000000-0000-0000-0000-000000000001',
  'Customer Onboarding Sequence',
  'Comprehensive onboarding sequence for new customers.',
  'email_sequence',
  'active',
  'deal_stage_changed',
  '{"conditions": [{"field": "deal_stage", "operator": "equals", "value": "closed_won"}]}',
  '[
    {
      "step": 1,
      "type": "email",
      "delay": 0,
      "template": "welcome_customer",
      "subject": "Welcome to the Family!",
      "content": "Congratulations on becoming our customer..."
    },
    {
      "step": 2,
      "type": "task",
      "delay": 0,
      "action": "create_task",
      "task_type": "onboarding_call",
      "description": "Schedule onboarding call with new customer"
    },
    {
      "step": 3,
      "type": "email",
      "delay": 1,
      "template": "onboarding_guide",
      "subject": "Your Onboarding Guide",
      "content": "Here is your step-by-step onboarding guide..."
    },
    {
      "step": 4,
      "type": "email",
      "delay": 7,
      "template": "check_in_email",
      "subject": "How is Your Onboarding Going?",
      "content": "We want to make sure everything is going smoothly..."
    }
  ]',
  '00000000-0000-0000-0000-000000000002',
  '00000000-0000-0000-0000-000000000002'
);

-- Seed automation metrics (sample data for performance tracking)
INSERT INTO public.automation_metrics (
  automation_id,
  date,
  contacts_enrolled,
  contacts_completed,
  contacts_exited,
  emails_sent,
  emails_opened,
  emails_clicked,
  tasks_created,
  deals_created,
  revenue_generated
) VALUES 
-- Welcome Email Series metrics
('660e8400-e29b-41d4-a716-446655440001', '2024-01-15', 1250, 980, 45, 6250, 3200, 850, 0, 0, 0),
('660e8400-e29b-41d4-a716-446655440001', '2024-01-16', 150, 120, 8, 750, 450, 120, 0, 0, 0),
('660e8400-e29b-41d4-a716-446655440001', '2024-01-17', 200, 160, 12, 1000, 600, 150, 0, 0, 0),

-- Lead Nurturing Campaign metrics
('660e8400-e29b-41d4-a716-446655440002', '2024-01-15', 850, 425, 85, 4250, 2100, 520, 425, 25, 125000),
('660e8400-e29b-41d4-a716-446655440002', '2024-01-16', 120, 60, 15, 600, 300, 75, 60, 3, 15000),
('660e8400-e29b-41d4-a716-446655440002', '2024-01-17', 95, 48, 12, 475, 240, 60, 48, 2, 12000),

-- Follow-up Reminder metrics
('660e8400-e29b-41d4-a716-446655440003', '2024-01-15', 320, 298, 5, 0, 0, 0, 320, 0, 0),
('660e8400-e29b-41d4-a716-446655440003', '2024-01-16', 45, 42, 1, 0, 0, 0, 45, 0, 0),

-- Lead Scoring Automation metrics
('660e8400-e29b-41d4-a716-446655440005', '2024-01-15', 0, 0, 0, 0, 0, 0, 0, 0, 0),
('660e8400-e29b-41d4-a716-446655440005', '2024-01-16', 0, 0, 0, 0, 0, 0, 0, 0, 0),

-- Customer Onboarding Sequence metrics
('660e8400-e29b-41d4-a716-446655440006', '2024-01-15', 45, 42, 1, 180, 150, 45, 45, 0, 0),
('660e8400-e29b-41d4-a716-446655440006', '2024-01-16', 12, 11, 0, 48, 40, 12, 12, 0, 0);

-- Seed some automation contacts (linking automations to existing contacts)
INSERT INTO public.automation_contacts (automation_id, contact_id, current_step, status) 
SELECT 
  '660e8400-e29b-41d4-a716-446655440001' as automation_id,
  id as contact_id,
  CASE 
    WHEN RANDOM() < 0.2 THEN 0
    WHEN RANDOM() < 0.4 THEN 1
    WHEN RANDOM() < 0.6 THEN 2
    WHEN RANDOM() < 0.8 THEN 3
    ELSE 4
  END as current_step,
  CASE 
    WHEN RANDOM() < 0.8 THEN 'active'
    WHEN RANDOM() < 0.9 THEN 'completed'
    ELSE 'paused'
  END as status
FROM public.contacts 
WHERE tenant_id = '00000000-0000-0000-0000-000000000001'
LIMIT 15;

INSERT INTO public.automation_contacts (automation_id, contact_id, current_step, status) 
SELECT 
  '660e8400-e29b-41d4-a716-446655440002' as automation_id,
  id as contact_id,
  CASE 
    WHEN RANDOM() < 0.3 THEN 0
    WHEN RANDOM() < 0.6 THEN 1
    WHEN RANDOM() < 0.8 THEN 2
    ELSE 3
  END as current_step,
  CASE 
    WHEN RANDOM() < 0.6 THEN 'active'
    WHEN RANDOM() < 0.8 THEN 'completed'
    ELSE 'paused'
  END as status
FROM public.contacts 
WHERE tenant_id = '00000000-0000-0000-0000-000000000001'
LIMIT 10;

-- Seed automation executions (sample automation runs)
INSERT INTO public.automation_executions (
  automation_id,
  contact_id,
  execution_data,
  status,
  started_at,
  completed_at
) VALUES 
('660e8400-e29b-41d4-a716-446655440001', (SELECT id FROM public.contacts LIMIT 1), '{"step": 1, "email_sent": true, "template": "welcome_email_1"}', 'completed', '2024-01-15T10:00:00Z', '2024-01-15T10:01:00Z'),
('660e8400-e29b-41d4-a716-446655440001', (SELECT id FROM public.contacts OFFSET 1 LIMIT 1), '{"step": 2, "email_sent": true, "template": "welcome_email_2"}', 'completed', '2024-01-16T10:00:00Z', '2024-01-16T10:01:00Z'),
('660e8400-e29b-41d4-a716-446655440002', (SELECT id FROM public.contacts OFFSET 2 LIMIT 1), '{"step": 1, "email_sent": true, "task_created": true}', 'completed', '2024-01-15T14:00:00Z', '2024-01-15T14:02:00Z'),
('660e8400-e29b-41d4-a716-446655440003', (SELECT id FROM public.contacts OFFSET 3 LIMIT 1), '{"step": 1, "task_created": true, "notification_sent": true}', 'completed', '2024-01-15T16:00:00Z', '2024-01-15T16:01:00Z');

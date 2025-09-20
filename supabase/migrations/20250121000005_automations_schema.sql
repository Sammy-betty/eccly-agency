-- Create automations schema
CREATE TYPE automation_type AS ENUM (
  'email_sequence',
  'multi_channel',
  'task_creation',
  'lead_scoring',
  'notification',
  'webhook',
  'conditional_logic',
  'data_sync'
);

CREATE TYPE automation_status AS ENUM (
  'draft',
  'active',
  'paused',
  'completed',
  'archived'
);

CREATE TYPE automation_trigger_type AS ENUM (
  'contact_added',
  'lead_score_threshold',
  'deal_stage_changed',
  'quote_not_responded',
  'form_submitted',
  'email_opened',
  'email_clicked',
  'date_based',
  'custom_webhook'
);

-- Automations table
CREATE TABLE IF NOT EXISTS public.automations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  type automation_type NOT NULL,
  status automation_status NOT NULL DEFAULT 'draft',
  trigger_type automation_trigger_type NOT NULL,
  trigger_conditions JSONB, -- Store trigger conditions as JSON
  steps JSONB NOT NULL, -- Store automation steps as JSON array
  created_by UUID NOT NULL REFERENCES public.user_profiles(id),
  assigned_to UUID REFERENCES public.user_profiles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_run TIMESTAMP WITH TIME ZONE,
  next_run TIMESTAMP WITH TIME ZONE
);

-- Automation executions (track when automations run)
CREATE TABLE IF NOT EXISTS public.automation_executions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  automation_id UUID NOT NULL REFERENCES public.automations(id) ON DELETE CASCADE,
  contact_id UUID REFERENCES public.contacts(id) ON DELETE SET NULL,
  deal_id UUID REFERENCES public.deals(id) ON DELETE SET NULL,
  lead_id UUID REFERENCES public.leads(id) ON DELETE SET NULL,
  execution_data JSONB, -- Store execution context and results
  status VARCHAR(50) NOT NULL DEFAULT 'running', -- running, completed, failed, skipped
  started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  completed_at TIMESTAMP WITH TIME ZONE,
  error_message TEXT
);

-- Automation contacts (track contacts enrolled in automations)
CREATE TABLE IF NOT EXISTS public.automation_contacts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  automation_id UUID NOT NULL REFERENCES public.automations(id) ON DELETE CASCADE,
  contact_id UUID NOT NULL REFERENCES public.contacts(id) ON DELETE CASCADE,
  enrolled_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  completed_at TIMESTAMP WITH TIME ZONE,
  current_step INTEGER DEFAULT 0,
  status VARCHAR(50) NOT NULL DEFAULT 'active', -- active, completed, paused, exited
  UNIQUE(automation_id, contact_id)
);

-- Automation performance metrics
CREATE TABLE IF NOT EXISTS public.automation_metrics (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  automation_id UUID NOT NULL REFERENCES public.automations(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  contacts_enrolled INTEGER DEFAULT 0,
  contacts_completed INTEGER DEFAULT 0,
  contacts_exited INTEGER DEFAULT 0,
  emails_sent INTEGER DEFAULT 0,
  emails_opened INTEGER DEFAULT 0,
  emails_clicked INTEGER DEFAULT 0,
  tasks_created INTEGER DEFAULT 0,
  deals_created INTEGER DEFAULT 0,
  revenue_generated DECIMAL(12,2) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(automation_id, date)
);

-- Enable RLS
ALTER TABLE public.automations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.automation_executions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.automation_contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.automation_metrics ENABLE ROW LEVEL SECURITY;

-- RLS Policies for automations
CREATE POLICY "Enable all access for authenticated users" ON public.automations FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Enable all access for authenticated users" ON public.automation_executions FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Enable all access for authenticated users" ON public.automation_contacts FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Enable all access for authenticated users" ON public.automation_metrics FOR ALL USING (true) WITH CHECK (true);

-- Add updated_at triggers
CREATE OR REPLACE FUNCTION handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER handle_automations_updated_at
  BEFORE UPDATE ON public.automations
  FOR EACH ROW
  EXECUTE FUNCTION handle_updated_at();

-- Indexes for better performance
CREATE INDEX IF NOT EXISTS idx_automations_tenant_id ON public.automations(tenant_id);
CREATE INDEX IF NOT EXISTS idx_automations_status ON public.automations(status);
CREATE INDEX IF NOT EXISTS idx_automations_type ON public.automations(type);
CREATE INDEX IF NOT EXISTS idx_automations_trigger_type ON public.automations(trigger_type);
CREATE INDEX IF NOT EXISTS idx_automations_assigned_to ON public.automations(assigned_to);
CREATE INDEX IF NOT EXISTS idx_automation_executions_automation_id ON public.automation_executions(automation_id);
CREATE INDEX IF NOT EXISTS idx_automation_executions_contact_id ON public.automation_executions(contact_id);
CREATE INDEX IF NOT EXISTS idx_automation_executions_status ON public.automation_executions(status);
CREATE INDEX IF NOT EXISTS idx_automation_contacts_automation_id ON public.automation_contacts(automation_id);
CREATE INDEX IF NOT EXISTS idx_automation_contacts_contact_id ON public.automation_contacts(contact_id);
CREATE INDEX IF NOT EXISTS idx_automation_contacts_status ON public.automation_contacts(status);
CREATE INDEX IF NOT EXISTS idx_automation_metrics_automation_id ON public.automation_metrics(automation_id);
CREATE INDEX IF NOT EXISTS idx_automation_metrics_date ON public.automation_metrics(date);

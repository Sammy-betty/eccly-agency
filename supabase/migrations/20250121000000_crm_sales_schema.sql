-- CRM and Sales Pipeline Database Schema
-- This migration creates all necessary tables for a comprehensive CRM system

-- Create user role enum if it doesn't exist
DO $$ BEGIN
  CREATE TYPE user_role AS ENUM ('owner', 'admin', 'manager', 'staff', 'client');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- Create tenant table for multi-tenancy if it doesn't exist
CREATE TABLE IF NOT EXISTS public.tenants (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  domain TEXT,
  logo_url TEXT,
  subscription_status TEXT NOT NULL DEFAULT 'trial',
  subscription_plan TEXT NOT NULL DEFAULT 'starter',
  trial_ends_at TIMESTAMP WITH TIME ZONE DEFAULT (now() + INTERVAL '14 days'),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create user profiles table if it doesn't exist
CREATE TABLE IF NOT EXISTS public.user_profiles (
  id UUID NOT NULL PRIMARY KEY,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  role user_role NOT NULL DEFAULT 'client',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create tenant members table if it doesn't exist
CREATE TABLE IF NOT EXISTS public.tenant_members (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  tenant_id UUID NOT NULL,
  user_id UUID NOT NULL,
  role user_role NOT NULL DEFAULT 'client',
  status TEXT NOT NULL DEFAULT 'active',
  invited_by UUID,
  joined_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  
  CONSTRAINT fk_tenant_members_tenant
    FOREIGN KEY (tenant_id) REFERENCES public.tenants(id) ON DELETE CASCADE,
  CONSTRAINT fk_tenant_members_user
    FOREIGN KEY (user_id) REFERENCES public.user_profiles(id) ON DELETE CASCADE,
  CONSTRAINT fk_tenant_members_invited_by
    FOREIGN KEY (invited_by) REFERENCES public.user_profiles(id),
    
  UNIQUE(tenant_id, user_id)
);

-- Create deal stage enum
CREATE TYPE deal_stage AS ENUM (
  'lead',
  'qualified',
  'proposal',
  'negotiation',
  'closed_won',
  'closed_lost'
);

-- Create deal status enum
CREATE TYPE deal_status AS ENUM (
  'active',
  'won',
  'lost',
  'on_hold'
);

-- Create lead source enum
CREATE TYPE lead_source AS ENUM (
  'website',
  'referral',
  'cold_call',
  'email_campaign',
  'social_media',
  'trade_show',
  'advertisement',
  'other'
);

-- Create priority enum
CREATE TYPE priority_level AS ENUM (
  'low',
  'medium',
  'high',
  'urgent'
);

-- Create companies table
CREATE TABLE public.companies (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  tenant_id UUID NOT NULL,
  name TEXT NOT NULL,
  website TEXT,
  industry TEXT,
  size TEXT,
  description TEXT,
  phone TEXT,
  email TEXT,
  address_line1 TEXT,
  address_line2 TEXT,
  city TEXT,
  state TEXT,
  postal_code TEXT,
  country TEXT,
  logo_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  
  CONSTRAINT fk_companies_tenant
    FOREIGN KEY (tenant_id) REFERENCES public.tenants(id) ON DELETE CASCADE
);

-- Create contacts table
CREATE TABLE public.contacts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  tenant_id UUID NOT NULL,
  company_id UUID,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  job_title TEXT,
  department TEXT,
  avatar_url TEXT,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  
  CONSTRAINT fk_contacts_tenant
    FOREIGN KEY (tenant_id) REFERENCES public.tenants(id) ON DELETE CASCADE,
  CONSTRAINT fk_contacts_company
    FOREIGN KEY (company_id) REFERENCES public.companies(id) ON DELETE SET NULL
);

-- Create deals table
CREATE TABLE public.deals (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  tenant_id UUID NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  company_id UUID,
  contact_id UUID,
  owner_id UUID NOT NULL,
  stage deal_stage NOT NULL DEFAULT 'lead',
  status deal_status NOT NULL DEFAULT 'active',
  value DECIMAL(15,2) NOT NULL DEFAULT 0,
  probability INTEGER NOT NULL DEFAULT 0 CHECK (probability >= 0 AND probability <= 100),
  expected_close_date DATE,
  actual_close_date DATE,
  lead_source lead_source,
  priority priority_level NOT NULL DEFAULT 'medium',
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  
  CONSTRAINT fk_deals_tenant
    FOREIGN KEY (tenant_id) REFERENCES public.tenants(id) ON DELETE CASCADE,
  CONSTRAINT fk_deals_company
    FOREIGN KEY (company_id) REFERENCES public.companies(id) ON DELETE SET NULL,
  CONSTRAINT fk_deals_contact
    FOREIGN KEY (contact_id) REFERENCES public.contacts(id) ON DELETE SET NULL,
  CONSTRAINT fk_deals_owner
    FOREIGN KEY (owner_id) REFERENCES public.user_profiles(id) ON DELETE RESTRICT
);

-- Create deal activities table for tracking interactions
CREATE TABLE public.deal_activities (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  tenant_id UUID NOT NULL,
  deal_id UUID NOT NULL,
  user_id UUID NOT NULL,
  type TEXT NOT NULL, -- 'call', 'email', 'meeting', 'note', 'task', 'stage_change'
  subject TEXT,
  description TEXT,
  activity_date TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  
  CONSTRAINT fk_deal_activities_tenant
    FOREIGN KEY (tenant_id) REFERENCES public.tenants(id) ON DELETE CASCADE,
  CONSTRAINT fk_deal_activities_deal
    FOREIGN KEY (deal_id) REFERENCES public.deals(id) ON DELETE CASCADE,
  CONSTRAINT fk_deal_activities_user
    FOREIGN KEY (user_id) REFERENCES public.user_profiles(id) ON DELETE RESTRICT
);

-- Create leads table
CREATE TABLE public.leads (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  tenant_id UUID NOT NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  company TEXT,
  job_title TEXT,
  source lead_source NOT NULL DEFAULT 'website',
  status TEXT NOT NULL DEFAULT 'new', -- 'new', 'contacted', 'qualified', 'converted', 'lost'
  score INTEGER NOT NULL DEFAULT 0,
  notes TEXT,
  assigned_to UUID,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  
  CONSTRAINT fk_leads_tenant
    FOREIGN KEY (tenant_id) REFERENCES public.tenants(id) ON DELETE CASCADE,
  CONSTRAINT fk_leads_assigned_to
    FOREIGN KEY (assigned_to) REFERENCES public.user_profiles(id) ON DELETE SET NULL
);

-- Create products/services table
CREATE TABLE public.products (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  tenant_id UUID NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  category TEXT,
  price DECIMAL(10,2),
  cost DECIMAL(10,2),
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  
  CONSTRAINT fk_products_tenant
    FOREIGN KEY (tenant_id) REFERENCES public.tenants(id) ON DELETE CASCADE
);

-- Create deal products junction table
CREATE TABLE public.deal_products (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  deal_id UUID NOT NULL,
  product_id UUID NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  unit_price DECIMAL(10,2) NOT NULL,
  discount_percent DECIMAL(5,2) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  
  CONSTRAINT fk_deal_products_deal
    FOREIGN KEY (deal_id) REFERENCES public.deals(id) ON DELETE CASCADE,
  CONSTRAINT fk_deal_products_product
    FOREIGN KEY (product_id) REFERENCES public.products(id) ON DELETE CASCADE,
  UNIQUE(deal_id, product_id)
);

-- Create tasks table for deal follow-ups
CREATE TABLE public.tasks (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  tenant_id UUID NOT NULL,
  deal_id UUID,
  contact_id UUID,
  assigned_to UUID NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  due_date TIMESTAMP WITH TIME ZONE,
  completed_at TIMESTAMP WITH TIME ZONE,
  priority priority_level NOT NULL DEFAULT 'medium',
  status TEXT NOT NULL DEFAULT 'pending', -- 'pending', 'in_progress', 'completed', 'cancelled'
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  
  CONSTRAINT fk_tasks_tenant
    FOREIGN KEY (tenant_id) REFERENCES public.tenants(id) ON DELETE CASCADE,
  CONSTRAINT fk_tasks_deal
    FOREIGN KEY (deal_id) REFERENCES public.deals(id) ON DELETE CASCADE,
  CONSTRAINT fk_tasks_contact
    FOREIGN KEY (contact_id) REFERENCES public.contacts(id) ON DELETE CASCADE,
  CONSTRAINT fk_tasks_assigned_to
    FOREIGN KEY (assigned_to) REFERENCES public.user_profiles(id) ON DELETE RESTRICT
);

-- Enable RLS on all tables
ALTER TABLE public.tenants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tenant_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.deals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.deal_activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.deal_products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;

-- RLS Policies for tenants
CREATE POLICY "Users can view tenants they belong to"
ON public.tenants FOR SELECT
USING (
  id IN (
    SELECT tenant_id FROM public.tenant_members 
    WHERE user_id = auth.uid() AND status = 'active'
  )
);

CREATE POLICY "Tenant owners can update their tenant"
ON public.tenants FOR UPDATE
USING (
  id IN (
    SELECT tenant_id FROM public.tenant_members 
    WHERE user_id = auth.uid() AND role = 'owner' AND status = 'active'
  )
);

-- RLS Policies for user_profiles
CREATE POLICY "Users can view their own profile"
ON public.user_profiles FOR SELECT
USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
ON public.user_profiles FOR UPDATE
USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile"
ON public.user_profiles FOR INSERT
WITH CHECK (auth.uid() = id);

-- RLS Policies for tenant_members
CREATE POLICY "Users can view tenant members for their tenants"
ON public.tenant_members FOR SELECT
USING (
  tenant_id IN (
    SELECT tenant_id FROM public.tenant_members tm
    WHERE tm.user_id = auth.uid() AND tm.status = 'active'
  )
);

CREATE POLICY "Tenant admins can manage members"
ON public.tenant_members FOR ALL
USING (
  tenant_id IN (
    SELECT tenant_id FROM public.tenant_members tm
    WHERE tm.user_id = auth.uid() 
    AND tm.role IN ('owner', 'admin') 
    AND tm.status = 'active'
  )
);

-- RLS Policies for companies
CREATE POLICY "Users can view companies in their tenant"
ON public.companies FOR SELECT
USING (
  tenant_id IN (
    SELECT tenant_id FROM public.tenant_members 
    WHERE user_id = auth.uid() AND status = 'active'
  )
);

CREATE POLICY "Users can manage companies in their tenant"
ON public.companies FOR ALL
USING (
  tenant_id IN (
    SELECT tenant_id FROM public.tenant_members 
    WHERE user_id = auth.uid() AND status = 'active'
  )
);

-- RLS Policies for contacts
CREATE POLICY "Users can view contacts in their tenant"
ON public.contacts FOR SELECT
USING (
  tenant_id IN (
    SELECT tenant_id FROM public.tenant_members 
    WHERE user_id = auth.uid() AND status = 'active'
  )
);

CREATE POLICY "Users can manage contacts in their tenant"
ON public.contacts FOR ALL
USING (
  tenant_id IN (
    SELECT tenant_id FROM public.tenant_members 
    WHERE user_id = auth.uid() AND status = 'active'
  )
);

-- RLS Policies for deals
CREATE POLICY "Users can view deals in their tenant"
ON public.deals FOR SELECT
USING (
  tenant_id IN (
    SELECT tenant_id FROM public.tenant_members 
    WHERE user_id = auth.uid() AND status = 'active'
  )
);

CREATE POLICY "Users can manage deals in their tenant"
ON public.deals FOR ALL
USING (
  tenant_id IN (
    SELECT tenant_id FROM public.tenant_members 
    WHERE user_id = auth.uid() AND status = 'active'
  )
);

-- RLS Policies for deal_activities
CREATE POLICY "Users can view deal activities in their tenant"
ON public.deal_activities FOR SELECT
USING (
  tenant_id IN (
    SELECT tenant_id FROM public.tenant_members 
    WHERE user_id = auth.uid() AND status = 'active'
  )
);

CREATE POLICY "Users can manage deal activities in their tenant"
ON public.deal_activities FOR ALL
USING (
  tenant_id IN (
    SELECT tenant_id FROM public.tenant_members 
    WHERE user_id = auth.uid() AND status = 'active'
  )
);

-- RLS Policies for leads
CREATE POLICY "Users can view leads in their tenant"
ON public.leads FOR SELECT
USING (
  tenant_id IN (
    SELECT tenant_id FROM public.tenant_members 
    WHERE user_id = auth.uid() AND status = 'active'
  )
);

CREATE POLICY "Users can manage leads in their tenant"
ON public.leads FOR ALL
USING (
  tenant_id IN (
    SELECT tenant_id FROM public.tenant_members 
    WHERE user_id = auth.uid() AND status = 'active'
  )
);

-- RLS Policies for products
CREATE POLICY "Users can view products in their tenant"
ON public.products FOR SELECT
USING (
  tenant_id IN (
    SELECT tenant_id FROM public.tenant_members 
    WHERE user_id = auth.uid() AND status = 'active'
  )
);

CREATE POLICY "Users can manage products in their tenant"
ON public.products FOR ALL
USING (
  tenant_id IN (
    SELECT tenant_id FROM public.tenant_members 
    WHERE user_id = auth.uid() AND status = 'active'
  )
);

-- RLS Policies for deal_products
CREATE POLICY "Users can view deal products in their tenant"
ON public.deal_products FOR SELECT
USING (
  deal_id IN (
    SELECT d.id FROM public.deals d
    JOIN public.tenant_members tm ON d.tenant_id = tm.tenant_id
    WHERE tm.user_id = auth.uid() AND tm.status = 'active'
  )
);

CREATE POLICY "Users can manage deal products in their tenant"
ON public.deal_products FOR ALL
USING (
  deal_id IN (
    SELECT d.id FROM public.deals d
    JOIN public.tenant_members tm ON d.tenant_id = tm.tenant_id
    WHERE tm.user_id = auth.uid() AND tm.status = 'active'
  )
);

-- RLS Policies for tasks
CREATE POLICY "Users can view tasks in their tenant"
ON public.tasks FOR SELECT
USING (
  tenant_id IN (
    SELECT tenant_id FROM public.tenant_members 
    WHERE user_id = auth.uid() AND status = 'active'
  )
);

CREATE POLICY "Users can manage tasks in their tenant"
ON public.tasks FOR ALL
USING (
  tenant_id IN (
    SELECT tenant_id FROM public.tenant_members 
    WHERE user_id = auth.uid() AND status = 'active'
  )
);

-- Create updated_at trigger function if it doesn't exist
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add updated_at triggers
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.tenants
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.user_profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.tenant_members
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.companies
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.contacts
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.deals
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.leads
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.tasks
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Create indexes for better performance
CREATE INDEX idx_deals_tenant_id ON public.deals(tenant_id);
CREATE INDEX idx_deals_owner_id ON public.deals(owner_id);
CREATE INDEX idx_deals_stage ON public.deals(stage);
CREATE INDEX idx_deals_status ON public.deals(status);
CREATE INDEX idx_deals_company_id ON public.deals(company_id);
CREATE INDEX idx_deals_contact_id ON public.deals(contact_id);
CREATE INDEX idx_deals_expected_close_date ON public.deals(expected_close_date);

CREATE INDEX idx_contacts_tenant_id ON public.contacts(tenant_id);
CREATE INDEX idx_contacts_company_id ON public.contacts(company_id);
CREATE INDEX idx_contacts_email ON public.contacts(email);

CREATE INDEX idx_companies_tenant_id ON public.companies(tenant_id);
CREATE INDEX idx_companies_name ON public.companies(name);

CREATE INDEX idx_leads_tenant_id ON public.leads(tenant_id);
CREATE INDEX idx_leads_assigned_to ON public.leads(assigned_to);
CREATE INDEX idx_leads_status ON public.leads(status);

CREATE INDEX idx_deal_activities_deal_id ON public.deal_activities(deal_id);
CREATE INDEX idx_deal_activities_user_id ON public.deal_activities(user_id);
CREATE INDEX idx_deal_activities_activity_date ON public.deal_activities(activity_date);

CREATE INDEX idx_tasks_tenant_id ON public.tasks(tenant_id);
CREATE INDEX idx_tasks_assigned_to ON public.tasks(assigned_to);
CREATE INDEX idx_tasks_deal_id ON public.tasks(deal_id);
CREATE INDEX idx_tasks_due_date ON public.tasks(due_date);
CREATE INDEX idx_tasks_status ON public.tasks(status);

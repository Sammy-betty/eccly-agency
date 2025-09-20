-- Fix RLS policies to allow operations without authentication for development
-- This migration updates the RLS policies to be more permissive for local development

-- Drop existing policies
DROP POLICY IF EXISTS "Users can view deals in their tenant" ON public.deals;
DROP POLICY IF EXISTS "Users can manage deals in their tenant" ON public.deals;
DROP POLICY IF EXISTS "Users can view companies in their tenant" ON public.companies;
DROP POLICY IF EXISTS "Users can manage companies in their tenant" ON public.companies;
DROP POLICY IF EXISTS "Users can view contacts in their tenant" ON public.contacts;
DROP POLICY IF EXISTS "Users can manage contacts in their tenant" ON public.contacts;
DROP POLICY IF EXISTS "Users can view deal activities in their tenant" ON public.deal_activities;
DROP POLICY IF EXISTS "Users can manage deal activities in their tenant" ON public.deal_activities;
DROP POLICY IF EXISTS "Users can view leads in their tenant" ON public.leads;
DROP POLICY IF EXISTS "Users can manage leads in their tenant" ON public.leads;
DROP POLICY IF EXISTS "Users can view products in their tenant" ON public.products;
DROP POLICY IF EXISTS "Users can manage products in their tenant" ON public.products;
DROP POLICY IF EXISTS "Users can view deal products in their tenant" ON public.deal_products;
DROP POLICY IF EXISTS "Users can manage deal products in their tenant" ON public.deal_products;
DROP POLICY IF EXISTS "Users can view tasks in their tenant" ON public.tasks;
DROP POLICY IF EXISTS "Users can manage tasks in their tenant" ON public.tasks;

-- Create permissive policies for development
CREATE POLICY "Allow all operations on deals" ON public.deals FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on companies" ON public.companies FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on contacts" ON public.contacts FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on deal_activities" ON public.deal_activities FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on leads" ON public.leads FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on products" ON public.products FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on deal_products" ON public.deal_products FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on tasks" ON public.tasks FOR ALL USING (true) WITH CHECK (true);

-- Also make tenant tables permissive for development
DROP POLICY IF EXISTS "Users can view tenants they belong to" ON public.tenants;
DROP POLICY IF EXISTS "Tenant owners can update their tenant" ON public.tenants;
DROP POLICY IF EXISTS "Users can view their own profile" ON public.user_profiles;
DROP POLICY IF EXISTS "Users can update their own profile" ON public.user_profiles;
DROP POLICY IF EXISTS "Users can insert their own profile" ON public.user_profiles;
DROP POLICY IF EXISTS "Users can view tenant members for their tenants" ON public.tenant_members;
DROP POLICY IF EXISTS "Tenant admins can manage members" ON public.tenant_members;

CREATE POLICY "Allow all operations on tenants" ON public.tenants FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on user_profiles" ON public.user_profiles FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on tenant_members" ON public.tenant_members FOR ALL USING (true) WITH CHECK (true);

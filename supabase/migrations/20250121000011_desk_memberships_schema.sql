-- Desk Memberships Schema
-- This migration creates tables for workspace memberships and desk assignments

-- Create membership types enum
CREATE TYPE membership_type AS ENUM (
  'hot-desk',
  'dedicated-desk',
  'private-office',
  'virtual-office'
);

-- Create membership status enum
CREATE TYPE membership_status AS ENUM (
  'pending',
  'active',
  'suspended',
  'expired',
  'cancelled'
);

-- Create payment status enum
CREATE TYPE payment_status AS ENUM (
  'pending',
  'paid',
  'overdue',
  'failed',
  'refunded'
);

-- Create billing period enum
CREATE TYPE billing_period AS ENUM (
  'daily',
  'weekly',
  'monthly',
  'quarterly',
  'annually'
);

-- Membership plans table
CREATE TABLE IF NOT EXISTS membership_plans (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  type membership_type NOT NULL,
  description TEXT,
  features TEXT[], -- Array of features included
  pricing JSONB NOT NULL, -- Flexible pricing structure
  max_capacity INTEGER DEFAULT 1,
  is_active BOOLEAN DEFAULT TRUE,
  requires_approval BOOLEAN DEFAULT FALSE,
  created_by UUID NOT NULL REFERENCES user_profiles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Desk memberships table
CREATE TABLE IF NOT EXISTS desk_memberships (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  member_id UUID NOT NULL REFERENCES user_profiles(id),
  plan_id UUID NOT NULL REFERENCES membership_plans(id),
  status membership_status DEFAULT 'pending',
  start_date DATE NOT NULL,
  end_date DATE,
  billing_period billing_period NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  payment_status payment_status DEFAULT 'pending',
  assigned_desk_id UUID REFERENCES workspace_resources(id),
  assigned_location VARCHAR(255),
  check_in_count INTEGER DEFAULT 0,
  last_check_in TIMESTAMP WITH TIME ZONE,
  notes TEXT,
  created_by UUID NOT NULL REFERENCES user_profiles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  CONSTRAINT check_membership_dates CHECK (end_date IS NULL OR end_date >= start_date),
  CONSTRAINT check_positive_price CHECK (price >= 0)
);

-- Check-in/out logs table
CREATE TABLE IF NOT EXISTS membership_check_ins (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  membership_id UUID NOT NULL REFERENCES desk_memberships(id) ON DELETE CASCADE,
  check_in_time TIMESTAMP WITH TIME ZONE NOT NULL,
  check_out_time TIMESTAMP WITH TIME ZONE,
  location VARCHAR(255),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  CONSTRAINT check_checkin_times CHECK (check_out_time IS NULL OR check_out_time >= check_in_time)
);

-- Payment records table
CREATE TABLE IF NOT EXISTS membership_payments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  membership_id UUID NOT NULL REFERENCES desk_memberships(id) ON DELETE CASCADE,
  amount DECIMAL(10,2) NOT NULL,
  payment_date DATE NOT NULL,
  due_date DATE NOT NULL,
  status payment_status DEFAULT 'pending',
  payment_method VARCHAR(50), -- 'credit_card', 'bank_transfer', 'cash', etc.
  transaction_id VARCHAR(255),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  CONSTRAINT check_positive_amount CHECK (amount >= 0)
);

-- Enable RLS
ALTER TABLE membership_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE desk_memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE membership_check_ins ENABLE ROW LEVEL SECURITY;
ALTER TABLE membership_payments ENABLE ROW LEVEL SECURITY;

-- RLS Policies for membership_plans
CREATE POLICY "Users can view membership plans in their tenant" ON membership_plans
  FOR SELECT USING (
    tenant_id IN (
      SELECT tenant_id FROM tenant_members 
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create membership plans in their tenant" ON membership_plans
  FOR INSERT WITH CHECK (
    tenant_id IN (
      SELECT tenant_id FROM tenant_members 
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update membership plans in their tenant" ON membership_plans
  FOR UPDATE USING (
    tenant_id IN (
      SELECT tenant_id FROM tenant_members 
      WHERE user_id = auth.uid()
    )
  );

-- RLS Policies for desk_memberships
CREATE POLICY "Users can view desk memberships in their tenant" ON desk_memberships
  FOR SELECT USING (
    tenant_id IN (
      SELECT tenant_id FROM tenant_members 
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create desk memberships in their tenant" ON desk_memberships
  FOR INSERT WITH CHECK (
    tenant_id IN (
      SELECT tenant_id FROM tenant_members 
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update their own desk memberships" ON desk_memberships
  FOR UPDATE USING (
    member_id = auth.uid() OR
    tenant_id IN (
      SELECT tenant_id FROM tenant_members 
      WHERE user_id = auth.uid() AND role IN ('owner', 'admin', 'manager')
    )
  );

CREATE POLICY "Users can delete their own desk memberships" ON desk_memberships
  FOR DELETE USING (
    member_id = auth.uid() OR
    tenant_id IN (
      SELECT tenant_id FROM tenant_members 
      WHERE user_id = auth.uid() AND role IN ('owner', 'admin', 'manager')
    )
  );

-- RLS Policies for membership_check_ins
CREATE POLICY "Users can view check-ins for their memberships" ON membership_check_ins
  FOR SELECT USING (
    membership_id IN (
      SELECT id FROM desk_memberships 
      WHERE member_id = auth.uid() OR
      tenant_id IN (
        SELECT tenant_id FROM tenant_members 
        WHERE user_id = auth.uid()
      )
    )
  );

CREATE POLICY "Users can create check-ins for their memberships" ON membership_check_ins
  FOR INSERT WITH CHECK (
    membership_id IN (
      SELECT id FROM desk_memberships 
      WHERE member_id = auth.uid() OR
      tenant_id IN (
        SELECT tenant_id FROM tenant_members 
        WHERE user_id = auth.uid()
      )
    )
  );

-- RLS Policies for membership_payments
CREATE POLICY "Users can view payments for their memberships" ON membership_payments
  FOR SELECT USING (
    membership_id IN (
      SELECT id FROM desk_memberships 
      WHERE member_id = auth.uid() OR
      tenant_id IN (
        SELECT tenant_id FROM tenant_members 
        WHERE user_id = auth.uid()
      )
    )
  );

CREATE POLICY "Managers can manage membership payments" ON membership_payments
  FOR ALL USING (
    membership_id IN (
      SELECT id FROM desk_memberships 
      WHERE tenant_id IN (
        SELECT tenant_id FROM tenant_members 
        WHERE user_id = auth.uid() AND role IN ('owner', 'admin', 'manager')
      )
    )
  );

-- Create indexes for better performance
CREATE INDEX idx_desk_memberships_member_id ON desk_memberships(member_id);
CREATE INDEX idx_desk_memberships_plan_id ON desk_memberships(plan_id);
CREATE INDEX idx_desk_memberships_status ON desk_memberships(status);
CREATE INDEX idx_desk_memberships_start_date ON desk_memberships(start_date);
CREATE INDEX idx_desk_memberships_end_date ON desk_memberships(end_date);
CREATE INDEX idx_membership_check_ins_membership_id ON membership_check_ins(membership_id);
CREATE INDEX idx_membership_check_ins_check_in_time ON membership_check_ins(check_in_time);
CREATE INDEX idx_membership_payments_membership_id ON membership_payments(membership_id);
CREATE INDEX idx_membership_payments_due_date ON membership_payments(due_date);

-- Create function to update check-in count
CREATE OR REPLACE FUNCTION update_membership_checkin_count()
RETURNS TRIGGER AS $$
BEGIN
  -- Update the check-in count and last check-in time
  UPDATE desk_memberships 
  SET 
    check_in_count = check_in_count + 1,
    last_check_in = NEW.check_in_time
  WHERE id = NEW.membership_id;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for check-in count update
CREATE TRIGGER trigger_update_checkin_count
  AFTER INSERT ON membership_check_ins
  FOR EACH ROW
  EXECUTE FUNCTION update_membership_checkin_count();

-- Create function to calculate membership end date
CREATE OR REPLACE FUNCTION calculate_membership_end_date()
RETURNS TRIGGER AS $$
BEGIN
  -- Calculate end date based on billing period
  IF NEW.end_date IS NULL THEN
    CASE NEW.billing_period
      WHEN 'daily' THEN NEW.end_date := NEW.start_date + INTERVAL '1 day';
      WHEN 'weekly' THEN NEW.end_date := NEW.start_date + INTERVAL '1 week';
      WHEN 'monthly' THEN NEW.end_date := NEW.start_date + INTERVAL '1 month';
      WHEN 'quarterly' THEN NEW.end_date := NEW.start_date + INTERVAL '3 months';
      WHEN 'annually' THEN NEW.end_date := NEW.start_date + INTERVAL '1 year';
    END CASE;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for end date calculation
CREATE TRIGGER trigger_calculate_end_date
  BEFORE INSERT OR UPDATE ON desk_memberships
  FOR EACH ROW
  EXECUTE FUNCTION calculate_membership_end_date();

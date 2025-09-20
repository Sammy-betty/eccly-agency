-- Workspace Bookings Schema
-- This migration creates tables for workspace and meeting room reservations

-- Create workspace resource types enum
CREATE TYPE workspace_resource_type AS ENUM (
  'meeting-room',
  'desk',
  'focus-pod',
  'phone-booth',
  'collaboration-space',
  'event-space',
  'training-room',
  'conference-hall'
);

-- Create booking status enum
CREATE TYPE booking_status AS ENUM (
  'pending',
  'confirmed',
  'cancelled',
  'completed',
  'no-show'
);

-- Create booking priority enum
CREATE TYPE booking_priority AS ENUM (
  'low',
  'medium',
  'high',
  'critical'
);

-- Workspace resources table
CREATE TABLE IF NOT EXISTS workspace_resources (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  type workspace_resource_type NOT NULL,
  description TEXT,
  capacity INTEGER NOT NULL DEFAULT 1,
  location VARCHAR(255),
  floor VARCHAR(50),
  hourly_rate DECIMAL(8,2) DEFAULT 0,
  daily_rate DECIMAL(8,2) DEFAULT 0,
  equipment TEXT[], -- Array of equipment available
  features TEXT[], -- Array of features/amenities
  amenities TEXT[], -- Array of amenities
  images TEXT[], -- Array of image URLs
  is_active BOOLEAN DEFAULT TRUE,
  requires_approval BOOLEAN DEFAULT FALSE,
  max_advance_booking_days INTEGER DEFAULT 30,
  min_booking_duration_hours DECIMAL(3,1) DEFAULT 1.0,
  max_booking_duration_hours DECIMAL(3,1) DEFAULT 8.0,
  created_by UUID NOT NULL REFERENCES user_profiles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Workspace bookings table
CREATE TABLE IF NOT EXISTS workspace_bookings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  resource_id UUID NOT NULL REFERENCES workspace_resources(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  start_time TIMESTAMP WITH TIME ZONE NOT NULL,
  end_time TIMESTAMP WITH TIME ZONE NOT NULL,
  status booking_status DEFAULT 'pending',
  priority booking_priority DEFAULT 'medium',
  booked_by UUID NOT NULL REFERENCES user_profiles(id),
  attendees TEXT[], -- Array of attendee names/emails
  attendee_count INTEGER DEFAULT 1,
  equipment_requested TEXT[], -- Array of additional equipment requested
  special_requirements TEXT,
  recurring_pattern VARCHAR(50), -- 'daily', 'weekly', 'monthly', 'yearly'
  recurring_until DATE,
  parent_booking_id UUID REFERENCES workspace_bookings(id), -- For recurring bookings
  project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
  task_id UUID REFERENCES tasks(id) ON DELETE SET NULL,
  calendar_event_id UUID REFERENCES calendar_events(id) ON DELETE SET NULL,
  cost DECIMAL(8,2) DEFAULT 0,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  CONSTRAINT check_booking_duration CHECK (end_time > start_time),
  CONSTRAINT check_attendee_count CHECK (attendee_count > 0)
);

-- Booking approvals table (for bookings that require approval)
CREATE TABLE IF NOT EXISTS booking_approvals (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  booking_id UUID NOT NULL REFERENCES workspace_bookings(id) ON DELETE CASCADE,
  approver_id UUID NOT NULL REFERENCES user_profiles(id),
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  comments TEXT,
  approved_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Booking conflicts table (for tracking and resolving conflicts)
CREATE TABLE IF NOT EXISTS booking_conflicts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  booking_id UUID NOT NULL REFERENCES workspace_bookings(id) ON DELETE CASCADE,
  conflicting_booking_id UUID NOT NULL REFERENCES workspace_bookings(id) ON DELETE CASCADE,
  conflict_type VARCHAR(50) DEFAULT 'overlap', -- 'overlap', 'equipment_conflict', 'capacity_exceeded'
  description TEXT,
  resolved BOOLEAN DEFAULT FALSE,
  resolved_by UUID REFERENCES user_profiles(id),
  resolved_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Resource availability table (for managing availability windows)
CREATE TABLE IF NOT EXISTS resource_availability (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  resource_id UUID NOT NULL REFERENCES workspace_resources(id) ON DELETE CASCADE,
  day_of_week INTEGER NOT NULL CHECK (day_of_week >= 0 AND day_of_week <= 6), -- 0=Sunday, 6=Saturday
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  is_available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  UNIQUE(resource_id, day_of_week, start_time, end_time)
);

-- Resource maintenance table
CREATE TABLE IF NOT EXISTS resource_maintenance (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  resource_id UUID NOT NULL REFERENCES workspace_resources(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  start_time TIMESTAMP WITH TIME ZONE NOT NULL,
  end_time TIMESTAMP WITH TIME ZONE NOT NULL,
  maintenance_type VARCHAR(50) DEFAULT 'scheduled', -- 'scheduled', 'emergency', 'cleaning'
  created_by UUID NOT NULL REFERENCES user_profiles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE workspace_resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE workspace_bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE booking_approvals ENABLE ROW LEVEL SECURITY;
ALTER TABLE booking_conflicts ENABLE ROW LEVEL SECURITY;
ALTER TABLE resource_availability ENABLE ROW LEVEL SECURITY;
ALTER TABLE resource_maintenance ENABLE ROW LEVEL SECURITY;

-- RLS Policies for workspace_resources
CREATE POLICY "Users can view workspace resources in their tenant" ON workspace_resources
  FOR SELECT USING (
    tenant_id IN (
      SELECT tenant_id FROM tenant_members 
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create workspace resources in their tenant" ON workspace_resources
  FOR INSERT WITH CHECK (
    tenant_id IN (
      SELECT tenant_id FROM tenant_members 
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update workspace resources in their tenant" ON workspace_resources
  FOR UPDATE USING (
    tenant_id IN (
      SELECT tenant_id FROM tenant_members 
      WHERE user_id = auth.uid()
    )
  );

-- RLS Policies for workspace_bookings
CREATE POLICY "Users can view workspace bookings in their tenant" ON workspace_bookings
  FOR SELECT USING (
    tenant_id IN (
      SELECT tenant_id FROM tenant_members 
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create workspace bookings in their tenant" ON workspace_bookings
  FOR INSERT WITH CHECK (
    tenant_id IN (
      SELECT tenant_id FROM tenant_members 
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update their own workspace bookings" ON workspace_bookings
  FOR UPDATE USING (
    booked_by = auth.uid() OR
    tenant_id IN (
      SELECT tenant_id FROM tenant_members 
      WHERE user_id = auth.uid() AND role IN ('owner', 'admin', 'manager')
    )
  );

CREATE POLICY "Users can delete their own workspace bookings" ON workspace_bookings
  FOR DELETE USING (
    booked_by = auth.uid() OR
    tenant_id IN (
      SELECT tenant_id FROM tenant_members 
      WHERE user_id = auth.uid() AND role IN ('owner', 'admin', 'manager')
    )
  );

-- RLS Policies for booking_approvals
CREATE POLICY "Users can view booking approvals for their bookings" ON booking_approvals
  FOR SELECT USING (
    booking_id IN (
      SELECT id FROM workspace_bookings 
      WHERE booked_by = auth.uid() OR
      tenant_id IN (
        SELECT tenant_id FROM tenant_members 
        WHERE user_id = auth.uid()
      )
    )
  );

CREATE POLICY "Managers can manage booking approvals" ON booking_approvals
  FOR ALL USING (
    approver_id = auth.uid() OR
    booking_id IN (
      SELECT id FROM workspace_bookings 
      WHERE tenant_id IN (
        SELECT tenant_id FROM tenant_members 
        WHERE user_id = auth.uid() AND role IN ('owner', 'admin', 'manager')
      )
    )
  );

-- RLS Policies for other tables
CREATE POLICY "Users can view resource availability in their tenant" ON resource_availability
  FOR SELECT USING (
    resource_id IN (
      SELECT id FROM workspace_resources 
      WHERE tenant_id IN (
        SELECT tenant_id FROM tenant_members 
        WHERE user_id = auth.uid()
      )
    )
  );

CREATE POLICY "Users can view resource maintenance in their tenant" ON resource_maintenance
  FOR SELECT USING (
    resource_id IN (
      SELECT id FROM workspace_resources 
      WHERE tenant_id IN (
        SELECT tenant_id FROM tenant_members 
        WHERE user_id = auth.uid()
      )
    )
  );

-- Create indexes for better performance
CREATE INDEX idx_workspace_bookings_resource_id ON workspace_bookings(resource_id);
CREATE INDEX idx_workspace_bookings_start_time ON workspace_bookings(start_time);
CREATE INDEX idx_workspace_bookings_end_time ON workspace_bookings(end_time);
CREATE INDEX idx_workspace_bookings_booked_by ON workspace_bookings(booked_by);
CREATE INDEX idx_workspace_bookings_status ON workspace_bookings(status);
CREATE INDEX idx_workspace_resources_type ON workspace_resources(type);
CREATE INDEX idx_workspace_resources_location ON workspace_resources(location);
CREATE INDEX idx_booking_approvals_booking_id ON booking_approvals(booking_id);
CREATE INDEX idx_booking_approvals_approver_id ON booking_approvals(approver_id);
CREATE INDEX idx_resource_availability_resource_id ON resource_availability(resource_id);
CREATE INDEX idx_resource_maintenance_resource_id ON resource_maintenance(resource_id);

-- Create functions for booking conflict detection
CREATE OR REPLACE FUNCTION check_booking_conflicts()
RETURNS TRIGGER AS $$
BEGIN
  -- Check for overlapping bookings on the same resource
  IF EXISTS (
    SELECT 1 FROM workspace_bookings 
    WHERE resource_id = NEW.resource_id 
    AND id != COALESCE(NEW.id, '00000000-0000-0000-0000-000000000000'::uuid)
    AND status IN ('pending', 'confirmed')
    AND (
      (NEW.start_time < end_time AND NEW.end_time > start_time)
    )
  ) THEN
    RAISE EXCEPTION 'Booking conflicts with existing reservation';
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for conflict detection
CREATE TRIGGER trigger_check_booking_conflicts
  BEFORE INSERT OR UPDATE ON workspace_bookings
  FOR EACH ROW
  EXECUTE FUNCTION check_booking_conflicts();

-- Create function to calculate booking cost
CREATE OR REPLACE FUNCTION calculate_booking_cost()
RETURNS TRIGGER AS $$
DECLARE
  resource_rate DECIMAL(8,2);
  booking_duration DECIMAL(8,2);
BEGIN
  -- Get the hourly rate for the resource
  SELECT hourly_rate INTO resource_rate 
  FROM workspace_resources 
  WHERE id = NEW.resource_id;
  
  -- Calculate duration in hours
  booking_duration := EXTRACT(EPOCH FROM (NEW.end_time - NEW.start_time)) / 3600;
  
  -- Calculate cost
  NEW.cost := resource_rate * booking_duration;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for cost calculation
CREATE TRIGGER trigger_calculate_booking_cost
  BEFORE INSERT OR UPDATE ON workspace_bookings
  FOR EACH ROW
  EXECUTE FUNCTION calculate_booking_cost();

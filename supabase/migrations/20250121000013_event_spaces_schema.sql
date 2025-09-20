-- Event Spaces Schema
-- This migration creates tables for event venues and space bookings

-- Create event space types enum
CREATE TYPE event_space_type AS ENUM (
  'conference-hall',
  'meeting-room',
  'training-room',
  'auditorium',
  'exhibition-hall',
  'outdoor-space',
  'rooftop',
  'lounge',
  'cafeteria'
);

-- Create event types enum
CREATE TYPE event_type AS ENUM (
  'conference',
  'meeting',
  'training',
  'workshop',
  'seminar',
  'networking',
  'exhibition',
  'party',
  'wedding',
  'corporate-event',
  'other'
);

-- Create event status enum
CREATE TYPE event_status AS ENUM (
  'draft',
  'pending',
  'confirmed',
  'in-progress',
  'completed',
  'cancelled',
  'postponed'
);

-- Event spaces table
CREATE TABLE IF NOT EXISTS event_spaces (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  type event_space_type NOT NULL,
  description TEXT,
  capacity INTEGER NOT NULL DEFAULT 1,
  location VARCHAR(255),
  floor VARCHAR(50),
  area_sqft DECIMAL(10,2),
  hourly_rate DECIMAL(8,2) DEFAULT 0,
  daily_rate DECIMAL(8,2) DEFAULT 0,
  setup_fee DECIMAL(8,2) DEFAULT 0,
  equipment TEXT[], -- Array of available equipment
  amenities TEXT[], -- Array of amenities
  features TEXT[], -- Array of features
  images TEXT[], -- Array of image URLs
  is_active BOOLEAN DEFAULT TRUE,
  requires_approval BOOLEAN DEFAULT FALSE,
  min_booking_hours DECIMAL(3,1) DEFAULT 1.0,
  max_booking_hours DECIMAL(3,1) DEFAULT 24.0,
  advance_booking_days INTEGER DEFAULT 30,
  created_by UUID NOT NULL REFERENCES user_profiles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Event bookings table
CREATE TABLE IF NOT EXISTS event_bookings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  space_id UUID NOT NULL REFERENCES event_spaces(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  event_type event_type NOT NULL,
  start_time TIMESTAMP WITH TIME ZONE NOT NULL,
  end_time TIMESTAMP WITH TIME ZONE NOT NULL,
  status event_status DEFAULT 'pending',
  expected_attendees INTEGER DEFAULT 1,
  actual_attendees INTEGER,
  booked_by UUID NOT NULL REFERENCES user_profiles(id),
  contact_email VARCHAR(255),
  contact_phone VARCHAR(50),
  setup_requirements TEXT,
  catering_requirements TEXT,
  technical_requirements TEXT,
  special_requests TEXT,
  recurring_pattern VARCHAR(50), -- 'daily', 'weekly', 'monthly', 'yearly'
  recurring_until DATE,
  parent_booking_id UUID REFERENCES event_bookings(id), -- For recurring events
  total_cost DECIMAL(10,2) DEFAULT 0,
  deposit_amount DECIMAL(10,2) DEFAULT 0,
  deposit_paid BOOLEAN DEFAULT FALSE,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  CONSTRAINT check_event_duration CHECK (end_time > start_time),
  CONSTRAINT check_attendee_count CHECK (expected_attendees > 0)
);

-- Event equipment bookings table
CREATE TABLE IF NOT EXISTS event_equipment_bookings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  booking_id UUID NOT NULL REFERENCES event_bookings(id) ON DELETE CASCADE,
  equipment_name VARCHAR(255) NOT NULL,
  quantity INTEGER DEFAULT 1,
  hourly_rate DECIMAL(8,2) DEFAULT 0,
  total_cost DECIMAL(8,2) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Event attendees table
CREATE TABLE IF NOT EXISTS event_attendees (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  booking_id UUID NOT NULL REFERENCES event_bookings(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(50),
  company VARCHAR(255),
  role VARCHAR(100),
  checked_in BOOLEAN DEFAULT FALSE,
  checked_in_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Event space availability table
CREATE TABLE IF NOT EXISTS event_space_availability (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  space_id UUID NOT NULL REFERENCES event_spaces(id) ON DELETE CASCADE,
  day_of_week INTEGER NOT NULL CHECK (day_of_week >= 0 AND day_of_week <= 6), -- 0=Sunday, 6=Saturday
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  is_available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  UNIQUE(space_id, day_of_week, start_time, end_time)
);

-- Event space maintenance table
CREATE TABLE IF NOT EXISTS event_space_maintenance (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  space_id UUID NOT NULL REFERENCES event_spaces(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  start_time TIMESTAMP WITH TIME ZONE NOT NULL,
  end_time TIMESTAMP WITH TIME ZONE NOT NULL,
  maintenance_type VARCHAR(50) DEFAULT 'scheduled', -- 'scheduled', 'emergency', 'cleaning'
  created_by UUID NOT NULL REFERENCES user_profiles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE event_spaces ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_equipment_bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_attendees ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_space_availability ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_space_maintenance ENABLE ROW LEVEL SECURITY;

-- RLS Policies for event_spaces
CREATE POLICY "Users can view event spaces in their tenant" ON event_spaces
  FOR SELECT USING (
    tenant_id IN (
      SELECT tenant_id FROM tenant_members 
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create event spaces in their tenant" ON event_spaces
  FOR INSERT WITH CHECK (
    tenant_id IN (
      SELECT tenant_id FROM tenant_members 
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update event spaces in their tenant" ON event_spaces
  FOR UPDATE USING (
    tenant_id IN (
      SELECT tenant_id FROM tenant_members 
      WHERE user_id = auth.uid()
    )
  );

-- RLS Policies for event_bookings
CREATE POLICY "Users can view event bookings in their tenant" ON event_bookings
  FOR SELECT USING (
    tenant_id IN (
      SELECT tenant_id FROM tenant_members 
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create event bookings in their tenant" ON event_bookings
  FOR INSERT WITH CHECK (
    tenant_id IN (
      SELECT tenant_id FROM tenant_members 
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update their own event bookings" ON event_bookings
  FOR UPDATE USING (
    booked_by = auth.uid() OR
    tenant_id IN (
      SELECT tenant_id FROM tenant_members 
      WHERE user_id = auth.uid() AND role IN ('owner', 'admin', 'manager')
    )
  );

CREATE POLICY "Users can delete their own event bookings" ON event_bookings
  FOR DELETE USING (
    booked_by = auth.uid() OR
    tenant_id IN (
      SELECT tenant_id FROM tenant_members 
      WHERE user_id = auth.uid() AND role IN ('owner', 'admin', 'manager')
    )
  );

-- RLS Policies for other tables
CREATE POLICY "Users can view event equipment bookings in their tenant" ON event_equipment_bookings
  FOR SELECT USING (
    booking_id IN (
      SELECT id FROM event_bookings 
      WHERE tenant_id IN (
        SELECT tenant_id FROM tenant_members 
        WHERE user_id = auth.uid()
      )
    )
  );

CREATE POLICY "Users can view event attendees in their tenant" ON event_attendees
  FOR SELECT USING (
    booking_id IN (
      SELECT id FROM event_bookings 
      WHERE tenant_id IN (
        SELECT tenant_id FROM tenant_members 
        WHERE user_id = auth.uid()
      )
    )
  );

-- Create indexes for better performance
CREATE INDEX idx_event_bookings_space_id ON event_bookings(space_id);
CREATE INDEX idx_event_bookings_start_time ON event_bookings(start_time);
CREATE INDEX idx_event_bookings_end_time ON event_bookings(end_time);
CREATE INDEX idx_event_bookings_booked_by ON event_bookings(booked_by);
CREATE INDEX idx_event_bookings_status ON event_bookings(status);
CREATE INDEX idx_event_spaces_type ON event_spaces(type);
CREATE INDEX idx_event_spaces_location ON event_spaces(location);
CREATE INDEX idx_event_equipment_bookings_booking_id ON event_equipment_bookings(booking_id);
CREATE INDEX idx_event_attendees_booking_id ON event_attendees(booking_id);
CREATE INDEX idx_event_space_availability_space_id ON event_space_availability(space_id);
CREATE INDEX idx_event_space_maintenance_space_id ON event_space_maintenance(space_id);

-- Create function to check event booking conflicts
CREATE OR REPLACE FUNCTION check_event_booking_conflicts()
RETURNS TRIGGER AS $$
BEGIN
  -- Check for overlapping bookings on the same space
  IF EXISTS (
    SELECT 1 FROM event_bookings 
    WHERE space_id = NEW.space_id 
    AND id != COALESCE(NEW.id, '00000000-0000-0000-0000-000000000000'::uuid)
    AND status IN ('pending', 'confirmed', 'in-progress')
    AND (
      (NEW.start_time < end_time AND NEW.end_time > start_time)
    )
  ) THEN
    RAISE EXCEPTION 'Event booking conflicts with existing reservation';
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for conflict detection
CREATE TRIGGER trigger_check_event_booking_conflicts
  BEFORE INSERT OR UPDATE ON event_bookings
  FOR EACH ROW
  EXECUTE FUNCTION check_event_booking_conflicts();

-- Create function to calculate event booking cost
CREATE OR REPLACE FUNCTION calculate_event_booking_cost()
RETURNS TRIGGER AS $$
DECLARE
  space_rate DECIMAL(8,2);
  booking_duration DECIMAL(8,2);
  space_setup_fee DECIMAL(8,2);
BEGIN
  -- Get the hourly rate and setup fee for the space
  SELECT hourly_rate, setup_fee INTO space_rate, space_setup_fee
  FROM event_spaces 
  WHERE id = NEW.space_id;
  
  -- Calculate duration in hours
  booking_duration := EXTRACT(EPOCH FROM (NEW.end_time - NEW.start_time)) / 3600;
  
  -- Calculate total cost
  NEW.total_cost := (space_rate * booking_duration) + COALESCE(space_setup_fee, 0);
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for cost calculation
CREATE TRIGGER trigger_calculate_event_booking_cost
  BEFORE INSERT OR UPDATE ON event_bookings
  FOR EACH ROW
  EXECUTE FUNCTION calculate_event_booking_cost();

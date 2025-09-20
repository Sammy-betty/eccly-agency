-- Create enums for podcast studio
CREATE TYPE podcast_equipment_type AS ENUM ('microphone', 'headphones', 'mixer', 'audio_interface', 'camera', 'lighting', 'computer', 'software', 'other');
CREATE TYPE podcast_service_type AS ENUM ('recording', 'editing', 'mixing', 'mastering', 'consultation', 'equipment_rental', 'full_production');
CREATE TYPE podcast_payment_status AS ENUM ('pending', 'paid', 'partial', 'refunded');

-- Create podcast_studios table
CREATE TABLE podcast_studios (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  location VARCHAR(255) NOT NULL,
  capacity INTEGER NOT NULL DEFAULT 1,
  hourly_rate DECIMAL(8,2) NOT NULL DEFAULT 0.00,
  setup_fee DECIMAL(8,2) DEFAULT 0.00,
  amenities TEXT[],
  equipment_included TEXT[],
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create podcast_equipment table
CREATE TABLE podcast_equipment (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  type podcast_equipment_type NOT NULL,
  brand VARCHAR(255),
  model VARCHAR(255),
  description TEXT,
  condition VARCHAR(50) DEFAULT 'excellent',
  is_available BOOLEAN DEFAULT TRUE,
  rental_rate DECIMAL(8,2) DEFAULT 0.00,
  studio_id UUID REFERENCES podcast_studios(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create podcast_bookings table
CREATE TABLE podcast_bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  studio_id UUID NOT NULL REFERENCES podcast_studios(id) ON DELETE CASCADE,
  client_name VARCHAR(255) NOT NULL,
  client_email VARCHAR(255) NOT NULL,
  client_phone VARCHAR(50),
  service_type podcast_service_type NOT NULL,
  start_time TIMESTAMP WITH TIME ZONE NOT NULL,
  end_time TIMESTAMP WITH TIME ZONE NOT NULL,
  duration_hours DECIMAL(4,2) NOT NULL,
  status booking_status DEFAULT 'pending',
  total_cost DECIMAL(8,2) NOT NULL DEFAULT 0.00,
  deposit_paid DECIMAL(8,2) DEFAULT 0.00,
  payment_status podcast_payment_status DEFAULT 'pending',
  project_description TEXT,
  special_requirements TEXT,
  equipment_requested TEXT[],
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create podcast_services table
CREATE TABLE podcast_services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  type podcast_service_type NOT NULL,
  description TEXT,
  base_price DECIMAL(8,2) NOT NULL DEFAULT 0.00,
  hourly_rate DECIMAL(8,2) DEFAULT 0.00,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create podcast_equipment_bookings table
CREATE TABLE podcast_equipment_bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID NOT NULL REFERENCES podcast_bookings(id) ON DELETE CASCADE,
  equipment_id UUID NOT NULL REFERENCES podcast_equipment(id) ON DELETE CASCADE,
  quantity INTEGER DEFAULT 1,
  rental_duration_hours DECIMAL(4,2) NOT NULL,
  rental_cost DECIMAL(8,2) NOT NULL DEFAULT 0.00,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create podcast_projects table
CREATE TABLE podcast_projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID REFERENCES podcast_bookings(id) ON DELETE SET NULL,
  project_name VARCHAR(255) NOT NULL,
  client_name VARCHAR(255) NOT NULL,
  project_type podcast_service_type NOT NULL,
  status VARCHAR(50) DEFAULT 'planning',
  start_date DATE,
  due_date DATE,
  estimated_hours DECIMAL(6,2),
  actual_hours DECIMAL(6,2),
  project_description TEXT,
  deliverables TEXT[],
  progress_notes TEXT,
  final_deliverables TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_podcast_bookings_studio_id ON podcast_bookings(studio_id);
CREATE INDEX idx_podcast_bookings_start_time ON podcast_bookings(start_time);
CREATE INDEX idx_podcast_bookings_status ON podcast_bookings(status);
CREATE INDEX idx_podcast_equipment_studio_id ON podcast_equipment(studio_id);
CREATE INDEX idx_podcast_equipment_type ON podcast_equipment(type);
CREATE INDEX idx_podcast_equipment_bookings_booking_id ON podcast_equipment_bookings(booking_id);
CREATE INDEX idx_podcast_projects_booking_id ON podcast_projects(booking_id);

-- Create function to calculate booking cost
CREATE OR REPLACE FUNCTION calculate_podcast_booking_cost()
RETURNS TRIGGER AS $$
DECLARE
  studio_rate DECIMAL(8,2);
  studio_setup_fee DECIMAL(8,2);
  equipment_cost DECIMAL(8,2) := 0;
BEGIN
  -- Get the hourly rate and setup fee for the studio
  SELECT hourly_rate, setup_fee INTO studio_rate, studio_setup_fee
  FROM podcast_studios 
  WHERE id = NEW.studio_id;
  
  -- Calculate base cost
  NEW.total_cost := (studio_rate * NEW.duration_hours) + COALESCE(studio_setup_fee, 0);
  
  -- Add equipment rental costs
  SELECT COALESCE(SUM(rental_cost), 0) INTO equipment_cost
  FROM podcast_equipment_bookings
  WHERE booking_id = NEW.id;
  
  NEW.total_cost := NEW.total_cost + equipment_cost;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for cost calculation
CREATE TRIGGER trigger_calculate_podcast_booking_cost
  BEFORE INSERT OR UPDATE ON podcast_bookings
  FOR EACH ROW
  EXECUTE FUNCTION calculate_podcast_booking_cost();

-- Create function to check booking conflicts
CREATE OR REPLACE FUNCTION check_podcast_booking_conflicts()
RETURNS TRIGGER AS $$
BEGIN
  -- Check for overlapping bookings in the same studio
  IF EXISTS (
    SELECT 1 FROM podcast_bookings
    WHERE studio_id = NEW.studio_id
    AND id != COALESCE(NEW.id, '00000000-0000-0000-0000-000000000000'::uuid)
    AND status IN ('confirmed', 'in_progress')
    AND (
      (NEW.start_time >= start_time AND NEW.start_time < end_time) OR
      (NEW.end_time > start_time AND NEW.end_time <= end_time) OR
      (NEW.start_time <= start_time AND NEW.end_time >= end_time)
    )
  ) THEN
    RAISE EXCEPTION 'Booking conflicts with existing reservation';
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for conflict checking
CREATE TRIGGER trigger_check_podcast_booking_conflicts
  BEFORE INSERT OR UPDATE ON podcast_bookings
  FOR EACH ROW
  EXECUTE FUNCTION check_podcast_booking_conflicts();

-- Enable RLS
ALTER TABLE podcast_studios ENABLE ROW LEVEL SECURITY;
ALTER TABLE podcast_equipment ENABLE ROW LEVEL SECURITY;
ALTER TABLE podcast_bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE podcast_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE podcast_equipment_bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE podcast_projects ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "Allow all operations on podcast_studios" ON podcast_studios FOR ALL USING (true);
CREATE POLICY "Allow all operations on podcast_equipment" ON podcast_equipment FOR ALL USING (true);
CREATE POLICY "Allow all operations on podcast_bookings" ON podcast_bookings FOR ALL USING (true);
CREATE POLICY "Allow all operations on podcast_services" ON podcast_services FOR ALL USING (true);
CREATE POLICY "Allow all operations on podcast_equipment_bookings" ON podcast_equipment_bookings FOR ALL USING (true);
CREATE POLICY "Allow all operations on podcast_projects" ON podcast_projects FOR ALL USING (true);

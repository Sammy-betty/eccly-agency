-- Create enums for web development
CREATE TYPE project_status AS ENUM ('planning', 'in_progress', 'review', 'testing', 'completed', 'on_hold', 'cancelled');
CREATE TYPE project_priority AS ENUM ('low', 'medium', 'high', 'urgent');
CREATE TYPE technology_type AS ENUM ('frontend', 'backend', 'database', 'framework', 'library', 'tool', 'service', 'other');
CREATE TYPE task_status AS ENUM ('todo', 'in_progress', 'review', 'completed', 'blocked');
CREATE TYPE client_status AS ENUM ('prospect', 'active', 'completed', 'inactive');

-- Create web_clients table
CREATE TABLE web_clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_name VARCHAR(255) NOT NULL,
  contact_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  website VARCHAR(255),
  industry VARCHAR(100),
  company_size VARCHAR(50),
  status client_status DEFAULT 'prospect',
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create web_projects table
CREATE TABLE web_projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID NOT NULL REFERENCES web_clients(id) ON DELETE CASCADE,
  project_name VARCHAR(255) NOT NULL,
  description TEXT,
  project_type VARCHAR(100) NOT NULL, -- e.g., 'website', 'web_app', 'ecommerce', 'api'
  status project_status DEFAULT 'planning',
  priority project_priority DEFAULT 'medium',
  start_date DATE,
  due_date DATE,
  completion_date DATE,
  estimated_hours DECIMAL(8,2),
  actual_hours DECIMAL(8,2) DEFAULT 0.00,
  budget DECIMAL(10,2),
  cost DECIMAL(10,2) DEFAULT 0.00,
  technologies TEXT[],
  features TEXT[],
  requirements TEXT,
  deliverables TEXT[],
  progress_notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create web_tasks table
CREATE TABLE web_tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES web_projects(id) ON DELETE CASCADE,
  task_name VARCHAR(255) NOT NULL,
  description TEXT,
  status task_status DEFAULT 'todo',
  priority project_priority DEFAULT 'medium',
  assigned_to VARCHAR(255),
  estimated_hours DECIMAL(6,2),
  actual_hours DECIMAL(6,2) DEFAULT 0.00,
  start_date DATE,
  due_date DATE,
  completion_date DATE,
  dependencies TEXT[],
  tags TEXT[],
  progress_notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create web_technologies table
CREATE TABLE web_technologies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  type technology_type NOT NULL,
  description TEXT,
  version VARCHAR(50),
  is_active BOOLEAN DEFAULT TRUE,
  documentation_url VARCHAR(500),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create web_project_technologies table (many-to-many relationship)
CREATE TABLE web_project_technologies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES web_projects(id) ON DELETE CASCADE,
  technology_id UUID NOT NULL REFERENCES web_technologies(id) ON DELETE CASCADE,
  version VARCHAR(50),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(project_id, technology_id)
);

-- Create web_deliverables table
CREATE TABLE web_deliverables (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES web_projects(id) ON DELETE CASCADE,
  deliverable_name VARCHAR(255) NOT NULL,
  description TEXT,
  type VARCHAR(100) NOT NULL, -- e.g., 'design', 'code', 'documentation', 'testing'
  status VARCHAR(50) DEFAULT 'pending',
  due_date DATE,
  completion_date DATE,
  file_path VARCHAR(500),
  file_size BIGINT,
  version VARCHAR(50),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create web_time_entries table
CREATE TABLE web_time_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES web_projects(id) ON DELETE CASCADE,
  task_id UUID REFERENCES web_tasks(id) ON DELETE SET NULL,
  description TEXT NOT NULL,
  hours_worked DECIMAL(6,2) NOT NULL,
  date_worked DATE NOT NULL,
  hourly_rate DECIMAL(8,2),
  total_cost DECIMAL(8,2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create web_invoices table
CREATE TABLE web_invoices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES web_projects(id) ON DELETE CASCADE,
  invoice_number VARCHAR(100) NOT NULL UNIQUE,
  issue_date DATE NOT NULL,
  due_date DATE NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  tax_amount DECIMAL(10,2) DEFAULT 0.00,
  total_amount DECIMAL(10,2) NOT NULL,
  status VARCHAR(50) DEFAULT 'draft', -- draft, sent, paid, overdue
  payment_date DATE,
  payment_method VARCHAR(100),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_web_projects_client_id ON web_projects(client_id);
CREATE INDEX idx_web_projects_status ON web_projects(status);
CREATE INDEX idx_web_projects_due_date ON web_projects(due_date);
CREATE INDEX idx_web_tasks_project_id ON web_tasks(project_id);
CREATE INDEX idx_web_tasks_status ON web_tasks(status);
CREATE INDEX idx_web_tasks_assigned_to ON web_tasks(assigned_to);
CREATE INDEX idx_web_deliverables_project_id ON web_deliverables(project_id);
CREATE INDEX idx_web_time_entries_project_id ON web_time_entries(project_id);
CREATE INDEX idx_web_time_entries_date ON web_time_entries(date_worked);
CREATE INDEX idx_web_invoices_project_id ON web_invoices(project_id);
CREATE INDEX idx_web_invoices_status ON web_invoices(status);

-- Create function to calculate project cost
CREATE OR REPLACE FUNCTION calculate_web_project_cost()
RETURNS TRIGGER AS $$
DECLARE
  total_time_cost DECIMAL(10,2) := 0;
  total_hours DECIMAL(8,2) := 0;
BEGIN
  -- Calculate total cost from time entries
  SELECT COALESCE(SUM(total_cost), 0), COALESCE(SUM(hours_worked), 0)
  INTO total_time_cost, total_hours
  FROM web_time_entries
  WHERE project_id = NEW.id;
  
  -- Update project with calculated values
  NEW.actual_hours := total_hours;
  NEW.cost := total_time_cost;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for cost calculation
CREATE TRIGGER trigger_calculate_web_project_cost
  BEFORE UPDATE ON web_projects
  FOR EACH ROW
  EXECUTE FUNCTION calculate_web_project_cost();

-- Create function to calculate time entry cost
CREATE OR REPLACE FUNCTION calculate_time_entry_cost()
RETURNS TRIGGER AS $$
BEGIN
  -- Calculate total cost if hourly rate is provided
  IF NEW.hourly_rate IS NOT NULL AND NEW.hourly_rate > 0 THEN
    NEW.total_cost := NEW.hours_worked * NEW.hourly_rate;
  ELSE
    NEW.total_cost := 0;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for time entry cost calculation
CREATE TRIGGER trigger_calculate_time_entry_cost
  BEFORE INSERT OR UPDATE ON web_time_entries
  FOR EACH ROW
  EXECUTE FUNCTION calculate_time_entry_cost();

-- Enable RLS
ALTER TABLE web_clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE web_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE web_tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE web_technologies ENABLE ROW LEVEL SECURITY;
ALTER TABLE web_project_technologies ENABLE ROW LEVEL SECURITY;
ALTER TABLE web_deliverables ENABLE ROW LEVEL SECURITY;
ALTER TABLE web_time_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE web_invoices ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "Allow all operations on web_clients" ON web_clients FOR ALL USING (true);
CREATE POLICY "Allow all operations on web_projects" ON web_projects FOR ALL USING (true);
CREATE POLICY "Allow all operations on web_tasks" ON web_tasks FOR ALL USING (true);
CREATE POLICY "Allow all operations on web_technologies" ON web_technologies FOR ALL USING (true);
CREATE POLICY "Allow all operations on web_project_technologies" ON web_project_technologies FOR ALL USING (true);
CREATE POLICY "Allow all operations on web_deliverables" ON web_deliverables FOR ALL USING (true);
CREATE POLICY "Allow all operations on web_time_entries" ON web_time_entries FOR ALL USING (true);
CREATE POLICY "Allow all operations on web_invoices" ON web_invoices FOR ALL USING (true);

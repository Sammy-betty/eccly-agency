-- Access Control Schema
-- This migration creates tables for workspace access permissions and security

-- Create access types enum
CREATE TYPE access_type AS ENUM (
  'keycard',
  'qr_code',
  'biometric',
  'pin_code',
  'mobile_app',
  'temporary_pass',
  'guest_access'
);

-- Create access levels enum
CREATE TYPE access_level AS ENUM (
  'full_access',
  'restricted_access',
  'guest_access',
  'emergency_access',
  'maintenance_access',
  'no_access'
);

-- Create access status enum
CREATE TYPE access_status AS ENUM (
  'active',
  'inactive',
  'suspended',
  'expired',
  'revoked'
);

-- Access permissions table
CREATE TABLE IF NOT EXISTS access_permissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES user_profiles(id),
  access_type access_type NOT NULL,
  access_level access_level NOT NULL,
  status access_status DEFAULT 'active',
  granted_by UUID NOT NULL REFERENCES user_profiles(id),
  granted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  expires_at TIMESTAMP WITH TIME ZONE,
  access_code VARCHAR(255), -- For keycard, QR code, PIN, etc.
  permissions JSONB, -- Flexible permissions structure
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Access zones table
CREATE TABLE IF NOT EXISTS access_zones (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  location VARCHAR(255),
  floor VARCHAR(50),
  zone_type VARCHAR(50) DEFAULT 'general', -- 'general', 'restricted', 'sensitive', 'public'
  access_level_required access_level DEFAULT 'full_access',
  is_active BOOLEAN DEFAULT TRUE,
  created_by UUID NOT NULL REFERENCES user_profiles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Access logs table
CREATE TABLE IF NOT EXISTS access_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  user_id UUID REFERENCES user_profiles(id),
  zone_id UUID REFERENCES access_zones(id),
  access_type access_type NOT NULL,
  access_code VARCHAR(255),
  action VARCHAR(50) NOT NULL, -- 'granted', 'denied', 'expired', 'revoked'
  ip_address INET,
  user_agent TEXT,
  location VARCHAR(255),
  success BOOLEAN NOT NULL,
  failure_reason TEXT,
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Access schedules table
CREATE TABLE IF NOT EXISTS access_schedules (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  permission_id UUID NOT NULL REFERENCES access_permissions(id) ON DELETE CASCADE,
  day_of_week INTEGER NOT NULL CHECK (day_of_week >= 0 AND day_of_week <= 6), -- 0=Sunday, 6=Saturday
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Guest access table
CREATE TABLE IF NOT EXISTS guest_access (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  guest_name VARCHAR(255) NOT NULL,
  guest_email VARCHAR(255),
  guest_phone VARCHAR(50),
  company VARCHAR(255),
  host_user_id UUID NOT NULL REFERENCES user_profiles(id),
  access_type access_type DEFAULT 'temporary_pass',
  access_code VARCHAR(255),
  granted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
  zones_allowed UUID[], -- Array of zone IDs
  purpose TEXT,
  status access_status DEFAULT 'active',
  checked_in BOOLEAN DEFAULT FALSE,
  checked_in_at TIMESTAMP WITH TIME ZONE,
  checked_out_at TIMESTAMP WITH TIME ZONE,
  notes TEXT,
  created_by UUID NOT NULL REFERENCES user_profiles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Security incidents table
CREATE TABLE IF NOT EXISTS security_incidents (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  incident_type VARCHAR(100) NOT NULL, -- 'unauthorized_access', 'tailgating', 'suspicious_activity', etc.
  severity VARCHAR(20) DEFAULT 'medium' CHECK (severity IN ('low', 'medium', 'high', 'critical')),
  description TEXT NOT NULL,
  location VARCHAR(255),
  reported_by UUID REFERENCES user_profiles(id),
  reported_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  status VARCHAR(20) DEFAULT 'open' CHECK (status IN ('open', 'investigating', 'resolved', 'closed')),
  resolution TEXT,
  resolved_by UUID REFERENCES user_profiles(id),
  resolved_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE access_permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE access_zones ENABLE ROW LEVEL SECURITY;
ALTER TABLE access_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE access_schedules ENABLE ROW LEVEL SECURITY;
ALTER TABLE guest_access ENABLE ROW LEVEL SECURITY;
ALTER TABLE security_incidents ENABLE ROW LEVEL SECURITY;

-- RLS Policies for access_permissions
CREATE POLICY "Users can view access permissions in their tenant" ON access_permissions
  FOR SELECT USING (
    tenant_id IN (
      SELECT tenant_id FROM tenant_members 
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Managers can manage access permissions" ON access_permissions
  FOR ALL USING (
    tenant_id IN (
      SELECT tenant_id FROM tenant_members 
      WHERE user_id = auth.uid() AND role IN ('owner', 'admin', 'manager')
    )
  );

-- RLS Policies for access_zones
CREATE POLICY "Users can view access zones in their tenant" ON access_zones
  FOR SELECT USING (
    tenant_id IN (
      SELECT tenant_id FROM tenant_members 
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Managers can manage access zones" ON access_zones
  FOR ALL USING (
    tenant_id IN (
      SELECT tenant_id FROM tenant_members 
      WHERE user_id = auth.uid() AND role IN ('owner', 'admin', 'manager')
    )
  );

-- RLS Policies for access_logs
CREATE POLICY "Users can view access logs in their tenant" ON access_logs
  FOR SELECT USING (
    tenant_id IN (
      SELECT tenant_id FROM tenant_members 
      WHERE user_id = auth.uid()
    )
  );

-- RLS Policies for guest_access
CREATE POLICY "Users can view guest access in their tenant" ON guest_access
  FOR SELECT USING (
    tenant_id IN (
      SELECT tenant_id FROM tenant_members 
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can manage guest access they created" ON guest_access
  FOR ALL USING (
    created_by = auth.uid() OR
    tenant_id IN (
      SELECT tenant_id FROM tenant_members 
      WHERE user_id = auth.uid() AND role IN ('owner', 'admin', 'manager')
    )
  );

-- RLS Policies for security_incidents
CREATE POLICY "Users can view security incidents in their tenant" ON security_incidents
  FOR SELECT USING (
    tenant_id IN (
      SELECT tenant_id FROM tenant_members 
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Managers can manage security incidents" ON security_incidents
  FOR ALL USING (
    tenant_id IN (
      SELECT tenant_id FROM tenant_members 
      WHERE user_id = auth.uid() AND role IN ('owner', 'admin', 'manager')
    )
  );

-- Create indexes for better performance
CREATE INDEX idx_access_permissions_user_id ON access_permissions(user_id);
CREATE INDEX idx_access_permissions_status ON access_permissions(status);
CREATE INDEX idx_access_permissions_expires_at ON access_permissions(expires_at);
CREATE INDEX idx_access_logs_user_id ON access_logs(user_id);
CREATE INDEX idx_access_logs_timestamp ON access_logs(timestamp);
CREATE INDEX idx_access_logs_success ON access_logs(success);
CREATE INDEX idx_guest_access_host_user_id ON guest_access(host_user_id);
CREATE INDEX idx_guest_access_expires_at ON guest_access(expires_at);
CREATE INDEX idx_guest_access_status ON guest_access(status);
CREATE INDEX idx_security_incidents_severity ON security_incidents(severity);
CREATE INDEX idx_security_incidents_status ON security_incidents(status);
CREATE INDEX idx_security_incidents_reported_at ON security_incidents(reported_at);

-- Create function to log access attempts
CREATE OR REPLACE FUNCTION log_access_attempt(
  p_user_id UUID,
  p_zone_id UUID,
  p_access_type access_type,
  p_access_code VARCHAR(255),
  p_action VARCHAR(50),
  p_success BOOLEAN,
  p_failure_reason TEXT DEFAULT NULL
)
RETURNS VOID AS $$
BEGIN
  INSERT INTO access_logs (
    tenant_id,
    user_id,
    zone_id,
    access_type,
    access_code,
    action,
    success,
    failure_reason,
    timestamp
  ) VALUES (
    (SELECT tenant_id FROM tenant_members WHERE user_id = p_user_id LIMIT 1),
    p_user_id,
    p_zone_id,
    p_access_type,
    p_access_code,
    p_action,
    p_success,
    p_failure_reason,
    NOW()
  );
END;
$$ LANGUAGE plpgsql;

-- Create function to check access permissions
CREATE OR REPLACE FUNCTION check_access_permission(
  p_user_id UUID,
  p_zone_id UUID,
  p_access_type access_type
)
RETURNS BOOLEAN AS $$
DECLARE
  has_permission BOOLEAN := FALSE;
  current_time TIMESTAMP WITH TIME ZONE := NOW();
BEGIN
  -- Check if user has active permission for the zone
  SELECT EXISTS(
    SELECT 1 FROM access_permissions ap
    JOIN access_zones az ON az.access_level_required = ap.access_level
    WHERE ap.user_id = p_user_id
    AND az.id = p_zone_id
    AND ap.status = 'active'
    AND ap.access_type = p_access_type
    AND (ap.expires_at IS NULL OR ap.expires_at > current_time)
    AND EXISTS(
      SELECT 1 FROM access_schedules s
      WHERE s.permission_id = ap.id
      AND s.day_of_week = EXTRACT(DOW FROM current_time)
      AND s.start_time <= current_time::time
      AND s.end_time >= current_time::time
      AND s.is_active = TRUE
    )
  ) INTO has_permission;
  
  RETURN has_permission;
END;
$$ LANGUAGE plpgsql;

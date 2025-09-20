import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { KeyRound, Plus, Search, Shield, Users, Clock, AlertTriangle, CheckCircle, Lock, Unlock, Eye, UserCheck, Settings, Edit, Trash2, MoreHorizontal, Download, BarChart3, TrendingUp, Activity } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/lib/supabase";

interface AccessPermission {
  id: string;
  user_id: string;
  access_type: string;
  access_level: string;
  status: string;
  granted_by: string;
  granted_at: string;
  expires_at: string;
  access_code: string;
  permissions: any;
  notes: string;
  user_name: string;
  user_email: string;
}

interface AccessLog {
  id: string;
  user_id: string;
  zone_id: string;
  access_type: string;
  access_code: string;
  action: string;
  ip_address: string;
  user_agent: string;
  location: string;
  success: boolean;
  failure_reason: string;
  timestamp: string;
  user_name: string;
  zone_name: string;
}

interface AccessZone {
  id: string;
  name: string;
  description: string;
  location: string;
  floor: string;
  zone_type: string;
  access_level_required: string;
  is_active: boolean;
}

interface GuestAccess {
  id: string;
  guest_name: string;
  guest_email: string;
  guest_phone: string;
  company: string;
  host_user_id: string;
  access_type: string;
  access_code: string;
  granted_at: string;
  expires_at: string;
  zones_allowed: string[];
  purpose: string;
  status: string;
  checked_in: boolean;
  checked_in_at: string;
  checked_out_at: string;
  notes: string;
  host_name: string;
}

interface SecurityIncident {
  id: string;
  incident_type: string;
  severity: string;
  description: string;
  location: string;
  reported_by: string;
  reported_at: string;
  status: string;
  resolution: string;
  resolved_by: string;
  resolved_at: string;
  reporter_name: string;
}

const mockAccessLogs = [
  {
    id: "LOG-001",
    person: "Sarah Johnson",
    cardId: "CARD-123456",
    action: "entry",
    location: "Main Entrance",
    timestamp: "2024-01-22T08:15:00",
    status: "success",
    department: "Engineering"
  },
  {
    id: "LOG-002",
    person: "Alex Thompson",
    cardId: "CARD-789012",
    action: "exit",
    location: "Parking Garage",
    timestamp: "2024-01-22T18:30:00",
    status: "success",
    department: "Engineering"
  },
  {
    id: "LOG-003",
    person: "Unknown User",
    cardId: "CARD-INVALID",
    action: "entry",
    location: "Executive Floor",
    timestamp: "2024-01-22T14:20:00",
    status: "denied",
    department: "Unknown"
  },
  {
    id: "LOG-004",
    person: "Emily Davis",
    cardId: "CARD-345678",
    action: "entry",
    location: "Conference Room A",
    timestamp: "2024-01-22T10:45:00",
    status: "success",
    department: "Design"
  }
];

const mockAccessCards = [
  {
    id: "CARD-123456",
    holder: "Sarah Johnson",
    email: "sarah@company.com",
    department: "Engineering",
    role: "Senior Developer",
    status: "active",
    issued: "2024-01-01",
    expires: "2024-12-31",
    accessLevel: "Level 3",
    lastUsed: "2024-01-22T08:15:00",
    permissions: ["Main Building", "Parking", "Meeting Rooms", "Engineering Floor"]
  },
  {
    id: "CARD-789012",
    holder: "Alex Thompson",
    email: "alex@company.com",
    department: "Engineering",
    role: "Team Lead",
    status: "active",
    issued: "2024-01-01",
    expires: "2024-12-31",
    accessLevel: "Level 4",
    lastUsed: "2024-01-22T18:30:00",
    permissions: ["Main Building", "Parking", "Meeting Rooms", "Engineering Floor", "Server Room"]
  },
  {
    id: "CARD-345678",
    holder: "Emily Davis",
    email: "emily@company.com",
    department: "Design",
    role: "UI/UX Designer",
    status: "active",
    issued: "2024-01-15",
    expires: "2024-12-31",
    accessLevel: "Level 2",
    lastUsed: "2024-01-22T10:45:00",
    permissions: ["Main Building", "Parking", "Meeting Rooms", "Design Studio"]
  },
  {
    id: "CARD-901234",
    holder: "Mike Wilson",
    email: "mike@company.com",
    department: "Management",
    role: "Project Manager",
    status: "suspended",
    issued: "2023-12-01",
    expires: "2024-11-30",
    accessLevel: "Level 5",
    lastUsed: "2024-01-15T16:20:00",
    permissions: ["All Areas", "Executive Floor", "Server Room", "Roof Access"]
  }
];

const accessLevels = [
  {
    level: "Level 1",
    name: "Visitor",
    description: "Basic access to common areas",
    areas: ["Lobby", "Restrooms", "Cafeteria"],
    color: "bg-gray-100 text-gray-800"
  },
  {
    level: "Level 2",
    name: "Employee",
    description: "Standard employee access",
    areas: ["Main Building", "Parking", "Meeting Rooms", "Department Areas"],
    color: "bg-blue-100 text-blue-800"
  },
  {
    level: "Level 3",
    name: "Senior Employee",
    description: "Enhanced access for senior staff",
    areas: ["Level 2 +", "Storage Areas", "Equipment Rooms"],
    color: "bg-green-100 text-green-800"
  },
  {
    level: "Level 4",
    name: "Team Lead",
    description: "Management level access",
    areas: ["Level 3 +", "Server Room", "Data Center"],
    color: "bg-purple-100 text-purple-800"
  },
  {
    level: "Level 5",
    name: "Executive",
    description: "Full building access",
    areas: ["All Areas", "Executive Floor", "Roof Access", "Security Office"],
    color: "bg-red-100 text-red-800"
  }
];

export default function AccessControl() {
  const [view, setView] = useState("logs");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterLevel, setFilterLevel] = useState("all");
  const [permissions, setPermissions] = useState<AccessPermission[]>([]);
  const [accessLogs, setAccessLogs] = useState<AccessLog[]>([]);
  const [zones, setZones] = useState<AccessZone[]>([]);
  const [guestAccess, setGuestAccess] = useState<GuestAccess[]>([]);
  const [incidents, setIncidents] = useState<SecurityIncident[]>([]);
  const [loading, setLoading] = useState(true);
  const [isNewPermissionDialogOpen, setIsNewPermissionDialogOpen] = useState(false);
  const [isNewGuestDialogOpen, setIsNewGuestDialogOpen] = useState(false);
  const [analytics, setAnalytics] = useState({
    totalPermissions: 0,
    activePermissions: 0,
    todayEntries: 0,
    securityAlerts: 0,
    currentOccupancy: 0,
    guestAccess: 0,
    accessTypeDistribution: {} as Record<string, number>,
    accessLevelDistribution: {} as Record<string, number>,
    hourlyAccessPattern: {} as Record<string, number>,
    zoneAccessStats: {} as Record<string, number>,
    incidentSeverityDistribution: {} as Record<string, number>
  });
  const [newPermission, setNewPermission] = useState({
    user_id: '',
    access_type: '',
    access_level: '',
    expires_at: '',
    access_code: '',
    notes: ''
  });
  const [newGuest, setNewGuest] = useState({
    guest_name: '',
    guest_email: '',
    guest_phone: '',
    company: '',
    access_type: '',
    expires_at: '',
    zones_allowed: [] as string[],
    purpose: '',
    notes: ''
  });
  const { toast } = useToast();

  useEffect(() => {
    loadPermissions();
    loadAccessLogs();
    loadZones();
    loadGuestAccess();
    loadIncidents();
    loadAnalytics();
  }, []);

  const loadPermissions = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('access_permissions')
        .select(`
          *,
          user_profiles!inner(first_name, last_name, email)
        `)
        .eq('tenant_id', '00000000-0000-0000-0000-000000000001')
        .order('granted_at', { ascending: false });

      if (error) throw error;
      
      const permissionsWithUserInfo = data?.map(permission => ({
        ...permission,
        user_name: `${permission.user_profiles.first_name} ${permission.user_profiles.last_name}`,
        user_email: permission.user_profiles.email
      })) || [];
      
      setPermissions(permissionsWithUserInfo);
    } catch (error) {
      console.error('Error loading access permissions:', error);
      toast({
        title: "Error",
        description: "Failed to load access permissions",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const loadAccessLogs = async () => {
    try {
      const { data, error } = await supabase
        .from('access_logs')
        .select(`
          *,
          user_profiles(first_name, last_name),
          access_zones(name)
        `)
        .eq('tenant_id', '00000000-0000-0000-0000-000000000001')
        .order('timestamp', { ascending: false })
        .limit(50);

      if (error) throw error;
      
      const logsWithInfo = data?.map(log => ({
        ...log,
        user_name: log.user_profiles ? `${log.user_profiles.first_name} ${log.user_profiles.last_name}` : 'Unknown User',
        zone_name: log.access_zones?.name || 'Unknown Zone'
      })) || [];
      
      setAccessLogs(logsWithInfo);
    } catch (error) {
      console.error('Error loading access logs:', error);
      toast({
        title: "Error",
        description: "Failed to load access logs",
        variant: "destructive"
      });
    }
  };

  const loadZones = async () => {
    try {
      const { data, error } = await supabase
        .from('access_zones')
        .select('*')
        .eq('tenant_id', '00000000-0000-0000-0000-000000000001')
        .eq('is_active', true)
        .order('name');

      if (error) throw error;
      setZones(data || []);
    } catch (error) {
      console.error('Error loading access zones:', error);
      toast({
        title: "Error",
        description: "Failed to load access zones",
        variant: "destructive"
      });
    }
  };

  const loadGuestAccess = async () => {
    try {
      const { data, error } = await supabase
        .from('guest_access')
        .select(`
          *,
          user_profiles!inner(first_name, last_name)
        `)
        .eq('tenant_id', '00000000-0000-0000-0000-000000000001')
        .order('granted_at', { ascending: false });

      if (error) throw error;
      
      const guestsWithHostInfo = data?.map(guest => ({
        ...guest,
        host_name: `${guest.user_profiles.first_name} ${guest.user_profiles.last_name}`
      })) || [];
      
      setGuestAccess(guestsWithHostInfo);
    } catch (error) {
      console.error('Error loading guest access:', error);
      toast({
        title: "Error",
        description: "Failed to load guest access",
        variant: "destructive"
      });
    }
  };

  const loadIncidents = async () => {
    try {
      const { data, error } = await supabase
        .from('security_incidents')
        .select(`
          *,
          user_profiles(first_name, last_name)
        `)
        .eq('tenant_id', '00000000-0000-0000-0000-000000000001')
        .order('reported_at', { ascending: false });

      if (error) throw error;
      
      const incidentsWithReporterInfo = data?.map(incident => ({
        ...incident,
        reporter_name: incident.user_profiles ? `${incident.user_profiles.first_name} ${incident.user_profiles.last_name}` : 'Unknown'
      })) || [];
      
      setIncidents(incidentsWithReporterInfo);
    } catch (error) {
      console.error('Error loading security incidents:', error);
      toast({
        title: "Error",
        description: "Failed to load security incidents",
        variant: "destructive"
      });
    }
  };

  const loadAnalytics = async () => {
    try {
      const totalPermissions = permissions.length;
      const activePermissions = permissions.filter(p => p.status === 'active').length;
      const todayEntries = accessLogs.filter(log => {
        const logDate = new Date(log.timestamp);
        const today = new Date();
        return logDate.toDateString() === today.toDateString() && log.success;
      }).length;
      const securityAlerts = accessLogs.filter(log => !log.success).length;
      const currentOccupancy = accessLogs.filter(log => {
        const logDate = new Date(log.timestamp);
        const now = new Date();
        const diffHours = (now.getTime() - logDate.getTime()) / (1000 * 60 * 60);
        return log.success && log.action === 'granted' && diffHours < 8; // Assume 8-hour work day
      }).length;
      const guestAccessCount = guestAccess.filter(g => g.status === 'active').length;

      // Calculate access type distribution
      const accessTypeDistribution = permissions.reduce((acc, permission) => {
        acc[permission.access_type] = (acc[permission.access_type] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      // Calculate access level distribution
      const accessLevelDistribution = permissions.reduce((acc, permission) => {
        acc[permission.access_level] = (acc[permission.access_level] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      // Calculate hourly access pattern
      const hourlyAccessPattern = accessLogs.reduce((acc, log) => {
        const hour = new Date(log.timestamp).getHours();
        const hourKey = `${hour}:00`;
        acc[hourKey] = (acc[hourKey] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      // Calculate zone access statistics
      const zoneAccessStats = accessLogs.reduce((acc, log) => {
        acc[log.zone_name] = (acc[log.zone_name] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      // Calculate incident severity distribution
      const incidentSeverityDistribution = incidents.reduce((acc, incident) => {
        acc[incident.severity] = (acc[incident.severity] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      setAnalytics({
        totalPermissions,
        activePermissions,
        todayEntries,
        securityAlerts,
        currentOccupancy,
        guestAccess: guestAccessCount,
        accessTypeDistribution,
        accessLevelDistribution,
        hourlyAccessPattern,
        zoneAccessStats,
        incidentSeverityDistribution
      });
    } catch (error) {
      console.error('Error loading analytics:', error);
    }
  };

  const handleCreatePermission = async () => {
    try {
      const { error } = await supabase
        .from('access_permissions')
        .insert([{
          tenant_id: '00000000-0000-0000-0000-000000000001',
          ...newPermission,
          granted_by: '00000000-0000-0000-0000-000000000001'
        }]);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Access permission created successfully"
      });

      setNewPermission({
        user_id: '',
        access_type: '',
        access_level: '',
        expires_at: '',
        access_code: '',
        notes: ''
      });

      setIsNewPermissionDialogOpen(false);
      loadPermissions();
      loadAnalytics();
    } catch (error) {
      console.error('Error creating access permission:', error);
      toast({
        title: "Error",
        description: "Failed to create access permission",
        variant: "destructive"
      });
    }
  };

  const handleCreateGuestAccess = async () => {
    try {
      const { error } = await supabase
        .from('guest_access')
        .insert([{
          tenant_id: '00000000-0000-0000-0000-000000000001',
          ...newGuest,
          host_user_id: '00000000-0000-0000-0000-000000000001',
          created_by: '00000000-0000-0000-0000-000000000001'
        }]);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Guest access created successfully"
      });

      setNewGuest({
        guest_name: '',
        guest_email: '',
        guest_phone: '',
        company: '',
        access_type: '',
        expires_at: '',
        zones_allowed: [],
        purpose: '',
        notes: ''
      });

      setIsNewGuestDialogOpen(false);
      loadGuestAccess();
      loadAnalytics();
    } catch (error) {
      console.error('Error creating guest access:', error);
      toast({
        title: "Error",
        description: "Failed to create guest access",
        variant: "destructive"
      });
    }
  };

  const exportAccessLogs = () => {
    if (accessLogs.length === 0) {
      toast({
        title: "No Data",
        description: "No access logs to export",
        variant: "destructive"
      });
      return;
    }

    const logData = accessLogs.map(log => ({
      'ID': log.id,
      'User': log.user_name,
      'Zone': log.zone_name,
      'Action': log.action,
      'Access Type': log.access_type,
      'Access Code': log.access_code,
      'Success': log.success ? 'Yes' : 'No',
      'Failure Reason': log.failure_reason || '',
      'Location': log.location || '',
      'IP Address': log.ip_address || '',
      'Timestamp': new Date(log.timestamp).toLocaleString()
    }));

    const csvContent = [
      Object.keys(logData[0]).join(','),
      ...logData.map(row => Object.values(row).map(value => 
        typeof value === 'string' && value.includes(',') ? `"${value}"` : value
      ).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `access-logs-export-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    toast({
      title: "Export Complete",
      description: `${accessLogs.length} access logs exported successfully`
    });
  };

  const filteredLogs = accessLogs.filter(log => {
    const matchesSearch = log.user_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.zone_name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || (filterStatus === "success" && log.success) || (filterStatus === "denied" && !log.success);
    return matchesSearch && matchesStatus;
  });

  const filteredCards = permissions.filter(permission => {
    const matchesSearch = permission.user_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         permission.user_email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || permission.status === filterStatus;
    const matchesLevel = filterLevel === "all" || permission.access_level === filterLevel;
    return matchesSearch && matchesStatus && matchesLevel;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "success": return "bg-green-100 text-green-800";
      case "denied": return "bg-red-100 text-red-800";
      case "active": return "bg-green-100 text-green-800";
      case "suspended": return "bg-red-100 text-red-800";
      case "expired": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getActionColor = (action: string) => {
    switch (action) {
      case "entry": return "bg-blue-100 text-blue-800";
      case "exit": return "bg-orange-100 text-orange-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const formatDateTime = (dateTime: string) => {
    const date = new Date(dateTime);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const accessStats = {
    totalCards: analytics.totalPermissions,
    activeCards: analytics.activePermissions,
    todayEntries: analytics.todayEntries,
    securityAlerts: analytics.securityAlerts,
    currentOccupancy: analytics.currentOccupancy
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Access Control</h1>
          <p className="text-muted-foreground">Manage workspace access permissions and security</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={exportAccessLogs}>
            <Download className="w-4 h-4 mr-2" />
            Export Logs
          </Button>
          <Dialog open={isNewGuestDialogOpen} onOpenChange={setIsNewGuestDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <UserCheck className="w-4 h-4 mr-2" />
                Guest Access
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create Guest Access</DialogTitle>
                <DialogDescription>Grant temporary access to a guest</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="guest-name">Guest Name</Label>
                    <Input 
                      id="guest-name" 
                      placeholder="Enter guest name" 
                      value={newGuest.guest_name}
                      onChange={(e) => setNewGuest({...newGuest, guest_name: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="guest-email">Email</Label>
                    <Input 
                      id="guest-email" 
                      type="email" 
                      placeholder="guest@example.com"
                      value={newGuest.guest_email}
                      onChange={(e) => setNewGuest({...newGuest, guest_email: e.target.value})}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="guest-phone">Phone</Label>
                    <Input 
                      id="guest-phone" 
                      type="tel" 
                      placeholder="+1-555-0123"
                      value={newGuest.guest_phone}
                      onChange={(e) => setNewGuest({...newGuest, guest_phone: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="guest-company">Company</Label>
                    <Input 
                      id="guest-company" 
                      placeholder="Company name" 
                      value={newGuest.company}
                      onChange={(e) => setNewGuest({...newGuest, company: e.target.value})}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="guest-access-type">Access Type</Label>
                    <Select value={newGuest.access_type} onValueChange={(value) => setNewGuest({...newGuest, access_type: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select access type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="temporary_pass">Temporary Pass</SelectItem>
                        <SelectItem value="qr_code">QR Code</SelectItem>
                        <SelectItem value="pin_code">PIN Code</SelectItem>
                        <SelectItem value="guest_access">Guest Access</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="guest-expires">Expires At</Label>
                    <Input 
                      id="guest-expires" 
                      type="datetime-local" 
                      value={newGuest.expires_at}
                      onChange={(e) => setNewGuest({...newGuest, expires_at: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="guest-purpose">Purpose</Label>
                  <Input 
                    id="guest-purpose" 
                    placeholder="Purpose of visit" 
                    value={newGuest.purpose}
                    onChange={(e) => setNewGuest({...newGuest, purpose: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="guest-notes">Notes</Label>
                  <Textarea 
                    id="guest-notes" 
                    placeholder="Additional notes" 
                    value={newGuest.notes}
                    onChange={(e) => setNewGuest({...newGuest, notes: e.target.value})}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsNewGuestDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleCreateGuestAccess}>Create Guest Access</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Dialog open={isNewPermissionDialogOpen} onOpenChange={setIsNewPermissionDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Issue Permission
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Issue Access Permission</DialogTitle>
                <DialogDescription>Grant access permission to a user</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="permission-user">User</Label>
                    <Select value={newPermission.user_id} onValueChange={(value) => setNewPermission({...newPermission, user_id: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select user" />
                      </SelectTrigger>
                      <SelectContent>
                        {/* This would be populated with actual users from the database */}
                        <SelectItem value="00000000-0000-0000-0000-000000000002">John Doe</SelectItem>
                        <SelectItem value="00000000-0000-0000-0000-000000000003">Jane Smith</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="permission-type">Access Type</Label>
                    <Select value={newPermission.access_type} onValueChange={(value) => setNewPermission({...newPermission, access_type: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select access type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="keycard">Keycard</SelectItem>
                        <SelectItem value="qr_code">QR Code</SelectItem>
                        <SelectItem value="biometric">Biometric</SelectItem>
                        <SelectItem value="pin_code">PIN Code</SelectItem>
                        <SelectItem value="mobile_app">Mobile App</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="permission-level">Access Level</Label>
                    <Select value={newPermission.access_level} onValueChange={(value) => setNewPermission({...newPermission, access_level: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select access level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="full_access">Full Access</SelectItem>
                        <SelectItem value="restricted_access">Restricted Access</SelectItem>
                        <SelectItem value="guest_access">Guest Access</SelectItem>
                        <SelectItem value="emergency_access">Emergency Access</SelectItem>
                        <SelectItem value="maintenance_access">Maintenance Access</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="permission-expires">Expires At</Label>
                    <Input 
                      id="permission-expires" 
                      type="datetime-local" 
                      value={newPermission.expires_at}
                      onChange={(e) => setNewPermission({...newPermission, expires_at: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="permission-code">Access Code</Label>
                  <Input 
                    id="permission-code" 
                    placeholder="Access code or card number" 
                    value={newPermission.access_code}
                    onChange={(e) => setNewPermission({...newPermission, access_code: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="permission-notes">Notes</Label>
                  <Textarea 
                    id="permission-notes" 
                    placeholder="Additional notes" 
                    value={newPermission.notes}
                    onChange={(e) => setNewPermission({...newPermission, notes: e.target.value})}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsNewPermissionDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleCreatePermission}>Issue Permission</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Access Stats */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Cards</CardTitle>
            <KeyRound className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{accessStats.totalCards}</div>
            <p className="text-xs text-muted-foreground">Issued access cards</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Cards</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{accessStats.activeCards}</div>
            <p className="text-xs text-muted-foreground">Currently active</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Entries</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{accessStats.todayEntries}</div>
            <p className="text-xs text-muted-foreground">Successful entries</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Security Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{accessStats.securityAlerts}</div>
            <p className="text-xs text-muted-foreground">Access denied</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Occupancy</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{accessStats.currentOccupancy}</div>
            <p className="text-xs text-muted-foreground">People in building</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search people or locations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="success">Success</SelectItem>
                <SelectItem value="denied">Denied</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
              </SelectContent>
            </Select>
            {view === "cards" && (
              <Select value={filterLevel} onValueChange={setFilterLevel}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Access Level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  {accessLevels.map(level => (
                    <SelectItem key={level.level} value={level.level}>{level.level}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      <Tabs value={view} onValueChange={setView}>
        <TabsList>
          <TabsTrigger value="logs">Access Logs</TabsTrigger>
          <TabsTrigger value="cards">Access Cards</TabsTrigger>
          <TabsTrigger value="levels">Access Levels</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="logs" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Access Activity</CardTitle>
              <CardDescription>Real-time log of entry and exit events</CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">Loading access logs...</p>
                </div>
              ) : filteredLogs.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No access logs found</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredLogs.map(log => (
                    <div key={log.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback>
                            {log.user_name !== "Unknown User" ? getInitials(log.user_name) : "?"}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-medium">{log.user_name}</h4>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <span>{log.access_code}</span>
                            <span>•</span>
                            <span>{log.access_type}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <span>{log.zone_name}</span>
                            <span>•</span>
                            <span>{formatDateTime(log.timestamp)}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getActionColor(log.action)} variant="outline">
                          {log.action === "granted" ? (
                            <><Unlock className="w-3 h-3 mr-1" /> Granted</>
                          ) : (
                            <><Lock className="w-3 h-3 mr-1" /> Denied</>
                          )}
                        </Badge>
                        <Badge className={getStatusColor(log.success ? "success" : "denied")}>
                          {log.success ? "Success" : "Denied"}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cards" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Access Permission Management</CardTitle>
              <CardDescription>Manage employee access permissions and cards</CardDescription>
            </CardHeader>
            <CardContent>
              {filteredCards.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No access permissions found</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredCards.map(permission => (
                    <div key={permission.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback>
                            {getInitials(permission.user_name)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-medium">{permission.user_name}</h4>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <span>{permission.user_email}</span>
                            <span>•</span>
                            <span>{permission.access_type}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <span>{permission.access_code}</span>
                            <span>•</span>
                            <span>Expires: {permission.expires_at ? new Date(permission.expires_at).toLocaleDateString() : 'Never'}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <Badge className={getStatusColor(permission.status)}>
                            {permission.status}
                          </Badge>
                          <div className="text-sm text-muted-foreground mt-1">{permission.access_level}</div>
                          <div className="text-xs text-muted-foreground">Granted: {new Date(permission.granted_at).toLocaleDateString()}</div>
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent>
                            <DropdownMenuItem>
                              <Eye className="w-4 h-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Edit className="w-4 h-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">
                              <Trash2 className="w-4 h-4 mr-2" />
                              Revoke
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="levels" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {zones.map(zone => (
              <Card key={zone.id}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-5 h-5" />
                    {zone.name}
                  </CardTitle>
                  <CardDescription>{zone.zone_type}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{zone.description}</p>
                  <div>
                    <div className="text-sm text-muted-foreground mb-2">Zone Details:</div>
                    <div className="space-y-1">
                      <div className="text-sm flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 text-green-500" />
                        Location: {zone.location}
                      </div>
                      <div className="text-sm flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 text-green-500" />
                        Floor: {zone.floor}
                      </div>
                      <div className="text-sm flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 text-green-500" />
                        Required Level: {zone.access_level_required}
                      </div>
                    </div>
                  </div>
                  <Badge className={zone.is_active ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}>
                    {zone.is_active ? "Active" : "Inactive"}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="security" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Security Incidents
                </CardTitle>
                <CardDescription>Recent security incidents and alerts</CardDescription>
              </CardHeader>
              <CardContent>
                {incidents.length === 0 ? (
                  <p className="text-muted-foreground text-center py-4">No security incidents reported</p>
                ) : (
                  <div className="space-y-3">
                    {incidents.map(incident => (
                      <div key={incident.id} className="p-3 border rounded-lg">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-medium">{incident.incident_type}</h4>
                            <p className="text-sm text-muted-foreground">{incident.description}</p>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                              <span>{incident.location}</span>
                              <span>•</span>
                              <span>Reported by {incident.reporter_name}</span>
                              <span>•</span>
                              <span>{new Date(incident.reported_at).toLocaleDateString()}</span>
                            </div>
                          </div>
                          <Badge className={
                            incident.severity === 'critical' ? 'bg-red-100 text-red-800' :
                            incident.severity === 'high' ? 'bg-orange-100 text-orange-800' :
                            incident.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-blue-100 text-blue-800'
                          }>
                            {incident.severity}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserCheck className="w-5 h-5" />
                  Guest Access
                </CardTitle>
                <CardDescription>Current guest access permissions</CardDescription>
              </CardHeader>
              <CardContent>
                {guestAccess.length === 0 ? (
                  <p className="text-muted-foreground text-center py-4">No guest access records</p>
                ) : (
                  <div className="space-y-3">
                    {guestAccess.slice(0, 5).map(guest => (
                      <div key={guest.id} className="p-3 border rounded-lg">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-medium">{guest.guest_name}</h4>
                            <p className="text-sm text-muted-foreground">{guest.company}</p>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                              <span>Host: {guest.host_name}</span>
                              <span>•</span>
                              <span>Expires: {new Date(guest.expires_at).toLocaleDateString()}</span>
                            </div>
                          </div>
                          <Badge className={guest.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                            {guest.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Access Overview
                </CardTitle>
                <CardDescription>Current access statistics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Active Permissions</span>
                    <span className="font-medium">{analytics.activePermissions}/{analytics.totalPermissions}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-600 h-2 rounded-full" 
                      style={{ width: `${analytics.totalPermissions > 0 ? (analytics.activePermissions / analytics.totalPermissions) * 100 : 0}%` }}
                    ></div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Today's Entries:</span>
                    <p className="font-medium text-blue-600">{analytics.todayEntries}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Current Occupancy:</span>
                    <p className="font-medium text-purple-600">{analytics.currentOccupancy}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Security Status
                </CardTitle>
                <CardDescription>Security alerts and incidents</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600">{analytics.securityAlerts}</div>
                  <p className="text-sm text-muted-foreground">Security Alerts</p>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Active Guests:</span>
                    <p className="font-medium text-orange-600">{analytics.guestAccess}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Total Incidents:</span>
                    <p className="font-medium text-red-600">{incidents.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <KeyRound className="w-5 h-5" />
                  Access Types
                </CardTitle>
                <CardDescription>Distribution of access types</CardDescription>
              </CardHeader>
              <CardContent>
                {Object.keys(analytics.accessTypeDistribution).length === 0 ? (
                  <p className="text-muted-foreground text-center py-4">No access type data</p>
                ) : (
                  <div className="space-y-3">
                    {Object.entries(analytics.accessTypeDistribution).map(([type, count]) => (
                      <div key={type} className="flex items-center justify-between">
                        <span className="text-sm capitalize">{type.replace('_', ' ')}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: `${analytics.totalPermissions > 0 ? (count / analytics.totalPermissions) * 100 : 0}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium">{count}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Zone Access Statistics
                </CardTitle>
                <CardDescription>Most accessed zones</CardDescription>
              </CardHeader>
              <CardContent>
                {Object.keys(analytics.zoneAccessStats).length === 0 ? (
                  <p className="text-muted-foreground text-center py-4">No zone access data</p>
                ) : (
                  <div className="space-y-3">
                    {Object.entries(analytics.zoneAccessStats)
                      .sort(([,a], [,b]) => b - a)
                      .slice(0, 5)
                      .map(([zone, count]) => (
                      <div key={zone} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p className="font-medium">{zone}</p>
                          <p className="text-sm text-muted-foreground">{count} access attempts</p>
                        </div>
                        <div className="text-right">
                          <div className="w-20 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-green-600 h-2 rounded-full" 
                              style={{ width: `${Math.max(10, (count / Math.max(...Object.values(analytics.zoneAccessStats))) * 100)}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Hourly Access Pattern
                </CardTitle>
                <CardDescription>Access patterns throughout the day</CardDescription>
              </CardHeader>
              <CardContent>
                {Object.keys(analytics.hourlyAccessPattern).length === 0 ? (
                  <p className="text-muted-foreground text-center py-4">No hourly access data</p>
                ) : (
                  <div className="space-y-2">
                    {Object.entries(analytics.hourlyAccessPattern)
                      .sort(([a], [b]) => parseInt(a) - parseInt(b))
                      .map(([hour, count]) => (
                      <div key={hour} className="flex items-center justify-between">
                        <span className="text-sm w-16">{hour}</span>
                        <div className="flex-1 mx-4">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: `${Math.max(5, (count / Math.max(...Object.values(analytics.hourlyAccessPattern))) * 100)}%` }}
                            ></div>
                          </div>
                        </div>
                        <span className="text-sm font-medium w-8">{count}</span>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

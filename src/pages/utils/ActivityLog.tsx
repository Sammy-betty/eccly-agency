import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Activity, 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Clock, 
  User, 
  Building2,
  FileText,
  DollarSign,
  Target,
  Settings,
  AlertTriangle,
  CheckCircle,
  Info,
  RefreshCw,
  Calendar,
  Filter as FilterIcon
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface ActivityLog {
  id: string;
  timestamp: string;
  user: string;
  userEmail: string;
  action: string;
  module: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'info';
  ipAddress: string;
  userAgent: string;
  details: Record<string, any>;
  status: 'success' | 'warning' | 'error' | 'info';
}

const ActivityLog = () => {
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [filteredLogs, setFilteredLogs] = useState<ActivityLog[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedModule, setSelectedModule] = useState('all');
  const [selectedSeverity, setSelectedSeverity] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [dateRange, setDateRange] = useState('7d');
  const [loading, setLoading] = useState(false);
  const [selectedLog, setSelectedLog] = useState<ActivityLog | null>(null);

  const modules = ['all', 'auth', 'crm', 'projects', 'sales', 'finance', 'system', 'api'];
  const severities = ['all', 'low', 'medium', 'high', 'info'];
  const statuses = ['all', 'success', 'warning', 'error', 'info'];
  const dateRanges = [
    { value: '1h', label: 'Last Hour' },
    { value: '24h', label: 'Last 24 Hours' },
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' }
  ];

  useEffect(() => {
    loadMockData();
  }, []);

  useEffect(() => {
    filterLogs();
  }, [logs, searchQuery, selectedModule, selectedSeverity, selectedStatus, dateRange]);

  const loadMockData = () => {
    const mockLogs: ActivityLog[] = [
      {
        id: '1',
        timestamp: '2024-08-27T15:30:00Z',
        user: 'John Doe',
        userEmail: 'john@example.com',
        action: 'login',
        module: 'auth',
        description: 'User logged in successfully',
        severity: 'info',
        ipAddress: '192.168.1.100',
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        details: {
          browser: 'Chrome',
          os: 'Windows 10',
          location: 'New York, US'
        },
        status: 'success'
      },
      {
        id: '2',
        timestamp: '2024-08-27T15:25:00Z',
        user: 'Jane Smith',
        userEmail: 'jane@example.com',
        action: 'create_contact',
        module: 'crm',
        description: 'Created new contact: Mike Johnson',
        severity: 'low',
        ipAddress: '192.168.1.101',
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
        details: {
          contactId: '12345',
          contactName: 'Mike Johnson',
          contactEmail: 'mike@example.com'
        },
        status: 'success'
      },
      {
        id: '3',
        timestamp: '2024-08-27T15:20:00Z',
        user: 'Admin User',
        userEmail: 'admin@example.com',
        action: 'system_backup',
        module: 'system',
        description: 'Automated system backup completed',
        severity: 'medium',
        ipAddress: '192.168.1.1',
        userAgent: 'System Service',
        details: {
          backupSize: '2.5 GB',
          duration: '15 minutes',
          files: 15420
        },
        status: 'success'
      },
      {
        id: '4',
        timestamp: '2024-08-27T15:15:00Z',
        user: 'John Doe',
        userEmail: 'john@example.com',
        action: 'failed_login',
        module: 'auth',
        description: 'Failed login attempt with incorrect password',
        severity: 'high',
        ipAddress: '203.0.113.45',
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        details: {
          reason: 'Invalid password',
          attempts: 3,
          location: 'Unknown'
        },
        status: 'error'
      },
      {
        id: '5',
        timestamp: '2024-08-27T15:10:00Z',
        user: 'Sales Team',
        userEmail: 'sales@example.com',
        action: 'export_data',
        module: 'sales',
        description: 'Exported sales report for Q3 2024',
        severity: 'low',
        ipAddress: '192.168.1.102',
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        details: {
          reportType: 'Sales Report',
          period: 'Q3 2024',
          format: 'PDF',
          records: 1250
        },
        status: 'success'
      },
      {
        id: '6',
        timestamp: '2024-08-27T15:05:00Z',
        user: 'API Client',
        userEmail: 'api@external.com',
        action: 'rate_limit_exceeded',
        module: 'api',
        description: 'API rate limit exceeded for endpoint /api/v1/contacts',
        severity: 'medium',
        ipAddress: '198.51.100.67',
        userAgent: 'API Client v2.1.0',
        details: {
          endpoint: '/api/v1/contacts',
          limit: 1000,
          current: 1050,
          resetTime: '2024-08-27T16:00:00Z'
        },
        status: 'warning'
      }
    ];
    setLogs(mockLogs);
  };

  const filterLogs = () => {
    let filtered = logs;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(log => 
        log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.module.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by module
    if (selectedModule !== 'all') {
      filtered = filtered.filter(log => log.module === selectedModule);
    }

    // Filter by severity
    if (selectedSeverity !== 'all') {
      filtered = filtered.filter(log => log.severity === selectedSeverity);
    }

    // Filter by status
    if (selectedStatus !== 'all') {
      filtered = filtered.filter(log => log.status === selectedStatus);
    }

    // Filter by date range
    const now = new Date();
    const rangeMs = {
      '1h': 60 * 60 * 1000,
      '24h': 24 * 60 * 60 * 1000,
      '7d': 7 * 24 * 60 * 60 * 1000,
      '30d': 30 * 24 * 60 * 60 * 1000,
      '90d': 90 * 24 * 60 * 60 * 1000
    };

    if (dateRange !== 'all' && rangeMs[dateRange as keyof typeof rangeMs]) {
      const cutoff = new Date(now.getTime() - rangeMs[dateRange as keyof typeof rangeMs]);
      filtered = filtered.filter(log => new Date(log.timestamp) >= cutoff);
    }

    setFilteredLogs(filtered);
  };

  const refreshLogs = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    loadMockData();
    setLoading(false);
    toast({
      title: "Logs Refreshed",
      description: "Activity logs have been updated",
    });
  };

  const exportLogs = () => {
    const csvContent = [
      ['Timestamp', 'User', 'Action', 'Module', 'Description', 'Severity', 'Status', 'IP Address'],
      ...filteredLogs.map(log => [
        log.timestamp,
        log.user,
        log.action,
        log.module,
        log.description,
        log.severity,
        log.status,
        log.ipAddress
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `activity-logs-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);

    toast({
      title: "Export Complete",
      description: `${filteredLogs.length} log entries exported to CSV`,
    });
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      case 'info': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'bg-green-100 text-green-800';
      case 'warning': return 'bg-yellow-100 text-yellow-800';
      case 'error': return 'bg-red-100 text-red-800';
      case 'info': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getModuleIcon = (module: string) => {
    switch (module) {
      case 'auth': return <User className="w-4 h-4" />;
      case 'crm': return <Building2 className="w-4 h-4" />;
      case 'projects': return <FileText className="w-4 h-4" />;
      case 'sales': return <DollarSign className="w-4 h-4" />;
      case 'finance': return <DollarSign className="w-4 h-4" />;
      case 'system': return <Settings className="w-4 h-4" />;
      case 'api': return <Activity className="w-4 h-4" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success': return <CheckCircle className="w-4 h-4" />;
      case 'warning': return <AlertTriangle className="w-4 h-4" />;
      case 'error': return <AlertTriangle className="w-4 h-4" />;
      case 'info': return <Info className="w-4 h-4" />;
      default: return <Info className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Activity Log</h1>
          <p className="text-muted-foreground">
            Monitor and track all user activities and system events
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={refreshLogs} disabled={loading}>
            <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button variant="outline" onClick={exportLogs}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Activities</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{logs.length}</div>
            <p className="text-xs text-muted-foreground">
              Last 30 days
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <User className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {new Set(logs.map(log => log.user)).size}
            </div>
            <p className="text-xs text-muted-foreground">
              Unique users
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">High Severity</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {logs.filter(log => log.severity === 'high').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Requires attention
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round((logs.filter(log => log.status === 'success').length / logs.length) * 100)}%
            </div>
            <p className="text-xs text-muted-foreground">
              Successful operations
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search activities, users, or actions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={selectedModule} onValueChange={setSelectedModule}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="All Modules" />
              </SelectTrigger>
              <SelectContent>
                {modules.map((module) => (
                  <SelectItem key={module} value={module}>
                    {module === 'all' ? 'All Modules' : module.charAt(0).toUpperCase() + module.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedSeverity} onValueChange={setSelectedSeverity}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="All Severities" />
              </SelectTrigger>
              <SelectContent>
                {severities.map((severity) => (
                  <SelectItem key={severity} value={severity}>
                    {severity === 'all' ? 'All Severities' : severity.charAt(0).toUpperCase() + severity.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="All Statuses" />
              </SelectTrigger>
              <SelectContent>
                {statuses.map((status) => (
                  <SelectItem key={status} value={status}>
                    {status === 'all' ? 'All Statuses' : status.charAt(0).toUpperCase() + status.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={dateRange} onValueChange={setDateRange}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {dateRanges.map((range) => (
                  <SelectItem key={range.value} value={range.value}>
                    {range.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Activity Logs */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Activity Logs
          </CardTitle>
          <CardDescription>
            {filteredLogs.length} of {logs.length} total entries
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredLogs.map((log) => (
              <div 
                key={log.id} 
                className="flex items-start gap-4 p-4 border rounded-lg hover:bg-muted/50 cursor-pointer"
                onClick={() => setSelectedLog(log)}
              >
                <div className="flex-shrink-0 mt-1">
                  {getModuleIcon(log.module)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-medium text-sm">{log.action.replace(/_/g, ' ')}</h3>
                    <Badge className={getSeverityColor(log.severity)}>
                      {log.severity}
                    </Badge>
                    <Badge className={getStatusColor(log.status)}>
                      {getStatusIcon(log.status)}
                      {log.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {log.description}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      {log.user}
                    </span>
                    <span className="flex items-center gap-1">
                      <Building2 className="w-3 h-3" />
                      {log.module}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(log.timestamp).toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <Activity className="w-3 h-3" />
                      {log.ipAddress}
                    </span>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  <Eye className="w-4 h-4" />
                </Button>
              </div>
            ))}

            {filteredLogs.length === 0 && (
              <div className="text-center py-12">
                <Activity className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">No activities found</h3>
                <p className="text-muted-foreground">
                  Try adjusting your search or filter criteria
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Log Details Modal */}
      {selectedLog && (
        <Card className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <CardContent className="p-6 bg-background rounded-lg shadow-lg max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {getModuleIcon(selectedLog.module)}
                {selectedLog.action.replace(/_/g, ' ')}
              </CardTitle>
              <CardDescription>
                Detailed information about this activity
              </CardDescription>
            </CardHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">User</Label>
                  <p className="text-sm text-muted-foreground mt-1">
                    {selectedLog.user} ({selectedLog.userEmail})
                  </p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Module</Label>
                  <p className="text-sm text-muted-foreground mt-1">
                    {selectedLog.module}
                  </p>
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium">Description</Label>
                <p className="text-sm text-muted-foreground mt-1">
                  {selectedLog.description}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Severity</Label>
                  <Badge className={`mt-1 ${getSeverityColor(selectedLog.severity)}`}>
                    {selectedLog.severity}
                  </Badge>
                </div>
                <div>
                  <Label className="text-sm font-medium">Status</Label>
                  <Badge className={`mt-1 ${getStatusColor(selectedLog.status)}`}>
                    {selectedLog.status}
                  </Badge>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Timestamp</Label>
                  <p className="text-sm text-muted-foreground mt-1">
                    {new Date(selectedLog.timestamp).toLocaleString()}
                  </p>
                </div>
                <div>
                  <Label className="text-sm font-medium">IP Address</Label>
                  <p className="text-sm text-muted-foreground mt-1">
                    {selectedLog.ipAddress}
                  </p>
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium">User Agent</Label>
                <p className="text-sm text-muted-foreground mt-1 font-mono text-xs">
                  {selectedLog.userAgent}
                </p>
              </div>
              {Object.keys(selectedLog.details).length > 0 && (
                <div>
                  <Label className="text-sm font-medium">Additional Details</Label>
                  <div className="mt-2 p-3 bg-muted rounded-lg">
                    <pre className="text-xs text-muted-foreground whitespace-pre-wrap">
                      {JSON.stringify(selectedLog.details, null, 2)}
                    </pre>
                  </div>
                </div>
              )}
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  onClick={() => setSelectedLog(null)}
                  className="flex-1"
                >
                  Close
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ActivityLog;

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Eye,
  EyeOff,
  Lock,
  Key,
  Users,
  Globe,
  Settings,
  Activity
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const APISecurity = () => {
  const [securitySettings, setSecuritySettings] = useState({
    rateLimiting: true,
    corsEnabled: true,
    sslRequired: true,
    apiKeyValidation: true,
    requestLogging: true,
    ipWhitelist: false
  });

  const [ipWhitelist, setIpWhitelist] = useState<string[]>(['192.168.1.1', '10.0.0.1']);
  const [newIp, setNewIp] = useState('');

  const securityEvents = [
    {
      id: '1',
      type: 'suspicious',
      message: 'Multiple failed authentication attempts from IP 203.0.113.45',
      timestamp: '2024-08-27T15:30:00Z',
      severity: 'high'
    },
    {
      id: '2',
      type: 'rate_limit',
      message: 'Rate limit exceeded for API key sk_live_1234567890abcdef',
      timestamp: '2024-08-27T14:45:00Z',
      severity: 'medium'
    },
    {
      id: '3',
      type: 'unauthorized',
      message: 'Unauthorized access attempt to /api/v1/admin',
      timestamp: '2024-08-27T13:20:00Z',
      severity: 'high'
    },
    {
      id: '4',
      type: 'success',
      message: 'Security scan completed - no vulnerabilities found',
      timestamp: '2024-08-27T12:00:00Z',
      severity: 'low'
    }
  ];

  const securityMetrics = {
    totalThreats: 12,
    blockedRequests: 156,
    suspiciousIPs: 8,
    securityScore: 92
  };

  const handleSettingChange = (setting: string, value: boolean) => {
    setSecuritySettings(prev => ({ ...prev, [setting]: value }));
    toast({
      title: "Setting Updated",
      description: `${setting.replace(/([A-Z])/g, ' $1').toLowerCase()} ${value ? 'enabled' : 'disabled'}`,
    });
  };

  const addIpToWhitelist = () => {
    if (newIp.trim() && !ipWhitelist.includes(newIp.trim())) {
      setIpWhitelist([...ipWhitelist, newIp.trim()]);
      setNewIp('');
      toast({
        title: "IP Added",
        description: `${newIp.trim()} added to whitelist`,
      });
    }
  };

  const removeIpFromWhitelist = (ip: string) => {
    setIpWhitelist(ipWhitelist.filter(item => item !== ip));
    toast({
      title: "IP Removed",
      description: `${ip} removed from whitelist`,
    });
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'suspicious': return <AlertTriangle className="w-4 h-4 text-red-600" />;
      case 'rate_limit': return <Activity className="w-4 h-4 text-yellow-600" />;
      case 'unauthorized': return <XCircle className="w-4 h-4 text-red-600" />;
      case 'success': return <CheckCircle className="w-4 h-4 text-green-600" />;
      default: return <Shield className="w-4 h-4 text-blue-600" />;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">API Security</h1>
        <p className="text-muted-foreground">
          Monitor and configure API security settings and threat detection
        </p>
      </div>

      {/* Security Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Security Score</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{securityMetrics.securityScore}/100</div>
            <p className="text-xs text-muted-foreground">
              Excellent security posture
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Threats Detected</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{securityMetrics.totalThreats}</div>
            <p className="text-xs text-muted-foreground">
              Last 30 days
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Blocked Requests</CardTitle>
            <XCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{securityMetrics.blockedRequests}</div>
            <p className="text-xs text-muted-foreground">
              Last 24 hours
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Suspicious IPs</CardTitle>
            <Globe className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{securityMetrics.suspiciousIPs}</div>
            <p className="text-xs text-muted-foreground">
              Currently monitored
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="settings" className="space-y-4">
        <TabsList>
          <TabsTrigger value="settings">Security Settings</TabsTrigger>
          <TabsTrigger value="events">Security Events</TabsTrigger>
          <TabsTrigger value="whitelist">IP Whitelist</TabsTrigger>
        </TabsList>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Security Configuration
              </CardTitle>
              <CardDescription>
                Configure API security settings and protections
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base font-medium">Rate Limiting</Label>
                    <p className="text-sm text-muted-foreground">
                      Limit API requests per minute to prevent abuse
                    </p>
                  </div>
                  <Switch
                    checked={securitySettings.rateLimiting}
                    onCheckedChange={(checked) => handleSettingChange('rateLimiting', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base font-medium">CORS Protection</Label>
                    <p className="text-sm text-muted-foreground">
                      Enable Cross-Origin Resource Sharing protection
                    </p>
                  </div>
                  <Switch
                    checked={securitySettings.corsEnabled}
                    onCheckedChange={(checked) => handleSettingChange('corsEnabled', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base font-medium">SSL Required</Label>
                    <p className="text-sm text-muted-foreground">
                      Require HTTPS for all API requests
                    </p>
                  </div>
                  <Switch
                    checked={securitySettings.sslRequired}
                    onCheckedChange={(checked) => handleSettingChange('sslRequired', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base font-medium">API Key Validation</Label>
                    <p className="text-sm text-muted-foreground">
                      Validate API keys on every request
                    </p>
                  </div>
                  <Switch
                    checked={securitySettings.apiKeyValidation}
                    onCheckedChange={(checked) => handleSettingChange('apiKeyValidation', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base font-medium">Request Logging</Label>
                    <p className="text-sm text-muted-foreground">
                      Log all API requests for security monitoring
                    </p>
                  </div>
                  <Switch
                    checked={securitySettings.requestLogging}
                    onCheckedChange={(checked) => handleSettingChange('requestLogging', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base font-medium">IP Whitelist</Label>
                    <p className="text-sm text-muted-foreground">
                      Restrict API access to specific IP addresses
                    </p>
                  </div>
                  <Switch
                    checked={securitySettings.ipWhitelist}
                    onCheckedChange={(checked) => handleSettingChange('ipWhitelist', checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="events" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5" />
                Security Events
              </CardTitle>
              <CardDescription>
                Recent security events and threat detection alerts
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {securityEvents.map((event) => (
                  <div key={event.id} className="flex items-start gap-4 p-4 border rounded-lg">
                    <div className="flex-shrink-0 mt-1">
                      {getEventIcon(event.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-medium">{event.message}</p>
                        <Badge className={getSeverityColor(event.severity)}>
                          {event.severity}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {new Date(event.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="whitelist" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="w-5 h-5" />
                IP Whitelist Management
              </CardTitle>
              <CardDescription>
                Manage IP addresses allowed to access the API
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  value={newIp}
                  onChange={(e) => setNewIp(e.target.value)}
                  placeholder="Enter IP address (e.g., 192.168.1.1)"
                  className="flex-1"
                />
                <Button onClick={addIpToWhitelist}>
                  Add IP
                </Button>
              </div>

              <div className="space-y-2">
                <Label>Whitelisted IP Addresses</Label>
                {ipWhitelist.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No IP addresses whitelisted</p>
                ) : (
                  <div className="space-y-2">
                    {ipWhitelist.map((ip, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-2">
                          <Globe className="w-4 h-4 text-muted-foreground" />
                          <code className="text-sm">{ip}</code>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeIpFromWhitelist(ip)}
                        >
                          Remove
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default APISecurity;

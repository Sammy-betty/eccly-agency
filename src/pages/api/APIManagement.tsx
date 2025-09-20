import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Key, 
  Globe, 
  Shield, 
  Activity, 
  Plus, 
  Trash2, 
  Copy, 
  Eye, 
  EyeOff,
  RefreshCw,
  AlertCircle,
  CheckCircle,
  Clock,
  Users,
  Database,
  Zap
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface APIKey {
  id: string;
  name: string;
  key: string;
  permissions: string[];
  status: 'active' | 'inactive' | 'expired';
  createdAt: string;
  lastUsed: string;
  usage: number;
}

interface APIEndpoint {
  id: string;
  path: string;
  method: string;
  description: string;
  status: 'active' | 'deprecated' | 'beta';
  rateLimit: number;
  responseTime: number;
}

const APIManagement = () => {
  const [apiKeys, setApiKeys] = useState<APIKey[]>([]);
  const [endpoints, setEndpoints] = useState<APIEndpoint[]>([]);
  const [showKeys, setShowKeys] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(true);
  const [newKeyName, setNewKeyName] = useState('');
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);

  const permissions = [
    'read:contacts', 'write:contacts', 'read:deals', 'write:deals',
    'read:projects', 'write:projects', 'read:reports', 'write:reports',
    'read:analytics', 'write:analytics', 'admin:all'
  ];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockApiKeys: APIKey[] = [
        {
          id: '1',
          name: 'Production API Key',
          key: 'sk_live_1234567890abcdef',
          permissions: ['read:contacts', 'read:deals', 'read:reports'],
          status: 'active',
          createdAt: '2024-01-15',
          lastUsed: '2024-08-27T10:30:00Z',
          usage: 15420
        },
        {
          id: '2',
          name: 'Development API Key',
          key: 'sk_test_abcdef1234567890',
          permissions: ['read:contacts', 'write:contacts', 'read:deals'],
          status: 'active',
          createdAt: '2024-02-20',
          lastUsed: '2024-08-26T15:45:00Z',
          usage: 3240
        },
        {
          id: '3',
          name: 'Analytics API Key',
          key: 'sk_analytics_xyz789abc',
          permissions: ['read:analytics', 'read:reports'],
          status: 'inactive',
          createdAt: '2024-03-10',
          lastUsed: '2024-08-20T09:15:00Z',
          usage: 890
        }
      ];

      const mockEndpoints: APIEndpoint[] = [
        {
          id: '1',
          path: '/api/v1/contacts',
          method: 'GET',
          description: 'Retrieve all contacts',
          status: 'active',
          rateLimit: 1000,
          responseTime: 120
        },
        {
          id: '2',
          path: '/api/v1/contacts',
          method: 'POST',
          description: 'Create a new contact',
          status: 'active',
          rateLimit: 500,
          responseTime: 180
        },
        {
          id: '3',
          path: '/api/v1/deals',
          method: 'GET',
          description: 'Retrieve all deals',
          status: 'active',
          rateLimit: 1000,
          responseTime: 150
        },
        {
          id: '4',
          path: '/api/v1/reports/sales',
          method: 'GET',
          description: 'Get sales reports',
          status: 'beta',
          rateLimit: 100,
          responseTime: 300
        }
      ];

      setApiKeys(mockApiKeys);
      setEndpoints(mockEndpoints);
      setLoading(false);
    } catch (error) {
      console.error('Error loading API data:', error);
      setLoading(false);
    }
  };

  const generateAPIKey = () => {
    if (!newKeyName.trim()) {
      toast({
        title: "Error",
        description: "Please enter a name for the API key",
        variant: "destructive"
      });
      return;
    }

    const newKey: APIKey = {
      id: Date.now().toString(),
      name: newKeyName,
      key: `sk_${Math.random().toString(36).substring(2, 15)}_${Math.random().toString(36).substring(2, 15)}`,
      permissions: selectedPermissions,
      status: 'active',
      createdAt: new Date().toISOString().split('T')[0],
      lastUsed: new Date().toISOString(),
      usage: 0
    };

    setApiKeys([...apiKeys, newKey]);
    setNewKeyName('');
    setSelectedPermissions([]);
    
    toast({
      title: "Success",
      description: "API key generated successfully",
    });
  };

  const revokeAPIKey = (id: string) => {
    setApiKeys(apiKeys.map(key => 
      key.id === id ? { ...key, status: 'inactive' as const } : key
    ));
    
    toast({
      title: "Success",
      description: "API key revoked successfully",
    });
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied",
      description: "API key copied to clipboard",
    });
  };

  const toggleKeyVisibility = (id: string) => {
    setShowKeys(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'inactive': return 'bg-gray-100 text-gray-800';
      case 'expired': return 'bg-red-100 text-red-800';
      case 'beta': return 'bg-blue-100 text-blue-800';
      case 'deprecated': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <RefreshCw className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">API Management</h1>
          <p className="text-muted-foreground">
            Manage your API keys, endpoints, and integrations
          </p>
        </div>
        <Button onClick={loadData} variant="outline">
          <RefreshCw className="w-4 h-4 mr-2" />
          Refresh
        </Button>
      </div>

      <Tabs defaultValue="keys" className="space-y-4">
        <TabsList>
          <TabsTrigger value="keys">API Keys</TabsTrigger>
          <TabsTrigger value="endpoints">Endpoints</TabsTrigger>
          <TabsTrigger value="usage">Usage Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="keys" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Key className="w-5 h-5" />
                Generate New API Key
              </CardTitle>
              <CardDescription>
                Create a new API key with specific permissions
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="keyName">Key Name</Label>
                  <Input
                    id="keyName"
                    value={newKeyName}
                    onChange={(e) => setNewKeyName(e.target.value)}
                    placeholder="Enter API key name"
                  />
                </div>
                <div>
                  <Label>Permissions</Label>
                  <Select
                    value={selectedPermissions[0] || ''}
                    onValueChange={(value) => setSelectedPermissions([value])}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select permissions" />
                    </SelectTrigger>
                    <SelectContent>
                      {permissions.map((permission) => (
                        <SelectItem key={permission} value={permission}>
                          {permission}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button onClick={generateAPIKey} className="w-full">
                <Plus className="w-4 h-4 mr-2" />
                Generate API Key
              </Button>
            </CardContent>
          </Card>

          <div className="grid gap-4">
            {apiKeys.map((apiKey) => (
              <Card key={apiKey.id}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-semibold">{apiKey.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        Created: {apiKey.createdAt}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(apiKey.status)}>
                        {apiKey.status}
                      </Badge>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleKeyVisibility(apiKey.id)}
                      >
                        {showKeys[apiKey.id] ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Label className="text-sm font-medium">API Key:</Label>
                      <code className="flex-1 bg-muted px-2 py-1 rounded text-sm">
                        {showKeys[apiKey.id] ? apiKey.key : '••••••••••••••••••••••••••••••••'}
                      </code>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => copyToClipboard(apiKey.key)}
                      >
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Permissions:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {apiKey.permissions.map((permission) => (
                            <Badge key={permission} variant="outline" className="text-xs">
                              {permission}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Usage:</span>
                        <p className="font-medium">{apiKey.usage.toLocaleString()} requests</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Last Used:</span>
                        <p className="font-medium">
                          {new Date(apiKey.lastUsed).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => revokeAPIKey(apiKey.id)}
                        disabled={apiKey.status === 'inactive'}
                      >
                        <Shield className="w-4 h-4 mr-2" />
                        Revoke
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="endpoints" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5" />
                API Endpoints
              </CardTitle>
              <CardDescription>
                Available API endpoints and their status
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {endpoints.map((endpoint) => (
                  <div key={endpoint.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <Badge 
                        variant={endpoint.method === 'GET' ? 'default' : 'secondary'}
                        className="w-16 text-center"
                      >
                        {endpoint.method}
                      </Badge>
                      <div>
                        <code className="text-sm font-mono">{endpoint.path}</code>
                        <p className="text-sm text-muted-foreground">{endpoint.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge className={getStatusColor(endpoint.status)}>
                        {endpoint.status}
                      </Badge>
                      <div className="text-right text-sm">
                        <p className="text-muted-foreground">Rate Limit: {endpoint.rateLimit}/min</p>
                        <p className="text-muted-foreground">Response: {endpoint.responseTime}ms</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="usage" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Requests</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">19,550</div>
                <p className="text-xs text-muted-foreground">
                  +12% from last month
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Keys</CardTitle>
                <Key className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2</div>
                <p className="text-xs text-muted-foreground">
                  +1 from last week
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg Response Time</CardTitle>
                <Zap className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">187ms</div>
                <p className="text-xs text-muted-foreground">
                  -5% from last month
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default APIManagement;

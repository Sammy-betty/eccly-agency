import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Book, 
  Code, 
  Copy, 
  Play, 
  CheckCircle, 
  AlertCircle,
  Globe,
  Shield,
  Zap,
  Database,
  Users,
  Target,
  FileText,
  BarChart3,
  Settings
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface CodeExample {
  language: string;
  code: string;
  description: string;
}

interface APIEndpoint {
  method: string;
  path: string;
  description: string;
  parameters: Array<{
    name: string;
    type: string;
    required: boolean;
    description: string;
  }>;
  response: string;
  examples: CodeExample[];
}

const APIManual = () => {
  const [selectedEndpoint, setSelectedEndpoint] = useState<string>('contacts');
  const [apiKey, setApiKey] = useState('sk_live_1234567890abcdef');
  const [testResponse, setTestResponse] = useState<string>('');

  const endpoints: Record<string, APIEndpoint> = {
    contacts: {
      method: 'GET',
      path: '/api/v1/contacts',
      description: 'Retrieve all contacts with optional filtering and pagination',
      parameters: [
        { name: 'page', type: 'integer', required: false, description: 'Page number for pagination' },
        { name: 'limit', type: 'integer', required: false, description: 'Number of items per page (max 100)' },
        { name: 'search', type: 'string', required: false, description: 'Search contacts by name or email' },
        { name: 'status', type: 'string', required: false, description: 'Filter by contact status' }
      ],
      response: `{
  "data": [
    {
      "id": "1",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+1234567890",
      "status": "active",
      "created_at": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "pages": 8
  }
}`,
      examples: [
        {
          language: 'curl',
          code: `curl -X GET "https://api.agencyeccly.com/api/v1/contacts" \\
  -H "Authorization: Bearer sk_live_1234567890abcdef" \\
  -H "Content-Type: application/json"`,
          description: 'Basic request to get all contacts'
        },
        {
          language: 'javascript',
          code: `const response = await fetch('https://api.agencyeccly.com/api/v1/contacts', {
  headers: {
    'Authorization': 'Bearer sk_live_1234567890abcdef',
    'Content-Type': 'application/json'
  }
});

const data = await response.json();
console.log(data);`,
          description: 'JavaScript fetch example'
        },
        {
          language: 'python',
          code: `import requests

headers = {
    'Authorization': 'Bearer sk_live_1234567890abcdef',
    'Content-Type': 'application/json'
}

response = requests.get('https://api.agencyeccly.com/api/v1/contacts', headers=headers)
data = response.json()
print(data)`,
          description: 'Python requests example'
        }
      ]
    },
    deals: {
      method: 'GET',
      path: '/api/v1/deals',
      description: 'Retrieve all deals with filtering and sorting options',
      parameters: [
        { name: 'page', type: 'integer', required: false, description: 'Page number for pagination' },
        { name: 'limit', type: 'integer', required: false, description: 'Number of items per page' },
        { name: 'stage', type: 'string', required: false, description: 'Filter by deal stage' },
        { name: 'value_min', type: 'number', required: false, description: 'Minimum deal value' },
        { name: 'value_max', type: 'number', required: false, description: 'Maximum deal value' }
      ],
      response: `{
  "data": [
    {
      "id": "1",
      "title": "Website Redesign Project",
      "value": 25000,
      "stage": "negotiation",
      "probability": 75,
      "contact_id": "1",
      "created_at": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 45,
    "pages": 3
  }
}`,
      examples: [
        {
          language: 'curl',
          code: `curl -X GET "https://api.agencyeccly.com/api/v1/deals?stage=negotiation&value_min=10000" \\
  -H "Authorization: Bearer sk_live_1234567890abcdef" \\
  -H "Content-Type: application/json"`,
          description: 'Get deals in negotiation stage with value >= $10,000'
        }
      ]
    },
    reports: {
      method: 'GET',
      path: '/api/v1/reports/sales',
      description: 'Get sales reports and analytics data',
      parameters: [
        { name: 'start_date', type: 'string', required: false, description: 'Start date (YYYY-MM-DD)' },
        { name: 'end_date', type: 'string', required: false, description: 'End date (YYYY-MM-DD)' },
        { name: 'group_by', type: 'string', required: false, description: 'Group by: day, week, month, quarter' }
      ],
      response: `{
  "data": {
    "total_revenue": 125000,
    "total_deals": 15,
    "average_deal_size": 8333,
    "conversion_rate": 23.5,
    "trends": [
      {
        "date": "2024-08-01",
        "revenue": 8500,
        "deals": 2
      }
    ]
  }
}`,
      examples: [
        {
          language: 'curl',
          code: `curl -X GET "https://api.agencyeccly.com/api/v1/reports/sales?start_date=2024-08-01&end_date=2024-08-31&group_by=week" \\
  -H "Authorization: Bearer sk_live_1234567890abcdef" \\
  -H "Content-Type: application/json"`,
          description: 'Get sales report for August 2024 grouped by week'
        }
      ]
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied",
      description: "Code copied to clipboard",
    });
  };

  const testEndpoint = async () => {
    const endpoint = endpoints[selectedEndpoint];
    setTestResponse('Testing endpoint...');
    
    // Simulate API call
    setTimeout(() => {
      setTestResponse(endpoint.response);
      toast({
        title: "Success",
        description: "API test completed successfully",
      });
    }, 1000);
  };

  const getMethodColor = (method: string) => {
    switch (method) {
      case 'GET': return 'bg-green-100 text-green-800';
      case 'POST': return 'bg-blue-100 text-blue-800';
      case 'PUT': return 'bg-yellow-100 text-yellow-800';
      case 'DELETE': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">API Manual</h1>
        <p className="text-muted-foreground">
          Comprehensive documentation for the AgencyEccly API
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sidebar Navigation */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Book className="w-5 h-5" />
                API Endpoints
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {Object.entries(endpoints).map(([key, endpoint]) => (
                  <Button
                    key={key}
                    variant={selectedEndpoint === key ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setSelectedEndpoint(key)}
                  >
                    <Badge className={getMethodColor(endpoint.method)}>
                      {endpoint.method}
                    </Badge>
                    <span className="ml-2 text-sm">{endpoint.path}</span>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="mt-4">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Authentication
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="apiKey">API Key</Label>
                <Input
                  id="apiKey"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="Enter your API key"
                />
              </div>
              <div className="text-sm text-muted-foreground">
                <p>Include your API key in the Authorization header:</p>
                <code className="block mt-2 p-2 bg-muted rounded text-xs">
                  Authorization: Bearer {apiKey}
                </code>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {selectedEndpoint && endpoints[selectedEndpoint] && (
            <>
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Badge className={getMethodColor(endpoints[selectedEndpoint].method)}>
                          {endpoints[selectedEndpoint].method}
                        </Badge>
                        <code className="text-lg">{endpoints[selectedEndpoint].path}</code>
                      </CardTitle>
                      <CardDescription className="mt-2">
                        {endpoints[selectedEndpoint].description}
                      </CardDescription>
                    </div>
                    <Button onClick={testEndpoint} size="sm">
                      <Play className="w-4 h-4 mr-2" />
                      Test
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="parameters" className="space-y-4">
                    <TabsList>
                      <TabsTrigger value="parameters">Parameters</TabsTrigger>
                      <TabsTrigger value="response">Response</TabsTrigger>
                      <TabsTrigger value="examples">Examples</TabsTrigger>
                    </TabsList>

                    <TabsContent value="parameters" className="space-y-4">
                      <div className="space-y-4">
                        {endpoints[selectedEndpoint].parameters.map((param) => (
                          <div key={param.name} className="flex items-start gap-4 p-4 border rounded-lg">
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <code className="font-mono text-sm">{param.name}</code>
                                <Badge variant={param.required ? "destructive" : "secondary"}>
                                  {param.required ? "Required" : "Optional"}
                                </Badge>
                                <Badge variant="outline">{param.type}</Badge>
                              </div>
                              <p className="text-sm text-muted-foreground mt-1">
                                {param.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </TabsContent>

                    <TabsContent value="response" className="space-y-4">
                      <div>
                        <Label>Response Format</Label>
                        <div className="relative mt-2">
                          <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                            <code>{endpoints[selectedEndpoint].response}</code>
                          </pre>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="absolute top-2 right-2"
                            onClick={() => copyToClipboard(endpoints[selectedEndpoint].response)}
                          >
                            <Copy className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="examples" className="space-y-4">
                      <div className="space-y-4">
                        {endpoints[selectedEndpoint].examples.map((example, index) => (
                          <Card key={index}>
                            <CardHeader>
                              <CardTitle className="text-sm flex items-center gap-2">
                                <Badge variant="outline">{example.language}</Badge>
                                {example.description}
                              </CardTitle>
                            </CardHeader>
                            <CardContent>
                              <div className="relative">
                                <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                                  <code>{example.code}</code>
                                </pre>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="absolute top-2 right-2"
                                  onClick={() => copyToClipboard(example.code)}
                                >
                                  <Copy className="w-4 h-4" />
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>

              {testResponse && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      Test Response
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                      <code>{testResponse}</code>
                    </pre>
                  </CardContent>
                </Card>
              )}
            </>
          )}
        </div>
      </div>

      {/* Quick Reference */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5" />
            Quick Reference
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center p-4 border rounded-lg">
              <Globe className="w-8 h-8 mx-auto mb-2 text-blue-600" />
              <h3 className="font-semibold">Base URL</h3>
              <p className="text-sm text-muted-foreground">https://api.agencyeccly.com</p>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <Shield className="w-8 h-8 mx-auto mb-2 text-green-600" />
              <h3 className="font-semibold">Authentication</h3>
              <p className="text-sm text-muted-foreground">Bearer Token</p>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <Database className="w-8 h-8 mx-auto mb-2 text-purple-600" />
              <h3 className="font-semibold">Rate Limit</h3>
              <p className="text-sm text-muted-foreground">1000 req/min</p>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <Zap className="w-8 h-8 mx-auto mb-2 text-yellow-600" />
              <h3 className="font-semibold">Response Time</h3>
              <p className="text-sm text-muted-foreground">&lt; 200ms</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default APIManual;

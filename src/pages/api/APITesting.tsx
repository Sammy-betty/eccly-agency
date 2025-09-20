import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Play, 
  Save, 
  Loader2, 
  CheckCircle, 
  AlertCircle,
  Clock,
  Code,
  Copy,
  Download,
  Upload,
  Settings
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface TestRequest {
  id: string;
  name: string;
  method: string;
  url: string;
  headers: Record<string, string>;
  body: string;
  response: string;
  status: number;
  responseTime: number;
}

const APITesting = () => {
  const [method, setMethod] = useState('GET');
  const [url, setUrl] = useState('https://api.agencyeccly.com/api/v1/contacts');
  const [headers, setHeaders] = useState<Record<string, string>>({
    'Authorization': 'Bearer sk_live_1234567890abcdef',
    'Content-Type': 'application/json'
  });
  const [body, setBody] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState('');
  const [responseStatus, setResponseStatus] = useState(0);
  const [responseTime, setResponseTime] = useState(0);
  const [savedRequests, setSavedRequests] = useState<TestRequest[]>([]);
  const [selectedRequest, setSelectedRequest] = useState<string>('');

  const predefinedRequests = [
    {
      id: '1',
      name: 'Get All Contacts',
      method: 'GET',
      url: 'https://api.agencyeccly.com/api/v1/contacts',
      headers: { 'Authorization': 'Bearer sk_live_1234567890abcdef' },
      body: ''
    },
    {
      id: '2',
      name: 'Get Deals in Negotiation',
      method: 'GET',
      url: 'https://api.agencyeccly.com/api/v1/deals?stage=negotiation',
      headers: { 'Authorization': 'Bearer sk_live_1234567890abcdef' },
      body: ''
    },
    {
      id: '3',
      name: 'Create New Contact',
      method: 'POST',
      url: 'https://api.agencyeccly.com/api/v1/contacts',
      headers: { 
        'Authorization': 'Bearer sk_live_1234567890abcdef',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+1234567890'
      }, null, 2)
    }
  ];

  const sendRequest = async () => {
    setIsLoading(true);
    const startTime = Date.now();

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

      const mockResponses: Record<string, any> = {
        'GET': {
          'https://api.agencyeccly.com/api/v1/contacts': {
            status: 200,
            data: {
              data: [
                {
                  id: '1',
                  name: 'John Doe',
                  email: 'john@example.com',
                  phone: '+1234567890',
                  status: 'active',
                  created_at: '2024-01-15T10:30:00Z'
                },
                {
                  id: '2',
                  name: 'Jane Smith',
                  email: 'jane@example.com',
                  phone: '+1234567891',
                  status: 'active',
                  created_at: '2024-01-16T14:20:00Z'
                }
              ],
              pagination: {
                page: 1,
                limit: 20,
                total: 150,
                pages: 8
              }
            }
          },
          'https://api.agencyeccly.com/api/v1/deals?stage=negotiation': {
            status: 200,
            data: {
              data: [
                {
                  id: '1',
                  title: 'Website Redesign Project',
                  value: 25000,
                  stage: 'negotiation',
                  probability: 75,
                  contact_id: '1',
                  created_at: '2024-01-15T10:30:00Z'
                }
              ],
              pagination: {
                page: 1,
                limit: 20,
                total: 5,
                pages: 1
              }
            }
          }
        },
        'POST': {
          'https://api.agencyeccly.com/api/v1/contacts': {
            status: 201,
            data: {
              id: '3',
              name: 'John Doe',
              email: 'john@example.com',
              phone: '+1234567890',
              status: 'active',
              created_at: '2024-08-27T19:54:00Z'
            }
          }
        }
      };

      const responseData = mockResponses[method]?.[url] || {
        status: 404,
        data: { error: 'Endpoint not found' }
      };

      const endTime = Date.now();
      const responseTimeMs = endTime - startTime;

      setResponse(JSON.stringify(responseData.data, null, 2));
      setResponseStatus(responseData.status);
      setResponseTime(responseTimeMs);

      toast({
        title: "Success",
        description: `Request completed in ${responseTimeMs}ms`,
      });

    } catch (error) {
      setResponse(JSON.stringify({ error: 'Request failed' }, null, 2));
      setResponseStatus(500);
      setResponseTime(0);
      
      toast({
        title: "Error",
        description: "Request failed",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const saveRequest = () => {
    const newRequest: TestRequest = {
      id: Date.now().toString(),
      name: `Request ${savedRequests.length + 1}`,
      method,
      url,
      headers,
      body,
      response,
      status: responseStatus,
      responseTime
    };

    setSavedRequests([...savedRequests, newRequest]);
    toast({
      title: "Saved",
      description: "Request saved successfully",
    });
  };

  const loadRequest = (request: TestRequest) => {
    setMethod(request.method);
    setUrl(request.url);
    setHeaders(request.headers);
    setBody(request.body);
    setResponse(request.response);
    setResponseStatus(request.status);
    setResponseTime(request.responseTime);
  };

  const copyResponse = () => {
    navigator.clipboard.writeText(response);
    toast({
      title: "Copied",
      description: "Response copied to clipboard",
    });
  };

  const getStatusColor = (status: number) => {
    if (status >= 200 && status < 300) return 'bg-green-100 text-green-800';
    if (status >= 400 && status < 500) return 'bg-yellow-100 text-yellow-800';
    if (status >= 500) return 'bg-red-100 text-red-800';
    return 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">API Testing</h1>
        <p className="text-muted-foreground">
          Test API endpoints with interactive requests and responses
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Request Panel */}
        <div className="lg:col-span-1 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="w-5 h-5" />
                Predefined Requests
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {predefinedRequests.map((request) => (
                  <Button
                    key={request.id}
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => loadRequest(request)}
                  >
                    <Badge variant="outline" className="mr-2">
                      {request.method}
                    </Badge>
                    {request.name}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Save className="w-5 h-5" />
                Saved Requests
              </CardTitle>
            </CardHeader>
            <CardContent>
              {savedRequests.length === 0 ? (
                <p className="text-sm text-muted-foreground">No saved requests</p>
              ) : (
                <div className="space-y-2">
                  {savedRequests.map((request) => (
                    <Button
                      key={request.id}
                      variant="ghost"
                      className="w-full justify-start"
                      onClick={() => loadRequest(request)}
                    >
                      <Badge variant="outline" className="mr-2">
                        {request.method}
                      </Badge>
                      {request.name}
                    </Button>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Main Testing Interface */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Play className="w-5 h-5" />
                Request Builder
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="method">Method</Label>
                  <Select value={method} onValueChange={setMethod}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="GET">GET</SelectItem>
                      <SelectItem value="POST">POST</SelectItem>
                      <SelectItem value="PUT">PUT</SelectItem>
                      <SelectItem value="DELETE">DELETE</SelectItem>
                      <SelectItem value="PATCH">PATCH</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="url">URL</Label>
                  <Input
                    id="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://api.agencyeccly.com/api/v1/..."
                  />
                </div>
              </div>

              <div>
                <Label>Headers</Label>
                <div className="space-y-2 mt-2">
                  {Object.entries(headers).map(([key, value]) => (
                    <div key={key} className="flex gap-2">
                      <Input
                        value={key}
                        onChange={(e) => {
                          const newHeaders = { ...headers };
                          delete newHeaders[key];
                          newHeaders[e.target.value] = value;
                          setHeaders(newHeaders);
                        }}
                        className="w-1/3"
                      />
                      <Input
                        value={value}
                        onChange={(e) => setHeaders({ ...headers, [key]: e.target.value })}
                        className="flex-1"
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          const newHeaders = { ...headers };
                          delete newHeaders[key];
                          setHeaders(newHeaders);
                        }}
                      >
                        ×
                      </Button>
                    </div>
                  ))}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setHeaders({ ...headers, '': '' })}
                  >
                    Add Header
                  </Button>
                </div>
              </div>

              {(method === 'POST' || method === 'PUT' || method === 'PATCH') && (
                <div>
                  <Label htmlFor="body">Request Body</Label>
                  <Textarea
                    id="body"
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder="Enter JSON body..."
                    rows={6}
                  />
                </div>
              )}

              <div className="flex gap-2">
                <Button onClick={sendRequest} disabled={isLoading}>
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <Play className="w-4 h-4 mr-2" />
                  )}
                  Send Request
                </Button>
                <Button variant="outline" onClick={saveRequest}>
                  <Save className="w-4 h-4 mr-2" />
                  Save Request
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Response Panel */}
          {response && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    Response
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Badge className={getStatusColor(responseStatus)}>
                      {responseStatus}
                    </Badge>
                    <Badge variant="outline">
                      <Clock className="w-3 h-3 mr-1" />
                      {responseTime}ms
                    </Badge>
                    <Button variant="ghost" size="sm" onClick={copyResponse}>
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                  <code>{response}</code>
                </pre>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default APITesting;

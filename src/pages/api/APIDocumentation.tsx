import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Book, 
  Code, 
  Copy, 
  Download, 
  Search,
  FileText,
  Globe,
  Shield,
  Zap,
  Database,
  Users,
  Target,
  BarChart3,
  Settings,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const APIDocumentation = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedSections, setExpandedSections] = useState<string[]>(['getting-started']);

  const documentationSections = [
    {
      id: 'getting-started',
      title: 'Getting Started',
      icon: <Book className="w-4 h-4" />,
      content: {
        overview: {
          title: 'Overview',
          content: `The AgencyEccly API provides programmatic access to your CRM data, allowing you to integrate with external systems, build custom applications, and automate workflows.

Our API follows REST principles and uses standard HTTP response codes, authentication, and verbs. All responses are returned in JSON format.`
        },
        authentication: {
          title: 'Authentication',
          content: `All API requests require authentication using API keys. Include your API key in the Authorization header:

\`\`\`bash
Authorization: Bearer YOUR_API_KEY
\`\`\`

You can generate API keys in the API Management section.`
        },
        baseUrl: {
          title: 'Base URL',
          content: `All API endpoints are relative to the base URL:

\`\`\`
https://api.agencyeccly.com
\`\`\`

For example, to access contacts, use:
\`\`\`
https://api.agencyeccly.com/api/v1/contacts
\`\`\``
        }
      }
    },
    {
      id: 'endpoints',
      title: 'API Endpoints',
      icon: <Code className="w-4 h-4" />,
      content: {
        contacts: {
          title: 'Contacts',
          content: `### GET /api/v1/contacts
Retrieve all contacts with optional filtering and pagination.

**Parameters:**
- \`page\` (integer, optional): Page number for pagination
- \`limit\` (integer, optional): Number of items per page (max 100)
- \`search\` (string, optional): Search contacts by name or email
- \`status\` (string, optional): Filter by contact status

**Example Response:**
\`\`\`json
{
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
}
\`\`\``
        },
        deals: {
          title: 'Deals',
          content: `### GET /api/v1/deals
Retrieve all deals with filtering and sorting options.

**Parameters:**
- \`page\` (integer, optional): Page number for pagination
- \`limit\` (integer, optional): Number of items per page
- \`stage\` (string, optional): Filter by deal stage
- \`value_min\` (number, optional): Minimum deal value
- \`value_max\` (number, optional): Maximum deal value

**Example Response:**
\`\`\`json
{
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
}
\`\`\``
        },
        reports: {
          title: 'Reports',
          content: `### GET /api/v1/reports/sales
Get sales reports and analytics data.

**Parameters:**
- \`start_date\` (string, optional): Start date (YYYY-MM-DD)
- \`end_date\` (string, optional): End date (YYYY-MM-DD)
- \`group_by\` (string, optional): Group by: day, week, month, quarter

**Example Response:**
\`\`\`json
{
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
}
\`\`\``
        }
      }
    },
    {
      id: 'errors',
      title: 'Error Handling',
      icon: <Shield className="w-4 h-4" />,
      content: {
        errorCodes: {
          title: 'Error Codes',
          content: `The API uses conventional HTTP response codes to indicate the success or failure of an API request.

**Success Codes:**
- \`200 OK\` - Request succeeded
- \`201 Created\` - Resource created successfully

**Client Error Codes:**
- \`400 Bad Request\` - Invalid request parameters
- \`401 Unauthorized\` - Invalid or missing API key
- \`403 Forbidden\` - Insufficient permissions
- \`404 Not Found\` - Resource not found
- \`429 Too Many Requests\` - Rate limit exceeded

**Server Error Codes:**
- \`500 Internal Server Error\` - Server error
- \`503 Service Unavailable\` - Service temporarily unavailable

**Error Response Format:**
\`\`\`json
{
  "error": {
    "code": 400,
    "message": "Invalid parameters",
    "details": {
      "field": "email",
      "issue": "Invalid email format"
    }
  }
}
\`\`\``
        },
        rateLimiting: {
          title: 'Rate Limiting',
          content: `API requests are rate limited to ensure fair usage and system stability.

**Limits:**
- 1000 requests per minute per API key
- 100 requests per minute for unauthenticated requests

**Headers:**
Rate limit information is included in response headers:
- \`X-RateLimit-Limit\`: Request limit per window
- \`X-RateLimit-Remaining\`: Remaining requests in current window
- \`X-RateLimit-Reset\`: Time when the rate limit resets (Unix timestamp)

When you exceed the rate limit, you'll receive a \`429 Too Many Requests\` response.`
        }
      }
    },
    {
      id: 'sdks',
      title: 'SDKs & Libraries',
      icon: <Code className="w-4 h-4" />,
      content: {
        javascript: {
          title: 'JavaScript/Node.js',
          content: `### Installation
\`\`\`bash
npm install @agencyeccly/api
\`\`\`

### Usage
\`\`\`javascript
import { AgencyEcclyAPI } from '@agencyeccly/api';

const api = new AgencyEcclyAPI('YOUR_API_KEY');

// Get all contacts
const contacts = await api.contacts.list();

// Create a new contact
const newContact = await api.contacts.create({
  name: 'John Doe',
  email: 'john@example.com',
  phone: '+1234567890'
});

// Get deals
const deals = await api.deals.list({
  stage: 'negotiation',
  value_min: 10000
});
\`\`\``
        },
        python: {
          title: 'Python',
          content: `### Installation
\`\`\`bash
pip install agencyeccly-api
\`\`\`

### Usage
\`\`\`python
from agencyeccly import AgencyEcclyAPI

api = AgencyEcclyAPI('YOUR_API_KEY')

# Get all contacts
contacts = api.contacts.list()

# Create a new contact
new_contact = api.contacts.create({
    'name': 'John Doe',
    'email': 'john@example.com',
    'phone': '+1234567890'
})

# Get deals
deals = api.deals.list(stage='negotiation', value_min=10000)
\`\`\``
        },
        curl: {
          title: 'cURL Examples',
          content: `### Get All Contacts
\`\`\`bash
curl -X GET "https://api.agencyeccly.com/api/v1/contacts" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"
\`\`\`

### Create a Contact
\`\`\`bash
curl -X POST "https://api.agencyeccly.com/api/v1/contacts" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890"
  }'
\`\`\`

### Get Deals with Filters
\`\`\`bash
curl -X GET "https://api.agencyeccly.com/api/v1/deals?stage=negotiation&value_min=10000" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"
\`\`\``
        }
      }
    }
  ];

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => 
      prev.includes(sectionId) 
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied",
      description: "Code copied to clipboard",
    });
  };

  const filteredSections = documentationSections.filter(section =>
    section.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    Object.values(section.content).some(content => 
      content.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      content.content.toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">API Documentation</h1>
        <p className="text-muted-foreground">
          Comprehensive documentation for integrating with the AgencyEccly API
        </p>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search documentation..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Documentation Sections */}
      <div className="space-y-4">
        {filteredSections.map((section) => (
          <Card key={section.id}>
            <CardHeader>
              <div 
                className="flex items-center justify-between cursor-pointer"
                onClick={() => toggleSection(section.id)}
              >
                <CardTitle className="flex items-center gap-2">
                  {section.icon}
                  {section.title}
                </CardTitle>
                {expandedSections.includes(section.id) ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
              </div>
            </CardHeader>
            {expandedSections.includes(section.id) && (
              <CardContent>
                <div className="space-y-6">
                  {Object.entries(section.content).map(([key, content]) => (
                    <div key={key} className="space-y-4">
                      <h3 className="text-lg font-semibold">{content.title}</h3>
                      <div className="prose prose-sm max-w-none">
                        <pre className="whitespace-pre-wrap text-sm bg-muted p-4 rounded-lg overflow-x-auto">
                          {content.content}
                        </pre>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copyToClipboard(content.content)}
                          className="mt-2"
                        >
                          <Copy className="w-4 h-4 mr-2" />
                          Copy
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            )}
          </Card>
        ))}
      </div>

      {/* Quick Links */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Quick Links
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button variant="outline" className="h-auto p-4 flex flex-col items-start">
              <Globe className="w-6 h-6 mb-2" />
              <span className="font-medium">API Reference</span>
              <span className="text-xs text-muted-foreground">Complete endpoint reference</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col items-start">
              <Users className="w-6 h-6 mb-2" />
              <span className="font-medium">Authentication</span>
              <span className="text-xs text-muted-foreground">API key management</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col items-start">
              <Target className="w-6 h-6 mb-2" />
              <span className="font-medium">Examples</span>
              <span className="text-xs text-muted-foreground">Code examples & tutorials</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col items-start">
              <BarChart3 className="w-6 h-6 mb-2" />
              <span className="font-medium">Analytics</span>
              <span className="text-xs text-muted-foreground">Usage analytics & monitoring</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default APIDocumentation;

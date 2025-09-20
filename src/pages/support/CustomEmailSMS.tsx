import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import {
  Mail,
  MessageSquare,
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  Send,
  Clock,
  Calendar,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Activity,
  BarChart3,
  Users,
  Target,
  TrendingUp,
  TrendingDown,
  Download,
  Upload,
  RefreshCw,
  Settings,
  Bell,
  User,
  Phone,
  MapPin,
  Globe,
  Building,
  CreditCard,
  DollarSign,
  Award,
  Shield,
  Lock,
  Unlock,
  EyeOff,
  FileText,
  Paperclip,
  Link,
  ExternalLink,
  ArrowUp,
  ArrowDown,
  Check,
  X,
  HelpCircle,
  Info,
  AlertCircle,
  ThumbsUp,
  ThumbsDown,
  Heart,
  Flag,
  Bookmark,
  History,
  Timer,
  CalendarDays,
  Clock3,
  MailOpen,
  MailCheck,
  MailWarning,
  MailX,
  MailQuestion,
  MailSearch,
  Smartphone,
  Monitor,
  Tablet,
  Zap,
  Copy,
  Archive,
  ArchiveRestore,
  PieChart,
  LineChart,
  AreaChart,
  ScatterChart,
  BarChart,
  MousePointer
} from "lucide-react";

// Mock data for customer segments
const mockCustomerSegments = [
  {
    id: "SEG001",
    name: "High-Value Customers",
    description: "Customers with lifetime value over $10,000",
    criteria: {
      minLifetimeValue: 10000,
      minOrders: 5,
      lastPurchaseWithin: 90
    },
    customerCount: 245,
    isActive: true
  },
  {
    id: "SEG002",
    name: "New Customers",
    description: "Customers who joined in the last 30 days",
    criteria: {
      joinDateWithin: 30,
      maxOrders: 1
    },
    customerCount: 156,
    isActive: true
  },
  {
    id: "SEG003",
    name: "At-Risk Customers",
    description: "Customers who haven't purchased in 90+ days",
    criteria: {
      lastPurchaseWithin: 90,
      minLifetimeValue: 100
    },
    customerCount: 89,
    isActive: true
  },
  {
    id: "SEG004",
    name: "VIP Customers",
    description: "Premium tier customers with exclusive benefits",
    criteria: {
      minLifetimeValue: 50000,
      minOrders: 20,
      isVIP: true
    },
    customerCount: 34,
    isActive: true
  }
];

// Mock data for email campaigns
const mockEmailCampaigns = [
  {
    id: "CAMP001",
    name: "Welcome Series",
    type: "email",
    status: "active",
    subject: "Welcome to Our Platform!",
    segment: "SEG002",
    sentCount: 156,
    openRate: 68.5,
    clickRate: 12.3,
    conversionRate: 4.2,
    lastSent: "2024-01-25T10:00:00Z",
    nextScheduled: "2024-01-26T10:00:00Z"
  },
  {
    id: "CAMP002",
    name: "Product Launch",
    type: "email",
    status: "draft",
    subject: "New Features Available Now!",
    segment: "SEG001",
    sentCount: 0,
    openRate: 0,
    clickRate: 0,
    conversionRate: 0,
    lastSent: null,
    nextScheduled: "2024-01-28T14:00:00Z"
  },
  {
    id: "CAMP003",
    name: "Re-engagement",
    type: "email",
    status: "scheduled",
    subject: "We Miss You!",
    segment: "SEG003",
    sentCount: 0,
    openRate: 0,
    clickRate: 0,
    conversionRate: 0,
    lastSent: null,
    nextScheduled: "2024-01-27T09:00:00Z"
  }
];

// Mock data for SMS campaigns
const mockSMSCampaigns = [
  {
    id: "SMS001",
    name: "Order Confirmation",
    type: "sms",
    status: "active",
    message: "Your order #{{orderId}} has been confirmed and will ship on {{shipDate}}.",
    segment: "all",
    sentCount: 1245,
    deliveryRate: 98.2,
    openRate: 95.1,
    conversionRate: 2.1,
    lastSent: "2024-01-25T15:30:00Z",
    nextScheduled: null
  },
  {
    id: "SMS002",
    name: "Flash Sale Alert",
    type: "sms",
    status: "draft",
    message: "Flash sale! 50% off everything for the next 2 hours. Use code FLASH50.",
    segment: "SEG001",
    sentCount: 0,
    deliveryRate: 0,
    openRate: 0,
    conversionRate: 0,
    lastSent: null,
    nextScheduled: "2024-01-26T12:00:00Z"
  }
];

// Mock data for templates
const mockTemplates = [
  {
    id: "TEMP001",
    name: "Welcome Email",
    type: "email",
    category: "onboarding",
    subject: "Welcome to {{companyName}}!",
    content: "Hi {{firstName}},\n\nWelcome to {{companyName}}! We're excited to have you on board.\n\nBest regards,\n{{companyName}} Team",
    variables: ["firstName", "companyName"],
    isDefault: true
  },
  {
    id: "TEMP002",
    name: "Order Confirmation SMS",
    type: "sms",
    category: "transactional",
    subject: "",
    content: "Your order #{{orderId}} has been confirmed. Expected delivery: {{deliveryDate}}.",
    variables: ["orderId", "deliveryDate"],
    isDefault: true
  },
  {
    id: "TEMP003",
    name: "Promotional Email",
    type: "email",
    category: "marketing",
    subject: "Special Offer Just for You!",
    content: "Hi {{firstName}},\n\nDon't miss out on our exclusive offer: {{discount}}% off your next purchase!\n\nUse code: {{promoCode}}\n\n{{companyName}}",
    variables: ["firstName", "discount", "promoCode", "companyName"],
    isDefault: false
  }
];

// Mock data for analytics
const mockAnalytics = {
  totalCampaigns: 12,
  totalSent: 4567,
  averageOpenRate: 24.8,
  averageClickRate: 3.2,
  averageConversionRate: 1.8,
  topPerformingCampaign: "Welcome Series",
  recentActivity: [
    { date: "2024-01-25", sent: 245, opened: 168, clicked: 23 },
    { date: "2024-01-24", sent: 189, opened: 134, clicked: 18 },
    { date: "2024-01-23", sent: 312, opened: 201, clicked: 31 },
    { date: "2024-01-22", sent: 178, opened: 119, clicked: 15 },
    { date: "2024-01-21", sent: 267, opened: 182, clicked: 25 }
  ]
};

export default function CustomEmailSMS() {
  const [selectedTab, setSelectedTab] = useState("campaigns");
  const [selectedCampaignType, setSelectedCampaignType] = useState("all");
  const [isCreateCampaignOpen, setIsCreateCampaignOpen] = useState(false);
  const [isCreateTemplateOpen, setIsCreateTemplateOpen] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800";
      case "draft": return "bg-gray-100 text-gray-800";
      case "scheduled": return "bg-blue-100 text-blue-800";
      case "paused": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getCampaignTypeIcon = (type: string) => {
    return type === "email" ? Mail : MessageSquare;
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "Not sent";
    return new Date(dateString).toLocaleDateString();
  };

  const formatPercentage = (value: number) => {
    return `${value.toFixed(1)}%`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Email & SMS Campaigns</h1>
          <p className="text-muted-foreground">Create and manage email and SMS marketing campaigns</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button onClick={() => setIsCreateCampaignOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            New Campaign
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Campaigns</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockAnalytics.totalCampaigns}</div>
            <p className="text-xs text-muted-foreground">Active and draft campaigns</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sent</CardTitle>
            <Send className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockAnalytics.totalSent.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Messages sent this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Open Rate</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatPercentage(mockAnalytics.averageOpenRate)}</div>
            <p className="text-xs text-muted-foreground">Across all campaigns</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Click Rate</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatPercentage(mockAnalytics.averageClickRate)}</div>
            <p className="text-xs text-muted-foreground">Across all campaigns</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="segments">Segments</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* Campaigns Tab */}
        <TabsContent value="campaigns">
          <div className="space-y-4">
            {/* Campaign Type Filter */}
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <Select value={selectedCampaignType} onValueChange={setSelectedCampaignType}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Campaign Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Campaigns</SelectItem>
                    <SelectItem value="email">Email Only</SelectItem>
                    <SelectItem value="sms">SMS Only</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Email Campaigns */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mail className="w-5 h-5" />
                  Email Campaigns
                </CardTitle>
                <CardDescription>Manage your email marketing campaigns</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Campaign</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Segment</TableHead>
                        <TableHead>Sent</TableHead>
                        <TableHead>Open Rate</TableHead>
                        <TableHead>Click Rate</TableHead>
                        <TableHead>Last Sent</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockEmailCampaigns.map((campaign) => (
                        <TableRow key={campaign.id}>
                          <TableCell>
                            <div>
                              <div className="font-medium">{campaign.name}</div>
                              <div className="text-sm text-muted-foreground">{campaign.subject}</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(campaign.status)}>
                              {campaign.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {mockCustomerSegments.find(s => s.id === campaign.segment)?.name || "All"}
                          </TableCell>
                          <TableCell>{campaign.sentCount.toLocaleString()}</TableCell>
                          <TableCell>{formatPercentage(campaign.openRate)}</TableCell>
                          <TableCell>{formatPercentage(campaign.clickRate)}</TableCell>
                          <TableCell>{formatDate(campaign.lastSent)}</TableCell>
                          <TableCell>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="h-8 w-8 p-0">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                  <Eye className="w-4 h-4 mr-2" />
                                  View
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Edit className="w-4 h-4 mr-2" />
                                  Edit
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Send className="w-4 h-4 mr-2" />
                                  Send
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-red-600">
                                  <Trash2 className="w-4 h-4 mr-2" />
                                  Delete
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            {/* SMS Campaigns */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  SMS Campaigns
                </CardTitle>
                <CardDescription>Manage your SMS marketing campaigns</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Campaign</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Segment</TableHead>
                        <TableHead>Sent</TableHead>
                        <TableHead>Delivery Rate</TableHead>
                        <TableHead>Open Rate</TableHead>
                        <TableHead>Last Sent</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockSMSCampaigns.map((campaign) => (
                        <TableRow key={campaign.id}>
                          <TableCell>
                            <div>
                              <div className="font-medium">{campaign.name}</div>
                              <div className="text-sm text-muted-foreground max-w-xs truncate">
                                {campaign.message}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(campaign.status)}>
                              {campaign.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {mockCustomerSegments.find(s => s.id === campaign.segment)?.name || "All"}
                          </TableCell>
                          <TableCell>{campaign.sentCount.toLocaleString()}</TableCell>
                          <TableCell>{formatPercentage(campaign.deliveryRate)}</TableCell>
                          <TableCell>{formatPercentage(campaign.openRate)}</TableCell>
                          <TableCell>{formatDate(campaign.lastSent)}</TableCell>
                          <TableCell>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="h-8 w-8 p-0">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                  <Eye className="w-4 h-4 mr-2" />
                                  View
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Edit className="w-4 h-4 mr-2" />
                                  Edit
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Send className="w-4 h-4 mr-2" />
                                  Send
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-red-600">
                                  <Trash2 className="w-4 h-4 mr-2" />
                                  Delete
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Templates Tab */}
        <TabsContent value="templates">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Email & SMS Templates</CardTitle>
                  <CardDescription>Manage reusable templates for your campaigns</CardDescription>
                </div>
                <Button onClick={() => setIsCreateTemplateOpen(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  New Template
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {mockTemplates.map((template) => (
                  <Card key={template.id} className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {template.type === "email" ? (
                            <Mail className="w-4 h-4" />
                          ) : (
                            <MessageSquare className="w-4 h-4" />
                          )}
                          <Badge variant="outline" className="text-xs">
                            {template.type.toUpperCase()}
                          </Badge>
                        </div>
                        {template.isDefault && (
                          <Badge className="bg-blue-100 text-blue-800 text-xs">
                            Default
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-lg">{template.name}</CardTitle>
                      <CardDescription>{template.category}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="text-sm">
                          <span className="font-medium">Subject:</span> {template.subject || "N/A"}
                        </div>
                        <div className="text-sm text-muted-foreground line-clamp-3">
                          {template.content}
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {template.variables.map((variable) => (
                            <Badge key={variable} variant="secondary" className="text-xs">
                              {variable}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Segments Tab */}
        <TabsContent value="segments">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Customer Segments</CardTitle>
                  <CardDescription>Manage customer segments for targeted campaigns</CardDescription>
                </div>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  New Segment
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Segment Name</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Customer Count</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockCustomerSegments.map((segment) => (
                      <TableRow key={segment.id}>
                        <TableCell className="font-medium">{segment.name}</TableCell>
                        <TableCell>{segment.description}</TableCell>
                        <TableCell>{segment.customerCount.toLocaleString()}</TableCell>
                        <TableCell>
                          <Badge className={segment.isActive ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}>
                            {segment.isActive ? "Active" : "Inactive"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" className="h-8 w-8 p-0">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Eye className="w-4 h-4 mr-2" />
                                View Customers
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Edit className="w-4 h-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Users className="w-4 h-4 mr-2" />
                                Create Campaign
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-red-600">
                                <Trash2 className="w-4 h-4 mr-2" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Campaign Performance</CardTitle>
                <CardDescription>Key metrics and insights</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Total Campaigns</span>
                    <span className="text-sm">{mockAnalytics.totalCampaigns}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Total Sent</span>
                    <span className="text-sm">{mockAnalytics.totalSent.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Average Open Rate</span>
                    <span className="text-sm">{formatPercentage(mockAnalytics.averageOpenRate)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Average Click Rate</span>
                    <span className="text-sm">{formatPercentage(mockAnalytics.averageClickRate)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Average Conversion Rate</span>
                    <span className="text-sm">{formatPercentage(mockAnalytics.averageConversionRate)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Last 5 days of campaign activity</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockAnalytics.recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-medium">{activity.date}</div>
                        <div className="text-xs text-muted-foreground">
                          {activity.sent} sent, {activity.opened} opened
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium">{activity.clicked} clicks</div>
                        <div className="text-xs text-muted-foreground">
                          {((activity.clicked / activity.opened) * 100).toFixed(1)}% CTR
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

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
  Copy,
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  Plus,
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
  Smartphone,
  Monitor,
  Tablet,
  Zap,
  Archive,
  ArchiveRestore,
  PieChart,
  LineChart,
  AreaChart,
  ScatterChart,
  BarChart,
  Folder,
  Tag,
  Star,
  StarOff,
  Book,
  FileEdit,
  Languages,
  Translate,
  Globe2,
  SortAsc,
  SortDesc,
  Palette,
  Type,
  Image,
  Layout,
  Grid,
  Columns,
  Rows,
  Square,
  Circle,
  Triangle,
  Hexagon,
  Octagon,
  Diamond,
  Flash,
  Lightning,
  Sun,
  Moon,
  Cloud,
  CloudRain,
  Wind,
  Thermometer,
  Droplets,
  Umbrella,
  Snowflake,
  CloudLightning,
  CloudFog,
  CloudDrizzle,
  CloudHail,
  CloudSleet,
  CloudRainWind,
  CloudSnow,
  CloudHaze,
  CloudMist,
  CloudSmog,
  CloudSmoke,
  CloudDust,
  CloudAsh,
  MousePointer,
  Video,
  File,
  Mic,
  Smile,
  Bot,
  MessageSquare,
  PhoneCall,
  VideoCall,
  Mail,
  Camera,
  Headphones,
  Volume2,
  VolumeX,
  Wifi,
  WifiOff,
  Battery,
  BatteryCharging,
  Signal,
  SignalHigh,
  SignalMedium,
  SignalLow,
  SignalZero,
  Send,
  Minus
} from "lucide-react";

// Mock data for email templates
const mockTemplates = [
  {
    id: "TEMP001",
    name: "Welcome Email",
    description: "Welcome new users to the platform",
    category: "Onboarding",
    tags: ["welcome", "new-user", "onboarding"],
    status: "active",
    language: "en",
    usageCount: 1245,
    openRate: 78.5,
    clickRate: 23.4,
    conversionRate: 8.9,
    lastUsed: "2024-01-25T10:30:00Z",
    createdAt: "2024-01-15T09:00:00Z",
    isAbtesting: false,
    isPersonalized: true,
    variables: ["{{user_name}}", "{{company_name}}", "{{signup_date}}"],
    preview: "Welcome to {{company_name}}, {{user_name}}! We're excited to have you on board."
  },
  {
    id: "TEMP002",
    name: "Password Reset",
    description: "Password reset confirmation email",
    category: "Security",
    tags: ["security", "password", "reset"],
    status: "active",
    language: "en",
    usageCount: 856,
    openRate: 92.1,
    clickRate: 67.8,
    conversionRate: 45.2,
    lastUsed: "2024-01-24T14:20:00Z",
    createdAt: "2024-01-20T11:00:00Z",
    isAbtesting: false,
    isPersonalized: true,
    variables: ["{{user_name}}", "{{reset_link}}", "{{expiry_time}}"],
    preview: "Hi {{user_name}}, you requested a password reset. Click here to reset your password."
  },
  {
    id: "TEMP003",
    name: "Monthly Newsletter",
    description: "Monthly product updates and news",
    category: "Newsletter",
    tags: ["newsletter", "monthly", "updates"],
    status: "active",
    language: "en",
    usageCount: 2340,
    openRate: 45.6,
    clickRate: 12.3,
    conversionRate: 3.4,
    lastUsed: "2024-01-23T16:45:00Z",
    createdAt: "2024-01-18T13:00:00Z",
    isAbtesting: true,
    isPersonalized: true,
    variables: ["{{user_name}}", "{{month}}", "{{feature_updates}}", "{{company_news}}"],
    preview: "{{month}} Newsletter: {{feature_updates}} new features and {{company_news}} company updates."
  },
  {
    id: "TEMP004",
    name: "Order Confirmation",
    description: "Order confirmation and receipt",
    category: "E-commerce",
    tags: ["order", "confirmation", "receipt"],
    status: "draft",
    language: "en",
    usageCount: 0,
    openRate: 0,
    clickRate: 0,
    conversionRate: 0,
    lastUsed: null,
    createdAt: "2024-01-22T12:15:00Z",
    isAbtesting: false,
    isPersonalized: true,
    variables: ["{{order_number}}", "{{order_total}}", "{{items}}", "{{shipping_address}}"],
    preview: "Thank you for your order #{{order_number}}. Total: {{order_total}}"
  },
  {
    id: "TEMP005",
    name: "Abandoned Cart",
    description: "Remind users about items left in cart",
    category: "E-commerce",
    tags: ["cart", "abandoned", "reminder"],
    status: "active",
    language: "en",
    usageCount: 1890,
    openRate: 34.2,
    clickRate: 18.7,
    conversionRate: 12.5,
    lastUsed: "2024-01-22T12:15:00Z",
    createdAt: "2024-01-16T10:00:00Z",
    isAbtesting: false,
    isPersonalized: true,
    variables: ["{{user_name}}", "{{cart_items}}", "{{cart_total}}", "{{discount_code}}"],
    preview: "Hi {{user_name}}, you left {{cart_items}} in your cart. Complete your purchase with {{discount_code}} discount."
  }
];

// Mock data for template categories
const mockCategories = [
  {
    id: "CAT001",
    name: "Onboarding",
    description: "Welcome and setup emails for new users",
    templateCount: 3,
    isActive: true
  },
  {
    id: "CAT002",
    name: "Security",
    description: "Security-related emails and notifications",
    templateCount: 2,
    isActive: true
  },
  {
    id: "CAT003",
    name: "Newsletter",
    description: "Regular newsletters and updates",
    templateCount: 1,
    isActive: true
  },
  {
    id: "CAT004",
    name: "E-commerce",
    description: "Order confirmations and shopping emails",
    templateCount: 2,
    isActive: true
  },
  {
    id: "CAT005",
    name: "Marketing",
    description: "Promotional and marketing campaigns",
    templateCount: 0,
    isActive: true
  }
];

// Mock data for A/B test results
const mockAbTestResults = [
  {
    id: "AB001",
    templateId: "TEMP003",
    variant: "A",
    subject: "Monthly Newsletter - New Features Released",
    openRate: 45.6,
    clickRate: 12.3,
    conversionRate: 3.4,
    sentCount: 1200,
    isWinner: false
  },
  {
    id: "AB002",
    templateId: "TEMP003",
    variant: "B",
    subject: "{{month}} Updates: What's New This Month",
    openRate: 52.1,
    clickRate: 15.7,
    conversionRate: 4.8,
    sentCount: 1140,
    isWinner: true
  }
];

// Mock data for template analytics
const mockTemplateAnalytics = {
  totalTemplates: 25,
  activeTemplates: 18,
  totalEmailsSent: 15420,
  averageOpenRate: 67.8,
  averageClickRate: 18.9,
  averageConversionRate: 6.7,
  topPerformingTemplate: "Welcome Email",
  mostUsedTemplate: "Password Reset"
};

export default function EmailTemplates() {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedTemplate, setSelectedTemplate] = useState<any>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isBuilderOpen, setIsBuilderOpen] = useState(false);

  // Filter functions
  const filteredTemplates = mockTemplates.filter(template =>
    template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Utility functions
  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800";
      case "draft": return "bg-yellow-100 text-yellow-800";
      case "archived": return "bg-gray-100 text-gray-800";
      case "testing": return "bg-blue-100 text-blue-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const formatPercentage = (value: number) => {
    return `${value.toFixed(1)}%`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  // Calculate statistics
  const totalTemplates = mockTemplates.length;
  const activeTemplates = mockTemplates.filter(t => t.status === 'active').length;
  const totalUsage = mockTemplates.reduce((sum, t) => sum + t.usageCount, 0);
  const avgOpenRate = mockTemplates.filter(t => t.openRate > 0).reduce((sum, t) => sum + t.openRate, 0) / mockTemplates.filter(t => t.openRate > 0).length;
  const totalCategories = mockCategories.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Email Templates</h1>
          <p className="text-muted-foreground">Create and manage reusable email templates</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button onClick={() => setIsCreateOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Create Template
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Templates</CardTitle>
            <Copy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalTemplates}</div>
            <p className="text-xs text-muted-foreground">All templates</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeTemplates}</div>
            <p className="text-xs text-muted-foreground">Live templates</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Usage</CardTitle>
            <Send className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatNumber(totalUsage)}</div>
            <p className="text-xs text-muted-foreground">Emails sent</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Open Rate</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatPercentage(avgOpenRate)}</div>
            <p className="text-xs text-muted-foreground">All templates</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Categories</CardTitle>
            <Folder className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCategories}</div>
            <p className="text-xs text-muted-foreground">Active categories</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="templates" className="space-y-4">
        <TabsList>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="builder">Email Builder</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
          <TabsTrigger value="abtesting">A/B Testing</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* Templates Tab */}
        <TabsContent value="templates">
          <Card>
            <CardHeader>
              <CardTitle>Email Templates</CardTitle>
              <CardDescription>Manage all email templates and their performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search templates..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {mockCategories.map(category => (
                      <SelectItem key={category.id} value={category.name}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="testing">Testing</SelectItem>
                    <SelectItem value="archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Template</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Usage</TableHead>
                      <TableHead>Performance</TableHead>
                      <TableHead>Last Used</TableHead>
                      <TableHead className="w-[70px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTemplates.map((template) => (
                      <TableRow key={template.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{template.name}</div>
                            <div className="text-sm text-muted-foreground">
                              {template.description}
                            </div>
                            <div className="flex flex-wrap gap-1 mt-2">
                              {template.tags.map((tag) => (
                                <Badge key={tag} variant="outline" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">{template.category}</div>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(template.status)}>
                            {template.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="font-medium">{formatNumber(template.usageCount)}</div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="text-sm">
                              Open: {formatPercentage(template.openRate)}
                            </div>
                            <div className="text-sm">
                              Click: {formatPercentage(template.clickRate)}
                            </div>
                            <div className="text-sm">
                              Convert: {formatPercentage(template.conversionRate)}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            {template.lastUsed 
                              ? formatDate(template.lastUsed)
                              : 'Never used'
                            }
                          </div>
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" className="h-8 w-8 p-0">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => setSelectedTemplate(template)}>
                                <Eye className="w-4 h-4 mr-2" />
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => setIsBuilderOpen(true)}>
                                <Edit className="w-4 h-4 mr-2" />
                                Edit Template
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <BarChart3 className="w-4 h-4 mr-2" />
                                View Analytics
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Copy className="w-4 h-4 mr-2" />
                                Duplicate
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

        {/* Email Builder Tab */}
        <TabsContent value="builder">
          <Card>
            <CardHeader>
              <CardTitle>Drag & Drop Email Builder</CardTitle>
              <CardDescription>Create beautiful emails with our visual builder</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Components Panel */}
                <div className="lg:col-span-1">
                  <div className="space-y-4">
                    <h3 className="font-semibold">Components</h3>
                    <div className="space-y-2">
                      <div className="p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                        <div className="flex items-center space-x-2">
                          <Type className="w-4 h-4" />
                          <span className="text-sm">Text Block</span>
                        </div>
                      </div>
                      <div className="p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                        <div className="flex items-center space-x-2">
                          <Image className="w-4 h-4" />
                          <span className="text-sm">Image</span>
                        </div>
                      </div>
                      <div className="p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                        <div className="flex items-center space-x-2">
                          <Button className="w-4 h-4" />
                          <span className="text-sm">Button</span>
                        </div>
                      </div>
                      <div className="p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                        <div className="flex items-center space-x-2">
                          <Columns className="w-4 h-4" />
                          <span className="text-sm">Columns</span>
                        </div>
                      </div>
                      <div className="p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                        <div className="flex items-center space-x-2">
                          <Minus className="w-4 h-4" />
                          <span className="text-sm">Divider</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Canvas */}
                <div className="lg:col-span-2">
                  <div className="border rounded-lg p-4 bg-white">
                    <div className="text-center text-gray-500 py-8">
                      <Mail className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                      <p>Drag components here to build your email</p>
                      <p className="text-sm">Start with a text block or image</p>
                    </div>
                  </div>
                </div>

                {/* Properties Panel */}
                <div className="lg:col-span-1">
                  <div className="space-y-4">
                    <h3 className="font-semibold">Properties</h3>
                    <div className="space-y-4">
                      <div>
                        <Label className="text-sm font-medium">Template Name</Label>
                        <Input placeholder="Enter template name" className="mt-1" />
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Subject Line</Label>
                        <Input placeholder="Enter email subject" className="mt-1" />
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Category</Label>
                        <Select>
                          <SelectTrigger className="mt-1">
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            {mockCategories.map(category => (
                              <SelectItem key={category.id} value={category.name}>
                                {category.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Tags</Label>
                        <Input placeholder="Enter tags separated by commas" className="mt-1" />
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch id="personalization" />
                        <Label htmlFor="personalization" className="text-sm">Enable Personalization</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch id="abtesting" />
                        <Label htmlFor="abtesting" className="text-sm">Enable A/B Testing</Label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Categories Tab */}
        <TabsContent value="categories">
          <Card>
            <CardHeader>
              <CardTitle>Template Categories</CardTitle>
              <CardDescription>Organize templates by categories and types</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {mockCategories.map((category) => (
                  <div key={category.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Folder className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">{category.name}</h3>
                          <p className="text-sm text-muted-foreground">{category.description}</p>
                          <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                            <span>{category.templateCount} templates</span>
                            <span>•</span>
                            <span>Active category</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={category.isActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                          {category.isActive ? "Active" : "Inactive"}
                        </Badge>
                        <div className="mt-2">
                          <Button variant="outline" size="sm">Manage Templates</Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* A/B Testing Tab */}
        <TabsContent value="abtesting">
          <Card>
            <CardHeader>
              <CardTitle>A/B Testing Results</CardTitle>
              <CardDescription>Monitor and analyze A/B test performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {mockAbTestResults.map((test) => (
                  <div key={test.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-lg">Variant {test.variant}</h3>
                        <p className="text-sm text-muted-foreground">{test.subject}</p>
                      </div>
                      {test.isWinner && (
                        <Badge className="bg-green-100 text-green-800">
                          Winner
                        </Badge>
                      )}
                    </div>
                    <div className="grid grid-cols-4 gap-4">
                      <div className="text-center">
                        <div className="font-medium">{formatPercentage(test.openRate)}</div>
                        <div className="text-sm text-muted-foreground">Open Rate</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">{formatPercentage(test.clickRate)}</div>
                        <div className="text-sm text-muted-foreground">Click Rate</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">{formatPercentage(test.conversionRate)}</div>
                        <div className="text-sm text-muted-foreground">Conversion</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">{formatNumber(test.sentCount)}</div>
                        <div className="text-sm text-muted-foreground">Sent</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Template Performance Analytics</CardTitle>
                <CardDescription>Comprehensive analytics and insights</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Total Templates</p>
                        <p className="text-2xl font-bold">{mockTemplateAnalytics.totalTemplates}</p>
                      </div>
                      <Copy className="w-8 h-8 text-blue-500" />
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Emails Sent</p>
                        <p className="text-2xl font-bold">{formatNumber(mockTemplateAnalytics.totalEmailsSent)}</p>
                      </div>
                      <Send className="w-8 h-8 text-green-500" />
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Avg Open Rate</p>
                        <p className="text-2xl font-bold">{formatPercentage(mockTemplateAnalytics.averageOpenRate)}</p>
                      </div>
                      <Eye className="w-8 h-8 text-purple-500" />
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Avg Click Rate</p>
                        <p className="text-2xl font-bold">{formatPercentage(mockTemplateAnalytics.averageClickRate)}</p>
                      </div>
                      <MousePointer className="w-8 h-8 text-orange-500" />
                    </div>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Template Detail Modal */}
      {selectedTemplate && (
        <Dialog open={!!selectedTemplate} onOpenChange={() => setSelectedTemplate(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{selectedTemplate.name}</DialogTitle>
              <DialogDescription>Template details and performance metrics</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Category</Label>
                  <p className="text-sm">{selectedTemplate.category}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Status</Label>
                  <Badge className={getStatusColor(selectedTemplate.status)}>
                    {selectedTemplate.status}
                  </Badge>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Language</Label>
                  <p className="text-sm">{selectedTemplate.language.toUpperCase()}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Usage Count</Label>
                  <p className="text-sm font-bold">{formatNumber(selectedTemplate.usageCount)}</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="font-medium">{formatPercentage(selectedTemplate.openRate)}</div>
                  <div className="text-sm text-muted-foreground">Open Rate</div>
                </div>
                <div className="text-center">
                  <div className="font-medium">{formatPercentage(selectedTemplate.clickRate)}</div>
                  <div className="text-sm text-muted-foreground">Click Rate</div>
                </div>
                <div className="text-center">
                  <div className="font-medium">{formatPercentage(selectedTemplate.conversionRate)}</div>
                  <div className="text-sm text-muted-foreground">Conversion</div>
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium">Variables</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedTemplate.variables.map((variable: string) => (
                    <Badge key={variable} variant="outline">
                      {variable}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium">Preview</Label>
                <div className="mt-2 p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm">{selectedTemplate.preview}</p>
                </div>
              </div>
              {selectedTemplate.tags.length > 0 && (
                <div>
                  <Label className="text-sm font-medium">Tags</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selectedTemplate.tags.map((tag: string) => (
                      <Badge key={tag} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setSelectedTemplate(null)}>Close</Button>
              <Button onClick={() => setIsBuilderOpen(true)}>Edit Template</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

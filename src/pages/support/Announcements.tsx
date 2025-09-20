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
  Speaker,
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
  Plus,
  Minus,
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
  Copy,
  Archive,
  ArchiveRestore,
  PieChart,
  LineChart,
  AreaChart,
  ScatterChart,
  BarChart,
  Globe as GlobeIcon,
  MapPin as MapPinIcon,
  Building as BuildingIcon,
  CreditCard as CreditCardIcon,
  DollarSign as DollarSignIcon,
  Award as AwardIcon,
  Shield as ShieldIcon,
  Lock as LockIcon,
  Unlock as UnlockIcon,
  EyeOff as EyeOffIcon,
  FileText as FileTextIcon,
  Paperclip as PaperclipIcon,
  Link as LinkIcon,
  ExternalLink as ExternalLinkIcon,
  ArrowUp as ArrowUpIcon,
  ArrowDown as ArrowDownIcon,
  Check as CheckIcon,
  X as XIcon,
  HelpCircle as HelpCircleIcon,
  Info as InfoIcon,
  AlertCircle as AlertCircleIcon,
  ThumbsUp as ThumbsUpIcon,
  ThumbsDown as ThumbsDownIcon,
  Heart as HeartIcon,
  Flag as FlagIcon,
  Bookmark as BookmarkIcon,
  History as HistoryIcon,
  Timer as TimerIcon,
  CalendarDays as CalendarDaysIcon,
  Clock3 as Clock3Icon,
  MousePointer,
  Image,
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
  Wifi as WifiIcon,
  WifiOff as WifiOffIcon,
  Battery as BatteryIcon,
  BatteryCharging as BatteryChargingIcon,
  Signal as SignalIcon,
  SignalHigh as SignalHighIcon,
  SignalMedium as SignalMediumIcon,
  SignalLow as SignalLowIcon,
  SignalZero as SignalZeroIcon
} from "lucide-react";

// Mock data for announcements
const mockAnnouncements = [
  {
    id: "ANN001",
    title: "System Maintenance - Scheduled Downtime",
    content: "We will be performing scheduled maintenance on our systems on January 28th, 2024 from 2:00 AM to 6:00 AM EST. During this time, some services may be temporarily unavailable. We apologize for any inconvenience.",
    type: "maintenance",
    priority: "high",
    status: "scheduled",
    channels: ["email", "sms", "in-app", "website"],
    targetAudience: "all-customers",
    scheduledDate: "2024-01-28T02:00:00Z",
    publishedDate: null,
    readCount: 0,
    totalRecipients: 1250,
    engagementRate: 0,
    isActive: true,
    tags: ["maintenance", "downtime", "scheduled"]
  },
  {
    id: "ANN002",
    title: "New Feature Release - Enhanced Dashboard",
    content: "We're excited to announce the release of our enhanced dashboard with new analytics features, improved reporting, and better user experience. Check out the new features in your account today!",
    type: "feature",
    priority: "medium",
    status: "published",
    channels: ["email", "in-app"],
    targetAudience: "active-users",
    scheduledDate: "2024-01-25T10:00:00Z",
    publishedDate: "2024-01-25T10:00:00Z",
    readCount: 856,
    totalRecipients: 1200,
    engagementRate: 71.3,
    isActive: true,
    tags: ["feature", "release", "dashboard"]
  },
  {
    id: "ANN003",
    title: "Holiday Schedule - Office Closures",
    content: "Our office will be closed for the upcoming holidays: December 25th (Christmas) and January 1st (New Year's Day). Support will be available with limited hours during this period.",
    type: "holiday",
    priority: "medium",
    status: "draft",
    channels: ["email", "website"],
    targetAudience: "all-customers",
    scheduledDate: null,
    publishedDate: null,
    readCount: 0,
    totalRecipients: 0,
    engagementRate: 0,
    isActive: false,
    tags: ["holiday", "office-closure", "schedule"]
  },
  {
    id: "ANN004",
    title: "Security Update - Password Policy Changes",
    content: "To enhance account security, we're implementing new password requirements effective immediately. All users will need to update their passwords to meet the new security standards.",
    type: "security",
    priority: "urgent",
    status: "published",
    channels: ["email", "sms", "in-app"],
    targetAudience: "all-users",
    scheduledDate: "2024-01-20T09:00:00Z",
    publishedDate: "2024-01-20T09:00:00Z",
    readCount: 2340,
    totalRecipients: 2500,
    engagementRate: 93.6,
    isActive: true,
    tags: ["security", "password", "update"]
  },
  {
    id: "ANN005",
    title: "Special Offer - 20% Off Premium Plans",
    content: "Limited time offer! Get 20% off all premium plans for the next 7 days. Upgrade now to unlock advanced features and priority support. Use code PREMIUM20 at checkout.",
    type: "promotion",
    priority: "high",
    status: "scheduled",
    channels: ["email", "sms", "in-app"],
    targetAudience: "free-users",
    scheduledDate: "2024-01-30T12:00:00Z",
    publishedDate: null,
    readCount: 0,
    totalRecipients: 800,
    engagementRate: 0,
    isActive: true,
    tags: ["promotion", "discount", "premium"]
  }
];

// Mock data for announcement templates
const mockTemplates = [
  {
    id: "TEMP001",
    name: "Maintenance Notice",
    description: "Standard template for system maintenance announcements",
    content: "We will be performing scheduled maintenance on our systems on {{date}} from {{start_time}} to {{end_time}} {{timezone}}. During this time, some services may be temporarily unavailable. We apologize for any inconvenience.",
    category: "maintenance",
    isActive: true,
    usageCount: 12
  },
  {
    id: "TEMP002",
    name: "Feature Release",
    description: "Template for announcing new features and updates",
    content: "We're excited to announce the release of {{feature_name}}! {{feature_description}}. Check out the new features in your account today!",
    category: "feature",
    isActive: true,
    usageCount: 8
  },
  {
    id: "TEMP003",
    name: "Security Alert",
    description: "Template for security-related announcements",
    content: "Important security update: {{security_details}}. Please take action immediately to ensure your account remains secure.",
    category: "security",
    isActive: true,
    usageCount: 5
  }
];

// Mock data for customer segments
const mockCustomerSegments = [
  {
    id: "SEG001",
    name: "All Customers",
    description: "All registered customers",
    customerCount: 2500,
    isActive: true
  },
  {
    id: "SEG002",
    name: "Active Users",
    description: "Customers who have logged in within the last 30 days",
    customerCount: 1800,
    isActive: true
  },
  {
    id: "SEG003",
    name: "Free Users",
    description: "Customers on free plans",
    customerCount: 1200,
    isActive: true
  },
  {
    id: "SEG004",
    name: "Premium Users",
    description: "Customers on paid plans",
    customerCount: 800,
    isActive: true
  }
];

// Mock data for engagement tracking
const mockEngagementData = [
  {
    id: "ENG001",
    announcementId: "ANN002",
    customerEmail: "john.doe@email.com",
    customerName: "John Doe",
    readAt: "2024-01-25T10:15:00Z",
    clickedAt: "2024-01-25T10:20:00Z",
    channel: "email",
    device: "desktop"
  },
  {
    id: "ENG002",
    announcementId: "ANN002",
    customerEmail: "jane.smith@email.com",
    customerName: "Jane Smith",
    readAt: "2024-01-25T10:30:00Z",
    clickedAt: null,
    channel: "in-app",
    device: "mobile"
  }
];

export default function Announcements() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<any>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isTemplateOpen, setIsTemplateOpen] = useState(false);

  // Filter functions
  const filteredAnnouncements = mockAnnouncements.filter(announcement =>
    announcement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    announcement.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Utility functions
  const getStatusColor = (status: string) => {
    switch (status) {
      case "published": return "bg-green-100 text-green-800";
      case "scheduled": return "bg-blue-100 text-blue-800";
      case "draft": return "bg-gray-100 text-gray-800";
      case "archived": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent": return "bg-red-100 text-red-800";
      case "high": return "bg-orange-100 text-orange-800";
      case "medium": return "bg-yellow-100 text-yellow-800";
      case "low": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "maintenance": return <Settings className="w-4 h-4" />;
      case "feature": return <Zap className="w-4 h-4" />;
      case "security": return <Shield className="w-4 h-4" />;
      case "promotion": return <Award className="w-4 h-4" />;
      case "holiday": return <Calendar className="w-4 h-4" />;
      default: return <Speaker className="w-4 h-4" />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  // Calculate statistics
  const totalAnnouncements = mockAnnouncements.length;
  const publishedAnnouncements = mockAnnouncements.filter(a => a.status === 'published').length;
  const scheduledAnnouncements = mockAnnouncements.filter(a => a.status === 'scheduled').length;
  const totalRecipients = mockAnnouncements.reduce((sum, a) => sum + a.totalRecipients, 0);
  const avgEngagementRate = mockAnnouncements.filter(a => a.engagementRate > 0).reduce((sum, a) => sum + a.engagementRate, 0) / mockAnnouncements.filter(a => a.engagementRate > 0).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Announcements</h1>
          <p className="text-muted-foreground">Create and manage customer announcements and updates</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
          <Button onClick={() => setIsCreateOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Create Announcement
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Announcements</CardTitle>
            <Speaker className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalAnnouncements}</div>
            <p className="text-xs text-muted-foreground">All announcements</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Published</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{publishedAnnouncements}</div>
            <p className="text-xs text-muted-foreground">Live announcements</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Scheduled</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{scheduledAnnouncements}</div>
            <p className="text-xs text-muted-foreground">Pending release</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Recipients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalRecipients.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">All campaigns</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Engagement</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgEngagementRate.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">Read rate</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="announcements" className="space-y-4">
        <TabsList>
          <TabsTrigger value="announcements">Announcements</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="segments">Customer Segments</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* Announcements Tab */}
        <TabsContent value="announcements">
          <Card>
            <CardHeader>
              <CardTitle>Announcements</CardTitle>
              <CardDescription>Manage all customer announcements</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search announcements..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="published">Published</SelectItem>
                    <SelectItem value="scheduled">Scheduled</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Announcement</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Channels</TableHead>
                      <TableHead>Recipients</TableHead>
                      <TableHead>Engagement</TableHead>
                      <TableHead>Scheduled</TableHead>
                      <TableHead className="w-[70px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredAnnouncements.map((announcement) => (
                      <TableRow key={announcement.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{announcement.title}</div>
                            <div className="text-sm text-muted-foreground line-clamp-2">
                              {announcement.content.substring(0, 100)}...
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {getTypeIcon(announcement.type)}
                            <span className="capitalize">{announcement.type}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(announcement.status)}>
                            {announcement.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {announcement.channels.map((channel) => (
                              <Badge key={channel} variant="outline" className="text-xs">
                                {channel}
                              </Badge>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="font-medium">{announcement.totalRecipients.toLocaleString()}</div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="text-sm">
                              {announcement.engagementRate.toFixed(1)}%
                            </div>
                            <Progress value={announcement.engagementRate} className="h-2" />
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            {announcement.scheduledDate 
                              ? formatDate(announcement.scheduledDate)
                              : 'Not scheduled'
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
                              <DropdownMenuItem onClick={() => setSelectedAnnouncement(announcement)}>
                                <Eye className="w-4 h-4 mr-2" />
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Edit className="w-4 h-4 mr-2" />
                                Edit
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

        {/* Templates Tab */}
        <TabsContent value="templates">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Announcement Templates</CardTitle>
                  <CardDescription>Reusable templates for common announcements</CardDescription>
                </div>
                <Dialog open={isTemplateOpen} onOpenChange={setIsTemplateOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="w-4 h-4 mr-2" />
                      Create Template
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Create Announcement Template</DialogTitle>
                      <DialogDescription>Create a reusable template for announcements</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="templateName">Template Name</Label>
                        <Input id="templateName" placeholder="e.g., Maintenance Notice" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="templateDescription">Description</Label>
                        <Input id="templateDescription" placeholder="Brief description of the template" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="templateCategory">Category</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="maintenance">Maintenance</SelectItem>
                            <SelectItem value="feature">Feature Release</SelectItem>
                            <SelectItem value="security">Security</SelectItem>
                            <SelectItem value="promotion">Promotion</SelectItem>
                            <SelectItem value="holiday">Holiday</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="templateContent">Template Content</Label>
                        <Textarea id="templateContent" placeholder="Enter template content with variables like {{date}}, {{time}}..." rows={6} />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsTemplateOpen(false)}>Cancel</Button>
                      <Button onClick={() => setIsTemplateOpen(false)}>Create Template</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {mockTemplates.map((template) => (
                  <div key={template.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          <FileText className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">{template.name}</h3>
                          <p className="text-sm text-muted-foreground">{template.description}</p>
                          <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                            <span>Category: {template.category}</span>
                            <span>•</span>
                            <span>Used {template.usageCount} times</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={template.isActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                          {template.isActive ? "Active" : "Inactive"}
                        </Badge>
                        <div className="mt-2">
                          <Button variant="outline" size="sm">Use Template</Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Customer Segments Tab */}
        <TabsContent value="segments">
          <Card>
            <CardHeader>
              <CardTitle>Customer Segments</CardTitle>
              <CardDescription>Manage customer segments for targeted announcements</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {mockCustomerSegments.map((segment) => (
                  <div key={segment.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                        <Users className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{segment.name}</h3>
                        <p className="text-sm text-muted-foreground">{segment.description}</p>
                        <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                          <span>{segment.customerCount.toLocaleString()} customers</span>
                          <span>•</span>
                          <span>Active segment</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className={segment.isActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                        {segment.isActive ? "Active" : "Inactive"}
                      </Badge>
                      <div className="mt-2">
                        <Button variant="outline" size="sm">Use Segment</Button>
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
                <CardTitle>Announcement Analytics</CardTitle>
                <CardDescription>Performance metrics and engagement insights</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Total Sent</p>
                        <p className="text-2xl font-bold">6,750</p>
                      </div>
                      <Send className="w-8 h-8 text-blue-500" />
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Read Rate</p>
                        <p className="text-2xl font-bold">82.5%</p>
                      </div>
                      <Eye className="w-8 h-8 text-green-500" />
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Click Rate</p>
                        <p className="text-2xl font-bold">23.8%</p>
                      </div>
                      <MousePointer className="w-8 h-8 text-purple-500" />
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Avg Response Time</p>
                        <p className="text-2xl font-bold">1.2h</p>
                      </div>
                      <Clock className="w-8 h-8 text-orange-500" />
                    </div>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Announcement Detail Modal */}
      {selectedAnnouncement && (
        <Dialog open={!!selectedAnnouncement} onOpenChange={() => setSelectedAnnouncement(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{selectedAnnouncement.title}</DialogTitle>
              <DialogDescription>Announcement details and performance</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Type</Label>
                  <div className="flex items-center space-x-2 mt-1">
                    {getTypeIcon(selectedAnnouncement.type)}
                    <span className="capitalize">{selectedAnnouncement.type}</span>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium">Status</Label>
                  <Badge className={getStatusColor(selectedAnnouncement.status)}>
                    {selectedAnnouncement.status}
                  </Badge>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Priority</Label>
                  <Badge className={getPriorityColor(selectedAnnouncement.priority)}>
                    {selectedAnnouncement.priority}
                  </Badge>
                </div>
                <div>
                  <Label className="text-sm font-medium">Target Audience</Label>
                  <p className="text-sm">{selectedAnnouncement.targetAudience}</p>
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium">Channels</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedAnnouncement.channels.map((channel: string) => (
                    <Badge key={channel} variant="outline">
                      {channel}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Recipients</Label>
                  <p className="text-sm font-bold">{selectedAnnouncement.totalRecipients.toLocaleString()}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Engagement Rate</Label>
                  <p className="text-sm font-bold">{selectedAnnouncement.engagementRate.toFixed(1)}%</p>
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium">Content</Label>
                <div className="mt-2 p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm">{selectedAnnouncement.content}</p>
                </div>
              </div>
              {selectedAnnouncement.tags.length > 0 && (
                <div>
                  <Label className="text-sm font-medium">Tags</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selectedAnnouncement.tags.map((tag: string) => (
                      <Badge key={tag} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setSelectedAnnouncement(null)}>Close</Button>
              <Button>Edit Announcement</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

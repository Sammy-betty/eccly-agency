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
import { Separator } from "@/components/ui/separator";
import {
  Inbox,
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  Reply,
  Forward,
  Archive,
  Star,
  StarOff,
  Mail,
  Clock,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Activity,
  BarChart3,
  Users,
  MessageSquare,
  Send,
  Copy,
  Tag,
  Folder,
  RefreshCw,
  Download,
  Upload,
  Zap,
  Settings,
  Bell,
  Calendar,
  User,
  Phone,
  MapPin,
  Globe,
  Building,
  CreditCard,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Target,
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
  MailOpen,
  MailCheck,
  MailWarning,
  MailX,
  MailQuestion,
  MailSearch,
  FileArchive
} from "lucide-react";

// Mock data for emails
const mockEmails = [
  {
    id: "EMAIL001",
    from: "john.smith@company.com",
    fromName: "John Smith",
    subject: "Product Inquiry - Agency Services",
    preview: "Hi, I'm interested in your agency services for our startup. Could you please provide more information about your pricing and packages?",
    body: "Hi there,\n\nI'm the CEO of TechStartup Inc. and we're looking for a digital marketing agency to help us grow our online presence.\n\nCould you please provide:\n1. Your service packages and pricing\n2. Case studies of similar startups\n3. Timeline for implementation\n4. Contract terms\n\nWe have a budget of $10,000-$15,000 per month and need to start within the next 30 days.\n\nLooking forward to hearing from you!\n\nBest regards,\nJohn Smith\nCEO, TechStartup Inc.",
    category: "inquiry",
    priority: "high",
    status: "unread",
    isStarred: true,
    hasAttachments: false,
    receivedAt: "2024-01-25T10:30:00Z",
    threadId: "THREAD001",
    ticketId: null,
    tags: ["new-customer", "high-value", "urgent"],
    autoResponse: "inquiry-template"
  },
  {
    id: "EMAIL002",
    from: "sarah.jones@existingclient.com",
    fromName: "Sarah Jones",
    subject: "Re: Monthly Report - January 2024",
    preview: "Thank you for the detailed report. The results look great! We've seen a 25% increase in conversions this month.",
    body: "Hi Team,\n\nThank you for the comprehensive monthly report. The results are fantastic!\n\nWe've noticed:\n- 25% increase in website conversions\n- 40% improvement in email open rates\n- 15% growth in social media engagement\n\nOur team is very pleased with the progress. We'd like to discuss expanding our services for Q2.\n\nCould we schedule a call next week to discuss additional campaigns?\n\nBest regards,\nSarah Jones\nMarketing Director",
    category: "follow-up",
    priority: "medium",
    status: "read",
    isStarred: false,
    hasAttachments: true,
    receivedAt: "2024-01-25T09:15:00Z",
    threadId: "THREAD002",
    ticketId: "TICKET001",
    tags: ["existing-client", "positive-feedback", "upsell-opportunity"],
    autoResponse: null
  },
  {
    id: "EMAIL003",
    from: "support@agencyeccly.com",
    fromName: "System Notification",
    subject: "New Support Ticket Created - #TICKET003",
    preview: "A new support ticket has been automatically created from an incoming email.",
    body: "A new support ticket has been created:\n\nTicket ID: TICKET003\nCustomer: mike.wilson@startup.com\nSubject: Technical Issue with Dashboard\nPriority: Medium\nCategory: Technical Support\n\nPlease review and assign to appropriate team member.\n\nThis is an automated notification.",
    category: "system",
    priority: "medium",
    status: "unread",
    isStarred: false,
    hasAttachments: false,
    receivedAt: "2024-01-25T08:45:00Z",
    threadId: "THREAD003",
    ticketId: "TICKET003",
    tags: ["auto-generated", "ticket-created"],
    autoResponse: "ticket-created-template"
  },
  {
    id: "EMAIL004",
    from: "complaint@customer.com",
    fromName: "Robert Davis",
    subject: "Dissatisfied with Service Quality",
    preview: "I'm very disappointed with the quality of service we've received. The campaign performance has been below expectations.",
    body: "To whom it may concern,\n\nI'm writing to express my extreme dissatisfaction with the service quality we've received from your agency.\n\nIssues:\n- Campaign performance is 30% below promised metrics\n- Response times to our requests are unacceptable\n- Reports are often delayed or incomplete\n- No proactive communication about issues\n\nWe've been a client for 6 months and expected much better service for the premium rates we're paying.\n\nI demand immediate attention to these issues or we will be forced to terminate our contract.\n\nRobert Davis\nVP Marketing",
    category: "complaint",
    priority: "urgent",
    status: "unread",
    isStarred: true,
    hasAttachments: false,
    receivedAt: "2024-01-25T07:30:00Z",
    threadId: "THREAD004",
    ticketId: null,
    tags: ["complaint", "urgent", "at-risk-client"],
    autoResponse: "complaint-template"
  },
  {
    id: "EMAIL005",
    from: "partnership@techcompany.com",
    fromName: "Lisa Chen",
    subject: "Partnership Proposal - Joint Marketing Initiative",
    preview: "We'd like to propose a joint marketing initiative that could benefit both our companies.",
    body: "Hello,\n\nI'm Lisa Chen, Head of Marketing at TechCorp. We've been following your agency's work and are impressed with your results.\n\nWe'd like to propose a joint marketing initiative:\n\nProposal:\n- Co-host a webinar series on digital marketing trends\n- Joint content creation and distribution\n- Cross-promotion on social media\n- Shared lead generation campaigns\n\nBenefits:\n- Expand both our audiences\n- Share marketing costs\n- Leverage each other's expertise\n- Generate qualified leads for both companies\n\nWould you be interested in discussing this opportunity?\n\nBest regards,\nLisa Chen\nHead of Marketing, TechCorp",
    category: "partnership",
    priority: "high",
    status: "read",
    isStarred: true,
    hasAttachments: true,
    receivedAt: "2024-01-24T16:20:00Z",
    threadId: "THREAD005",
    ticketId: null,
    tags: ["partnership", "opportunity", "high-value"],
    autoResponse: "partnership-template"
  }
];

// Mock data for email threads
const mockEmailThreads = [
  {
    id: "THREAD001",
    subject: "Product Inquiry - Agency Services",
    emails: ["EMAIL001"],
    customer: "john.smith@company.com",
    status: "active",
    lastActivity: "2024-01-25T10:30:00Z",
    priority: "high"
  },
  {
    id: "THREAD002",
    subject: "Monthly Report - January 2024",
    emails: ["EMAIL002"],
    customer: "sarah.jones@existingclient.com",
    status: "resolved",
    lastActivity: "2024-01-25T09:15:00Z",
    priority: "medium"
  }
];

// Mock data for canned responses
const mockCannedResponses = [
  {
    id: "RESPONSE001",
    name: "Inquiry Response",
    subject: "Thank you for your inquiry",
    content: "Dear {{customer_name}},\n\nThank you for your interest in our agency services. We're excited to help you grow your business!\n\nHere's what you can expect:\n\n1. **Service Overview**: We offer comprehensive digital marketing solutions including SEO, PPC, social media, and content marketing.\n\n2. **Pricing**: Our packages start at $2,500/month and scale based on your needs and goals.\n\n3. **Next Steps**: I'll schedule a discovery call to understand your specific requirements and provide a customized proposal.\n\n4. **Case Studies**: You can view our success stories at [website]/case-studies\n\nI'll be in touch within 24 hours to schedule our call.\n\nBest regards,\n{{agent_name}}\n{{company_name}}",
    category: "inquiry",
    isActive: true,
    usageCount: 45
  },
  {
    id: "RESPONSE002",
    name: "Complaint Resolution",
    subject: "Addressing your concerns",
    content: "Dear {{customer_name}},\n\nI sincerely apologize for the issues you've experienced with our service. Your satisfaction is our top priority, and I want to personally address your concerns.\n\nI've reviewed your account and identified several areas where we can improve:\n\n1. **Performance Issues**: I'm assigning our senior team to optimize your campaigns immediately.\n\n2. **Communication**: You'll now have a dedicated account manager for faster response times.\n\n3. **Reporting**: We're implementing daily performance updates and weekly detailed reports.\n\n4. **Compensation**: I'm offering a 20% discount on your next month's service as a gesture of goodwill.\n\nI'd like to schedule a call today to discuss these improvements and ensure we're meeting your expectations moving forward.\n\nPlease let me know your availability, and I'll make this my priority.\n\nSincerely,\n{{agent_name}}\nAccount Manager\n{{company_name}}",
    category: "complaint",
    isActive: true,
    usageCount: 12
  }
];

export default function Mailbox() {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [selectedEmail, setSelectedEmail] = useState<any>(null);
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [isCannedResponseOpen, setIsCannedResponseOpen] = useState(false);

  // Filter functions
  const filteredEmails = mockEmails.filter(email =>
    email.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
    email.fromName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    email.preview.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Utility functions
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent": return "bg-red-100 text-red-800";
      case "high": return "bg-orange-100 text-orange-800";
      case "medium": return "bg-yellow-100 text-yellow-800";
      case "low": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "inquiry": return "bg-blue-100 text-blue-800";
      case "complaint": return "bg-red-100 text-red-800";
      case "follow-up": return "bg-green-100 text-green-800";
      case "partnership": return "bg-purple-100 text-purple-800";
      case "system": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "unread": return <Mail className="w-4 h-4" />;
      case "read": return <MailOpen className="w-4 h-4" />;
      case "replied": return <Reply className="w-4 h-4" />;
      case "forwarded": return <Forward className="w-4 h-4" />;
      default: return <Mail className="w-4 h-4" />;
    }
  };

  // Calculate statistics
  const totalEmails = mockEmails.length;
  const unreadEmails = mockEmails.filter(e => e.status === 'unread').length;
  const urgentEmails = mockEmails.filter(e => e.priority === 'urgent').length;
  const highPriorityEmails = mockEmails.filter(e => e.priority === 'high').length;
  const autoTicketsCreated = mockEmails.filter(e => e.ticketId).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Support Mailbox</h1>
          <p className="text-muted-foreground">Manage incoming customer emails and support requests</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Compose
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Emails</CardTitle>
            <Inbox className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalEmails}</div>
            <p className="text-xs text-muted-foreground">All emails</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Unread</CardTitle>
            <Mail className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{unreadEmails}</div>
            <p className="text-xs text-muted-foreground">Need attention</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Urgent</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{urgentEmails}</div>
            <p className="text-xs text-muted-foreground">High priority</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Auto Tickets</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{autoTicketsCreated}</div>
            <p className="text-xs text-muted-foreground">Created from emails</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Response Rate</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94%</div>
            <p className="text-xs text-muted-foreground">Within 4 hours</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="inbox" className="space-y-4">
        <TabsList>
          <TabsTrigger value="inbox">Unified Inbox</TabsTrigger>
          <TabsTrigger value="threads">Email Threads</TabsTrigger>
          <TabsTrigger value="templates">Canned Responses</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* Unified Inbox Tab */}
        <TabsContent value="inbox">
          <Card>
            <CardHeader>
              <CardTitle>Unified Inbox</CardTitle>
              <CardDescription>Manage all incoming customer emails in one place</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search emails..."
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
                    <SelectItem value="inquiry">Inquiry</SelectItem>
                    <SelectItem value="complaint">Complaint</SelectItem>
                    <SelectItem value="follow-up">Follow-up</SelectItem>
                    <SelectItem value="partnership">Partnership</SelectItem>
                    <SelectItem value="system">System</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priorities</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                {filteredEmails.map((email) => (
                  <div key={email.id} className="flex items-center space-x-4 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer" onClick={() => setSelectedEmail(email)}>
                    <div className="flex items-center space-x-3 flex-1">
                      <div className="flex items-center space-x-2">
                        {email.isStarred ? <Star className="w-4 h-4 text-yellow-500 fill-current" /> : <StarOff className="w-4 h-4 text-gray-400" />}
                        {getStatusIcon(email.status)}
                      </div>
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>
                          {email.fromName.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2">
                          <p className="font-medium truncate">{email.fromName}</p>
                          <Badge className={getPriorityColor(email.priority)}>
                            {email.priority}
                          </Badge>
                          <Badge className={getCategoryColor(email.category)}>
                            {email.category}
                          </Badge>
                          {email.hasAttachments && <Paperclip className="w-4 h-4 text-gray-400" />}
                        </div>
                        <p className="text-sm font-medium truncate">{email.subject}</p>
                        <p className="text-sm text-muted-foreground truncate">{email.preview}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">
                        {new Date(email.receivedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(email.receivedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Email Threads Tab */}
        <TabsContent value="threads">
          <Card>
            <CardHeader>
              <CardTitle>Email Threads</CardTitle>
              <CardDescription>Track email conversations and customer interactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockEmailThreads.map((thread) => (
                  <div key={thread.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          <MessageSquare className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">{thread.subject}</h3>
                          <p className="text-sm text-muted-foreground">{thread.customer}</p>
                          <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                            <span>{thread.emails.length} emails</span>
                            <span>•</span>
                            <span>Last: {new Date(thread.lastActivity).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={getPriorityColor(thread.priority)}>
                          {thread.priority}
                        </Badge>
                        <div className="mt-2">
                          <Badge className={thread.status === 'active' ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}>
                            {thread.status}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Canned Responses Tab */}
        <TabsContent value="templates">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Canned Responses</CardTitle>
                  <CardDescription>Manage email templates and quick responses</CardDescription>
                </div>
                <Dialog open={isCannedResponseOpen} onOpenChange={setIsCannedResponseOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="w-4 h-4 mr-2" />
                      Create Response
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Create Canned Response</DialogTitle>
                      <DialogDescription>Create a new email template for quick responses</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="responseName">Response Name</Label>
                        <Input id="responseName" placeholder="e.g., Inquiry Response" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="responseSubject">Subject Line</Label>
                        <Input id="responseSubject" placeholder="e.g., Thank you for your inquiry" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="responseCategory">Category</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="inquiry">Inquiry</SelectItem>
                            <SelectItem value="complaint">Complaint</SelectItem>
                            <SelectItem value="follow-up">Follow-up</SelectItem>
                            <SelectItem value="partnership">Partnership</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="responseContent">Response Content</Label>
                        <Textarea id="responseContent" placeholder="Enter your response template..." rows={8} />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsCannedResponseOpen(false)}>Cancel</Button>
                      <Button onClick={() => setIsCannedResponseOpen(false)}>Create Response</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {mockCannedResponses.map((response) => (
                  <div key={response.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                          <Copy className="w-6 h-6 text-green-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">{response.name}</h3>
                          <p className="text-sm text-muted-foreground">{response.subject}</p>
                          <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                            <span>Category: {response.category}</span>
                            <span>•</span>
                            <span>Used {response.usageCount} times</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={response.isActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                          {response.isActive ? "Active" : "Inactive"}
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

        {/* Analytics Tab */}
        <TabsContent value="analytics">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Email Analytics</CardTitle>
                <CardDescription>Track email performance and response metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Response Time</p>
                        <p className="text-2xl font-bold">2.3h</p>
                      </div>
                      <Clock className="w-8 h-8 text-blue-500" />
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Resolution Rate</p>
                        <p className="text-2xl font-bold">94%</p>
                      </div>
                      <CheckCircle className="w-8 h-8 text-green-500" />
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Auto Tickets</p>
                        <p className="text-2xl font-bold">67%</p>
                      </div>
                      <Zap className="w-8 h-8 text-purple-500" />
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Customer Satisfaction</p>
                        <p className="text-2xl font-bold">4.8/5</p>
                      </div>
                      <ThumbsUp className="w-8 h-8 text-orange-500" />
                    </div>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Email Detail Modal */}
      {selectedEmail && (
        <Dialog open={!!selectedEmail} onOpenChange={() => setSelectedEmail(null)}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{selectedEmail.subject}</DialogTitle>
              <DialogDescription>Email from {selectedEmail.fromName}</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback>
                      {selectedEmail.fromName.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium">{selectedEmail.fromName}</div>
                    <div className="text-sm text-muted-foreground">{selectedEmail.from}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">
                    {new Date(selectedEmail.receivedAt).toLocaleString()}
                  </div>
                  <div className="flex items-center space-x-2 mt-2">
                    <Badge className={getPriorityColor(selectedEmail.priority)}>
                      {selectedEmail.priority}
                    </Badge>
                    <Badge className={getCategoryColor(selectedEmail.category)}>
                      {selectedEmail.category}
                    </Badge>
                  </div>
                </div>
              </div>
              <Separator />
              <div>
                <Label className="text-sm font-medium">Email Content</Label>
                <div className="mt-2 p-4 bg-gray-50 rounded-lg whitespace-pre-wrap">
                  {selectedEmail.body}
                </div>
              </div>
              {selectedEmail.tags.length > 0 && (
                <div>
                  <Label className="text-sm font-medium">Tags</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selectedEmail.tags.map((tag: string) => (
                      <Badge key={tag} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setSelectedEmail(null)}>Close</Button>
              <Button>
                <Reply className="w-4 h-4 mr-2" />
                Reply
              </Button>
              <Button>
                <MessageSquare className="w-4 h-4 mr-2" />
                Create Ticket
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

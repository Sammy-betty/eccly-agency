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
  MessageCircle,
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

// Mock data for WhatsApp conversations
const mockConversations = [
  {
    id: "CONV001",
    customerName: "John Smith",
    customerPhone: "+1234567890",
    lastMessage: "Hi, I have a question about my order #12345",
    lastMessageTime: "2024-01-25T10:30:00Z",
    unreadCount: 2,
    status: "active",
    priority: "high",
    tags: ["customer", "order-inquiry", "urgent"],
    avatar: "JS",
    isOnline: true,
    lastSeen: "2024-01-25T10:25:00Z"
  },
  {
    id: "CONV002",
    customerName: "Sarah Johnson",
    customerPhone: "+1234567891",
    lastMessage: "Thank you for the quick response!",
    lastMessageTime: "2024-01-25T09:15:00Z",
    unreadCount: 0,
    status: "resolved",
    priority: "medium",
    tags: ["customer", "positive-feedback"],
    avatar: "SJ",
    isOnline: false,
    lastSeen: "2024-01-25T09:10:00Z"
  },
  {
    id: "CONV003",
    customerName: "Mike Wilson",
    customerPhone: "+1234567892",
    lastMessage: "Can you help me with a technical issue?",
    lastMessageTime: "2024-01-25T08:45:00Z",
    unreadCount: 1,
    status: "pending",
    priority: "medium",
    tags: ["customer", "technical-support"],
    avatar: "MW",
    isOnline: true,
    lastSeen: "2024-01-25T08:40:00Z"
  },
  {
    id: "CONV004",
    customerName: "Lisa Chen",
    customerPhone: "+1234567893",
    lastMessage: "I'm interested in your premium services",
    lastMessageTime: "2024-01-25T07:30:00Z",
    unreadCount: 0,
    status: "active",
    priority: "high",
    tags: ["prospect", "sales-inquiry", "high-value"],
    avatar: "LC",
    isOnline: false,
    lastSeen: "2024-01-25T07:25:00Z"
  },
  {
    id: "CONV005",
    customerName: "Robert Davis",
    customerPhone: "+1234567894",
    lastMessage: "The delivery was perfect, thank you!",
    lastMessageTime: "2024-01-24T16:20:00Z",
    unreadCount: 0,
    status: "resolved",
    priority: "low",
    tags: ["customer", "delivery-confirmation", "positive"],
    avatar: "RD",
    isOnline: false,
    lastSeen: "2024-01-24T16:15:00Z"
  }
];

// Mock data for chat messages
const mockChatMessages = [
  {
    id: "MSG001",
    conversationId: "CONV001",
    sender: "customer",
    message: "Hi, I have a question about my order #12345",
    timestamp: "2024-01-25T10:30:00Z",
    status: "delivered",
    type: "text",
    mediaUrl: null,
    isAutomated: false
  },
  {
    id: "MSG002",
    conversationId: "CONV001",
    sender: "agent",
    message: "Hello John! I'd be happy to help you with your order. Let me look that up for you.",
    timestamp: "2024-01-25T10:32:00Z",
    status: "read",
    type: "text",
    mediaUrl: null,
    isAutomated: false
  },
  {
    id: "MSG003",
    conversationId: "CONV001",
    sender: "agent",
    message: "I can see your order #12345 is currently being processed and should ship tomorrow. Is there anything specific you'd like to know about it?",
    timestamp: "2024-01-25T10:33:00Z",
    status: "delivered",
    type: "text",
    mediaUrl: null,
    isAutomated: false
  },
  {
    id: "MSG004",
    conversationId: "CONV001",
    sender: "customer",
    message: "Can I change the delivery address?",
    timestamp: "2024-01-25T10:35:00Z",
    status: "delivered",
    type: "text",
    mediaUrl: null,
    isAutomated: false
  },
  {
    id: "MSG005",
    conversationId: "CONV001",
    sender: "agent",
    message: "Absolutely! I can help you update the delivery address. Please provide the new address and I'll make the change right away.",
    timestamp: "2024-01-25T10:36:00Z",
    status: "sent",
    type: "text",
    mediaUrl: null,
    isAutomated: false
  }
];

// Mock data for automated responses
const mockAutomatedResponses = [
  {
    id: "AUTO001",
    name: "Welcome Message",
    trigger: "first_message",
    message: "Hello! Welcome to our WhatsApp support. How can I help you today?",
    isActive: true,
    usageCount: 45
  },
  {
    id: "AUTO002",
    name: "Order Status",
    trigger: "order_inquiry",
    message: "I'll check your order status right away. Please provide your order number.",
    isActive: true,
    usageCount: 23
  },
  {
    id: "AUTO003",
    name: "Business Hours",
    trigger: "business_hours",
    message: "Our business hours are Monday-Friday 9 AM - 6 PM EST. We'll respond to your message during these hours.",
    isActive: true,
    usageCount: 12
  }
];

// Mock data for chat analytics
const mockChatAnalytics = {
  totalConversations: 156,
  activeConversations: 23,
  resolvedToday: 45,
  averageResponseTime: "2.3 minutes",
  customerSatisfaction: 4.8,
  automatedResponseRate: 67,
  peakHours: "10 AM - 2 PM",
  busiestDay: "Wednesday"
};

export default function WhatsAppChat() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedConversation, setSelectedConversation] = useState<any>(null);
  const [isAutomatedResponseOpen, setIsAutomatedResponseOpen] = useState(false);
  const [newMessage, setNewMessage] = useState("");

  // Filter functions
  const filteredConversations = mockConversations.filter(conversation =>
    conversation.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    conversation.lastMessage.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Utility functions
  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "resolved": return "bg-blue-100 text-blue-800";
      case "closed": return "bg-gray-100 text-gray-800";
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

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString();
  };

  // Calculate statistics
  const totalConversations = mockConversations.length;
  const activeConversations = mockConversations.filter(c => c.status === 'active').length;
  const unreadMessages = mockConversations.reduce((sum, c) => sum + c.unreadCount, 0);
  const urgentConversations = mockConversations.filter(c => c.priority === 'urgent').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">WhatsApp Chat</h1>
          <p className="text-muted-foreground">Manage WhatsApp Business communications with customers</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            New Chat
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Chats</CardTitle>
            <MessageCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalConversations}</div>
            <p className="text-xs text-muted-foreground">All conversations</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeConversations}</div>
            <p className="text-xs text-muted-foreground">Ongoing chats</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Unread</CardTitle>
            <Bell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{unreadMessages}</div>
            <p className="text-xs text-muted-foreground">New messages</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Urgent</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{urgentConversations}</div>
            <p className="text-xs text-muted-foreground">High priority</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Response Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2.3m</div>
            <p className="text-xs text-muted-foreground">Average</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="conversations" className="space-y-4">
        <TabsList>
          <TabsTrigger value="conversations">Conversations</TabsTrigger>
          <TabsTrigger value="chat">Live Chat</TabsTrigger>
          <TabsTrigger value="automation">Automated Responses</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* Conversations Tab */}
        <TabsContent value="conversations">
          <Card>
            <CardHeader>
              <CardTitle>WhatsApp Conversations</CardTitle>
              <CardDescription>Manage all customer conversations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search conversations..."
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
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                    <SelectItem value="closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                {filteredConversations.map((conversation) => (
                  <div key={conversation.id} className="flex items-center space-x-4 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer" onClick={() => setSelectedConversation(conversation)}>
                    <div className="flex items-center space-x-3 flex-1">
                      <div className="relative">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback>{conversation.avatar}</AvatarFallback>
                        </Avatar>
                        {conversation.isOnline && (
                          <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2">
                          <p className="font-medium truncate">{conversation.customerName}</p>
                          <Badge className={getStatusColor(conversation.status)}>
                            {conversation.status}
                          </Badge>
                          <Badge className={getPriorityColor(conversation.priority)}>
                            {conversation.priority}
                          </Badge>
                          {conversation.unreadCount > 0 && (
                            <Badge className="bg-red-100 text-red-800">
                              {conversation.unreadCount}
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground truncate">{conversation.lastMessage}</p>
                        <div className="flex items-center space-x-4 mt-1 text-xs text-muted-foreground">
                          <span>{conversation.customerPhone}</span>
                          <span>•</span>
                          <span>{formatTime(conversation.lastMessageTime)}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">
                        {formatDate(conversation.lastMessageTime)}
                      </p>
                      <div className="flex items-center space-x-2 mt-2">
                        <Button variant="outline" size="sm">
                          <MessageSquare className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Phone className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Live Chat Tab */}
        <TabsContent value="chat">
          <Card>
            <CardHeader>
              <CardTitle>Live Chat Interface</CardTitle>
              <CardDescription>Real-time messaging with customers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Conversation List */}
                <div className="lg:col-span-1">
                  <div className="space-y-2">
                    {mockConversations.slice(0, 5).map((conversation) => (
                      <div key={conversation.id} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback>{conversation.avatar}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">{conversation.customerName}</p>
                          <p className="text-xs text-muted-foreground truncate">{conversation.lastMessage}</p>
                        </div>
                        {conversation.unreadCount > 0 && (
                          <Badge className="bg-red-100 text-red-800 text-xs">
                            {conversation.unreadCount}
                          </Badge>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Chat Interface */}
                <div className="lg:col-span-2">
                  <div className="border rounded-lg h-96 flex flex-col">
                    {/* Chat Header */}
                    <div className="p-4 border-b bg-gray-50">
                      <div className="flex items-center space-x-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback>JS</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">John Smith</p>
                          <p className="text-sm text-muted-foreground">+1234567890 • Online</p>
                        </div>
                      </div>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 p-4 overflow-y-auto space-y-4">
                      {mockChatMessages.map((message) => (
                        <div key={message.id} className={`flex ${message.sender === 'customer' ? 'justify-start' : 'justify-end'}`}>
                          <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                            message.sender === 'customer' 
                              ? 'bg-gray-100 text-gray-900' 
                              : 'bg-blue-500 text-white'
                          }`}>
                            <p className="text-sm">{message.message}</p>
                            <p className={`text-xs mt-1 ${
                              message.sender === 'customer' ? 'text-gray-500' : 'text-blue-100'
                            }`}>
                              {formatTime(message.timestamp)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Message Input */}
                    <div className="p-4 border-t">
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Paperclip className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Image className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Mic className="w-4 h-4" />
                        </Button>
                        <div className="flex-1">
                          <Input
                            placeholder="Type a message..."
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                          />
                        </div>
                        <Button>
                          <Send className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Automated Responses Tab */}
        <TabsContent value="automation">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Automated Responses</CardTitle>
                  <CardDescription>Manage chatbot and automated messaging</CardDescription>
                </div>
                <Dialog open={isAutomatedResponseOpen} onOpenChange={setIsAutomatedResponseOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="w-4 h-4 mr-2" />
                      Create Response
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Create Automated Response</DialogTitle>
                      <DialogDescription>Set up automatic responses for common scenarios</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="responseName">Response Name</Label>
                        <Input id="responseName" placeholder="e.g., Welcome Message" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="responseTrigger">Trigger</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select trigger" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="first_message">First Message</SelectItem>
                            <SelectItem value="order_inquiry">Order Inquiry</SelectItem>
                            <SelectItem value="business_hours">Business Hours</SelectItem>
                            <SelectItem value="after_hours">After Hours</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="responseMessage">Message</Label>
                        <Textarea id="responseMessage" placeholder="Enter your automated response..." />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsAutomatedResponseOpen(false)}>Cancel</Button>
                      <Button onClick={() => setIsAutomatedResponseOpen(false)}>Create Response</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {mockAutomatedResponses.map((response) => (
                  <div key={response.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Bot className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">{response.name}</h3>
                          <p className="text-sm text-muted-foreground">Trigger: {response.trigger}</p>
                          <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                            <span>Used {response.usageCount} times</span>
                            <span>•</span>
                            <span>Active</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={response.isActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                          {response.isActive ? "Active" : "Inactive"}
                        </Badge>
                        <div className="mt-2">
                          <Button variant="outline" size="sm">Edit</Button>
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
                <CardTitle>Chat Analytics</CardTitle>
                <CardDescription>Performance metrics and insights</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Total Conversations</p>
                        <p className="text-2xl font-bold">{mockChatAnalytics.totalConversations}</p>
                      </div>
                      <MessageCircle className="w-8 h-8 text-blue-500" />
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Active Chats</p>
                        <p className="text-2xl font-bold">{mockChatAnalytics.activeConversations}</p>
                      </div>
                      <Activity className="w-8 h-8 text-green-500" />
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Resolved Today</p>
                        <p className="text-2xl font-bold">{mockChatAnalytics.resolvedToday}</p>
                      </div>
                      <CheckCircle className="w-8 h-8 text-purple-500" />
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Avg Response Time</p>
                        <p className="text-2xl font-bold">{mockChatAnalytics.averageResponseTime}</p>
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

      {/* Conversation Detail Modal */}
      {selectedConversation && (
        <Dialog open={!!selectedConversation} onOpenChange={() => setSelectedConversation(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{selectedConversation.customerName}</DialogTitle>
              <DialogDescription>WhatsApp conversation details</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Phone Number</Label>
                  <p className="text-sm">{selectedConversation.customerPhone}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Status</Label>
                  <Badge className={getStatusColor(selectedConversation.status)}>
                    {selectedConversation.status}
                  </Badge>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Priority</Label>
                  <Badge className={getPriorityColor(selectedConversation.priority)}>
                    {selectedConversation.priority}
                  </Badge>
                </div>
                <div>
                  <Label className="text-sm font-medium">Last Seen</Label>
                  <p className="text-sm">{formatTime(selectedConversation.lastSeen)}</p>
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium">Tags</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedConversation.tags.map((tag: string) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setSelectedConversation(null)}>Close</Button>
              <Button>Open Chat</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

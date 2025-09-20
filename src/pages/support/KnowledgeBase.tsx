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
  BookOpen,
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
  SignalZero as SignalZeroIcon,
  Folder,
  Tag,
  Star,
  StarOff,
  Book,
  FileEdit,
  Languages,
  Translate,
  Globe2,
  Search as SearchIcon,
  Filter as FilterIcon,
  SortAsc,
  SortDesc
} from "lucide-react";

// Mock data for knowledge base articles
const mockArticles = [
  {
    id: "KB001",
    title: "Getting Started with Our Platform",
    content: "# Getting Started with Our Platform\n\nWelcome to our platform! This guide will help you get started with all the essential features.\n\n## Quick Setup\n\n1. **Create Your Account**\n   - Sign up with your email address\n   - Verify your email\n   - Complete your profile\n\n2. **Configure Your Settings**\n   - Set up your preferences\n   - Configure notifications\n   - Customize your dashboard\n\n3. **Explore Features**\n   - Navigate through the interface\n   - Try out different tools\n   - Read our tutorials\n\n## Need Help?\n\nIf you need assistance, please contact our support team or check our other help articles.",
    category: "Getting Started",
    tags: ["beginner", "setup", "onboarding"],
    author: "Support Team",
    status: "published",
    language: "en",
    views: 1245,
    helpfulVotes: 89,
    notHelpfulVotes: 12,
    rating: 4.2,
    lastUpdated: "2024-01-25T10:30:00Z",
    createdAt: "2024-01-15T09:00:00Z",
    isFeatured: true,
    isPublic: true
  },
  {
    id: "KB002",
    title: "Advanced Dashboard Configuration",
    content: "# Advanced Dashboard Configuration\n\nLearn how to customize your dashboard for maximum productivity.\n\n## Widget Management\n\n### Adding Widgets\n1. Click the '+' button in the top right\n2. Select from available widgets\n3. Drag and drop to position\n4. Configure widget settings\n\n### Customizing Layout\n- Resize widgets by dragging corners\n- Move widgets by dragging headers\n- Save layouts for different use cases\n\n## Performance Optimization\n\n- Limit widgets to essential ones\n- Use data caching for faster loading\n- Optimize refresh intervals\n\n## Troubleshooting\n\nIf widgets aren't loading:\n1. Check your internet connection\n2. Clear browser cache\n3. Contact support if issues persist",
    category: "Dashboard",
    tags: ["dashboard", "configuration", "advanced"],
    author: "Product Team",
    status: "published",
    language: "en",
    views: 856,
    helpfulVotes: 67,
    notHelpfulVotes: 8,
    rating: 4.5,
    lastUpdated: "2024-01-24T14:20:00Z",
    createdAt: "2024-01-20T11:00:00Z",
    isFeatured: false,
    isPublic: true
  },
  {
    id: "KB003",
    title: "API Integration Guide",
    content: "# API Integration Guide\n\nComplete guide for integrating with our REST API.\n\n## Authentication\n\n### API Keys\n1. Generate API key in your account settings\n2. Include key in request headers\n3. Keep keys secure and rotate regularly\n\n## Endpoints\n\n### Base URL\n```\nhttps://api.yourapp.com/v1\n```\n\n### Common Endpoints\n- `GET /users` - List users\n- `POST /users` - Create user\n- `PUT /users/{id}` - Update user\n- `DELETE /users/{id}` - Delete user\n\n## Rate Limiting\n\n- 1000 requests per hour per API key\n- Rate limit headers included in responses\n- Implement exponential backoff for retries\n\n## Error Handling\n\nCommon error codes:\n- 400: Bad Request\n- 401: Unauthorized\n- 403: Forbidden\n- 404: Not Found\n- 429: Rate Limited",
    category: "API",
    tags: ["api", "integration", "technical"],
    author: "Developer Team",
    status: "published",
    language: "en",
    views: 2340,
    helpfulVotes: 156,
    notHelpfulVotes: 23,
    rating: 4.8,
    lastUpdated: "2024-01-23T16:45:00Z",
    createdAt: "2024-01-18T13:00:00Z",
    isFeatured: true,
    isPublic: true
  },
  {
    id: "KB004",
    title: "Troubleshooting Common Issues",
    content: "# Troubleshooting Common Issues\n\nSolutions for the most frequently encountered problems.\n\n## Login Issues\n\n### Can't Access Account\n1. Check email and password\n2. Reset password if needed\n3. Clear browser cache and cookies\n4. Try incognito/private mode\n\n### Two-Factor Authentication\n- Ensure time is synchronized on your device\n- Use backup codes if available\n- Contact support for account recovery\n\n## Performance Issues\n\n### Slow Loading\n- Check internet connection\n- Clear browser cache\n- Disable browser extensions\n- Try different browser\n\n### Data Not Syncing\n- Check if you're online\n- Refresh the page\n- Log out and log back in\n- Contact support if persistent",
    category: "Troubleshooting",
    tags: ["troubleshooting", "support", "help"],
    author: "Support Team",
    status: "published",
    language: "en",
    views: 1890,
    helpfulVotes: 134,
    notHelpfulVotes: 15,
    rating: 4.3,
    lastUpdated: "2024-01-22T12:15:00Z",
    createdAt: "2024-01-16T10:00:00Z",
    isFeatured: false,
    isPublic: true
  },
  {
    id: "KB005",
    title: "Security Best Practices",
    content: "# Security Best Practices\n\nKeep your account and data secure with these guidelines.\n\n## Password Security\n\n### Strong Passwords\n- Use at least 12 characters\n- Include uppercase, lowercase, numbers, symbols\n- Avoid common words and patterns\n- Use unique passwords for each service\n\n### Password Management\n- Use a password manager\n- Enable two-factor authentication\n- Regularly update passwords\n- Never share passwords\n\n## Account Security\n\n### Two-Factor Authentication\n1. Enable 2FA in account settings\n2. Use authenticator app or SMS\n3. Keep backup codes safe\n4. Update recovery information\n\n### Session Management\n- Log out from shared devices\n- Review active sessions regularly\n- Enable login notifications\n- Report suspicious activity immediately",
    category: "Security",
    tags: ["security", "password", "2fa"],
    author: "Security Team",
    status: "draft",
    language: "en",
    views: 0,
    helpfulVotes: 0,
    notHelpfulVotes: 0,
    rating: 0,
    lastUpdated: "2024-01-25T08:30:00Z",
    createdAt: "2024-01-25T08:30:00Z",
    isFeatured: false,
    isPublic: false
  }
];

// Mock data for categories
const mockCategories = [
  {
    id: "CAT001",
    name: "Getting Started",
    description: "Essential guides for new users",
    articleCount: 5,
    isActive: true
  },
  {
    id: "CAT002",
    name: "Dashboard",
    description: "Dashboard configuration and customization",
    articleCount: 3,
    isActive: true
  },
  {
    id: "CAT003",
    name: "API",
    description: "API documentation and integration guides",
    articleCount: 8,
    isActive: true
  },
  {
    id: "CAT004",
    name: "Troubleshooting",
    description: "Common issues and solutions",
    articleCount: 12,
    isActive: true
  },
  {
    id: "CAT005",
    name: "Security",
    description: "Security guidelines and best practices",
    articleCount: 4,
    isActive: true
  }
];

// Mock data for user feedback
const mockUserFeedback = [
  {
    id: "FB001",
    articleId: "KB001",
    userId: "user123",
    userName: "John Doe",
    rating: 5,
    comment: "Very helpful guide! Got me started quickly.",
    createdAt: "2024-01-25T11:30:00Z",
    isHelpful: true
  },
  {
    id: "FB002",
    articleId: "KB001",
    userId: "user456",
    userName: "Jane Smith",
    rating: 4,
    comment: "Good overview, but could use more screenshots.",
    createdAt: "2024-01-25T10:15:00Z",
    isHelpful: true
  },
  {
    id: "FB003",
    articleId: "KB003",
    userId: "user789",
    userName: "Mike Wilson",
    rating: 5,
    comment: "Excellent API documentation. Clear and comprehensive.",
    createdAt: "2024-01-24T16:20:00Z",
    isHelpful: true
  }
];

// Mock data for search analytics
const mockSearchAnalytics = {
  totalSearches: 15420,
  successfulSearches: 12890,
  searchSuccessRate: 83.6,
  topSearches: [
    { term: "login issues", count: 234 },
    { term: "api integration", count: 189 },
    { term: "dashboard setup", count: 156 },
    { term: "password reset", count: 134 },
    { term: "two factor authentication", count: 98 }
  ],
  noResultsSearches: [
    { term: "advanced analytics", count: 45 },
    { term: "mobile app", count: 32 },
    { term: "bulk import", count: 28 }
  ]
};

export default function KnowledgeBase() {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedArticle, setSelectedArticle] = useState<any>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);

  // Filter functions
  const filteredArticles = mockArticles.filter(article =>
    article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    article.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
    article.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Utility functions
  const getStatusColor = (status: string) => {
    switch (status) {
      case "published": return "bg-green-100 text-green-800";
      case "draft": return "bg-yellow-100 text-yellow-800";
      case "archived": return "bg-gray-100 text-gray-800";
      case "review": return "bg-blue-100 text-blue-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getRatingColor = (rating: number) => {
    if (rating >= 4.5) return "text-green-600";
    if (rating >= 4.0) return "text-blue-600";
    if (rating >= 3.0) return "text-yellow-600";
    return "text-red-600";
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
  const totalArticles = mockArticles.length;
  const publishedArticles = mockArticles.filter(a => a.status === 'published').length;
  const totalViews = mockArticles.reduce((sum, a) => sum + a.views, 0);
  const avgRating = mockArticles.filter(a => a.rating > 0).reduce((sum, a) => sum + a.rating, 0) / mockArticles.filter(a => a.rating > 0).length;
  const totalCategories = mockCategories.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Knowledge Base</h1>
          <p className="text-muted-foreground">Manage self-service documentation and help articles</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button onClick={() => setIsCreateOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Create Article
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Articles</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalArticles}</div>
            <p className="text-xs text-muted-foreground">All articles</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Published</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{publishedArticles}</div>
            <p className="text-xs text-muted-foreground">Live articles</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Views</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatNumber(totalViews)}</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Rating</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgRating.toFixed(1)}</div>
            <p className="text-xs text-muted-foreground">Out of 5</p>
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
      <Tabs defaultValue="articles" className="space-y-4">
        <TabsList>
          <TabsTrigger value="articles">Articles</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
          <TabsTrigger value="feedback">User Feedback</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* Articles Tab */}
        <TabsContent value="articles">
          <Card>
            <CardHeader>
              <CardTitle>Knowledge Base Articles</CardTitle>
              <CardDescription>Manage all help articles and documentation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search articles..."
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
                    <SelectItem value="published">Published</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="review">Review</SelectItem>
                    <SelectItem value="archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Article</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Views</TableHead>
                      <TableHead>Rating</TableHead>
                      <TableHead>Last Updated</TableHead>
                      <TableHead className="w-[70px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredArticles.map((article) => (
                      <TableRow key={article.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{article.title}</div>
                            <div className="text-sm text-muted-foreground">
                              {article.content.substring(0, 100)}...
                            </div>
                            <div className="flex flex-wrap gap-1 mt-2">
                              {article.tags.map((tag) => (
                                <Badge key={tag} variant="outline" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">{article.category}</div>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(article.status)}>
                            {article.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="font-medium">{formatNumber(article.views)}</div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-1">
                            <Star className={`w-4 h-4 ${getRatingColor(article.rating)}`} />
                            <span className={`font-medium ${getRatingColor(article.rating)}`}>
                              {article.rating.toFixed(1)}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            {formatDate(article.lastUpdated)}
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
                              <DropdownMenuItem onClick={() => setSelectedArticle(article)}>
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

        {/* Categories Tab */}
        <TabsContent value="categories">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Article Categories</CardTitle>
                  <CardDescription>Organize articles by categories and topics</CardDescription>
                </div>
                <Dialog open={isCategoryOpen} onOpenChange={setIsCategoryOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="w-4 h-4 mr-2" />
                      Create Category
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Create Article Category</DialogTitle>
                      <DialogDescription>Create a new category for organizing articles</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="categoryName">Category Name</Label>
                        <Input id="categoryName" placeholder="e.g., Getting Started" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="categoryDescription">Description</Label>
                        <Textarea id="categoryDescription" placeholder="Brief description of the category..." />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsCategoryOpen(false)}>Cancel</Button>
                      <Button onClick={() => setIsCategoryOpen(false)}>Create Category</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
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
                            <span>{category.articleCount} articles</span>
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
                          <Button variant="outline" size="sm">Manage Articles</Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* User Feedback Tab */}
        <TabsContent value="feedback">
          <Card>
            <CardHeader>
              <CardTitle>User Feedback</CardTitle>
              <CardDescription>Monitor user ratings and comments on articles</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockUserFeedback.map((feedback) => (
                  <div key={feedback.id} className="p-4 border rounded-lg">
                    <div className="flex items-start space-x-4">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback>
                          {feedback.userName.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <p className="font-medium">{feedback.userName}</p>
                          <div className="flex items-center space-x-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < feedback.rating ? "text-yellow-400 fill-current" : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                          <Badge className={feedback.isHelpful ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                            {feedback.isHelpful ? "Helpful" : "Not Helpful"}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          On article: {mockArticles.find(a => a.id === feedback.articleId)?.title}
                        </p>
                        <p className="text-sm mt-2">{feedback.comment}</p>
                        <p className="text-xs text-muted-foreground mt-2">
                          {formatDate(feedback.createdAt)}
                        </p>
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
                <CardTitle>Search Analytics</CardTitle>
                <CardDescription>Track search performance and user behavior</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Total Searches</p>
                        <p className="text-2xl font-bold">{formatNumber(mockSearchAnalytics.totalSearches)}</p>
                      </div>
                      <Search className="w-8 h-8 text-blue-500" />
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Success Rate</p>
                        <p className="text-2xl font-bold">{mockSearchAnalytics.searchSuccessRate}%</p>
                      </div>
                      <CheckCircle className="w-8 h-8 text-green-500" />
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">No Results</p>
                        <p className="text-2xl font-bold">{formatNumber(mockSearchAnalytics.totalSearches - mockSearchAnalytics.successfulSearches)}</p>
                      </div>
                      <XCircle className="w-8 h-8 text-red-500" />
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Top Search</p>
                        <p className="text-2xl font-bold">{mockSearchAnalytics.topSearches[0].term}</p>
                      </div>
                      <TrendingUp className="w-8 h-8 text-purple-500" />
                    </div>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Article Detail Modal */}
      {selectedArticle && (
        <Dialog open={!!selectedArticle} onOpenChange={() => setSelectedArticle(null)}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{selectedArticle.title}</DialogTitle>
              <DialogDescription>Article details and performance metrics</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Category</Label>
                  <p className="text-sm">{selectedArticle.category}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Status</Label>
                  <Badge className={getStatusColor(selectedArticle.status)}>
                    {selectedArticle.status}
                  </Badge>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Author</Label>
                  <p className="text-sm">{selectedArticle.author}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Language</Label>
                  <p className="text-sm">{selectedArticle.language.toUpperCase()}</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="font-medium">{formatNumber(selectedArticle.views)}</div>
                  <div className="text-sm text-muted-foreground">Views</div>
                </div>
                <div className="text-center">
                  <div className="font-medium">{selectedArticle.rating.toFixed(1)}</div>
                  <div className="text-sm text-muted-foreground">Rating</div>
                </div>
                <div className="text-center">
                  <div className="font-medium">{selectedArticle.helpfulVotes}</div>
                  <div className="text-sm text-muted-foreground">Helpful Votes</div>
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium">Tags</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedArticle.tags.map((tag: string) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium">Content Preview</Label>
                <div className="mt-2 p-4 bg-gray-50 rounded-lg max-h-40 overflow-y-auto">
                  <div className="prose prose-sm max-w-none">
                    {selectedArticle.content.substring(0, 500)}...
                  </div>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setSelectedArticle(null)}>Close</Button>
              <Button>Edit Article</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

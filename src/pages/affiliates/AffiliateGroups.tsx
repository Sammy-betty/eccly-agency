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
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Building, 
  Plus, 
  Search, 
  MoreHorizontal, 
  Eye, 
  Edit, 
  Trash2, 
  Users, 
  DollarSign, 
  TrendingUp,
  Target,
  Trophy,
  Star,
  Crown,
  MessageSquare,
  Mail,
  Bell,
  Settings,
  BarChart3,
  ArrowUp,
  ArrowDown,
  CheckCircle,
  AlertTriangle,
  Clock,
  Calendar,
  Download,
  Upload,
  Filter,
  Zap
} from "lucide-react";

// Mock data for affiliate groups
const mockGroups = [
  {
    id: "GRP001",
    name: "Platinum Elite",
    tier: "Platinum",
    description: "Top performing affiliates with exceptional conversion rates",
    commissionRate: 15,
    minRevenue: 50000,
    minReferrals: 100,
    memberCount: 8,
    totalRevenue: 420000,
    totalCommission: 63000,
    avgConversionRate: 25.4,
    status: "active",
    createdAt: "2023-01-15",
    progressionRules: {
      minRevenue: 50000,
      minReferrals: 100,
      minConversionRate: 20,
      timeInTier: 90
    }
  },
  {
    id: "GRP002",
    name: "Gold Performers",
    tier: "Gold",
    description: "High-performing affiliates with consistent results",
    commissionRate: 12,
    minRevenue: 25000,
    minReferrals: 50,
    memberCount: 24,
    totalRevenue: 320000,
    totalCommission: 38400,
    avgConversionRate: 18.7,
    status: "active",
    createdAt: "2023-02-20",
    progressionRules: {
      minRevenue: 25000,
      minReferrals: 50,
      minConversionRate: 15,
      timeInTier: 60
    }
  },
  {
    id: "GRP003",
    name: "Silver Partners",
    tier: "Silver",
    description: "Growing affiliates with potential for advancement",
    commissionRate: 8,
    minRevenue: 10000,
    minReferrals: 25,
    memberCount: 57,
    totalRevenue: 245000,
    totalCommission: 19600,
    avgConversionRate: 12.3,
    status: "active",
    createdAt: "2023-03-10",
    progressionRules: {
      minRevenue: 10000,
      minReferrals: 25,
      minConversionRate: 10,
      timeInTier: 30
    }
  },
  {
    id: "GRP004",
    name: "Bronze Starters",
    tier: "Bronze",
    description: "New affiliates building their portfolio",
    commissionRate: 5,
    minRevenue: 0,
    minReferrals: 0,
    memberCount: 38,
    totalRevenue: 85000,
    totalCommission: 4250,
    avgConversionRate: 8.9,
    status: "active",
    createdAt: "2023-04-05",
    progressionRules: {
      minRevenue: 0,
      minReferrals: 0,
      minConversionRate: 5,
      timeInTier: 0
    }
  }
];

// Mock data for group members
const mockGroupMembers = [
  {
    id: "AFF001",
    name: "Sarah Digital",
    email: "sarah@digitalmarketing.com",
    groupId: "GRP001",
    groupName: "Platinum Elite",
    joinDate: "2023-03-15",
    referrals: 145,
    conversions: 32,
    revenue: 48000,
    commission: 7200,
    conversionRate: 22.1,
    status: "active",
    lastActivity: "2024-01-20"
  },
  {
    id: "AFF002",
    name: "Tech Solutions Pro",
    email: "contact@techsolutions.com",
    groupId: "GRP001",
    groupName: "Platinum Elite",
    joinDate: "2023-06-20",
    referrals: 98,
    conversions: 28,
    revenue: 42000,
    commission: 6300,
    conversionRate: 28.6,
    status: "active",
    lastActivity: "2024-01-19"
  },
  {
    id: "AFF003",
    name: "Marketing Maven",
    email: "hello@marketingmaven.com",
    groupId: "GRP002",
    groupName: "Gold Performers",
    joinDate: "2023-09-10",
    referrals: 76,
    conversions: 18,
    revenue: 27000,
    commission: 3240,
    conversionRate: 23.7,
    status: "active",
    lastActivity: "2024-01-18"
  },
  {
    id: "AFF004",
    name: "Growth Hacker",
    email: "info@growthhacker.net",
    groupId: "GRP002",
    groupName: "Gold Performers",
    joinDate: "2023-11-05",
    referrals: 52,
    conversions: 12,
    revenue: 18000,
    commission: 2160,
    conversionRate: 23.1,
    status: "active",
    lastActivity: "2024-01-15"
  }
];

// Mock data for progression rules
const mockProgressionRules = [
  {
    id: "RULE001",
    fromTier: "Bronze",
    toTier: "Silver",
    conditions: {
      minRevenue: 10000,
      minReferrals: 25,
      minConversionRate: 10,
      timeInTier: 30
    },
    isActive: true
  },
  {
    id: "RULE002",
    fromTier: "Silver",
    toTier: "Gold",
    conditions: {
      minRevenue: 25000,
      minReferrals: 50,
      minConversionRate: 15,
      timeInTier: 60
    },
    isActive: true
  },
  {
    id: "RULE003",
    fromTier: "Gold",
    toTier: "Platinum",
    conditions: {
      minRevenue: 50000,
      minReferrals: 100,
      minConversionRate: 20,
      timeInTier: 90
    },
    isActive: true
  }
];

// Mock data for group communications
const mockCommunications = [
  {
    id: "COMM001",
    groupId: "GRP001",
    groupName: "Platinum Elite",
    type: "announcement",
    subject: "New Commission Structure",
    message: "We're excited to announce an improved commission structure for Platinum members...",
    sentDate: "2024-01-15",
    recipients: 8,
    opened: 7,
    clicked: 5
  },
  {
    id: "COMM002",
    groupId: "GRP002",
    groupName: "Gold Performers",
    type: "promotion",
    subject: "Q1 Performance Bonus",
    message: "Congratulations! You've qualified for our Q1 performance bonus...",
    sentDate: "2024-01-10",
    recipients: 24,
    opened: 20,
    clicked: 15
  }
];

export default function AffiliateGroups() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGroup, setSelectedGroup] = useState<string>("all");
  const [isCreateGroupOpen, setIsCreateGroupOpen] = useState(false);
  const [isCreateRuleOpen, setIsCreateRuleOpen] = useState(false);
  const [isSendMessageOpen, setIsSendMessageOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState<any>(null);

  // Filter functions
  const filteredGroups = mockGroups.filter(group =>
    group.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    group.tier.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredMembers = mockGroupMembers.filter(member =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.groupName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Utility functions
  const getTierColor = (tier: string) => {
    switch (tier) {
      case "Platinum": return "bg-purple-100 text-purple-800";
      case "Gold": return "bg-yellow-100 text-yellow-800";
      case "Silver": return "bg-gray-100 text-gray-800";
      case "Bronze": return "bg-orange-100 text-orange-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getTierIcon = (tier: string) => {
    switch (tier) {
      case "Platinum": return <Crown className="w-4 h-4" />;
      case "Gold": return <Trophy className="w-4 h-4" />;
      case "Silver": return <Star className="w-4 h-4" />;
      case "Bronze": return <Target className="w-4 h-4" />;
      default: return <Target className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800";
      case "inactive": return "bg-red-100 text-red-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  // Calculate statistics
  const totalGroups = mockGroups.length;
  const totalMembers = mockGroupMembers.length;
  const totalRevenue = mockGroups.reduce((sum, group) => sum + group.totalRevenue, 0);
  const totalCommission = mockGroups.reduce((sum, group) => sum + group.totalCommission, 0);
  const avgConversionRate = mockGroups.reduce((sum, group) => sum + group.avgConversionRate, 0) / mockGroups.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Affiliate Groups</h1>
          <p className="text-muted-foreground">Organize affiliates into performance-based groups</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Create Group
          </Button>
        </div>
      </div>

      {/* Group Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Groups</CardTitle>
            <Building className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalGroups}</div>
            <p className="text-xs text-muted-foreground">Active groups</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Members</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalMembers}</div>
            <p className="text-xs text-muted-foreground">Affiliate members</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalRevenue)}</div>
            <p className="text-xs text-muted-foreground">Generated revenue</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Commissions</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalCommission)}</div>
            <p className="text-xs text-muted-foreground">Paid out</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Conversion</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgConversionRate.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">Across all groups</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Group Management */}
      <Tabs defaultValue="groups" className="space-y-4">
        <TabsList>
          <TabsTrigger value="groups">Groups</TabsTrigger>
          <TabsTrigger value="members">Group Members</TabsTrigger>
          <TabsTrigger value="progression">Progression Rules</TabsTrigger>
          <TabsTrigger value="communications">Communications</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* Groups Tab */}
        <TabsContent value="groups">
          <Card>
            <CardHeader>
              <CardTitle>Affiliate Groups</CardTitle>
              <CardDescription>Manage tier-based affiliate groups and their settings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search groups..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Dialog open={isCreateGroupOpen} onOpenChange={setIsCreateGroupOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="w-4 h-4 mr-2" />
                      Create Group
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Create New Affiliate Group</DialogTitle>
                      <DialogDescription>Set up a new tier-based affiliate group</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="groupName">Group Name</Label>
                          <Input id="groupName" placeholder="e.g., Platinum Elite" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="tier">Tier Level</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select tier" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="platinum">Platinum</SelectItem>
                              <SelectItem value="gold">Gold</SelectItem>
                              <SelectItem value="silver">Silver</SelectItem>
                              <SelectItem value="bronze">Bronze</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea id="description" placeholder="Group description and benefits" />
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="commissionRate">Commission Rate (%)</Label>
                          <Input id="commissionRate" type="number" placeholder="15" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="minRevenue">Min Revenue ($)</Label>
                          <Input id="minRevenue" type="number" placeholder="50000" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="minReferrals">Min Referrals</Label>
                          <Input id="minReferrals" type="number" placeholder="100" />
                        </div>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsCreateGroupOpen(false)}>Cancel</Button>
                      <Button onClick={() => setIsCreateGroupOpen(false)}>Create Group</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>

              <div className="grid gap-4">
                {filteredGroups.map((group) => (
                  <Card key={group.id} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          {getTierIcon(group.tier)}
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">{group.name}</h3>
                          <p className="text-sm text-muted-foreground">{group.description}</p>
                          <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                            <span>{group.memberCount} members</span>
                            <span>•</span>
                            <span>{group.commissionRate}% commission</span>
                            <span>•</span>
                            <span>{group.avgConversionRate}% avg conversion</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={getTierColor(group.tier)}>
                          {group.tier}
                        </Badge>
                        <div className="text-sm text-muted-foreground mt-2">
                          Revenue: {formatCurrency(group.totalRevenue)}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Commission: {formatCurrency(group.totalCommission)}
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Group Members Tab */}
        <TabsContent value="members">
          <Card>
            <CardHeader>
              <CardTitle>Group Members</CardTitle>
              <CardDescription>View and manage affiliate group memberships</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search members..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={selectedGroup} onValueChange={setSelectedGroup}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by group" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Groups</SelectItem>
                    {mockGroups.map(group => (
                      <SelectItem key={group.id} value={group.id}>{group.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Member</TableHead>
                      <TableHead>Group</TableHead>
                      <TableHead>Join Date</TableHead>
                      <TableHead>Performance</TableHead>
                      <TableHead>Revenue</TableHead>
                      <TableHead>Commission</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="w-[70px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredMembers.map((member) => (
                      <TableRow key={member.id}>
                        <TableCell>
                          <div className="flex items-center space-x-3">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback>
                                {member.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium">{member.name}</div>
                              <div className="text-sm text-muted-foreground">{member.email}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={getTierColor(member.groupName.split(' ')[0])}>
                            {member.groupName}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            <Calendar className="w-4 h-4 mr-2 text-muted-foreground" />
                            {new Date(member.joinDate).toLocaleDateString()}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{member.referrals} referrals</div>
                            <div className="text-sm text-muted-foreground">
                              {member.conversions} conversions ({member.conversionRate}%)
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="font-medium">{formatCurrency(member.revenue)}</div>
                        </TableCell>
                        <TableCell>
                          <div className="font-medium text-green-600">{formatCurrency(member.commission)}</div>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(member.status)}>
                            {member.status}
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
                              <DropdownMenuItem onClick={() => setSelectedMember(member)}>
                                <Eye className="w-4 h-4 mr-2" />
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Edit className="w-4 h-4 mr-2" />
                                Edit Membership
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <MessageSquare className="w-4 h-4 mr-2" />
                                Send Message
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-red-600">
                                <Trash2 className="w-4 h-4 mr-2" />
                                Remove from Group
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

        {/* Progression Rules Tab */}
        <TabsContent value="progression">
          <Card>
            <CardHeader>
              <CardTitle>Progression Rules</CardTitle>
              <CardDescription>Manage automated tier progression rules</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-end mb-6">
                <Dialog open={isCreateRuleOpen} onOpenChange={setIsCreateRuleOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="w-4 h-4 mr-2" />
                      Create Rule
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Create Progression Rule</DialogTitle>
                      <DialogDescription>Set up automated tier progression criteria</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="fromTier">From Tier</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select tier" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="bronze">Bronze</SelectItem>
                              <SelectItem value="silver">Silver</SelectItem>
                              <SelectItem value="gold">Gold</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="toTier">To Tier</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select tier" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="silver">Silver</SelectItem>
                              <SelectItem value="gold">Gold</SelectItem>
                              <SelectItem value="platinum">Platinum</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="minRevenue">Min Revenue ($)</Label>
                          <Input id="minRevenue" type="number" placeholder="25000" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="minReferrals">Min Referrals</Label>
                          <Input id="minReferrals" type="number" placeholder="50" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="minConversionRate">Min Conversion Rate (%)</Label>
                          <Input id="minConversionRate" type="number" placeholder="15" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="timeInTier">Time in Tier (days)</Label>
                          <Input id="timeInTier" type="number" placeholder="60" />
                        </div>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsCreateRuleOpen(false)}>Cancel</Button>
                      <Button onClick={() => setIsCreateRuleOpen(false)}>Create Rule</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>

              <div className="space-y-4">
                {mockProgressionRules.map((rule) => (
                  <Card key={rule.id} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                          <ArrowUp className="w-6 h-6 text-green-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">
                            {rule.fromTier} → {rule.toTier} Progression
                          </h3>
                          <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                            <span>Min Revenue: {formatCurrency(rule.conditions.minRevenue)}</span>
                            <span>•</span>
                            <span>Min Referrals: {rule.conditions.minReferrals}</span>
                            <span>•</span>
                            <span>Min Conversion: {rule.conditions.minConversionRate}%</span>
                            <span>•</span>
                            <span>Time in Tier: {rule.conditions.timeInTier} days</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={rule.isActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                          {rule.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Communications Tab */}
        <TabsContent value="communications">
          <Card>
            <CardHeader>
              <CardTitle>Group Communications</CardTitle>
              <CardDescription>Send messages and announcements to group members</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-end mb-6">
                <Dialog open={isSendMessageOpen} onOpenChange={setIsSendMessageOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Send Message
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Send Group Message</DialogTitle>
                      <DialogDescription>Send a message to specific group members</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="group">Target Group</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select group" />
                          </SelectTrigger>
                          <SelectContent>
                            {mockGroups.map(group => (
                              <SelectItem key={group.id} value={group.id}>{group.name}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="messageType">Message Type</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="announcement">Announcement</SelectItem>
                            <SelectItem value="promotion">Promotion</SelectItem>
                            <SelectItem value="update">Update</SelectItem>
                            <SelectItem value="reminder">Reminder</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="subject">Subject</Label>
                        <Input id="subject" placeholder="Message subject" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="message">Message</Label>
                        <Textarea id="message" placeholder="Enter your message..." rows={4} />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsSendMessageOpen(false)}>Cancel</Button>
                      <Button onClick={() => setIsSendMessageOpen(false)}>Send Message</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>

              <div className="space-y-4">
                {mockCommunications.map((comm) => (
                  <Card key={comm.id} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Mail className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">{comm.subject}</h3>
                          <p className="text-sm text-muted-foreground">{comm.groupName}</p>
                          <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                            <span>{comm.recipients} recipients</span>
                            <span>•</span>
                            <span>{comm.opened} opened</span>
                            <span>•</span>
                            <span>{comm.clicked} clicked</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className="bg-blue-100 text-blue-800">
                          {comm.type}
                        </Badge>
                        <div className="text-sm text-muted-foreground mt-2">
                          {new Date(comm.sentDate).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </Card>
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
                <CardTitle>Group Performance Analytics</CardTitle>
                <CardDescription>Analyze group performance and trends</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6">
                  {/* Group Performance Comparison */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Group Performance Comparison</h3>
                    <div className="space-y-4">
                      {mockGroups.map((group) => (
                        <div key={group.id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center space-x-4">
                            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                              {getTierIcon(group.tier)}
                            </div>
                            <div>
                              <h4 className="font-medium">{group.name}</h4>
                              <p className="text-sm text-muted-foreground">{group.memberCount} members</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-8">
                            <div className="text-center">
                              <div className="font-medium">{formatCurrency(group.totalRevenue)}</div>
                              <div className="text-sm text-muted-foreground">Revenue</div>
                            </div>
                            <div className="text-center">
                              <div className="font-medium">{group.avgConversionRate}%</div>
                              <div className="text-sm text-muted-foreground">Conversion</div>
                            </div>
                            <div className="text-center">
                              <div className="font-medium">{group.commissionRate}%</div>
                              <div className="text-sm text-muted-foreground">Commission</div>
                            </div>
                            <div className="w-32">
                              <Progress value={(group.totalRevenue / totalRevenue) * 100} />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Performance Metrics */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Key Performance Metrics</h3>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                      <Card className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-muted-foreground">Total Revenue</p>
                            <p className="text-2xl font-bold">{formatCurrency(totalRevenue)}</p>
                          </div>
                          <TrendingUp className="w-8 h-8 text-green-500" />
                        </div>
                      </Card>
                      <Card className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-muted-foreground">Total Commissions</p>
                            <p className="text-2xl font-bold">{formatCurrency(totalCommission)}</p>
                          </div>
                          <DollarSign className="w-8 h-8 text-blue-500" />
                        </div>
                      </Card>
                      <Card className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-muted-foreground">Avg Conversion Rate</p>
                            <p className="text-2xl font-bold">{avgConversionRate.toFixed(1)}%</p>
                          </div>
                          <Target className="w-8 h-8 text-purple-500" />
                        </div>
                      </Card>
                      <Card className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-muted-foreground">Active Members</p>
                            <p className="text-2xl font-bold">{totalMembers}</p>
                          </div>
                          <Users className="w-8 h-8 text-orange-500" />
                        </div>
                      </Card>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Member Detail Modal */}
      {selectedMember && (
        <Dialog open={!!selectedMember} onOpenChange={() => setSelectedMember(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Member Details - {selectedMember.name}</DialogTitle>
              <DialogDescription>Complete information for this group member</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Name</Label>
                  <p className="text-sm">{selectedMember.name}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Email</Label>
                  <p className="text-sm">{selectedMember.email}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Group</Label>
                  <p className="text-sm">{selectedMember.groupName}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Join Date</Label>
                  <p className="text-sm">{new Date(selectedMember.joinDate).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Referrals</Label>
                  <p className="text-sm font-bold">{selectedMember.referrals}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Conversions</Label>
                  <p className="text-sm font-bold">{selectedMember.conversions}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Conversion Rate</Label>
                  <p className="text-sm font-bold">{selectedMember.conversionRate}%</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Last Activity</Label>
                  <p className="text-sm">{new Date(selectedMember.lastActivity).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Total Revenue</Label>
                  <p className="text-sm font-bold">{formatCurrency(selectedMember.revenue)}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Total Commission</Label>
                  <p className="text-sm font-bold text-green-600">{formatCurrency(selectedMember.commission)}</p>
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium">Status</Label>
                <div className="mt-1">
                  <Badge className={getStatusColor(selectedMember.status)}>
                    {selectedMember.status}
                  </Badge>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setSelectedMember(null)}>Close</Button>
              <Button>Edit Member</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

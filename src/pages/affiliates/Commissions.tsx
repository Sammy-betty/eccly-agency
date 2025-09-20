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
import { Switch } from "@/components/ui/switch";
import {
  PercentCircle,
  Plus,
  Search,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  DollarSign,
  TrendingUp,
  Target,
  Users,
  Clock,
  Calendar,
  Download,
  Filter,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Activity,
  BarChart3,
  PieChart,
  Calculator,
  Settings,
  Zap,
  Crown,
  Trophy,
  Star,
  Target as TargetIcon,
  ArrowUp,
  ArrowDown,
  RefreshCw,
  FileText,
  CreditCard,
  Banknote,
  Receipt,
  TrendingDown,
  Award,
  Gift,
  Sparkles
} from "lucide-react";

// Mock data for commission structures
const mockCommissionStructures = [
  {
    id: "STRUCT001",
    name: "Standard Tier Structure",
    description: "Basic tier-based commission structure",
    type: "tier",
    isActive: true,
    createdAt: "2024-01-01",
    tiers: [
      { tier: "Bronze", minRevenue: 0, maxRevenue: 9999, rate: 5, bonus: 0 },
      { tier: "Silver", minRevenue: 10000, maxRevenue: 24999, rate: 8, bonus: 100 },
      { tier: "Gold", minRevenue: 25000, maxRevenue: 49999, rate: 12, bonus: 250 },
      { tier: "Platinum", minRevenue: 50000, maxRevenue: null, rate: 15, bonus: 500 }
    ]
  },
  {
    id: "STRUCT002",
    name: "Performance Bonus Structure",
    description: "High-performance focused with bonuses",
    type: "performance",
    isActive: true,
    createdAt: "2024-01-15",
    tiers: [
      { tier: "Starter", minRevenue: 0, maxRevenue: 4999, rate: 3, bonus: 0 },
      { tier: "Performer", minRevenue: 5000, maxRevenue: 19999, rate: 7, bonus: 200 },
      { tier: "Achiever", minRevenue: 20000, maxRevenue: 49999, rate: 10, bonus: 500 },
      { tier: "Elite", minRevenue: 50000, maxRevenue: null, rate: 15, bonus: 1000 }
    ]
  },
  {
    id: "STRUCT003",
    name: "Product-Specific Structure",
    description: "Different rates for different product categories",
    type: "product",
    isActive: false,
    createdAt: "2024-02-01",
    tiers: [
      { tier: "Services", minRevenue: 0, maxRevenue: null, rate: 12, bonus: 0 },
      { tier: "Products", minRevenue: 0, maxRevenue: null, rate: 8, bonus: 0 },
      { tier: "Consulting", minRevenue: 0, maxRevenue: null, rate: 20, bonus: 0 }
    ]
  }
];

// Mock data for commission calculations
const mockCommissionCalculations = [
  {
    id: "CALC001",
    affiliateId: "AFF001",
    affiliateName: "Sarah Digital",
    structureId: "STRUCT001",
    structureName: "Standard Tier Structure",
    period: "January 2024",
    revenue: 48000,
    tier: "Platinum",
    baseRate: 15,
    baseCommission: 7200,
    bonuses: [
      { type: "Tier Bonus", amount: 500, description: "Platinum tier bonus" },
      { type: "Performance Bonus", amount: 250, description: "Q1 performance bonus" }
    ],
    totalBonus: 750,
    totalCommission: 7950,
    status: "approved",
    paidAt: "2024-02-15",
    calculatedAt: "2024-02-01"
  },
  {
    id: "CALC002",
    affiliateId: "AFF002",
    affiliateName: "Tech Solutions Pro",
    structureId: "STRUCT001",
    structureName: "Standard Tier Structure",
    period: "January 2024",
    revenue: 32000,
    tier: "Gold",
    baseRate: 12,
    baseCommission: 3840,
    bonuses: [
      { type: "Tier Bonus", amount: 250, description: "Gold tier bonus" }
    ],
    totalBonus: 250,
    totalCommission: 4090,
    status: "pending",
    paidAt: null,
    calculatedAt: "2024-02-01"
  },
  {
    id: "CALC003",
    affiliateId: "AFF003",
    affiliateName: "Marketing Maven",
    structureId: "STRUCT002",
    structureName: "Performance Bonus Structure",
    period: "January 2024",
    revenue: 18000,
    tier: "Performer",
    baseRate: 7,
    baseCommission: 1260,
    bonuses: [
      { type: "Tier Bonus", amount: 200, description: "Performer tier bonus" }
    ],
    totalBonus: 200,
    totalCommission: 1460,
    status: "approved",
    paidAt: "2024-02-10",
    calculatedAt: "2024-02-01"
  }
];

// Mock data for performance bonuses
const mockPerformanceBonuses = [
  {
    id: "BONUS001",
    name: "Q1 Performance Bonus",
    description: "Quarterly performance bonus for top performers",
    type: "quarterly",
    criteria: {
      minRevenue: 25000,
      minReferrals: 50,
      minConversionRate: 15
    },
    bonusAmount: 500,
    isActive: true,
    startDate: "2024-01-01",
    endDate: "2024-03-31",
    eligibleAffiliates: 12,
    totalPaid: 6000
  },
  {
    id: "BONUS002",
    name: "New Affiliate Welcome Bonus",
    description: "Welcome bonus for new affiliates",
    type: "one-time",
    criteria: {
      minRevenue: 1000,
      minReferrals: 5,
      timeInProgram: 30
    },
    bonusAmount: 100,
    isActive: true,
    startDate: "2024-01-01",
    endDate: "2024-12-31",
    eligibleAffiliates: 8,
    totalPaid: 800
  },
  {
    id: "BONUS003",
    name: "Holiday Season Bonus",
    description: "Special bonus during holiday season",
    type: "seasonal",
    criteria: {
      minRevenue: 15000,
      minReferrals: 30,
      period: "November-December"
    },
    bonusAmount: 300,
    isActive: false,
    startDate: "2023-11-01",
    endDate: "2023-12-31",
    eligibleAffiliates: 15,
    totalPaid: 4500
  }
];

// Mock data for commission reports
const mockCommissionReports = [
  {
    id: "REPORT001",
    name: "January 2024 Commission Report",
    period: "January 2024",
    totalRevenue: 125000,
    totalCommissions: 15600,
    totalBonuses: 3200,
    totalPaid: 18800,
    affiliateCount: 25,
    avgCommission: 624,
    status: "completed",
    generatedAt: "2024-02-01"
  },
  {
    id: "REPORT002",
    name: "Q4 2023 Commission Report",
    period: "Q4 2023",
    totalRevenue: 380000,
    totalCommissions: 45600,
    totalBonuses: 8500,
    totalPaid: 54100,
    affiliateCount: 28,
    avgCommission: 1625,
    status: "completed",
    generatedAt: "2024-01-15"
  }
];

export default function Commissions() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isCreateStructureOpen, setIsCreateStructureOpen] = useState(false);
  const [isCreateBonusOpen, setIsCreateBonusOpen] = useState(false);
  const [selectedCalculation, setSelectedCalculation] = useState<any>(null);

  // Filter functions
  const filteredCalculations = mockCommissionCalculations.filter(calc =>
    calc.affiliateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    calc.period.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Utility functions
  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved": return "bg-green-100 text-green-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "rejected": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case "Platinum": return "bg-purple-100 text-purple-800";
      case "Gold": return "bg-yellow-100 text-yellow-800";
      case "Silver": return "bg-gray-100 text-gray-800";
      case "Bronze": return "bg-orange-100 text-orange-800";
      case "Elite": return "bg-purple-100 text-purple-800";
      case "Achiever": return "bg-blue-100 text-blue-800";
      case "Performer": return "bg-green-100 text-green-800";
      case "Starter": return "bg-gray-100 text-gray-800";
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
  const totalCommissions = mockCommissionCalculations.reduce((sum, calc) => sum + calc.totalCommission, 0);
  const pendingCommissions = mockCommissionCalculations.filter(calc => calc.status === 'pending').reduce((sum, calc) => sum + calc.totalCommission, 0);
  const paidCommissions = mockCommissionCalculations.filter(calc => calc.status === 'approved').reduce((sum, calc) => sum + calc.totalCommission, 0);
  const avgCommission = totalCommissions / mockCommissionCalculations.length;
  const totalBonuses = mockCommissionCalculations.reduce((sum, calc) => sum + calc.totalBonus, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Commissions</h1>
          <p className="text-muted-foreground">Manage commission structures and calculations</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
          <Button>
            <Calculator className="w-4 h-4 mr-2" />
            Calculate Commissions
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Commissions</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalCommissions)}</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(pendingCommissions)}</div>
            <p className="text-xs text-muted-foreground">Awaiting approval</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Paid Out</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(paidCommissions)}</div>
            <p className="text-xs text-muted-foreground">Approved & paid</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Bonuses</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalBonuses)}</div>
            <p className="text-xs text-muted-foreground">Performance bonuses</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Commission</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(avgCommission)}</div>
            <p className="text-xs text-muted-foreground">Per affiliate</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="calculations" className="space-y-4">
        <TabsList>
          <TabsTrigger value="calculations">Commission Calculations</TabsTrigger>
          <TabsTrigger value="structures">Commission Structures</TabsTrigger>
          <TabsTrigger value="bonuses">Performance Bonuses</TabsTrigger>
          <TabsTrigger value="reports">Reports & Analytics</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        {/* Commission Calculations Tab */}
        <TabsContent value="calculations">
          <Card>
            <CardHeader>
              <CardTitle>Commission Calculations</CardTitle>
              <CardDescription>View and manage commission calculations for affiliates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search calculations..."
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
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Affiliate</TableHead>
                      <TableHead>Period</TableHead>
                      <TableHead>Revenue</TableHead>
                      <TableHead>Tier</TableHead>
                      <TableHead>Base Commission</TableHead>
                      <TableHead>Bonuses</TableHead>
                      <TableHead>Total</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="w-[70px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredCalculations.map((calc) => (
                      <TableRow key={calc.id}>
                        <TableCell>
                          <div className="flex items-center space-x-3">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback>
                                {calc.affiliateName.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium">{calc.affiliateName}</div>
                              <div className="text-sm text-muted-foreground">{calc.structureName}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="font-medium">{calc.period}</div>
                        </TableCell>
                        <TableCell>
                          <div className="font-medium">{formatCurrency(calc.revenue)}</div>
                        </TableCell>
                        <TableCell>
                          <Badge className={getTierColor(calc.tier)}>
                            {calc.tier}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="font-medium">{formatCurrency(calc.baseCommission)}</div>
                          <div className="text-sm text-muted-foreground">{calc.baseRate}% rate</div>
                        </TableCell>
                        <TableCell>
                          <div className="font-medium text-green-600">{formatCurrency(calc.totalBonus)}</div>
                          <div className="text-sm text-muted-foreground">{calc.bonuses.length} bonuses</div>
                        </TableCell>
                        <TableCell>
                          <div className="font-medium text-lg">{formatCurrency(calc.totalCommission)}</div>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(calc.status)}>
                            {calc.status}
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
                              <DropdownMenuItem onClick={() => setSelectedCalculation(calc)}>
                                <Eye className="w-4 h-4 mr-2" />
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Edit className="w-4 h-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <FileText className="w-4 h-4 mr-2" />
                                Generate Invoice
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

        {/* Commission Structures Tab */}
        <TabsContent value="structures">
          <Card>
            <CardHeader>
              <CardTitle>Commission Structures</CardTitle>
              <CardDescription>Manage flexible commission rate structures and tiers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-end mb-6">
                <Dialog open={isCreateStructureOpen} onOpenChange={setIsCreateStructureOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="w-4 h-4 mr-2" />
                      Create Structure
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Create Commission Structure</DialogTitle>
                      <DialogDescription>Set up a new commission structure with tiers and rates</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="structureName">Structure Name</Label>
                          <Input id="structureName" placeholder="e.g., Standard Tier Structure" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="structureType">Type</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="tier">Tier-based</SelectItem>
                              <SelectItem value="performance">Performance-based</SelectItem>
                              <SelectItem value="product">Product-specific</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea id="description" placeholder="Structure description" />
                      </div>
                      <div className="space-y-2">
                        <Label>Tiers</Label>
                        <div className="space-y-2">
                          <div className="grid grid-cols-4 gap-2 text-sm font-medium">
                            <span>Tier Name</span>
                            <span>Min Revenue</span>
                            <span>Rate (%)</span>
                            <span>Bonus</span>
                          </div>
                          {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="grid grid-cols-4 gap-2">
                              <Input placeholder="e.g., Bronze" />
                              <Input type="number" placeholder="0" />
                              <Input type="number" placeholder="5" />
                              <Input type="number" placeholder="0" />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsCreateStructureOpen(false)}>Cancel</Button>
                      <Button onClick={() => setIsCreateStructureOpen(false)}>Create Structure</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>

              <div className="grid gap-4">
                {mockCommissionStructures.map((structure) => (
                  <Card key={structure.id} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          <PercentCircle className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">{structure.name}</h3>
                          <p className="text-sm text-muted-foreground">{structure.description}</p>
                          <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                            <span>{structure.tiers.length} tiers</span>
                            <span>•</span>
                            <span>Type: {structure.type}</span>
                            <span>•</span>
                            <span>Created: {new Date(structure.createdAt).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={structure.isActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                          {structure.isActive ? "Active" : "Inactive"}
                        </Badge>
                        <div className="mt-2">
                          <Button variant="outline" size="sm">Edit</Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Performance Bonuses Tab */}
        <TabsContent value="bonuses">
          <Card>
            <CardHeader>
              <CardTitle>Performance Bonuses</CardTitle>
              <CardDescription>Manage performance bonus systems and criteria</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-end mb-6">
                <Dialog open={isCreateBonusOpen} onOpenChange={setIsCreateBonusOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="w-4 h-4 mr-2" />
                      Create Bonus
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Create Performance Bonus</DialogTitle>
                      <DialogDescription>Set up a new performance bonus program</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="bonusName">Bonus Name</Label>
                        <Input id="bonusName" placeholder="e.g., Q1 Performance Bonus" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="bonusType">Type</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="quarterly">Quarterly</SelectItem>
                            <SelectItem value="monthly">Monthly</SelectItem>
                            <SelectItem value="one-time">One-time</SelectItem>
                            <SelectItem value="seasonal">Seasonal</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="bonusAmount">Bonus Amount ($)</Label>
                        <Input id="bonusAmount" type="number" placeholder="500" />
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
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsCreateBonusOpen(false)}>Cancel</Button>
                      <Button onClick={() => setIsCreateBonusOpen(false)}>Create Bonus</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>

              <div className="grid gap-4">
                {mockPerformanceBonuses.map((bonus) => (
                  <Card key={bonus.id} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                          <Award className="w-6 h-6 text-green-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">{bonus.name}</h3>
                          <p className="text-sm text-muted-foreground">{bonus.description}</p>
                          <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                            <span>${bonus.bonusAmount} bonus</span>
                            <span>•</span>
                            <span>Type: {bonus.type}</span>
                            <span>•</span>
                            <span>{bonus.eligibleAffiliates} eligible</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={bonus.isActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                          {bonus.isActive ? "Active" : "Inactive"}
                        </Badge>
                        <div className="text-sm text-muted-foreground mt-2">
                          Total Paid: {formatCurrency(bonus.totalPaid)}
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Reports & Analytics Tab */}
        <TabsContent value="reports">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Commission Reports</CardTitle>
                <CardDescription>View and generate commission reports</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockCommissionReports.map((report) => (
                    <div key={report.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <FileText className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-medium">{report.name}</h4>
                          <p className="text-sm text-muted-foreground">{report.period}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-8">
                        <div className="text-center">
                          <div className="font-medium">{formatCurrency(report.totalCommissions)}</div>
                          <div className="text-sm text-muted-foreground">Commissions</div>
                        </div>
                        <div className="text-center">
                          <div className="font-medium">{formatCurrency(report.totalBonuses)}</div>
                          <div className="text-sm text-muted-foreground">Bonuses</div>
                        </div>
                        <div className="text-center">
                          <div className="font-medium">{report.affiliateCount}</div>
                          <div className="text-sm text-muted-foreground">Affiliates</div>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Commission Analytics</CardTitle>
                <CardDescription>Key metrics and trends</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Total Revenue</p>
                        <p className="text-2xl font-bold">{formatCurrency(125000)}</p>
                      </div>
                      <TrendingUp className="w-8 h-8 text-green-500" />
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Commission Rate</p>
                        <p className="text-2xl font-bold">12.5%</p>
                      </div>
                      <PercentCircle className="w-8 h-8 text-blue-500" />
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Active Affiliates</p>
                        <p className="text-2xl font-bold">25</p>
                      </div>
                      <Users className="w-8 h-8 text-purple-500" />
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Avg Bonus</p>
                        <p className="text-2xl font-bold">{formatCurrency(320)}</p>
                      </div>
                      <Award className="w-8 h-8 text-orange-500" />
                    </div>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings">
          <Card>
            <CardHeader>
              <CardTitle>Commission Settings</CardTitle>
              <CardDescription>Configure commission calculation and automation settings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Automated Calculations</h4>
                    <p className="text-sm text-muted-foreground">Automatically calculate commissions at the end of each period</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Auto-Approval</h4>
                    <p className="text-sm text-muted-foreground">Automatically approve commissions below threshold</p>
                  </div>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Bonus Notifications</h4>
                    <p className="text-sm text-muted-foreground">Send notifications when bonuses are awarded</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Fraud Detection</h4>
                    <p className="text-sm text-muted-foreground">Enable fraud detection for commission calculations</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Commission Detail Modal */}
      {selectedCalculation && (
        <Dialog open={!!selectedCalculation} onOpenChange={() => setSelectedCalculation(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Commission Details - {selectedCalculation.affiliateName}</DialogTitle>
              <DialogDescription>Complete commission calculation breakdown</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Affiliate</Label>
                  <p className="text-sm">{selectedCalculation.affiliateName}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Period</Label>
                  <p className="text-sm">{selectedCalculation.period}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Revenue</Label>
                  <p className="text-sm font-bold">{formatCurrency(selectedCalculation.revenue)}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Tier</Label>
                  <Badge className={getTierColor(selectedCalculation.tier)}>
                    {selectedCalculation.tier}
                  </Badge>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Base Rate</Label>
                  <p className="text-sm">{selectedCalculation.baseRate}%</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Base Commission</Label>
                  <p className="text-sm font-bold">{formatCurrency(selectedCalculation.baseCommission)}</p>
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium">Bonuses</Label>
                <div className="space-y-2 mt-2">
                  {selectedCalculation.bonuses.map((bonus: any, index: number) => (
                    <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                      <div>
                        <div className="font-medium">{bonus.type}</div>
                        <div className="text-sm text-muted-foreground">{bonus.description}</div>
                      </div>
                      <div className="font-bold text-green-600">{formatCurrency(bonus.amount)}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Total Bonus</Label>
                  <p className="text-sm font-bold text-green-600">{formatCurrency(selectedCalculation.totalBonus)}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Total Commission</Label>
                  <p className="text-sm font-bold text-lg">{formatCurrency(selectedCalculation.totalCommission)}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Status</Label>
                  <Badge className={getStatusColor(selectedCalculation.status)}>
                    {selectedCalculation.status}
                  </Badge>
                </div>
                <div>
                  <Label className="text-sm font-medium">Calculated</Label>
                  <p className="text-sm">{new Date(selectedCalculation.calculatedAt).toLocaleDateString()}</p>
                </div>
              </div>
              {selectedCalculation.paidAt && (
                <div>
                  <Label className="text-sm font-medium">Paid Date</Label>
                  <p className="text-sm">{new Date(selectedCalculation.paidAt).toLocaleDateString()}</p>
                </div>
              )}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setSelectedCalculation(null)}>Close</Button>
              <Button>Edit Commission</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

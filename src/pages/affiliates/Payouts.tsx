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
  HandCoins,
  Plus,
  Search,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  DollarSign,
  TrendingUp,
  Clock,
  Calendar,
  Download,
  Filter,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Activity,
  BarChart3,
  CreditCard,
  Banknote,
  Receipt,
  TrendingDown,
  Award,
  Zap,
  Settings,
  FileText,
  Shield,
  Timer,
  Mail,
  Phone,
  MapPin,
  CreditCard as CreditCardIcon,
  Building,
  User,
  CalendarDays,
  Clock3,
  ArrowUp,
  ArrowDown,
  RefreshCw,
  FileSpreadsheet,
  Calculator,
  AlertCircle,
  Info,
  ExternalLink,
  Copy,
  Send,
  Archive,
  Repeat,
  Target,
  Users,
  PieChart
} from "lucide-react";

// Mock data for payout schedules
const mockPayoutSchedules = [
  {
    id: "SCHEDULE001",
    name: "Monthly Payouts",
    description: "Standard monthly payout schedule",
    frequency: "monthly",
    dayOfMonth: 15,
    minimumAmount: 50,
    isActive: true,
    affiliateCount: 25,
    totalAmount: 15600,
    nextPayout: "2024-02-15",
    lastPayout: "2024-01-15"
  },
  {
    id: "SCHEDULE002",
    name: "Bi-Weekly Payouts",
    description: "Fast payout schedule for high performers",
    frequency: "bi-weekly",
    dayOfMonth: null,
    minimumAmount: 25,
    isActive: true,
    affiliateCount: 8,
    totalAmount: 4200,
    nextPayout: "2024-02-01",
    lastPayout: "2024-01-18"
  },
  {
    id: "SCHEDULE003",
    name: "Quarterly Payouts",
    description: "Quarterly payout for large amounts",
    frequency: "quarterly",
    dayOfMonth: 1,
    minimumAmount: 500,
    isActive: false,
    affiliateCount: 3,
    totalAmount: 8500,
    nextPayout: "2024-04-01",
    lastPayout: "2024-01-01"
  }
];

// Mock data for payout requests
const mockPayoutRequests = [
  {
    id: "PAYOUT001",
    affiliateId: "AFF001",
    affiliateName: "Sarah Digital",
    affiliateEmail: "sarah@digitalmarketing.com",
    amount: 7950,
    paymentMethod: "bank_transfer",
    accountDetails: {
      bankName: "Chase Bank",
      accountNumber: "****1234",
      routingNumber: "021000021"
    },
    status: "approved",
    requestDate: "2024-01-25",
    approvedDate: "2024-01-26",
    processedDate: "2024-01-27",
    scheduledDate: "2024-02-15",
    notes: "Monthly commission payout",
    taxInfo: {
      taxId: "12-3456789",
      taxForm: "W-9",
      taxAmount: 1192.50
    }
  },
  {
    id: "PAYOUT002",
    affiliateId: "AFF002",
    affiliateName: "Tech Solutions Pro",
    affiliateEmail: "contact@techsolutions.com",
    amount: 4090,
    paymentMethod: "paypal",
    accountDetails: {
      paypalEmail: "contact@techsolutions.com"
    },
    status: "pending",
    requestDate: "2024-01-28",
    approvedDate: null,
    processedDate: null,
    scheduledDate: "2024-02-15",
    notes: "Pending approval",
    taxInfo: {
      taxId: "98-7654321",
      taxForm: "W-9",
      taxAmount: 613.50
    }
  },
  {
    id: "PAYOUT003",
    affiliateId: "AFF003",
    affiliateName: "Marketing Maven",
    affiliateEmail: "hello@marketingmaven.com",
    amount: 1460,
    paymentMethod: "stripe",
    accountDetails: {
      stripeAccount: "acct_1234567890"
    },
    status: "processing",
    requestDate: "2024-01-27",
    approvedDate: "2024-01-28",
    processedDate: null,
    scheduledDate: "2024-02-01",
    notes: "Bi-weekly payout",
    taxInfo: {
      taxId: "45-6789012",
      taxForm: "W-9",
      taxAmount: 219.00
    }
  }
];

// Mock data for payment methods
const mockPaymentMethods = [
  {
    id: "METHOD001",
    affiliateId: "AFF001",
    affiliateName: "Sarah Digital",
    type: "bank_transfer",
    name: "Chase Bank Account",
    details: {
      bankName: "Chase Bank",
      accountNumber: "****1234",
      routingNumber: "021000021"
    },
    isDefault: true,
    isVerified: true,
    addedDate: "2023-06-15"
  },
  {
    id: "METHOD002",
    affiliateId: "AFF002",
    affiliateName: "Tech Solutions Pro",
    type: "paypal",
    name: "PayPal Account",
    details: {
      paypalEmail: "contact@techsolutions.com"
    },
    isDefault: true,
    isVerified: true,
    addedDate: "2023-08-20"
  },
  {
    id: "METHOD003",
    affiliateId: "AFF003",
    affiliateName: "Marketing Maven",
    type: "stripe",
    name: "Stripe Account",
    details: {
      stripeAccount: "acct_1234567890"
    },
    isDefault: true,
    isVerified: true,
    addedDate: "2023-09-10"
  }
];

// Mock data for tax reports
const mockTaxReports = [
  {
    id: "TAX001",
    year: "2023",
    affiliateId: "AFF001",
    affiliateName: "Sarah Digital",
    totalPayouts: 45600,
    totalTaxWithheld: 6840,
    taxForm: "1099-NEC",
    status: "issued",
    issuedDate: "2024-01-31",
    downloadUrl: "/tax-forms/2023-AFF001-1099.pdf"
  },
  {
    id: "TAX002",
    year: "2023",
    affiliateId: "AFF002",
    affiliateName: "Tech Solutions Pro",
    totalPayouts: 32400,
    totalTaxWithheld: 4860,
    taxForm: "1099-NEC",
    status: "issued",
    issuedDate: "2024-01-31",
    downloadUrl: "/tax-forms/2023-AFF002-1099.pdf"
  },
  {
    id: "TAX003",
    year: "2023",
    affiliateId: "AFF003",
    affiliateName: "Marketing Maven",
    totalPayouts: 18900,
    totalTaxWithheld: 2835,
    taxForm: "1099-NEC",
    status: "pending",
    issuedDate: null,
    downloadUrl: null
  }
];

export default function Payouts() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isCreateScheduleOpen, setIsCreateScheduleOpen] = useState(false);
  const [isCreatePayoutOpen, setIsCreatePayoutOpen] = useState(false);
  const [selectedPayout, setSelectedPayout] = useState<any>(null);

  // Filter functions
  const filteredPayouts = mockPayoutRequests.filter(payout =>
    payout.affiliateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    payout.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Utility functions
  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved": return "bg-green-100 text-green-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "processing": return "bg-blue-100 text-blue-800";
      case "rejected": return "bg-red-100 text-red-800";
      case "completed": return "bg-purple-100 text-purple-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getPaymentMethodIcon = (method: string) => {
    switch (method) {
      case "bank_transfer": return <Building className="w-4 h-4" />;
      case "paypal": return <CreditCard className="w-4 h-4" />;
      case "stripe": return <CreditCardIcon className="w-4 h-4" />;
      case "check": return <Receipt className="w-4 h-4" />;
      default: return <DollarSign className="w-4 h-4" />;
    }
  };

  const getPaymentMethodName = (method: string) => {
    switch (method) {
      case "bank_transfer": return "Bank Transfer";
      case "paypal": return "PayPal";
      case "stripe": return "Stripe";
      case "check": return "Check";
      default: return "Unknown";
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  // Calculate statistics
  const totalPayouts = mockPayoutRequests.reduce((sum, payout) => sum + payout.amount, 0);
  const pendingPayouts = mockPayoutRequests.filter(p => p.status === 'pending').reduce((sum, payout) => sum + payout.amount, 0);
  const approvedPayouts = mockPayoutRequests.filter(p => p.status === 'approved').reduce((sum, payout) => sum + payout.amount, 0);
  const processingPayouts = mockPayoutRequests.filter(p => p.status === 'processing').reduce((sum, payout) => sum + payout.amount, 0);
  const avgPayoutAmount = totalPayouts / mockPayoutRequests.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Payouts</h1>
          <p className="text-muted-foreground">Process affiliate payments and manage payout schedules</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Create Payout
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Payouts</CardTitle>
            <HandCoins className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalPayouts)}</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(pendingPayouts)}</div>
            <p className="text-xs text-muted-foreground">Awaiting approval</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Processing</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(processingPayouts)}</div>
            <p className="text-xs text-muted-foreground">In progress</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Approved</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(approvedPayouts)}</div>
            <p className="text-xs text-muted-foreground">Ready to process</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Payout</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(avgPayoutAmount)}</div>
            <p className="text-xs text-muted-foreground">Per payout</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="requests" className="space-y-4">
        <TabsList>
          <TabsTrigger value="requests">Payout Requests</TabsTrigger>
          <TabsTrigger value="schedules">Payout Schedules</TabsTrigger>
          <TabsTrigger value="methods">Payment Methods</TabsTrigger>
          <TabsTrigger value="history">Payment History</TabsTrigger>
          <TabsTrigger value="tax">Tax Reporting</TabsTrigger>
        </TabsList>

        {/* Payout Requests Tab */}
        <TabsContent value="requests">
          <Card>
            <CardHeader>
              <CardTitle>Payout Requests</CardTitle>
              <CardDescription>Manage and approve affiliate payout requests</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search payouts..."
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
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Affiliate</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Payment Method</TableHead>
                      <TableHead>Scheduled Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Tax Info</TableHead>
                      <TableHead className="w-[70px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredPayouts.map((payout) => (
                      <TableRow key={payout.id}>
                        <TableCell>
                          <div className="flex items-center space-x-3">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback>
                                {payout.affiliateName.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium">{payout.affiliateName}</div>
                              <div className="text-sm text-muted-foreground">{payout.affiliateEmail}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="font-medium text-lg">{formatCurrency(payout.amount)}</div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {getPaymentMethodIcon(payout.paymentMethod)}
                            <span>{getPaymentMethodName(payout.paymentMethod)}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            <Calendar className="w-4 h-4 mr-2 text-muted-foreground" />
                            {new Date(payout.scheduledDate).toLocaleDateString()}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(payout.status)}>
                            {payout.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div>Tax: {formatCurrency(payout.taxInfo.taxAmount)}</div>
                            <div className="text-muted-foreground">{payout.taxInfo.taxForm}</div>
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
                              <DropdownMenuItem onClick={() => setSelectedPayout(payout)}>
                                <Eye className="w-4 h-4 mr-2" />
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Edit className="w-4 h-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <CheckCircle className="w-4 h-4 mr-2" />
                                Approve
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <FileText className="w-4 h-4 mr-2" />
                                Generate Receipt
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

        {/* Payout Schedules Tab */}
        <TabsContent value="schedules">
          <Card>
            <CardHeader>
              <CardTitle>Payout Schedules</CardTitle>
              <CardDescription>Manage automated payout scheduling</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-end mb-6">
                <Dialog open={isCreateScheduleOpen} onOpenChange={setIsCreateScheduleOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="w-4 h-4 mr-2" />
                      Create Schedule
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Create Payout Schedule</DialogTitle>
                      <DialogDescription>Set up a new automated payout schedule</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="scheduleName">Schedule Name</Label>
                        <Input id="scheduleName" placeholder="e.g., Monthly Payouts" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="frequency">Frequency</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select frequency" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="weekly">Weekly</SelectItem>
                            <SelectItem value="bi-weekly">Bi-Weekly</SelectItem>
                            <SelectItem value="monthly">Monthly</SelectItem>
                            <SelectItem value="quarterly">Quarterly</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="dayOfMonth">Day of Month</Label>
                        <Input id="dayOfMonth" type="number" placeholder="15" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="minimumAmount">Minimum Amount ($)</Label>
                        <Input id="minimumAmount" type="number" placeholder="50" />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsCreateScheduleOpen(false)}>Cancel</Button>
                      <Button onClick={() => setIsCreateScheduleOpen(false)}>Create Schedule</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>

              <div className="grid gap-4">
                {mockPayoutSchedules.map((schedule) => (
                  <Card key={schedule.id} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Timer className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">{schedule.name}</h3>
                          <p className="text-sm text-muted-foreground">{schedule.description}</p>
                          <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                            <span>{schedule.frequency}</span>
                            <span>•</span>
                            <span>Min: {formatCurrency(schedule.minimumAmount)}</span>
                            <span>•</span>
                            <span>{schedule.affiliateCount} affiliates</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={schedule.isActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                          {schedule.isActive ? "Active" : "Inactive"}
                        </Badge>
                        <div className="text-sm text-muted-foreground mt-2">
                          Next: {new Date(schedule.nextPayout).toLocaleDateString()}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Total: {formatCurrency(schedule.totalAmount)}
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Payment Methods Tab */}
        <TabsContent value="methods">
          <Card>
            <CardHeader>
              <CardTitle>Payment Methods</CardTitle>
              <CardDescription>Manage affiliate payment methods and preferences</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {mockPaymentMethods.map((method) => (
                  <Card key={method.id} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                          {getPaymentMethodIcon(method.type)}
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">{method.affiliateName}</h3>
                          <p className="text-sm text-muted-foreground">{method.name}</p>
                          <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                            <span>{getPaymentMethodName(method.type)}</span>
                            <span>•</span>
                            <span>Added: {new Date(method.addedDate).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-2 mb-2">
                          {method.isDefault && (
                            <Badge className="bg-blue-100 text-blue-800">Default</Badge>
                          )}
                          <Badge className={method.isVerified ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}>
                            {method.isVerified ? "Verified" : "Pending"}
                          </Badge>
                        </div>
                        <Button variant="outline" size="sm">Edit</Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Payment History Tab */}
        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Payment History</CardTitle>
              <CardDescription>Track all completed payments and transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockPayoutRequests.filter(p => p.status === 'approved' || p.status === 'completed').map((payout) => (
                  <div key={payout.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-medium">{payout.affiliateName}</h4>
                        <p className="text-sm text-muted-foreground">{payout.id}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-8">
                      <div className="text-center">
                        <div className="font-medium">{formatCurrency(payout.amount)}</div>
                        <div className="text-sm text-muted-foreground">Amount</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">{getPaymentMethodName(payout.paymentMethod)}</div>
                        <div className="text-sm text-muted-foreground">Method</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">{new Date(payout.processedDate || payout.approvedDate).toLocaleDateString()}</div>
                        <div className="text-sm text-muted-foreground">Date</div>
                      </div>
                      <Button variant="outline" size="sm">
                        <Receipt className="w-4 h-4 mr-2" />
                        Receipt
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tax Reporting Tab */}
        <TabsContent value="tax">
          <Card>
            <CardHeader>
              <CardTitle>Tax Reporting</CardTitle>
              <CardDescription>Generate and manage tax documentation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockTaxReports.map((report) => (
                  <div key={report.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <h4 className="font-medium">{report.affiliateName}</h4>
                        <p className="text-sm text-muted-foreground">{report.taxForm} - {report.year}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-8">
                      <div className="text-center">
                        <div className="font-medium">{formatCurrency(report.totalPayouts)}</div>
                        <div className="text-sm text-muted-foreground">Total Payouts</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">{formatCurrency(report.totalTaxWithheld)}</div>
                        <div className="text-sm text-muted-foreground">Tax Withheld</div>
                      </div>
                      <div className="text-center">
                        <Badge className={report.status === 'issued' ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}>
                          {report.status}
                        </Badge>
                      </div>
                      {report.downloadUrl && (
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Payout Detail Modal */}
      {selectedPayout && (
        <Dialog open={!!selectedPayout} onOpenChange={() => setSelectedPayout(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Payout Details - {selectedPayout.affiliateName}</DialogTitle>
              <DialogDescription>Complete payout information and processing details</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Affiliate</Label>
                  <p className="text-sm">{selectedPayout.affiliateName}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Email</Label>
                  <p className="text-sm">{selectedPayout.affiliateEmail}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Amount</Label>
                  <p className="text-sm font-bold text-lg">{formatCurrency(selectedPayout.amount)}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Payment Method</Label>
                  <p className="text-sm">{getPaymentMethodName(selectedPayout.paymentMethod)}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Status</Label>
                  <Badge className={getStatusColor(selectedPayout.status)}>
                    {selectedPayout.status}
                  </Badge>
                </div>
                <div>
                  <Label className="text-sm font-medium">Scheduled Date</Label>
                  <p className="text-sm">{new Date(selectedPayout.scheduledDate).toLocaleDateString()}</p>
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium">Tax Information</Label>
                <div className="mt-2 p-3 bg-gray-50 rounded-lg">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium">Tax ID:</span> {selectedPayout.taxInfo.taxId}
                    </div>
                    <div>
                      <span className="font-medium">Tax Form:</span> {selectedPayout.taxInfo.taxForm}
                    </div>
                    <div>
                      <span className="font-medium">Tax Amount:</span> {formatCurrency(selectedPayout.taxInfo.taxAmount)}
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium">Notes</Label>
                <p className="text-sm">{selectedPayout.notes}</p>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setSelectedPayout(null)}>Close</Button>
              <Button>Process Payout</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

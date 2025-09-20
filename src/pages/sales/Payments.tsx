import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Plus, Search, Filter, MoreHorizontal, Eye, Edit, Trash2, CreditCard, DollarSign, Calendar, TrendingUp, ArrowUpRight, ArrowDownLeft, Smartphone, Building2, RefreshCw } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const mockPayments = [
  {
    id: "PAY-2024-001",
    invoiceId: "INV-2024-001",
    client: "TechCorp Inc.",
    amount: 16950,
    method: "Stripe",
    type: "incoming",
    status: "completed",
    currency: "USD",
    processedDate: "2024-01-12",
    reference: "pi_3OfkjQ2eZvKYlo2C1dKU9xyz",
    fees: 492.15,
    netAmount: 16457.85,
    gateway: "Stripe"
  },
  {
    id: "PAY-2024-002",
    invoiceId: null,
    client: "Stripe Inc.",
    amount: 492.15,
    method: "ACH",
    type: "outgoing",
    status: "completed",
    currency: "USD",
    processedDate: "2024-01-13",
    reference: "ACH-stripe-fees-2024-001",
    fees: 0,
    netAmount: -492.15,
    gateway: "Bank Transfer"
  },
  {
    id: "PAY-2024-003",
    invoiceId: "INV-2024-003",
    client: "RetailCorp",
    amount: 6949.50,
    method: "Bank Transfer",
    type: "incoming",
    status: "pending",
    currency: "USD",
    processedDate: "2024-01-20",
    reference: "WIRE-RC-2024-003",
    fees: 25.00,
    netAmount: 6924.50,
    gateway: "Bank"
  },
  {
    id: "PAY-2024-004",
    invoiceId: "INV-2024-005",
    client: "HealthTech Ltd",
    amount: 10594,
    method: "Google Pay",
    type: "incoming",
    status: "processing",
    currency: "USD",
    processedDate: "2024-01-22",
    reference: "gp_1234567890abcdef",
    fees: 307.23,
    netAmount: 10286.77,
    gateway: "Google Pay"
  },
  {
    id: "PAY-2024-005",
    invoiceId: null,
    client: "John Doe - Freelancer",
    amount: 2500,
    method: "PayPal",
    type: "outgoing",
    status: "completed",
    currency: "USD",
    processedDate: "2024-01-18",
    reference: "pp-contractor-payment-001",
    fees: 75,
    netAmount: -2575,
    gateway: "PayPal"
  }
];

const paymentMethods = ["Stripe", "Google Pay", "Apple Pay", "Bank Transfer", "PayPal", "ACH"];
const paymentTypes = ["incoming", "outgoing"];
const statuses = ["completed", "pending", "processing", "failed", "refunded"];

export default function Payments() {
  const [searchTerm, setSearchTerm] = useState("");
  const [methodFilter, setMethodFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");

  const filteredPayments = mockPayments.filter(payment => {
    const matchesSearch = payment.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (payment.invoiceId && payment.invoiceId.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesMethod = methodFilter === "all" || payment.method === methodFilter;
    const matchesStatus = statusFilter === "all" || payment.status === statusFilter;
    const matchesType = typeFilter === "all" || payment.type === typeFilter;
    return matchesSearch && matchesMethod && matchesStatus && matchesType;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "processing": return "bg-blue-100 text-blue-800";
      case "failed": return "bg-red-100 text-red-800";
      case "refunded": return "bg-purple-100 text-purple-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getMethodIcon = (method: string) => {
    switch (method) {
      case "Stripe": return CreditCard;
      case "Google Pay": 
      case "Apple Pay": return Smartphone;
      case "Bank Transfer":
      case "ACH": return Building2;
      case "PayPal": return DollarSign;
      default: return CreditCard;
    }
  };

  const totalIncoming = filteredPayments
    .filter(p => p.type === "incoming" && p.status === "completed")
    .reduce((sum, payment) => sum + payment.amount, 0);

  const totalOutgoing = filteredPayments
    .filter(p => p.type === "outgoing" && p.status === "completed")
    .reduce((sum, payment) => sum + Math.abs(payment.netAmount), 0);

  const totalFees = filteredPayments
    .filter(p => p.status === "completed")
    .reduce((sum, payment) => sum + payment.fees, 0);

  const pendingPayments = filteredPayments.filter(p => p.status === "pending" || p.status === "processing").length;

  const methodBreakdown = paymentMethods.map(method => {
    const methodPayments = filteredPayments.filter(p => p.method === method && p.status === "completed");
    const total = methodPayments.reduce((sum, p) => sum + (p.type === "incoming" ? p.amount : 0), 0);
    const percentage = totalIncoming > 0 ? (total / totalIncoming) * 100 : 0;
    return { method, total, percentage, count: methodPayments.length };
  }).filter(item => item.count > 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Payments</h1>
          <p className="text-muted-foreground">Manage payment processing, gateways, and transaction history</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Record Payment
        </Button>
      </div>

      {/* Payment Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Received</CardTitle>
            <ArrowDownLeft className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">${totalIncoming.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+12.5% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Paid Out</CardTitle>
            <ArrowUpRight className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">${totalOutgoing.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+5.2% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Processing Fees</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalFees.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">{((totalFees / totalIncoming) * 100).toFixed(2)}% of revenue</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <RefreshCw className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{pendingPayments}</div>
            <p className="text-xs text-muted-foreground">Awaiting processing</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Payment Methods Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Payment Methods</CardTitle>
            <CardDescription>Revenue breakdown by payment gateway</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {methodBreakdown.map((item, index) => {
              const Icon = getMethodIcon(item.method);
              return (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4" />
                      <span className="font-medium">{item.method}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span>${item.total.toLocaleString()}</span>
                      <span className="text-muted-foreground">({item.percentage.toFixed(1)}%)</span>
                    </div>
                  </div>
                  <Progress value={item.percentage} className="h-2" />
                  <div className="text-xs text-muted-foreground">
                    {item.count} transaction{item.count !== 1 ? 's' : ''}
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Payment Activity</CardTitle>
            <CardDescription>Recent payment transactions and status updates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search payments..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={methodFilter} onValueChange={setMethodFilter}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Methods</SelectItem>
                  {paymentMethods.map(method => (
                    <SelectItem key={method} value={method}>{method}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-[120px]">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="incoming">Incoming</SelectItem>
                  <SelectItem value="outgoing">Outgoing</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[130px]">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  {statuses.map(status => (
                    <SelectItem key={status} value={status}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Payment ID</TableHead>
                    <TableHead>Client/Recipient</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Method</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="w-[70px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPayments.map((payment) => {
                    const Icon = getMethodIcon(payment.method);
                    return (
                      <TableRow key={payment.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{payment.id}</div>
                            {payment.invoiceId && (
                              <div className="text-sm text-muted-foreground">{payment.invoiceId}</div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>{payment.client}</TableCell>
                        <TableCell>
                          <div>
                            <div className={`font-medium ${
                              payment.type === "incoming" ? "text-green-600" : "text-red-600"
                            }`}>
                              {payment.type === "incoming" ? "+" : "-"}${payment.amount.toLocaleString()}
                            </div>
                            {payment.fees > 0 && (
                              <div className="text-sm text-muted-foreground">
                                Fee: ${payment.fees.toFixed(2)}
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Icon className="w-4 h-4" />
                            {payment.method}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={payment.type === "incoming" ? "default" : "destructive"}>
                            {payment.type === "incoming" ? (
                              <ArrowDownLeft className="w-3 h-3 mr-1" />
                            ) : (
                              <ArrowUpRight className="w-3 h-3 mr-1" />
                            )}
                            {payment.type}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(payment.status)}>
                            {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            <Calendar className="w-4 h-4 mr-2 text-muted-foreground" />
                            {payment.processedDate}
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
                              <DropdownMenuItem>
                                <Eye className="w-4 h-4 mr-2" />
                                View Details
                              </DropdownMenuItem>
                              {payment.status === "completed" && payment.type === "incoming" && (
                                <DropdownMenuItem>
                                  <RefreshCw className="w-4 h-4 mr-2" />
                                  Refund Payment
                                </DropdownMenuItem>
                              )}
                              <DropdownMenuItem>
                                <Edit className="w-4 h-4 mr-2" />
                                Add Note
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-red-600">
                                <Trash2 className="w-4 h-4 mr-2" />
                                Delete Record
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

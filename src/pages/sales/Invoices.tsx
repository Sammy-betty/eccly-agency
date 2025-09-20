import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Search, Filter, MoreHorizontal, Eye, Edit, Trash2, Receipt, DollarSign, Calendar, Send, Download, Copy, AlertCircle } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const mockInvoices = [
  {
    id: "INV-2024-001",
    number: "001",
    client: "TechCorp Inc.",
    amount: 15000,
    tax: 1950,
    total: 16950,
    status: "paid",
    issueDate: "2024-01-05",
    dueDate: "2024-01-15",
    paidDate: "2024-01-12",
    paymentMethod: "Bank Transfer",
    currency: "USD",
    items: [
      { description: "Website Development", quantity: 1, rate: 12000, amount: 12000 },
      { description: "SEO Optimization", quantity: 1, rate: 3000, amount: 3000 }
    ]
  },
  {
    id: "INV-2024-002",
    number: "002", 
    client: "StartupXYZ",
    amount: 8500,
    tax: 1105,
    total: 9605,
    status: "overdue",
    issueDate: "2023-12-20",
    dueDate: "2024-01-10",
    paidDate: null,
    paymentMethod: null,
    currency: "USD",
    items: [
      { description: "Mobile App UI Design", quantity: 1, rate: 8500, amount: 8500 }
    ]
  },
  {
    id: "INV-2024-003",
    number: "003",
    client: "RetailCorp",
    amount: 12300,
    tax: 1599,
    total: 13899,
    status: "pending",
    issueDate: "2024-01-18",
    dueDate: "2024-02-01",
    paidDate: null,
    paymentMethod: null,
    currency: "USD",
    items: [
      { description: "E-commerce Platform", quantity: 1, rate: 10000, amount: 10000 },
      { description: "Payment Integration", quantity: 1, rate: 2300, amount: 2300 }
    ]
  },
  {
    id: "INV-2024-004",
    number: "004",
    client: "Design Studio",
    amount: 5500,
    tax: 715,
    total: 6215,
    status: "draft",
    issueDate: "2024-01-20",
    dueDate: "2024-02-15",
    paidDate: null,
    paymentMethod: null,
    currency: "USD",
    items: [
      { description: "Brand Identity Package", quantity: 1, rate: 5500, amount: 5500 }
    ]
  },
  {
    id: "INV-2024-005",
    number: "005",
    client: "HealthTech Ltd",
    amount: 18750,
    tax: 2438,
    total: 21188,
    status: "sent",
    issueDate: "2024-01-22",
    dueDate: "2024-02-22",
    paidDate: null,
    paymentMethod: null,
    currency: "USD",
    items: [
      { description: "Healthcare Dashboard", quantity: 1, rate: 15000, amount: 15000 },
      { description: "Data Analytics Module", quantity: 1, rate: 3750, amount: 3750 }
    ]
  }
];

const statuses = ["draft", "sent", "pending", "paid", "overdue", "cancelled"];

export default function Invoices() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredInvoices = mockInvoices.filter(invoice => {
    const matchesSearch = invoice.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         invoice.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         invoice.number.includes(searchTerm);
    const matchesStatus = statusFilter === "all" || invoice.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid": return "bg-green-100 text-green-800";
      case "sent": return "bg-blue-100 text-blue-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "overdue": return "bg-red-100 text-red-800";
      case "draft": return "bg-gray-100 text-gray-800";
      case "cancelled": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getDaysOverdue = (dueDate: string) => {
    const due = new Date(dueDate);
    const today = new Date();
    const diffTime = today.getTime() - due.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  const totalInvoices = filteredInvoices.length;
  const totalAmount = filteredInvoices.reduce((sum, invoice) => sum + invoice.total, 0);
  const paidAmount = filteredInvoices.filter(inv => inv.status === "paid").reduce((sum, invoice) => sum + invoice.total, 0);
  const outstandingAmount = filteredInvoices.filter(inv => inv.status !== "paid" && inv.status !== "cancelled").reduce((sum, invoice) => sum + invoice.total, 0);
  const overdueCount = filteredInvoices.filter(inv => inv.status === "overdue").length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Invoices</h1>
          <p className="text-muted-foreground">Create, send, and manage your invoices</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          New Invoice
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Invoices</CardTitle>
            <Receipt className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalInvoices}</div>
            <p className="text-xs text-muted-foreground">+3 from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Amount</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalAmount.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">All invoices value</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Amount Paid</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">${paidAmount.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">{Math.round((paidAmount / totalAmount) * 100)}% of total</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Outstanding</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">${outstandingAmount.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">{overdueCount} overdue</p>
          </CardContent>
        </Card>
      </div>

      {/* Invoice Management */}
      <Card>
        <CardHeader>
          <CardTitle>Invoice Management</CardTitle>
          <CardDescription>Track and manage all your invoices</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search invoices..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Filter by status" />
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

          {/* Invoices Table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Issue Date</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Payment</TableHead>
                  <TableHead className="w-[70px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInvoices.map((invoice) => (
                  <TableRow key={invoice.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{invoice.id}</div>
                        <div className="text-sm text-muted-foreground">#{invoice.number}</div>
                      </div>
                    </TableCell>
                    <TableCell>{invoice.client}</TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">${invoice.total.toLocaleString()}</div>
                        <div className="text-sm text-muted-foreground">
                          ${invoice.amount.toLocaleString()} + ${invoice.tax.toLocaleString()} tax
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Badge className={getStatusColor(invoice.status)}>
                          {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                        </Badge>
                        {invoice.status === "overdue" && (
                          <span className="text-xs text-red-600">
                            {getDaysOverdue(invoice.dueDate)} days
                          </span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2 text-muted-foreground" />
                        {invoice.issueDate}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className={`flex items-center ${
                        invoice.status === "overdue" ? "text-red-600" : ""
                      }`}>
                        <Calendar className="w-4 h-4 mr-2" />
                        {invoice.dueDate}
                      </div>
                    </TableCell>
                    <TableCell>
                      {invoice.paidDate ? (
                        <div className="text-green-600">
                          <div className="text-sm">Paid {invoice.paidDate}</div>
                          <div className="text-xs">{invoice.paymentMethod}</div>
                        </div>
                      ) : (
                        <span className="text-muted-foreground text-sm">Not paid</span>
                      )}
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
                            View Invoice
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit Invoice
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Copy className="w-4 h-4 mr-2" />
                            Duplicate
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Download className="w-4 h-4 mr-2" />
                            Download PDF
                          </DropdownMenuItem>
                          {invoice.status === "draft" && (
                            <DropdownMenuItem>
                              <Send className="w-4 h-4 mr-2" />
                              Send Invoice
                            </DropdownMenuItem>
                          )}
                          {(invoice.status === "sent" || invoice.status === "pending") && (
                            <DropdownMenuItem>
                              <DollarSign className="w-4 h-4 mr-2" />
                              Record Payment
                            </DropdownMenuItem>
                          )}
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
  );
}

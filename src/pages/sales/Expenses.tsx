import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { 
  Receipt, Plus, Search, DollarSign, BarChart3, Upload,
  Eye, Edit, Download, CheckCircle, AlertCircle, Clock,
  FileImage, CreditCard, Calendar, Tag
} from "lucide-react";

const mockExpenses = [
  {
    id: "EXP-001",
    description: "Office Supplies - Printer Paper & Ink",
    amount: 125.50,
    category: "Office Supplies",
    date: "2024-01-22",
    paymentMethod: "Credit Card",
    vendor: "Office Depot",
    status: "approved",
    receipt: "receipt_001.pdf",
    taxDeductible: true,
    submittedBy: "Sarah Johnson",
    approvedBy: "Manager",
    notes: "Monthly office supply restock"
  },
  {
    id: "EXP-002",
    description: "Client Lunch Meeting",
    amount: 89.75,
    category: "Meals & Entertainment",
    date: "2024-01-21",
    paymentMethod: "Personal Card",
    vendor: "Restaurant ABC",
    status: "pending",
    receipt: "receipt_002.jpg",
    taxDeductible: true,
    submittedBy: "Alex Rodriguez",
    approvedBy: null,
    notes: "Business development meeting with potential client"
  },
  {
    id: "EXP-003",
    description: "Software License - Adobe Creative Suite",
    amount: 599.99,
    category: "Software",
    date: "2024-01-20",
    paymentMethod: "Bank Transfer",
    vendor: "Adobe Inc.",
    status: "approved",
    receipt: "invoice_adobe.pdf",
    taxDeductible: true,
    submittedBy: "Emily Chen",
    approvedBy: "Manager",
    notes: "Annual software license renewal"
  },
  {
    id: "EXP-004",
    description: "Travel Expenses - Client Site Visit",
    amount: 450.25,
    category: "Travel",
    date: "2024-01-19",
    paymentMethod: "Credit Card",
    vendor: "Various",
    status: "rejected",
    receipt: "travel_receipts.zip",
    taxDeductible: true,
    submittedBy: "David Wilson",
    approvedBy: "Manager",
    notes: "Missing required documentation"
  },
  {
    id: "EXP-005",
    description: "Marketing Materials - Business Cards",
    amount: 75.00,
    category: "Marketing",
    date: "2024-01-18",
    paymentMethod: "Credit Card",
    vendor: "Print Shop",
    status: "approved",
    receipt: "receipt_005.pdf",
    taxDeductible: true,
    submittedBy: "Lisa Park",
    approvedBy: "Manager",
    notes: "New employee business cards"
  }
];

const expenseCategories = [
  { name: "Office Supplies", budget: 2000, spent: 1250, percentage: 62.5, color: "bg-blue-100 text-blue-800" },
  { name: "Software", budget: 5000, spent: 3200, percentage: 64, color: "bg-purple-100 text-purple-800" },
  { name: "Travel", budget: 8000, spent: 4500, percentage: 56.25, color: "bg-green-100 text-green-800" },
  { name: "Meals & Entertainment", budget: 1500, spent: 890, percentage: 59.3, color: "bg-orange-100 text-orange-800" },
  { name: "Marketing", budget: 3000, spent: 1800, percentage: 60, color: "bg-red-100 text-red-800" },
  { name: "Equipment", budget: 10000, spent: 7500, percentage: 75, color: "bg-yellow-100 text-yellow-800" }
];

const expenseReports = [
  {
    id: "RPT-001",
    title: "January 2024 Expense Report",
    period: "Jan 1 - Jan 31, 2024",
    totalExpenses: 2840.49,
    taxDeductible: 2650.49,
    status: "generated",
    createdDate: "2024-01-31",
    categories: 6
  },
  {
    id: "RPT-002",
    title: "Q4 2023 Tax Deduction Report",
    period: "Oct 1 - Dec 31, 2023",
    totalExpenses: 15250.75,
    taxDeductible: 14100.25,
    status: "filed",
    createdDate: "2023-12-31",
    categories: 8
  },
  {
    id: "RPT-003",
    title: "December 2023 Expense Report",
    period: "Dec 1 - Dec 31, 2023",
    totalExpenses: 4820.30,
    taxDeductible: 4320.30,
    status: "approved",
    createdDate: "2023-12-31",
    categories: 7
  }
];

export default function Expenses() {
  const [view, setView] = useState("expenses");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const filteredExpenses = mockExpenses.filter(expense => {
    const matchesSearch = expense.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         expense.vendor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === "all" || expense.category === filterCategory;
    const matchesStatus = filterStatus === "all" || expense.status === filterStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved": return "bg-green-100 text-green-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "rejected": return "bg-red-100 text-red-800";
      case "submitted": return "bg-blue-100 text-blue-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getPaymentMethodIcon = (method: string) => {
    switch (method.toLowerCase()) {
      case "credit card":
      case "personal card":
        return CreditCard;
      default:
        return DollarSign;
    }
  };

  const expenseStats = {
    totalExpenses: mockExpenses.length,
    pendingExpenses: mockExpenses.filter(e => e.status === "pending").length,
    approvedExpenses: mockExpenses.filter(e => e.status === "approved").length,
    totalAmount: mockExpenses.reduce((sum, e) => sum + e.amount, 0),
    taxDeductibleAmount: mockExpenses.filter(e => e.taxDeductible).reduce((sum, e) => sum + e.amount, 0)
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Expenses</h1>
          <p className="text-muted-foreground">Track and manage business expenses</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Upload className="w-4 h-4 mr-2" />
            Upload Receipt
          </Button>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                New Expense
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Record New Expense</DialogTitle>
                <DialogDescription>Add a new business expense with receipt</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Expense Description</label>
                  <Input placeholder="Enter expense description" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Amount</label>
                    <Input type="number" placeholder="Expense amount" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Date</label>
                    <Input type="date" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Category</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {expenseCategories.map(category => (
                          <SelectItem key={category.name} value={category.name}>
                            {category.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Payment Method</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select method" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="credit_card">Credit Card</SelectItem>
                        <SelectItem value="personal_card">Personal Card</SelectItem>
                        <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                        <SelectItem value="cash">Cash</SelectItem>
                        <SelectItem value="check">Check</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Vendor</label>
                  <Input placeholder="Vendor or merchant name" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Receipt Upload</label>
                  <Input type="file" accept="image/*,.pdf" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Notes</label>
                  <Textarea placeholder="Additional notes or business purpose..." />
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="taxDeductible" />
                  <label htmlFor="taxDeductible" className="text-sm font-medium">
                    This expense is tax deductible
                  </label>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>Cancel</Button>
                <Button onClick={() => setIsCreateDialogOpen(false)}>Record Expense</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Expense Stats */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
            <Receipt className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{expenseStats.totalExpenses}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Approval</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{expenseStats.pendingExpenses}</div>
            <p className="text-xs text-muted-foreground">Awaiting review</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Approved</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{expenseStats.approvedExpenses}</div>
            <p className="text-xs text-muted-foreground">Ready for payment</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Amount</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${expenseStats.totalAmount.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tax Deductible</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${expenseStats.taxDeductibleAmount.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Deductible amount</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search expenses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {expenseCategories.map(category => (
                  <SelectItem key={category.name} value={category.name}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Main Content Tabs */}
      <Tabs value={view} onValueChange={setView}>
        <TabsList>
          <TabsTrigger value="expenses">Expenses</TabsTrigger>
          <TabsTrigger value="categories">Categories & Budgets</TabsTrigger>
          <TabsTrigger value="reports">Tax Reports</TabsTrigger>
          <TabsTrigger value="approval">Approval Workflow</TabsTrigger>
        </TabsList>

        <TabsContent value="expenses" className="space-y-4">
          <div className="grid gap-6">
            {filteredExpenses.map(expense => (
              <Card key={expense.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Receipt className="w-5 h-5" />
                        {expense.description}
                      </CardTitle>
                      <CardDescription>{expense.vendor} • {expense.date}</CardDescription>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Badge className={getStatusColor(expense.status)}>
                        {expense.status}
                      </Badge>
                      {expense.taxDeductible && (
                        <Badge variant="outline" className="bg-green-50 text-green-700">
                          Tax Deductible
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Amount:</span>
                      <p className="font-medium text-lg">${expense.amount.toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Category:</span>
                      <p className="font-medium">{expense.category}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Payment Method:</span>
                      <p className="font-medium flex items-center gap-1">
                        {React.createElement(getPaymentMethodIcon(expense.paymentMethod), { className: "w-4 h-4" })}
                        {expense.paymentMethod}
                      </p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Submitted By:</span>
                      <p className="font-medium">{expense.submittedBy}</p>
                    </div>
                  </div>

                  {expense.notes && (
                    <div className="p-3 bg-muted rounded-lg">
                      <p className="text-sm">{expense.notes}</p>
                    </div>
                  )}

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4 mr-2" />
                      View
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                    <Button variant="outline" size="sm">
                      <FileImage className="w-4 h-4 mr-2" />
                      View Receipt
                    </Button>
                    {expense.status === "pending" && (
                      <>
                        <Button size="sm" variant="outline" className="text-green-600 border-green-600">
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Approve
                        </Button>
                        <Button size="sm" variant="outline" className="text-red-600 border-red-600">
                          <AlertCircle className="w-4 h-4 mr-2" />
                          Reject
                        </Button>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="categories" className="space-y-4">
          <div className="grid gap-6">
            {expenseCategories.map(category => (
              <Card key={category.name}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Tag className="w-5 h-5" />
                        {category.name}
                      </CardTitle>
                      <CardDescription>Budget: ${category.budget.toLocaleString()}</CardDescription>
                    </div>
                    <Badge className={category.color}>
                      {category.percentage.toFixed(1)}% used
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Spent: ${category.spent.toLocaleString()}</span>
                      <span>Remaining: ${(category.budget - category.spent).toLocaleString()}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${Math.min(category.percentage, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">Edit Budget</Button>
                    <Button variant="outline" size="sm">View Expenses</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <div className="grid gap-6">
            {expenseReports.map(report => (
              <Card key={report.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <BarChart3 className="w-5 h-5" />
                        {report.title}
                      </CardTitle>
                      <CardDescription>{report.period}</CardDescription>
                    </div>
                    <Badge className={report.status === "filed" ? "bg-green-100 text-green-800" : 
                                    report.status === "approved" ? "bg-blue-100 text-blue-800" : 
                                    "bg-gray-100 text-gray-800"}>
                      {report.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Total Expenses:</span>
                      <p className="font-medium">${report.totalExpenses.toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Tax Deductible:</span>
                      <p className="font-medium text-green-600">${report.taxDeductible.toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Categories:</span>
                      <p className="font-medium">{report.categories}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Generated:</span>
                      <p className="font-medium">{report.createdDate}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4 mr-2" />
                      View Report
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Download PDF
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="approval" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Expense Approval Workflow</CardTitle>
              <CardDescription>Manage approval settings and workflow rules</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-3">
                    <h4 className="font-medium">Approval Rules</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Auto-approve under:</span>
                        <span className="font-medium">$50</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Manager approval:</span>
                        <span className="font-medium">$50 - $500</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Director approval:</span>
                        <span className="font-medium">$500+</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <h4 className="font-medium">Required Documentation</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Receipt required:</span>
                        <span className="font-medium">$25+</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Business justification:</span>
                        <span className="font-medium">All expenses</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Manager pre-approval:</span>
                        <span className="font-medium">$200+</span>
                      </div>
                    </div>
                  </div>
                </div>
                <Button variant="outline">Configure Approval Settings</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
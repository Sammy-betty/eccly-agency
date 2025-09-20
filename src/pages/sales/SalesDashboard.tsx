import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { DollarSign, TrendingUp, TrendingDown, Receipt, CreditCard, FileText, Package, RefreshCw, ArrowUp, ArrowDown, Calendar, AlertCircle } from "lucide-react";

const financialKPIs = [
  { label: "Total Revenue", value: "$1,247,500", change: "+12.5%", trend: "up", icon: DollarSign },
  { label: "Monthly Recurring Revenue", value: "$98,750", change: "+8.3%", trend: "up", icon: RefreshCw },
  { label: "Outstanding Invoices", value: "$45,200", change: "-5.2%", trend: "down", icon: Receipt },
  { label: "This Month's Sales", value: "$187,300", change: "+18.7%", trend: "up", icon: TrendingUp },
  { label: "Expenses", value: "$23,450", change: "+2.1%", trend: "up", icon: TrendingDown },
  { label: "Net Profit", value: "$163,850", change: "+22.4%", trend: "up", icon: DollarSign },
];

const recentInvoices = [
  {
    id: "INV-2024-001",
    client: "TechCorp Inc.",
    amount: 15000,
    status: "paid",
    dueDate: "2024-01-15",
    paidDate: "2024-01-12",
  },
  {
    id: "INV-2024-002", 
    client: "StartupXYZ",
    amount: 8500,
    status: "overdue",
    dueDate: "2024-01-10",
    paidDate: null,
  },
  {
    id: "INV-2024-003",
    client: "RetailCorp",
    amount: 12300,
    status: "pending",
    dueDate: "2024-02-01",
    paidDate: null,
  },
  {
    id: "INV-2024-004",
    client: "Design Studio",
    amount: 5500,
    status: "draft",
    dueDate: "2024-02-15",
    paidDate: null,
  },
];

const topExpenses = [
  { category: "Software Licenses", amount: 4500, percentage: 19.2 },
  { category: "Office Rent", amount: 3800, percentage: 16.2 },
  { category: "Marketing", amount: 3200, percentage: 13.6 },
  { category: "Utilities", amount: 1200, percentage: 5.1 },
  { category: "Professional Services", amount: 2800, percentage: 11.9 },
];

const monthlyRevenue = [
  { month: "Sep", revenue: 85000, expenses: 18000 },
  { month: "Oct", revenue: 92000, expenses: 19500 },
  { month: "Nov", revenue: 88000, expenses: 21000 },
  { month: "Dec", revenue: 95000, expenses: 22000 },
  { month: "Jan", revenue: 98750, expenses: 23450 },
];

export default function SalesDashboard() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid": return "bg-green-100 text-green-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "overdue": return "bg-red-100 text-red-800";
      case "draft": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const totalOutstanding = recentInvoices
    .filter(inv => inv.status === "pending" || inv.status === "overdue")
    .reduce((sum, inv) => sum + inv.amount, 0);

  const overdueCount = recentInvoices.filter(inv => inv.status === "overdue").length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Sales & Finance Dashboard</h1>
          <p className="text-muted-foreground">Track revenue, manage invoices, and monitor financial health</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <FileText className="w-4 h-4 mr-2" />
            New Invoice
          </Button>
          <Button>
            <Receipt className="w-4 h-4 mr-2" />
            New Estimate
          </Button>
        </div>
      </div>

      {/* Financial KPIs */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {financialKPIs.map((kpi, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{kpi.label}</CardTitle>
              <kpi.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpi.value}</div>
              <div className={`text-xs flex items-center ${
                kpi.trend === "up" ? "text-green-600" : "text-red-600"
              }`}>
                {kpi.trend === "up" ? (
                  <ArrowUp className="w-3 h-3 mr-1" />
                ) : (
                  <ArrowDown className="w-3 h-3 mr-1" />
                )}
                {kpi.change} from last month
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Outstanding Invoices Alert */}
      {overdueCount > 0 && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="flex items-center gap-3 pt-6">
            <AlertCircle className="h-5 w-5 text-red-600" />
            <div>
              <p className="font-medium text-red-900">
                {overdueCount} overdue invoice{overdueCount > 1 ? 's' : ''} requiring attention
              </p>
              <p className="text-sm text-red-700">
                Total overdue: ${recentInvoices.filter(inv => inv.status === "overdue").reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()}
              </p>
            </div>
            <Button size="sm" className="ml-auto">
              Review Overdue
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Invoices */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Invoices</CardTitle>
            <CardDescription>Latest billing activity and payment status</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentInvoices.map((invoice) => (
              <div key={invoice.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-sm">{invoice.id}</p>
                    <Badge className={getStatusColor(invoice.status)}>
                      {invoice.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{invoice.client}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      Due: {invoice.dueDate}
                    </span>
                    {invoice.paidDate && (
                      <span className="text-green-600">Paid: {invoice.paidDate}</span>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium">${invoice.amount.toLocaleString()}</div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Expense Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Expenses</CardTitle>
            <CardDescription>Top spending categories this month</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {topExpenses.map((expense, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{expense.category}</span>
                  <div className="flex items-center gap-2">
                    <span>${expense.amount.toLocaleString()}</span>
                    <span className="text-muted-foreground">({expense.percentage}%)</span>
                  </div>
                </div>
                <Progress value={expense.percentage} className="h-2" />
              </div>
            ))}
            <div className="pt-2 border-t">
              <div className="flex items-center justify-between font-medium">
                <span>Total Monthly Expenses</span>
                <span>${topExpenses.reduce((sum, exp) => sum + exp.amount, 0).toLocaleString()}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Revenue vs Expenses Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Revenue vs Expenses Trend</CardTitle>
          <CardDescription>Monthly comparison of income and expenditure</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            {monthlyRevenue.map((month, index) => (
              <div key={index} className="grid grid-cols-4 gap-4 items-center">
                <div className="font-medium">{month.month}</div>
                <div className="space-y-1">
                  <div className="text-sm text-muted-foreground">Revenue</div>
                  <div className="font-medium text-green-600">${month.revenue.toLocaleString()}</div>
                </div>
                <div className="space-y-1">
                  <div className="text-sm text-muted-foreground">Expenses</div>
                  <div className="font-medium text-red-600">${month.expenses.toLocaleString()}</div>
                </div>
                <div className="space-y-1">
                  <div className="text-sm text-muted-foreground">Profit</div>
                  <div className="font-medium">${(month.revenue - month.expenses).toLocaleString()}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
              <Receipt className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-medium">Manage Invoices</h3>
              <p className="text-sm text-muted-foreground">Create and track invoices</p>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-medium">Payment Processing</h3>
              <p className="text-sm text-muted-foreground">Handle payments and refunds</p>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
              <Package className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-medium">Product Catalog</h3>
              <p className="text-sm text-muted-foreground">Manage items and services</p>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h3 className="font-medium">Financial Reports</h3>
              <p className="text-sm text-muted-foreground">Analytics and insights</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

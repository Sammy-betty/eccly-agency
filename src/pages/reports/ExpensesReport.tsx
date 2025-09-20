import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { DollarSign, TrendingUp, TrendingDown, FileText, Users, Package, AlertTriangle } from "lucide-react";
import { format, parseISO } from 'date-fns';
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import ReportFilters from "@/components/reports/ReportFilters";

interface ExpenseSummary {
  totalExpenses: number;
  averageExpense: number;
  topCategories: Array<{ name: string; amount: number; count: number }>;
  topVendors: Array<{ name: string; amount: number; count: number }>;
  monthlyTrend: Array<{ month: string; amount: number }>;
}

interface Expense {
  id: string;
  category: string;
  vendor: string;
  amount: number;
  incurred_at: string;
  account?: { name: string };
  description?: string;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

export default function ExpensesReport() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [usingMockData, setUsingMockData] = useState(false);
  const [summary, setSummary] = useState<ExpenseSummary>({
    totalExpenses: 0,
    averageExpense: 0,
    topCategories: [],
    topVendors: [],
    monthlyTrend: []
  });
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [accounts, setAccounts] = useState<Array<{ id: string; name: string }>>([]);
  const [owners, setOwners] = useState<Array<{ id: string; name: string }>>([]);
  const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null);
  const [dateRange, setDateRange] = useState<{ from: Date; to: Date }>({
    from: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    to: new Date()
  });
  const [selectedAccount, setSelectedAccount] = useState<string>('');
  const [selectedOwner, setSelectedOwner] = useState<string>('');
  const [selectedCurrency, setSelectedCurrency] = useState<string>('CAD');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setUsingMockData(false);
    
    try {
      console.log('🔄 Attempting to load real data...');
      
      // Try to load real data first
      const success = await loadRealData();
      
      if (!success) {
        console.log('⚠️ Real data failed, switching to mock data...');
        setUsingMockData(true);
        loadMockData();
        toast.info('Using demo data - database connection unavailable');
      } else {
        console.log('✅ Real data loaded successfully');
      }
    } catch (error) {
      console.error('❌ Error in loadData:', error);
      setUsingMockData(true);
      loadMockData();
      toast.info('Using demo data - database connection unavailable');
    } finally {
      setLoading(false);
    }
  };

  const loadRealData = async (): Promise<boolean> => {
    try {
      // Fetch accounts
      const { data: accountsData, error: accountsError } = await supabase
        .from('accounts')
        .select('id, name')
        .order('name');

      if (accountsError) {
        console.error('❌ Accounts error:', accountsError);
        return false;
      }
      setAccounts(accountsData || []);

      // Fetch users for owners
      const { data: usersData, error: usersError } = await supabase
        .from('user_profiles')
        .select('id, full_name')
        .order('full_name');

      if (usersError) {
        console.error('❌ Users error:', usersError);
        return false;
      }
      setOwners(usersData || []);

      // Fetch expenses data
      const expensesSuccess = await fetchExpensesData();
      return expensesSuccess;
    } catch (error) {
      console.error('❌ Error loading real data:', error);
      return false;
    }
  };

  const loadMockData = () => {
    console.log('🎭 Loading mock data...');
    
    // Generate mock accounts and owners
    const mockAccounts = [
      { id: '1', name: 'Acme Corporation' },
      { id: '2', name: 'Tech Solutions Inc' },
      { id: '3', name: 'Global Industries' },
      { id: '4', name: 'Startup Ventures' },
      { id: '5', name: 'Enterprise Solutions' }
    ];
    
    const mockOwners = [
      { id: '1', full_name: 'John Smith' },
      { id: '2', full_name: 'Sarah Johnson' },
      { id: '3', full_name: 'Mike Wilson' },
      { id: '4', full_name: 'Lisa Brown' },
      { id: '5', full_name: 'David Lee' }
    ];
    
    setAccounts(mockAccounts);
    setOwners(mockOwners);
    
    // Generate mock expenses
    const mockExpenses: Expense[] = [];
    const categories = ['Office Supplies', 'Software Licenses', 'Travel', 'Marketing', 'Utilities', 'Equipment', 'Training', 'Consulting'];
    const vendors = ['Office Depot', 'Microsoft', 'Expedia', 'Google Ads', 'Hydro One', 'Dell', 'LinkedIn Learning', 'McKinsey'];
    
    for (let i = 0; i < 30; i++) {
      const amount = Math.random() * 2000 + 100;
      const category = categories[Math.floor(Math.random() * categories.length)];
      const vendor = vendors[Math.floor(Math.random() * vendors.length)];
      const incurredDate = new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000);
      
      mockExpenses.push({
        id: `exp-${i + 1}`,
        category,
        vendor,
        amount,
        incurred_at: incurredDate.toISOString(),
        account: { name: mockAccounts[Math.floor(Math.random() * mockAccounts.length)].name },
        description: `${category} expense from ${vendor}`
      });
    }

    setExpenses(mockExpenses);

    // Calculate summary
    const totalExpenses = mockExpenses.reduce((sum, exp) => sum + exp.amount, 0);
    const averageExpense = totalExpenses / mockExpenses.length;

    // Calculate top categories
    const categoryTotals: { [key: string]: { amount: number; count: number } } = {};
    mockExpenses.forEach(expense => {
      if (!categoryTotals[expense.category]) {
        categoryTotals[expense.category] = { amount: 0, count: 0 };
      }
      categoryTotals[expense.category].amount += expense.amount;
      categoryTotals[expense.category].count += 1;
    });

    const topCategories = Object.entries(categoryTotals)
      .map(([name, data]) => ({ name, amount: data.amount, count: data.count }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 6);

    // Calculate top vendors
    const vendorTotals: { [key: string]: { amount: number; count: number } } = {};
    mockExpenses.forEach(expense => {
      if (!vendorTotals[expense.vendor]) {
        vendorTotals[expense.vendor] = { amount: 0, count: 0 };
      }
      vendorTotals[expense.vendor].amount += expense.amount;
      vendorTotals[expense.vendor].count += 1;
    });

    const topVendors = Object.entries(vendorTotals)
      .map(([name, data]) => ({ name, amount: data.amount, count: data.count }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 6);

    // Generate monthly trend
    const monthlyTrend = generateMonthlyTrend(mockExpenses);

    setSummary({
      totalExpenses,
      averageExpense,
      topCategories,
      topVendors,
      monthlyTrend
    });
    
    console.log('✅ Mock data loaded successfully');
  };

  const fetchExpensesData = async (): Promise<boolean> => {
    try {
      // Build query with filters
      let query = supabase
        .from('expenses')
        .select(`
          id,
          category,
          vendor,
          amount,
          incurred_at,
          description,
          account:accounts(name)
        `)
        .gte('incurred_at', dateRange.from.toISOString())
        .lte('incurred_at', dateRange.to.toISOString());

      if (selectedAccount) {
        query = query.eq('account_id', selectedAccount);
      }

      const { data: expensesData, error: expensesError } = await query;

      if (expensesError) {
        console.error('❌ Expenses error:', expensesError);
        return false;
      }

      setExpenses(expensesData || []);

      // Calculate summary
      const totalExpenses = (expensesData || []).reduce((sum, exp) => sum + exp.amount, 0);
      const averageExpense = totalExpenses / (expensesData?.length || 1);

      // Calculate top categories
      const categoryTotals: { [key: string]: { amount: number; count: number } } = {};
      (expensesData || []).forEach(expense => {
        if (!categoryTotals[expense.category]) {
          categoryTotals[expense.category] = { amount: 0, count: 0 };
        }
        categoryTotals[expense.category].amount += expense.amount;
        categoryTotals[expense.category].count += 1;
      });

      const topCategories = Object.entries(categoryTotals)
        .map(([name, data]) => ({ name, amount: data.amount, count: data.count }))
        .sort((a, b) => b.amount - a.amount)
        .slice(0, 6);

      // Calculate top vendors
      const vendorTotals: { [key: string]: { amount: number; count: number } } = {};
      (expensesData || []).forEach(expense => {
        if (!vendorTotals[expense.vendor]) {
          vendorTotals[expense.vendor] = { amount: 0, count: 0 };
        }
        vendorTotals[expense.vendor].amount += expense.amount;
        vendorTotals[expense.vendor].count += 1;
      });

      const topVendors = Object.entries(vendorTotals)
        .map(([name, data]) => ({ name, amount: data.amount, count: data.count }))
        .sort((a, b) => b.amount - a.amount)
        .slice(0, 6);

      // Generate monthly trend
      const monthlyTrend = generateMonthlyTrend(expensesData || []);

      setSummary({
        totalExpenses,
        averageExpense,
        topCategories,
        topVendors,
        monthlyTrend
      });
      
      return true;
    } catch (error) {
      console.error('❌ Error fetching expenses data:', error);
      return false;
    }
  };

  const generateMonthlyTrend = (expenses: Expense[]) => {
    const monthlyMap: { [key: string]: number } = {};
    
    expenses.forEach(expense => {
      const month = format(parseISO(expense.incurred_at), 'yyyy-MM');
      if (!monthlyMap[month]) {
        monthlyMap[month] = 0;
      }
      monthlyMap[month] += expense.amount;
    });

    return Object.entries(monthlyMap)
      .map(([month, amount]) => ({
        month: format(parseISO(`${month}-01`), 'MMM yyyy'),
        amount
      }))
      .sort((a, b) => parseISO(`${a.month} 01`) - parseISO(`${b.month} 01`));
  };

  const handleApplyFilters = () => {
    loadData();
  };

  const handleResetFilters = () => {
    setDateRange({
      from: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
      to: new Date()
    });
    setSelectedAccount('');
    setSelectedOwner('');
    setSelectedCurrency('CAD');
    loadData();
  };

  const handleExportCSV = () => {
    const csvContent = [
      ['Expense ID', 'Date', 'Category', 'Vendor', 'Amount', 'Account', 'Description'],
      ...expenses.map(expense => [
        expense.id,
        format(parseISO(expense.incurred_at), 'yyyy-MM-dd'),
        expense.category,
        expense.vendor,
        expense.amount.toFixed(2),
        expense.account?.name || 'Unknown',
        expense.description || ''
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `expenses-report-${format(dateRange.from, 'yyyy-MM-dd')}-${format(dateRange.to, 'yyyy-MM-dd')}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success('Expenses report exported successfully');
  };

  const handleExportPDF = () => {
    toast.info('PDF export functionality would be implemented here');
  };

  const handleSchedule = () => {
    toast.info('Schedule report functionality would be implemented here');
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: selectedCurrency
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Expenses Report</h1>
        <p className="text-muted-foreground">
          Track expenses, categories, and vendor spending
        </p>
        {usingMockData && (
          <div className="mt-2 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-yellow-800">
                  <strong>Demo Mode:</strong> Showing sample data. Connect to database for real data.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      <ReportFilters
        dateRange={dateRange}
        onDateRangeChange={(range) => setDateRange(range || { from: new Date(), to: new Date() })}
        selectedAccount={selectedAccount}
        onAccountChange={setSelectedAccount}
        selectedOwner={selectedOwner}
        onOwnerChange={setSelectedOwner}
        selectedCurrency={selectedCurrency}
        onCurrencyChange={setSelectedCurrency}
        accounts={accounts}
        owners={owners}
        onApply={handleApplyFilters}
        onReset={handleResetFilters}
        onExportCSV={handleExportCSV}
        onExportPDF={handleExportPDF}
        onSchedule={handleSchedule}
        loading={loading}
      />

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(summary.totalExpenses)}</div>
            <p className="text-xs text-muted-foreground">
              {expenses.length} expenses
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average per Month</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(summary.averageExpense)}</div>
            <p className="text-xs text-muted-foreground">
              Monthly average
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Highest Category</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(summary.topCategories[0]?.amount || 0)}</div>
            <p className="text-xs text-muted-foreground">
              {summary.topCategories[0]?.name || 'N/A'}
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Highest Vendor</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(summary.topVendors[0]?.amount || 0)}</div>
            <p className="text-xs text-muted-foreground">
              {summary.topVendors[0]?.name || 'N/A'}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Expenses by Month</CardTitle>
            <CardDescription>Monthly expense trends</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={summary.monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [formatCurrency(value as number), 'Amount']} />
                <Line type="monotone" dataKey="amount" stroke="#0088FE" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Expenses by Category</CardTitle>
            <CardDescription>Distribution by expense category</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={summary.topCategories.slice(0, 8)}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percentage }) => `${name} ${percentage.toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="amount"
                >
                  {summary.topCategories.slice(0, 8).map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [formatCurrency(value as number), 'Amount']} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Top Vendors */}
      <Card>
        <CardHeader>
          <CardTitle>Top Vendors</CardTitle>
          <CardDescription>Highest spending vendors</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {summary.topVendors.map((vendor, index) => (
              <div key={vendor.name} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <Badge variant="secondary">{index + 1}</Badge>
                  <div>
                    <p className="font-medium">{vendor.name}</p>
                    <p className="text-sm text-muted-foreground">{vendor.count} transactions</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">{formatCurrency(vendor.amount)}</p>
                  <p className="text-sm text-muted-foreground">
                    {((vendor.amount / summary.totalExpenses) * 100).toFixed(1)}% of total
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Expenses Table */}
      <Card>
        <CardHeader>
          <CardTitle>Expense Ledger</CardTitle>
          <CardDescription>Detailed expense records</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Vendor</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Account</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {expenses.slice(0, 20).map((expense) => (
                  <TableRow 
                    key={expense.id}
                    className="cursor-pointer hover:bg-muted/50"
                    onClick={() => setSelectedExpense(expense)}
                  >
                    <TableCell className="font-medium">
                      {format(parseISO(expense.incurred_at), 'MMM dd, yyyy')}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{expense.category}</Badge>
                    </TableCell>
                    <TableCell>{expense.vendor}</TableCell>
                    <TableCell>{formatCurrency(expense.amount)}</TableCell>
                    <TableCell>{expense.account?.name || 'General'}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {expenses.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              No expenses found for the selected criteria
            </div>
          )}
        </CardContent>
      </Card>

      {/* Expense Detail Dialog */}
      <Dialog open={!!selectedExpense} onOpenChange={() => setSelectedExpense(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Expense Details</DialogTitle>
            <DialogDescription>
              Detailed information for expense {selectedExpense?.id}
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="max-h-96">
            {selectedExpense && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Expense ID</label>
                    <p className="text-sm text-muted-foreground">{selectedExpense.id}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Category</label>
                    <Badge variant="outline">{selectedExpense.category}</Badge>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Date</label>
                    <p className="text-sm text-muted-foreground">
                      {format(parseISO(selectedExpense.incurred_at), 'PPP')}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Vendor</label>
                    <p className="text-sm text-muted-foreground">{selectedExpense.vendor}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Amount</label>
                    <p className="text-sm text-muted-foreground">
                      {formatCurrency(selectedExpense.amount)}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Account</label>
                    <p className="text-sm text-muted-foreground">
                      {selectedExpense.account?.name || 'General'}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </div>
  );
}

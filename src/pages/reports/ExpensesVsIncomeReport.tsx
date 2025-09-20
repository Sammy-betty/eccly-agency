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

interface PnLSummary {
  totalIncome: number;
  totalExpenses: number;
  netProfit: number;
  profitMargin: number;
  monthlyData: Array<{ month: string; income: number; expenses: number; profit: number }>;
  topIncomeSources: Array<{ name: string; amount: number; percentage: number }>;
  topExpenseCategories: Array<{ name: string; amount: number; percentage: number }>;
}

interface MonthlyPnL {
  month: string;
  income: number;
  expenses: number;
  profit: number;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

export default function ExpensesVsIncomeReport() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [usingMockData, setUsingMockData] = useState(false);
  const [summary, setSummary] = useState<PnLSummary>({
    totalIncome: 0,
    totalExpenses: 0,
    netProfit: 0,
    profitMargin: 0,
    monthlyData: [],
    topIncomeSources: [],
    topExpenseCategories: []
  });
  const [monthlyData, setMonthlyData] = useState<MonthlyPnL[]>([]);
  const [accounts, setAccounts] = useState<Array<{ id: string; name: string }>>([]);
  const [owners, setOwners] = useState<Array<{ id: string; name: string }>>([]);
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

      // Fetch P&L data
      const pnlSuccess = await fetchPnLData();
      return pnlSuccess;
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
    
    // Generate mock monthly P&L data
    const mockMonthlyData: MonthlyPnL[] = [];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    for (let i = 0; i < 12; i++) {
      const income = Math.random() * 50000 + 30000;
      const expenses = Math.random() * 40000 + 20000;
      const profit = income - expenses;
      
      mockMonthlyData.push({
        month: months[i],
        income,
        expenses,
        profit
      });
    }

    setMonthlyData(mockMonthlyData);

    // Calculate summary
    const totalIncome = mockMonthlyData.reduce((sum, month) => sum + month.income, 0);
    const totalExpenses = mockMonthlyData.reduce((sum, month) => sum + month.expenses, 0);
    const netProfit = totalIncome - totalExpenses;
    const profitMargin = totalIncome > 0 ? (netProfit / totalIncome) * 100 : 0;

    // Generate mock top income sources
    const mockIncomeSources = [
      { name: 'Software Licenses', amount: 180000, percentage: 35 },
      { name: 'Consulting Services', amount: 120000, percentage: 23 },
      { name: 'Support Contracts', amount: 90000, percentage: 17 },
      { name: 'Training Programs', amount: 60000, percentage: 12 },
      { name: 'Custom Development', amount: 45000, percentage: 9 },
      { name: 'Other Services', amount: 25000, percentage: 4 }
    ];

    // Generate mock top expense categories
    const mockExpenseCategories = [
      { name: 'Personnel Costs', amount: 150000, percentage: 38 },
      { name: 'Software & Tools', amount: 80000, percentage: 20 },
      { name: 'Office & Utilities', amount: 60000, percentage: 15 },
      { name: 'Marketing & Sales', amount: 50000, percentage: 13 },
      { name: 'Travel & Entertainment', amount: 30000, percentage: 8 },
      { name: 'Other Expenses', amount: 25000, percentage: 6 }
    ];

    setSummary({
      totalIncome,
      totalExpenses,
      netProfit,
      profitMargin,
      monthlyData: mockMonthlyData,
      topIncomeSources: mockIncomeSources,
      topExpenseCategories: mockExpenseCategories
    });
    
    console.log('✅ Mock data loaded successfully');
  };

  const fetchPnLData = async (): Promise<boolean> => {
    try {
      // Fetch invoices (income)
      const { data: invoicesData, error: invoicesError } = await supabase
        .from('invoices')
        .select(`
          id,
          issued_at,
          status,
          invoice_line_items(quantity, unit_price),
          payments(amount)
        `)
        .gte('issued_at', dateRange.from.toISOString())
        .lte('issued_at', dateRange.to.toISOString());

      if (invoicesError) {
        console.error('❌ Invoices error:', invoicesError);
        return false;
      }

      // Fetch expenses
      const { data: expensesData, error: expensesError } = await supabase
        .from('expenses')
        .select('id, amount, incurred_at, category')
        .gte('incurred_at', dateRange.from.toISOString())
        .lte('incurred_at', dateRange.to.toISOString());

      if (expensesError) {
        console.error('❌ Expenses error:', expensesError);
        return false;
      }

      // Process income data
      const incomeByMonth: { [key: string]: number } = {};
      const incomeSources: { [key: string]: number } = {};
      
      (invoicesData || []).forEach(invoice => {
        const month = format(parseISO(invoice.issued_at), 'yyyy-MM');
        const totalAmount = invoice.invoice_line_items?.reduce((sum, item) => 
          sum + (item.quantity * item.unit_price), 0) || 0;
        
        if (!incomeByMonth[month]) {
          incomeByMonth[month] = 0;
        }
        incomeByMonth[month] += totalAmount;
        
        // Track income sources (simplified)
        const source = 'Software & Services';
        if (!incomeSources[source]) {
          incomeSources[source] = 0;
        }
        incomeSources[source] += totalAmount;
      });

      // Process expenses data
      const expensesByMonth: { [key: string]: number } = {};
      const expenseCategories: { [key: string]: number } = {};
      
      (expensesData || []).forEach(expense => {
        const month = format(parseISO(expense.incurred_at), 'yyyy-MM');
        
        if (!expensesByMonth[month]) {
          expensesByMonth[month] = 0;
        }
        expensesByMonth[month] += expense.amount;
        
        if (!expenseCategories[expense.category]) {
          expenseCategories[expense.category] = 0;
        }
        expenseCategories[expense.category] += expense.amount;
      });

      // Generate monthly P&L data
      const allMonths = new Set([...Object.keys(incomeByMonth), ...Object.keys(expensesByMonth)]);
      const monthlyPnL: MonthlyPnL[] = Array.from(allMonths)
        .sort()
        .map(month => ({
          month: format(parseISO(`${month}-01`), 'MMM yyyy'),
          income: incomeByMonth[month] || 0,
          expenses: expensesByMonth[month] || 0,
          profit: (incomeByMonth[month] || 0) - (expensesByMonth[month] || 0)
        }));

      setMonthlyData(monthlyPnL);

      // Calculate summary
      const totalIncome = Object.values(incomeByMonth).reduce((sum, amount) => sum + amount, 0);
      const totalExpenses = Object.values(expensesByMonth).reduce((sum, amount) => sum + amount, 0);
      const netProfit = totalIncome - totalExpenses;
      const profitMargin = totalIncome > 0 ? (netProfit / totalIncome) * 100 : 0;

      // Process top income sources
      const topIncomeSources = Object.entries(incomeSources)
        .map(([name, amount]) => ({
          name,
          amount,
          percentage: totalIncome > 0 ? (amount / totalIncome) * 100 : 0
        }))
        .sort((a, b) => b.amount - a.amount)
        .slice(0, 6);

      // Process top expense categories
      const topExpenseCategories = Object.entries(expenseCategories)
        .map(([name, amount]) => ({
          name,
          amount,
          percentage: totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0
        }))
        .sort((a, b) => b.amount - a.amount)
        .slice(0, 6);

      setSummary({
        totalIncome,
        totalExpenses,
        netProfit,
        profitMargin,
        monthlyData: monthlyPnL,
        topIncomeSources,
        topExpenseCategories
      });
      
      return true;
    } catch (error) {
      console.error('❌ Error fetching P&L data:', error);
      return false;
    }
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
      ['Month', 'Income', 'Expenses', 'Profit', 'Profit Margin %'],
      ...monthlyData.map(month => [
        month.month,
        month.income.toFixed(2),
        month.expenses.toFixed(2),
        month.profit.toFixed(2),
        ((month.profit / month.income) * 100).toFixed(2)
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pnl-report-${format(dateRange.from, 'yyyy-MM-dd')}-${format(dateRange.to, 'yyyy-MM-dd')}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success('P&L report exported successfully');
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
        <h1 className="text-3xl font-bold tracking-tight">Expenses vs Income</h1>
        <p className="text-muted-foreground">
          Profit & Loss analysis and financial overview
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
            <CardTitle className="text-sm font-medium">YTD Income</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(summary.totalIncome)}</div>
            <p className="text-xs text-muted-foreground">
              Year to date
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">YTD Expenses</CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(summary.totalExpenses)}</div>
            <p className="text-xs text-muted-foreground">
              Year to date
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">YTD Net</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${summary.netProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {formatCurrency(summary.netProfit)}
            </div>
            <p className="text-xs text-muted-foreground">
              {summary.netProfit >= 0 ? 'Profit' : 'Loss'}
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Runway</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.profitMargin.toFixed(1)} months</div>
            <p className="text-xs text-muted-foreground">
              At current burn rate
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Income vs Expenses</CardTitle>
            <CardDescription>Monthly comparison</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={summary.monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [formatCurrency(value as number), 'Amount']} />
                <Bar dataKey="income" fill="#00C49F" name="Income" />
                <Bar dataKey="expenses" fill="#FF8042" name="Expenses" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Net Trend</CardTitle>
            <CardDescription>Monthly net profit/loss</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={summary.monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [formatCurrency(value as number), 'Net']} />
                <Line 
                  type="monotone" 
                  dataKey="profit" 
                  stroke="#8884D8" 
                  strokeWidth={2}
                  dot={{ fill: '#8884D8', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Breakdown</CardTitle>
          <CardDescription>Detailed P&L by month</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {summary.monthlyData.map((data) => (
              <div key={data.month} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div>
                    <p className="font-medium">{data.month}</p>
                    <p className="text-sm text-muted-foreground">
                      {data.income > 0 ? `${formatCurrency(data.income)} income` : 'No income'}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">{formatCurrency(data.expenses)}</p>
                  <p className="text-sm text-muted-foreground">expenses</p>
                </div>
                <div className="text-right">
                  <p className={`font-medium ${data.profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {formatCurrency(data.profit)}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {data.profit >= 0 ? 'Profit' : 'Loss'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

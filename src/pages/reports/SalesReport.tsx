import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { DollarSign, TrendingUp, TrendingDown, FileText, Users, Package } from "lucide-react";
import { format, parseISO } from 'date-fns';
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import ReportFilters from "@/components/reports/ReportFilters";

interface SalesSummary {
  totalInvoiced: number;
  totalPaid: number;
  totalOverdue: number;
  arr: number;
  mrr: number;
  topProducts: Array<{ name: string; revenue: number; count: number }>;
  topAccounts: Array<{ name: string; revenue: number; count: number }>;
}

interface MonthlyData {
  month: string;
  invoiced: number;
  paid: number;
  overdue: number;
}

interface Invoice {
  id: string;
  issued_at: string;
  status: string;
  account: { name: string };
  total_amount: number;
  paid_amount: number;
  paid_at?: string;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

export default function SalesReport() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [usingMockData, setUsingMockData] = useState(false);
  const [summary, setSummary] = useState<SalesSummary>({
    totalInvoiced: 0,
    totalPaid: 0,
    totalOverdue: 0,
    arr: 0,
    mrr: 0,
    topProducts: [],
    topAccounts: []
  });
  const [monthlyData, setMonthlyData] = useState<MonthlyData[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [accounts, setAccounts] = useState<Array<{ id: string; name: string }>>([]);
  const [owners, setOwners] = useState<Array<{ id: string; name: string }>>([]);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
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

      // Fetch sales data
      const salesSuccess = await fetchSalesData();
      return salesSuccess;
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
    
    // Generate mock invoices
    const mockInvoices: Invoice[] = [];
    const statuses = ['PAID', 'SENT', 'PARTIAL', 'OVERDUE', 'DRAFT'];
    
    for (let i = 0; i < 25; i++) {
      const totalAmount = Math.random() * 10000 + 1000;
      const paidAmount = Math.random() * totalAmount;
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      const issuedDate = new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000);
      const paidDate = status === 'PAID' ? new Date(issuedDate.getTime() + Math.random() * 30 * 24 * 60 * 60 * 1000) : undefined;
      
      mockInvoices.push({
        id: `inv-${i + 1}`,
        issued_at: issuedDate.toISOString(),
        status,
        account: { name: mockAccounts[Math.floor(Math.random() * mockAccounts.length)].name },
        total_amount: totalAmount,
        paid_amount: paidAmount,
        paid_at: paidDate?.toISOString()
      });
    }

    setInvoices(mockInvoices);

    // Calculate summary
    const totalInvoiced = mockInvoices.reduce((sum, inv) => sum + inv.total_amount, 0);
    const totalPaid = mockInvoices.reduce((sum, inv) => sum + inv.paid_amount, 0);
    const totalOverdue = mockInvoices
      .filter(inv => inv.status === 'OVERDUE')
      .reduce((sum, inv) => sum + (inv.total_amount - inv.paid_amount), 0);

    const arr = totalInvoiced * 12;
    const mrr = totalInvoiced / 12;

    // Calculate top accounts
    const accountRevenue: { [key: string]: { revenue: number; count: number } } = {};
    mockInvoices.forEach(invoice => {
      const accountName = invoice.account?.name || 'Unknown';
      if (!accountRevenue[accountName]) {
        accountRevenue[accountName] = { revenue: 0, count: 0 };
      }
      accountRevenue[accountName].revenue += invoice.total_amount;
      accountRevenue[accountName].count += 1;
    });

    const topAccounts = Object.entries(accountRevenue)
      .map(([name, data]) => ({ name, revenue: data.revenue, count: data.count }))
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);

    // Generate mock top products
    const mockProducts = [
      { name: 'Premium Software License', revenue: 45000, count: 15 },
      { name: 'Consulting Services', revenue: 32000, count: 8 },
      { name: 'Training Package', revenue: 28000, count: 12 },
      { name: 'Support Contract', revenue: 22000, count: 20 },
      { name: 'Custom Development', revenue: 18000, count: 3 }
    ];

    setSummary({
      totalInvoiced,
      totalPaid,
      totalOverdue,
      arr,
      mrr,
      topProducts: mockProducts,
      topAccounts
    });

    // Generate monthly data
    const monthlyData = generateMonthlyData(mockInvoices);
    setMonthlyData(monthlyData);
    
    console.log('✅ Mock data loaded successfully');
  };

  const fetchSalesData = async (): Promise<boolean> => {
    try {
      // Build query with filters
      let query = supabase
        .from('invoices')
        .select(`
          id,
          issued_at,
          status,
          currency,
          account:accounts(name),
          invoice_line_items(
            quantity,
            unit_price,
            product:products(name)
          ),
          payments(amount, paid_at)
        `)
        .gte('issued_at', dateRange.from.toISOString())
        .lte('issued_at', dateRange.to.toISOString());

      if (selectedAccount) {
        query = query.eq('account_id', selectedAccount);
      }

      const { data: invoicesData, error: invoicesError } = await query;

      if (invoicesError) {
        console.error('❌ Invoices error:', invoicesError);
        return false;
      }

      // Process invoices data
      const processedInvoices: Invoice[] = (invoicesData || []).map(invoice => {
        const totalAmount = invoice.invoice_line_items?.reduce((sum, item) => 
          sum + (item.quantity * item.unit_price), 0) || 0;
        
        const paidAmount = invoice.payments?.reduce((sum, payment) => 
          sum + payment.amount, 0) || 0;

        return {
          id: invoice.id,
          issued_at: invoice.issued_at,
          status: invoice.status,
          account: invoice.account,
          total_amount: totalAmount,
          paid_amount: paidAmount,
          paid_at: invoice.payments?.[0]?.paid_at
        };
      });

      setInvoices(processedInvoices);

      // Calculate summary
      const totalInvoiced = processedInvoices.reduce((sum, inv) => sum + inv.total_amount, 0);
      const totalPaid = processedInvoices.reduce((sum, inv) => sum + inv.paid_amount, 0);
      const totalOverdue = processedInvoices
        .filter(inv => inv.status === 'OVERDUE')
        .reduce((sum, inv) => sum + (inv.total_amount - inv.paid_amount), 0);

      const arr = totalInvoiced * 12;
      const mrr = totalInvoiced / 12;

      // Calculate top accounts
      const accountRevenue: { [key: string]: { revenue: number; count: number } } = {};
      processedInvoices.forEach(invoice => {
        const accountName = invoice.account?.name || 'Unknown';
        if (!accountRevenue[accountName]) {
          accountRevenue[accountName] = { revenue: 0, count: 0 };
        }
        accountRevenue[accountName].revenue += invoice.total_amount;
        accountRevenue[accountName].count += 1;
      });

      const topAccounts = Object.entries(accountRevenue)
        .map(([name, data]) => ({ name, revenue: data.revenue, count: data.count }))
        .sort((a, b) => b.revenue - a.revenue)
        .slice(0, 5);

      // Calculate top products
      const productRevenue: { [key: string]: { revenue: number; count: number } } = {};
      (invoicesData || []).forEach(invoice => {
        invoice.invoice_line_items?.forEach(item => {
          const productName = item.product?.name || 'Unknown';
          const revenue = item.quantity * item.unit_price;
          if (!productRevenue[productName]) {
            productRevenue[productName] = { revenue: 0, count: 0 };
          }
          productRevenue[productName].revenue += revenue;
          productRevenue[productName].count += item.quantity;
        });
      });

      const topProducts = Object.entries(productRevenue)
        .map(([name, data]) => ({ name, revenue: data.revenue, count: data.count }))
        .sort((a, b) => b.revenue - a.revenue)
        .slice(0, 5);

      setSummary({
        totalInvoiced,
        totalPaid,
        totalOverdue,
        arr,
        mrr,
        topProducts,
        topAccounts
      });

      // Generate monthly data
      const monthlyData = generateMonthlyData(processedInvoices);
      setMonthlyData(monthlyData);
      
      return true;
    } catch (error) {
      console.error('❌ Error fetching sales data:', error);
      return false;
    }
  };

  const generateMonthlyData = (invoices: Invoice[]): MonthlyData[] => {
    const monthlyMap: { [key: string]: { invoiced: number; paid: number; overdue: number } } = {};
    
    invoices.forEach(invoice => {
      const month = format(parseISO(invoice.issued_at), 'yyyy-MM');
      if (!monthlyMap[month]) {
        monthlyMap[month] = { invoiced: 0, paid: 0, overdue: 0 };
      }
      
      monthlyMap[month].invoiced += invoice.total_amount;
      monthlyMap[month].paid += invoice.paid_amount;
      
      if (invoice.status === 'OVERDUE') {
        monthlyMap[month].overdue += (invoice.total_amount - invoice.paid_amount);
      }
    });

    return Object.entries(monthlyMap)
      .map(([month, data]) => ({
        month: format(parseISO(`${month}-01`), 'MMM yyyy'),
        ...data
      }))
      .sort((a, b) => parseISO(`${a.month} 01`) - parseISO(`${b.month} 01`));
  };

  const handleApplyFilters = () => {
    loadData(); // Re-run loadData to apply filters
  };

  const handleResetFilters = () => {
    setDateRange({
      from: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
      to: new Date()
    });
    setSelectedAccount('');
    setSelectedOwner('');
    setSelectedCurrency('CAD');
    loadData(); // Re-run loadData to reset filters
  };

  const handleExportCSV = () => {
    const csvContent = [
      ['Invoice ID', 'Date', 'Account', 'Status', 'Amount', 'Paid Amount', 'Paid Date'],
      ...invoices.map(invoice => [
        invoice.id,
        format(parseISO(invoice.issued_at), 'yyyy-MM-dd'),
        invoice.account?.name || 'Unknown',
        invoice.status,
        invoice.total_amount.toFixed(2),
        invoice.paid_amount.toFixed(2),
        invoice.paid_at ? format(parseISO(invoice.paid_at), 'yyyy-MM-dd') : ''
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sales-report-${format(dateRange.from, 'yyyy-MM-dd')}-${format(dateRange.to, 'yyyy-MM-dd')}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success('Sales report exported successfully');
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PAID': return 'bg-green-100 text-green-800';
      case 'SENT': return 'bg-blue-100 text-blue-800';
      case 'PARTIAL': return 'bg-yellow-100 text-yellow-800';
      case 'OVERDUE': return 'bg-red-100 text-red-800';
      case 'DRAFT': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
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
        <h1 className="text-3xl font-bold tracking-tight">Sales Report</h1>
        <p className="text-muted-foreground">
          Track revenue, invoices, and sales performance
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
            <CardTitle className="text-sm font-medium">Total Invoiced</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(summary.totalInvoiced)}</div>
            <p className="text-xs text-muted-foreground">
              {invoices.length} invoices
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Paid</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(summary.totalPaid)}</div>
            <p className="text-xs text-muted-foreground">
              {((summary.totalPaid / summary.totalInvoiced) * 100).toFixed(1)}% collection rate
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue Amount</CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(summary.totalOverdue)}</div>
            <p className="text-xs text-muted-foreground">
              {invoices.filter(inv => inv.status === 'OVERDUE').length} overdue invoices
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">ARR</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(summary.arr)}</div>
            <p className="text-xs text-muted-foreground">
              Annual Recurring Revenue
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Revenue by Month</CardTitle>
            <CardDescription>Monthly invoiced vs paid amounts</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [formatCurrency(value as number), 'Amount']} />
                <Bar dataKey="invoiced" fill="#0088FE" name="Invoiced" />
                <Bar dataKey="paid" fill="#00C49F" name="Paid" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Accounts</CardTitle>
            <CardDescription>Revenue by account</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={summary.topAccounts} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={100} />
                <Tooltip formatter={(value) => [formatCurrency(value as number), 'Revenue']} />
                <Bar dataKey="revenue" fill="#8884D8" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Invoices Table */}
      <Card>
        <CardHeader>
          <CardTitle>Invoices</CardTitle>
          <CardDescription>Recent invoices with status and amounts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Account</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Paid</TableHead>
                  <TableHead>Paid Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoices.slice(0, 20).map((invoice) => (
                  <TableRow 
                    key={invoice.id}
                    className="cursor-pointer hover:bg-muted/50"
                    onClick={() => setSelectedInvoice(invoice)}
                  >
                    <TableCell className="font-medium">
                      {format(parseISO(invoice.issued_at), 'MMM dd, yyyy')}
                    </TableCell>
                    <TableCell>{invoice.account?.name || 'Unknown'}</TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(invoice.status)}>
                        {invoice.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{formatCurrency(invoice.total_amount)}</TableCell>
                    <TableCell>{formatCurrency(invoice.paid_amount)}</TableCell>
                    <TableCell>
                      {invoice.paid_at ? format(parseISO(invoice.paid_at), 'MMM dd, yyyy') : '-'}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {invoices.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              No invoices found for the selected criteria
            </div>
          )}
        </CardContent>
      </Card>

      {/* Invoice Detail Dialog */}
      <Dialog open={!!selectedInvoice} onOpenChange={() => setSelectedInvoice(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Invoice Details</DialogTitle>
            <DialogDescription>
              Detailed information for invoice {selectedInvoice?.id}
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="max-h-96">
            {selectedInvoice && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Invoice ID</label>
                    <p className="text-sm text-muted-foreground">{selectedInvoice.id}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Status</label>
                    <Badge className={getStatusColor(selectedInvoice.status)}>
                      {selectedInvoice.status}
                    </Badge>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Issue Date</label>
                    <p className="text-sm text-muted-foreground">
                      {format(parseISO(selectedInvoice.issued_at), 'PPP')}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Account</label>
                    <p className="text-sm text-muted-foreground">
                      {selectedInvoice.account?.name || 'Unknown'}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Total Amount</label>
                    <p className="text-sm text-muted-foreground">
                      {formatCurrency(selectedInvoice.total_amount)}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Paid Amount</label>
                    <p className="text-sm text-muted-foreground">
                      {formatCurrency(selectedInvoice.paid_amount)}
                    </p>
                  </div>
                  {selectedInvoice.paid_at && (
                    <div>
                      <label className="text-sm font-medium">Paid Date</label>
                      <p className="text-sm text-muted-foreground">
                        {format(parseISO(selectedInvoice.paid_at), 'PPP')}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </div>
  );
}

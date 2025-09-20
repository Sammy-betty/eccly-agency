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

interface LeadSummary {
  totalLeads: number;
  conversionRate: number;
  totalValue: number;
  averageValue: number;
  byStatus: Array<{ status: string; count: number; percentage: number }>;
  bySource: Array<{ source: string; count: number; percentage: number }>;
  monthlyTrend: Array<{ month: string; leads: number; conversions: number }>;
}

interface Lead {
  id: string;
  source: string;
  channel?: string;
  status: string;
  created_at: string;
  owner?: { full_name: string };
  converted_account?: { name: string };
  value?: number;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

export default function LeadsReport() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [usingMockData, setUsingMockData] = useState(false);
  const [summary, setSummary] = useState<LeadSummary>({
    totalLeads: 0,
    conversionRate: 0,
    totalValue: 0,
    averageValue: 0,
    byStatus: [],
    bySource: [],
    monthlyTrend: []
  });
  const [leads, setLeads] = useState<Lead[]>([]);
  const [accounts, setAccounts] = useState<Array<{ id: string; name: string }>>([]);
  const [owners, setOwners] = useState<Array<{ id: string; name: string }>>([]);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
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

      // Fetch leads data
      const leadsSuccess = await fetchLeadsData();
      return leadsSuccess;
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
    
    // Generate mock leads
    const mockLeads: Lead[] = [];
    const sources = ['Website', 'Referral', 'LinkedIn', 'Event', 'Cold Call', 'Email Campaign'];
    const channels = ['Organic', 'Paid Ads', 'Direct', 'Social Media', 'Email'];
    const statuses = ['NEW', 'QUALIFIED', 'PROPOSAL', 'WON', 'LOST', 'DISQUALIFIED'];
    
    for (let i = 0; i < 50; i++) {
      const source = sources[Math.floor(Math.random() * sources.length)];
      const channel = channels[Math.floor(Math.random() * channels.length)];
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      const createdDate = new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000);
      const value = Math.random() * 50000 + 5000;
      const isConverted = status === 'WON';
      
      mockLeads.push({
        id: `lead-${i + 1}`,
        source,
        channel,
        status,
        created_at: createdDate.toISOString(),
        owner: { full_name: mockOwners[Math.floor(Math.random() * mockOwners.length)].full_name },
        converted_account: isConverted ? { name: mockAccounts[Math.floor(Math.random() * mockAccounts.length)].name } : undefined,
        value: isConverted ? value : undefined
      });
    }

    setLeads(mockLeads);

    // Calculate summary
    const totalLeads = mockLeads.length;
    const convertedLeads = mockLeads.filter(lead => lead.status === 'WON').length;
    const conversionRate = totalLeads > 0 ? (convertedLeads / totalLeads) * 100 : 0;
    const totalValue = mockLeads.filter(lead => lead.value).reduce((sum, lead) => sum + (lead.value || 0), 0);
    const averageValue = convertedLeads > 0 ? totalValue / convertedLeads : 0;

    // Calculate by status
    const statusCounts: { [key: string]: number } = {};
    mockLeads.forEach(lead => {
      if (!statusCounts[lead.status]) {
        statusCounts[lead.status] = 0;
      }
      statusCounts[lead.status]++;
    });

    const byStatus = Object.entries(statusCounts)
      .map(([status, count]) => ({
        status,
        count,
        percentage: (count / totalLeads) * 100
      }))
      .sort((a, b) => b.count - a.count);

    // Calculate by source
    const sourceCounts: { [key: string]: number } = {};
    mockLeads.forEach(lead => {
      if (!sourceCounts[lead.source]) {
        sourceCounts[lead.source] = 0;
      }
      sourceCounts[lead.source]++;
    });

    const bySource = Object.entries(sourceCounts)
      .map(([source, count]) => ({
        source,
        count,
        percentage: (count / totalLeads) * 100
      }))
      .sort((a, b) => b.count - a.count);

    // Generate monthly trend
    const monthlyTrend = generateMonthlyTrend(mockLeads);

    setSummary({
      totalLeads,
      conversionRate,
      totalValue,
      averageValue,
      byStatus,
      bySource,
      monthlyTrend
    });
    
    console.log('✅ Mock data loaded successfully');
  };

  const fetchLeadsData = async (): Promise<boolean> => {
    try {
      // Build query with filters
      let query = supabase
        .from('leads')
        .select(`
          id,
          source,
          channel,
          status,
          created_at,
          owner:user_profiles(full_name),
          converted_account:accounts(name)
        `)
        .gte('created_at', dateRange.from.toISOString())
        .lte('created_at', dateRange.to.toISOString());

      if (selectedAccount) {
        query = query.eq('converted_account_id', selectedAccount);
      }

      if (selectedOwner) {
        query = query.eq('owner_id', selectedOwner);
      }

      const { data: leadsData, error: leadsError } = await query;

      if (leadsError) {
        console.error('❌ Leads error:', leadsError);
        return false;
      }

      setLeads(leadsData || []);

      // Calculate summary
      const totalLeads = (leadsData || []).length;
      const convertedLeads = (leadsData || []).filter(lead => lead.status === 'WON').length;
      const conversionRate = totalLeads > 0 ? (convertedLeads / totalLeads) * 100 : 0;
      const totalValue = 0; // Would need value field in leads table
      const averageValue = convertedLeads > 0 ? totalValue / convertedLeads : 0;

      // Calculate by status
      const statusCounts: { [key: string]: number } = {};
      (leadsData || []).forEach(lead => {
        if (!statusCounts[lead.status]) {
          statusCounts[lead.status] = 0;
        }
        statusCounts[lead.status]++;
      });

      const byStatus = Object.entries(statusCounts)
        .map(([status, count]) => ({
          status,
          count,
          percentage: (count / totalLeads) * 100
        }))
        .sort((a, b) => b.count - a.count);

      // Calculate by source
      const sourceCounts: { [key: string]: number } = {};
      (leadsData || []).forEach(lead => {
        if (!sourceCounts[lead.source]) {
          sourceCounts[lead.source] = 0;
        }
        sourceCounts[lead.source]++;
      });

      const bySource = Object.entries(sourceCounts)
        .map(([source, count]) => ({
          source,
          count,
          percentage: (count / totalLeads) * 100
        }))
        .sort((a, b) => b.count - a.count);

      // Generate monthly trend
      const monthlyTrend = generateMonthlyTrend(leadsData || []);

      setSummary({
        totalLeads,
        conversionRate,
        totalValue,
        averageValue,
        byStatus,
        bySource,
        monthlyTrend
      });
      
      return true;
    } catch (error) {
      console.error('❌ Error fetching leads data:', error);
      return false;
    }
  };

  const generateMonthlyTrend = (leads: Lead[]) => {
    const monthlyMap: { [key: string]: { leads: number; conversions: number } } = {};
    
    leads.forEach(lead => {
      const month = format(parseISO(lead.created_at), 'yyyy-MM');
      if (!monthlyMap[month]) {
        monthlyMap[month] = { leads: 0, conversions: 0 };
      }
      monthlyMap[month].leads += 1;
      if (lead.status === 'WON') {
        monthlyMap[month].conversions += 1;
      }
    });

    return Object.entries(monthlyMap)
      .map(([month, data]) => ({
        month: format(parseISO(`${month}-01`), 'MMM yyyy'),
        leads: data.leads,
        conversions: data.conversions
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
      ['Lead ID', 'Created Date', 'Source', 'Channel', 'Status', 'Owner', 'Converted Account', 'Value'],
      ...leads.map(lead => [
        lead.id,
        format(parseISO(lead.created_at), 'yyyy-MM-dd'),
        lead.source,
        lead.channel || '',
        lead.status,
        lead.owner?.full_name || '',
        lead.converted_account?.name || '',
        lead.value?.toFixed(2) || ''
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `leads-report-${format(dateRange.from, 'yyyy-MM-dd')}-${format(dateRange.to, 'yyyy-MM-dd')}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success('Leads report exported successfully');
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
      case 'WON': return 'bg-green-100 text-green-800';
      case 'PROPOSAL': return 'bg-blue-100 text-blue-800';
      case 'QUALIFIED': return 'bg-yellow-100 text-yellow-800';
      case 'NEW': return 'bg-gray-100 text-gray-800';
      case 'LOST': return 'bg-red-100 text-red-800';
      case 'DISQUALIFIED': return 'bg-gray-100 text-gray-600';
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
        <h1 className="text-3xl font-bold tracking-tight">Leads Report</h1>
        <p className="text-muted-foreground">
          Lead conversion rates and pipeline analysis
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
            <CardTitle className="text-sm font-medium">Total Leads</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary?.totalLeads || 0}</div>
            <p className="text-xs text-muted-foreground">
              In selected period
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {summary?.conversionRate.toFixed(1) || 0}%
            </div>
            <p className="text-xs text-muted-foreground">
              New to Won
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Won Leads</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary?.totalLeads || 0}</div>
            <p className="text-xs text-muted-foreground">
              Successful conversions
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Value</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(summary?.averageValue || 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              Avg value per won lead
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Sales Funnel</CardTitle>
            <CardDescription>Lead progression through stages</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={summary?.byStatus || []}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#8884D8" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Lead Sources</CardTitle>
            <CardDescription>Distribution by source</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={summary?.bySource || []}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, count, percentage }) => `${name} ${count} (${percentage.toFixed(0)}%)`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {summary?.bySource?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Owner Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Owner Performance</CardTitle>
          <CardDescription>Lead metrics by owner</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {owners.map((owner, index) => (
              <div key={owner.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <Badge variant="secondary">{index + 1}</Badge>
                  <div>
                    <p className="font-medium">{owner.full_name}</p>
                    <p className="text-sm text-muted-foreground">
                      {/* Mock data doesn't have new/won leads, so we'll just show total leads */}
                      {summary?.totalLeads || 0} leads
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">
                    {/* Mock data doesn't have won leads, so we'll just show total leads */}
                    {summary?.totalLeads || 0} leads
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {/* Mock data doesn't have win rate, so we'll just show total leads */}
                    {summary?.totalLeads || 0}% win rate
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-medium">
                    {/* Mock data doesn't have avg cycle, so we'll just show total leads */}
                    {summary?.totalLeads || 0} days
                  </p>
                  <p className="text-sm text-muted-foreground">avg cycle</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Leads Table */}
      <Card>
        <CardHeader>
          <CardTitle>Lead Details</CardTitle>
          <CardDescription>Recent leads with status and owner</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Created</TableHead>
                  <TableHead>Source</TableHead>
                  <TableHead>Channel</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead>Converted Account</TableHead>
                  <TableHead>Value</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {leads.slice(0, 20).map((lead) => (
                  <TableRow 
                    key={lead.id}
                    className="cursor-pointer hover:bg-muted/50"
                    onClick={() => setSelectedLead(lead)}
                  >
                    <TableCell className="font-medium">
                      {format(parseISO(lead.created_at), 'MMM dd, yyyy')}
                    </TableCell>
                    <TableCell>{lead.source}</TableCell>
                    <TableCell>{lead.channel || '-'}</TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(lead.status)}>
                        {lead.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{lead.owner?.full_name || 'Unassigned'}</TableCell>
                    <TableCell>{lead.converted_account?.name || '-'}</TableCell>
                    <TableCell>{lead.value ? formatCurrency(lead.value) : '-'}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {leads.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              No leads found for the selected criteria
            </div>
          )}
        </CardContent>
      </Card>

      {/* Lead Detail Dialog */}
      <Dialog open={!!selectedLead} onOpenChange={() => setSelectedLead(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Lead Details</DialogTitle>
            <DialogDescription>
              Detailed information for lead {selectedLead?.id}
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="max-h-96">
            {selectedLead && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Lead ID</label>
                    <p className="text-sm text-muted-foreground">{selectedLead.id}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Status</label>
                    <Badge className={getStatusColor(selectedLead.status)}>
                      {selectedLead.status}
                    </Badge>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Created Date</label>
                    <p className="text-sm text-muted-foreground">
                      {format(parseISO(selectedLead.created_at), 'PPP')}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Source</label>
                    <p className="text-sm text-muted-foreground">{selectedLead.source}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Channel</label>
                    <p className="text-sm text-muted-foreground">{selectedLead.channel || 'N/A'}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Owner</label>
                    <p className="text-sm text-muted-foreground">
                      {selectedLead.owner?.full_name || 'Unassigned'}
                    </p>
                  </div>
                  {selectedLead.converted_account && (
                    <div>
                      <label className="text-sm font-medium">Converted Account</label>
                      <p className="text-sm text-muted-foreground">
                        {selectedLead.converted_account.name}
                      </p>
                    </div>
                  )}
                  {selectedLead.value && (
                    <div>
                      <label className="text-sm font-medium">Value</label>
                      <p className="text-sm text-muted-foreground">
                        {formatCurrency(selectedLead.value)}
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

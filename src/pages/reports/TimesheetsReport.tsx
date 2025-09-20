import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { DollarSign, TrendingUp, TrendingDown, FileText, Users, Package, AlertTriangle, Clock } from "lucide-react";
import { format, parseISO } from 'date-fns';
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import ReportFilters from "@/components/reports/ReportFilters";

interface TimesheetSummary {
  totalHours: number;
  billableHours: number;
  billableRate: number;
  totalValue: number;
  byUser: Array<{ name: string; hours: number; billableHours: number; value: number }>;
  byProject: Array<{ name: string; hours: number; billableHours: number; value: number }>;
  monthlyTrend: Array<{ month: string; hours: number; billableHours: number }>;
}

interface TimesheetEntry {
  id: string;
  date: string;
  hours: number;
  billable: boolean;
  notes?: string;
  user: { full_name: string };
  project?: { name: string };
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

export default function TimesheetsReport() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [usingMockData, setUsingMockData] = useState(false);
  const [summary, setSummary] = useState<TimesheetSummary>({
    totalHours: 0,
    billableHours: 0,
    billableRate: 0,
    totalValue: 0,
    byUser: [],
    byProject: [],
    monthlyTrend: []
  });
  const [entries, setEntries] = useState<TimesheetEntry[]>([]);
  const [accounts, setAccounts] = useState<Array<{ id: string; name: string }>>([]);
  const [owners, setOwners] = useState<Array<{ id: string; name: string }>>([]);
  const [selectedEntry, setSelectedEntry] = useState<TimesheetEntry | null>(null);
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

      // Fetch timesheet data
      const timesheetSuccess = await fetchTimesheetData();
      return timesheetSuccess;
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
    
    // Generate mock timesheet entries
    const mockEntries: TimesheetEntry[] = [];
    const projects = ['Website Redesign', 'Mobile App Development', 'Consulting Project', 'Training Session', 'Support Ticket', 'Research & Development'];
    
    for (let i = 0; i < 100; i++) {
      const hours = Math.random() * 8 + 2; // 2-10 hours
      const billable = Math.random() > 0.3; // 70% billable
      const date = new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000);
      const project = Math.random() > 0.2 ? projects[Math.floor(Math.random() * projects.length)] : undefined;
      
      mockEntries.push({
        id: `ts-${i + 1}`,
        date: date.toISOString(),
        hours,
        billable,
        notes: billable ? `Work on ${project || 'general tasks'}` : 'Internal meeting, training, or admin work',
        user: { full_name: mockOwners[Math.floor(Math.random() * mockOwners.length)].full_name },
        project: project ? { name: project } : undefined
      });
    }

    setEntries(mockEntries);

    // Calculate summary
    const totalHours = mockEntries.reduce((sum, entry) => sum + entry.hours, 0);
    const billableHours = mockEntries.filter(entry => entry.billable).reduce((sum, entry) => sum + entry.hours, 0);
    const billableRate = totalHours > 0 ? (billableHours / totalHours) * 100 : 0;
    const totalValue = billableHours * 150; // Assume $150/hour rate

    // Calculate by user
    const userHours: { [key: string]: { hours: number; billableHours: number; value: number } } = {};
    mockEntries.forEach(entry => {
      const userName = entry.user.full_name;
      if (!userHours[userName]) {
        userHours[userName] = { hours: 0, billableHours: 0, value: 0 };
      }
      userHours[userName].hours += entry.hours;
      if (entry.billable) {
        userHours[userName].billableHours += entry.hours;
        userHours[userName].value += entry.hours * 150;
      }
    });

    const byUser = Object.entries(userHours)
      .map(([name, data]) => ({ name, ...data }))
      .sort((a, b) => b.hours - a.hours);

    // Calculate by project
    const projectHours: { [key: string]: { hours: number; billableHours: number; value: number } } = {};
    mockEntries.forEach(entry => {
      const projectName = entry.project?.name || 'No Project';
      if (!projectHours[projectName]) {
        projectHours[projectName] = { hours: 0, billableHours: 0, value: 0 };
      }
      projectHours[projectName].hours += entry.hours;
      if (entry.billable) {
        projectHours[projectName].billableHours += entry.hours;
        projectHours[projectName].value += entry.hours * 150;
      }
    });

    const byProject = Object.entries(projectHours)
      .map(([name, data]) => ({ name, ...data }))
      .sort((a, b) => b.hours - a.hours);

    // Generate monthly trend
    const monthlyTrend = generateMonthlyTrend(mockEntries);

    setSummary({
      totalHours,
      billableHours,
      billableRate,
      totalValue,
      byUser,
      byProject,
      monthlyTrend
    });
    
    console.log('✅ Mock data loaded successfully');
  };

  const fetchTimesheetData = async (): Promise<boolean> => {
    try {
      // Build query with filters
      let query = supabase
        .from('timesheet_entries')
        .select(`
          id,
          date,
          hours,
          billable,
          notes,
          user:user_profiles(full_name),
          project:projects(name)
        `)
        .gte('date', dateRange.from.toISOString())
        .lte('date', dateRange.to.toISOString());

      if (selectedOwner) {
        query = query.eq('user_id', selectedOwner);
      }

      const { data: entriesData, error: entriesError } = await query;

      if (entriesError) {
        console.error('❌ Timesheet entries error:', entriesError);
        return false;
      }

      setEntries(entriesData || []);

      // Calculate summary
      const totalHours = (entriesData || []).reduce((sum, entry) => sum + entry.hours, 0);
      const billableHours = (entriesData || []).filter(entry => entry.billable).reduce((sum, entry) => sum + entry.hours, 0);
      const billableRate = totalHours > 0 ? (billableHours / totalHours) * 100 : 0;
      const totalValue = billableHours * 150; // Assume $150/hour rate

      // Calculate by user
      const userHours: { [key: string]: { hours: number; billableHours: number; value: number } } = {};
      (entriesData || []).forEach(entry => {
        const userName = entry.user.full_name;
        if (!userHours[userName]) {
          userHours[userName] = { hours: 0, billableHours: 0, value: 0 };
        }
        userHours[userName].hours += entry.hours;
        if (entry.billable) {
          userHours[userName].billableHours += entry.hours;
          userHours[userName].value += entry.hours * 150;
        }
      });

      const byUser = Object.entries(userHours)
        .map(([name, data]) => ({ name, ...data }))
        .sort((a, b) => b.hours - a.hours);

      // Calculate by project
      const projectHours: { [key: string]: { hours: number; billableHours: number; value: number } } = {};
      (entriesData || []).forEach(entry => {
        const projectName = entry.project?.name || 'No Project';
        if (!projectHours[projectName]) {
          projectHours[projectName] = { hours: 0, billableHours: 0, value: 0 };
        }
        projectHours[projectName].hours += entry.hours;
        if (entry.billable) {
          projectHours[projectName].billableHours += entry.hours;
          projectHours[projectName].value += entry.hours * 150;
        }
      });

      const byProject = Object.entries(projectHours)
        .map(([name, data]) => ({ name, ...data }))
        .sort((a, b) => b.hours - a.hours);

      // Generate monthly trend
      const monthlyTrend = generateMonthlyTrend(entriesData || []);

      setSummary({
        totalHours,
        billableHours,
        billableRate,
        totalValue,
        byUser,
        byProject,
        monthlyTrend
      });
      
      return true;
    } catch (error) {
      console.error('❌ Error fetching timesheet data:', error);
      return false;
    }
  };

  const generateMonthlyTrend = (entries: TimesheetEntry[]) => {
    const monthlyMap: { [key: string]: { hours: number; billableHours: number } } = {};
    
    entries.forEach(entry => {
      const month = format(parseISO(entry.date), 'yyyy-MM');
      if (!monthlyMap[month]) {
        monthlyMap[month] = { hours: 0, billableHours: 0 };
      }
      monthlyMap[month].hours += entry.hours;
      if (entry.billable) {
        monthlyMap[month].billableHours += entry.hours;
      }
    });

    return Object.entries(monthlyMap)
      .map(([month, data]) => ({
        month: format(parseISO(`${month}-01`), 'MMM yyyy'),
        hours: data.hours,
        billableHours: data.billableHours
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
      ['Entry ID', 'Date', 'User', 'Project', 'Hours', 'Billable', 'Notes'],
      ...entries.map(entry => [
        entry.id,
        format(parseISO(entry.date), 'yyyy-MM-dd'),
        entry.user.full_name,
        entry.project?.name || 'No Project',
        entry.hours.toFixed(2),
        entry.billable ? 'Yes' : 'No',
        entry.notes || ''
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `timesheets-report-${format(dateRange.from, 'yyyy-MM-dd')}-${format(dateRange.to, 'yyyy-MM-dd')}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success('Timesheets report exported successfully');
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
        <h1 className="text-3xl font-bold tracking-tight">Timesheets Overview</h1>
        <p className="text-muted-foreground">
          Time tracking and billable hours analysis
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
            <CardTitle className="text-sm font-medium">Total Hours</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.totalHours.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              {entries.length} entries
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Billable Hours</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.billableHours.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              {summary.totalHours > 0 ? ((summary.billableHours / summary.totalHours) * 100).toFixed(1) : 0}% billable
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg per Day</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.averagePerDay.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              Daily average
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.topUsers.length}</div>
            <p className="text-xs text-muted-foreground">
              With time entries
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Hours by Week</CardTitle>
            <CardDescription>Weekly time tracking trends</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip formatter={(value) => [formatHours(value as number), 'Hours']} />
                <Bar dataKey="hours" fill="#0088FE" name="Total Hours" />
                <Bar dataKey="billableHours" fill="#00C49F" name="Billable Hours" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Projects</CardTitle>
            <CardDescription>Time distribution by project</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={summary.topProjects}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percentage }) => `${name} ${percentage.toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="hours"
                >
                  {summary.topProjects.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [formatHours(value as number), 'Hours']} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Top Users */}
      <Card>
        <CardHeader>
          <CardTitle>User Performance</CardTitle>
          <CardDescription>Time tracking by user</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {summary.topUsers.map((user, index) => (
              <div key={user.name} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <Badge variant="secondary">{index + 1}</Badge>
                  <div>
                    <p className="font-medium">{user.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {user.hours > 0 ? ((user.billable / user.hours) * 100).toFixed(1) : 0}% billable
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">{formatHours(user.hours)}</p>
                  <p className="text-sm text-muted-foreground">
                    {formatHours(user.billable)} billable
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Timesheet Entries Table */}
      <Card>
        <CardHeader>
          <CardTitle>Time Entries</CardTitle>
          <CardDescription>Recent timesheet entries</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Project</TableHead>
                  <TableHead>Hours</TableHead>
                  <TableHead>Billable</TableHead>
                  <TableHead>Notes</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {entries.slice(0, 20).map((entry) => (
                  <TableRow 
                    key={entry.id}
                    className="cursor-pointer hover:bg-muted/50"
                    onClick={() => setSelectedEntry(entry)}
                  >
                    <TableCell className="font-medium">
                      {format(parseISO(entry.date), 'MMM dd, yyyy')}
                    </TableCell>
                    <TableCell>{entry.user?.full_name || 'Unknown'}</TableCell>
                    <TableCell>{entry.project?.name || 'No Project'}</TableCell>
                    <TableCell>{formatHours(entry.hours)}</TableCell>
                    <TableCell>
                      <Badge variant={entry.billable ? "default" : "secondary"}>
                        {entry.billable ? 'Yes' : 'No'}
                      </Badge>
                    </TableCell>
                    <TableCell className="max-w-xs truncate">
                      {entry.notes || '-'}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {entries.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              No time entries found for the selected criteria
            </div>
          )}
        </CardContent>
      </Card>

      {/* Entry Detail Dialog */}
      <Dialog open={!!selectedEntry} onOpenChange={() => setSelectedEntry(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Time Entry Details</DialogTitle>
            <DialogDescription>
              Detailed information for entry {selectedEntry?.id}
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="max-h-96">
            {selectedEntry && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Entry ID</label>
                    <p className="text-sm text-muted-foreground">{selectedEntry.id}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Date</label>
                    <p className="text-sm text-muted-foreground">
                      {format(parseISO(selectedEntry.date), 'PPP')}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">User</label>
                    <p className="text-sm text-muted-foreground">
                      {selectedEntry.user?.full_name || 'Unknown'}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Project</label>
                    <p className="text-sm text-muted-foreground">
                      {selectedEntry.project?.name || 'No Project'}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Hours</label>
                    <p className="text-sm text-muted-foreground">
                      {formatHours(selectedEntry.hours)}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Billable</label>
                    <Badge variant={selectedEntry.billable ? "default" : "secondary"}>
                      {selectedEntry.billable ? 'Yes' : 'No'}
                    </Badge>
                  </div>
                  {selectedEntry.notes && (
                    <div className="col-span-2">
                      <label className="text-sm font-medium">Notes</label>
                      <p className="text-sm text-muted-foreground mt-1">
                        {selectedEntry.notes}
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

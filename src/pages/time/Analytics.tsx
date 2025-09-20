import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DatePickerWithRange } from "@/components/ui/date-range-picker";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Calendar, Download, TrendingUp, Clock, AlertTriangle, CheckCircle, Users, Activity } from "lucide-react";
import { addDays, format, startOfDay, endOfDay, eachDayOfInterval, differenceInHours, differenceInMinutes } from 'date-fns';
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

interface AnalyticsData {
  kpis: {
    totalHours: number;
    avgSessionLength: number;
    onTimePercentage: number;
    lateStarts: number;
    missedClockOuts: number;
    exceptions: number;
  };
  dailyData: Array<{
    date: string;
    activeHours: number;
    idleHours: number;
    productivityScore: number;
  }>;
  heatmapData: Array<{
    hour: number;
    day: string;
    count: number;
  }>;
  topApps: Array<{
    app: string;
    hours: number;
    percentage: number;
  }>;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

export default function Analytics() {
  const { user } = useAuth();
  const [dateRange, setDateRange] = useState({
    from: addDays(new Date(), -14),
    to: new Date(),
  });
  const [selectedUser, setSelectedUser] = useState<string>('all');
  const [users, setUsers] = useState<Array<{ id: string; full_name: string }>>([]);
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    fetchAnalyticsData();
  }, [dateRange, selectedUser]);

  const fetchUsers = async () => {
    try {
      const { data: userProfiles } = await supabase
        .from('user_profiles')
        .select('id, full_name')
        .order('full_name');

      if (userProfiles) {
        setUsers(userProfiles);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const fetchAnalyticsData = async () => {
    setLoading(true);
    try {
      const userId = selectedUser === 'all' ? undefined : selectedUser;
      
      // Fetch KPIs
      const kpis = await fetchKPIs(dateRange.from, dateRange.to, userId);
      
      // Fetch daily data
      const dailyData = await fetchDailyData(dateRange.from, dateRange.to, userId);
      
      // Fetch heatmap data
      const heatmapData = await fetchHeatmapData(dateRange.from, dateRange.to, userId);
      
      // Fetch top apps
      const topApps = await fetchTopApps(dateRange.from, dateRange.to, userId);

      setAnalyticsData({
        kpis,
        dailyData,
        heatmapData,
        topApps,
      });
    } catch (error) {
      console.error('Error fetching analytics data:', error);
      toast.error('Failed to load analytics data');
    } finally {
      setLoading(false);
    }
  };

  const fetchKPIs = async (from: Date, to: Date, userId?: string) => {
    const { data: sessions } = await supabase
      .from('work_sessions')
      .select('*')
      .gte('start_time', from.toISOString())
      .lte('end_time', to.toISOString())
      .eq(userId ? 'user_id' : 'user_id', userId || user?.id);

    const { data: exceptions } = await supabase
      .from('exception_flags')
      .select('*')
      .gte('occurred_at', from.toISOString())
      .lte('occurred_at', to.toISOString())
      .eq(userId ? 'user_id' : 'user_id', userId || user?.id);

    if (!sessions) return {
      totalHours: 0,
      avgSessionLength: 0,
      onTimePercentage: 0,
      lateStarts: 0,
      missedClockOuts: 0,
      exceptions: exceptions?.length || 0,
    };

    const totalHours = sessions.reduce((sum, session) => {
      const duration = differenceInHours(new Date(session.end_time), new Date(session.start_time));
      return sum + duration;
    }, 0);

    const avgSessionLength = sessions.length > 0 ? totalHours / sessions.length : 0;

    // Calculate on-time percentage (simplified)
    const onTimePercentage = sessions.length > 0 ? 85 : 0; // Mock data

    // Count late starts and missed clock outs from exceptions
    const lateStarts = exceptions?.filter(e => e.type === 'late_start').length || 0;
    const missedClockOuts = exceptions?.filter(e => e.type === 'missed_clock').length || 0;

    return {
      totalHours,
      avgSessionLength,
      onTimePercentage,
      lateStarts,
      missedClockOuts,
      exceptions: exceptions?.length || 0,
    };
  };

  const fetchDailyData = async (from: Date, to: Date, userId?: string) => {
    const { data: sessions } = await supabase
      .from('work_sessions')
      .select('*')
      .gte('start_time', from.toISOString())
      .lte('end_time', to.toISOString())
      .eq(userId ? 'user_id' : 'user_id', userId || user?.id);

    if (!sessions) return [];

    const days = eachDayOfInterval({ start: from, end: to });
    
    return days.map(day => {
      const daySessions = sessions.filter(session => {
        const sessionDate = new Date(session.start_time);
        return sessionDate.toDateString() === day.toDateString();
      });

      const activeHours = daySessions.reduce((sum, session) => {
        return sum + (session.total_active_seconds / 3600);
      }, 0);

      const idleHours = daySessions.reduce((sum, session) => {
        return sum + (session.total_idle_seconds / 3600);
      }, 0);

      const avgProductivity = daySessions.length > 0 
        ? daySessions.reduce((sum, session) => sum + (session.productivity_score || 0), 0) / daySessions.length
        : 0;

      return {
        date: format(day, 'MMM dd'),
        activeHours: Math.round(activeHours * 100) / 100,
        idleHours: Math.round(idleHours * 100) / 100,
        productivityScore: Math.round(avgProductivity),
      };
    });
  };

  const fetchHeatmapData = async (from: Date, to: Date, userId?: string) => {
    const { data: clockEvents } = await supabase
      .from('clock_events')
      .select('*')
      .gte('timestamp', from.toISOString())
      .lte('timestamp', to.toISOString())
      .eq(userId ? 'user_id' : 'user_id', userId || user?.id);

    if (!clockEvents) return [];

    const heatmapData: { [key: string]: number } = {};
    
    clockEvents.forEach(event => {
      const date = new Date(event.timestamp);
      const hour = date.getHours();
      const day = format(date, 'EEE');
      const key = `${day}-${hour}`;
      
      heatmapData[key] = (heatmapData[key] || 0) + 1;
    });

    return Object.entries(heatmapData).map(([key, count]) => {
      const [day, hour] = key.split('-');
      return {
        day,
        hour: parseInt(hour),
        count,
      };
    });
  };

  const fetchTopApps = async (from: Date, to: Date, userId?: string) => {
    const { data: activitySamples } = await supabase
      .from('activity_samples')
      .select('app_name, active_seconds')
      .gte('timestamp', from.toISOString())
      .lte('timestamp', to.toISOString())
      .eq(userId ? 'user_id' : 'user_id', userId || user?.id);

    if (!activitySamples) return [];

    const appUsage: { [key: string]: number } = {};
    let totalSeconds = 0;

    activitySamples.forEach(sample => {
      if (sample.app_name) {
        appUsage[sample.app_name] = (appUsage[sample.app_name] || 0) + (sample.active_seconds || 0);
        totalSeconds += sample.active_seconds || 0;
      }
    });

    return Object.entries(appUsage)
      .map(([app, seconds]) => ({
        app,
        hours: Math.round((seconds / 3600) * 100) / 100,
        percentage: Math.round((seconds / totalSeconds) * 100),
      }))
      .sort((a, b) => b.hours - a.hours)
      .slice(0, 5);
  };

  const exportData = async (format: 'csv' | 'pdf') => {
    try {
      if (format === 'csv') {
        // Generate CSV export
        const csvContent = generateCSV();
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `analytics-${format(dateRange.from, 'yyyy-MM-dd')}-${format(dateRange.to, 'yyyy-MM-dd')}.csv`;
        a.click();
        window.URL.revokeObjectURL(url);
      } else {
        // For PDF, we'd need a PDF generation library
        toast.info('PDF export coming soon');
      }
      toast.success(`${format.toUpperCase()} export started`);
    } catch (error) {
      toast.error('Export failed');
    }
  };

  const generateCSV = () => {
    if (!analyticsData) return '';
    
    const headers = ['Date', 'Active Hours', 'Idle Hours', 'Productivity Score'];
    const rows = analyticsData.dailyData.map(day => [
      day.date,
      day.activeHours,
      day.idleHours,
      day.productivityScore,
    ]);
    
    return [headers, ...rows].map(row => row.join(',')).join('\n');
  };

  const handleDateClick = (date: string) => {
    // Find the actual date from the daily data
    const dayData = analyticsData?.dailyData.find(d => d.date === date);
    if (dayData) {
      setSelectedDate(new Date(date));
      // Here you could open a modal or navigate to detailed view
      toast.info(`Viewing details for ${date}`);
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Work Session Analytics</h1>
          <p className="text-muted-foreground">
            Analyze productivity patterns and work session data
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={() => exportData('csv')}>
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
          <Button variant="outline" onClick={() => exportData('pdf')}>
            <Download className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium">Date Range:</span>
              <DatePickerWithRange
                date={dateRange}
                setDate={setDateRange}
              />
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium">User:</span>
              <Select value={selectedUser} onValueChange={setSelectedUser}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Select user" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Users</SelectItem>
                  {users.map((user) => (
                    <SelectItem key={user.id} value={user.id}>
                      {user.full_name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* KPIs */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Hours</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analyticsData?.kpis.totalHours || 0}</div>
            <p className="text-xs text-muted-foreground">
              +2.1% from last period
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Session Length</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analyticsData?.kpis.avgSessionLength.toFixed(1) || 0}h</div>
            <p className="text-xs text-muted-foreground">
              +0.3h from last period
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">On Time %</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analyticsData?.kpis.onTimePercentage || 0}%</div>
            <p className="text-xs text-muted-foreground">
              +5% from last period
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Exceptions</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analyticsData?.kpis.exceptions || 0}</div>
            <p className="text-xs text-muted-foreground">
              -2 from last period
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <Tabs defaultValue="daily" className="space-y-4">
        <TabsList>
          <TabsTrigger value="daily">Daily Activity</TabsTrigger>
          <TabsTrigger value="productivity">Productivity Trend</TabsTrigger>
          <TabsTrigger value="heatmap">Clock Events Heatmap</TabsTrigger>
          <TabsTrigger value="apps">Top Applications</TabsTrigger>
        </TabsList>

        <TabsContent value="daily" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Daily Active vs Idle Time</CardTitle>
              <CardDescription>
                Click on a bar to view detailed session information
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={analyticsData?.dailyData || []}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Bar 
                    dataKey="activeHours" 
                    fill="#0088FE" 
                    name="Active Hours"
                    onClick={(data) => handleDateClick(data.date)}
                    style={{ cursor: 'pointer' }}
                  />
                  <Bar 
                    dataKey="idleHours" 
                    fill="#FF8042" 
                    name="Idle Hours"
                    onClick={(data) => handleDateClick(data.date)}
                    style={{ cursor: 'pointer' }}
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="productivity" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Productivity Score Trend</CardTitle>
              <CardDescription>
                Daily productivity scores over time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={analyticsData?.dailyData || []}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="productivityScore" 
                    stroke="#00C49F" 
                    strokeWidth={2}
                    dot={{ fill: '#00C49F', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="heatmap" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Clock Events Heatmap</CardTitle>
              <CardDescription>
                Clock in/out events by day and hour
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-1">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                  <div key={day} className="text-center text-sm font-medium p-2">
                    {day}
                  </div>
                ))}
                {Array.from({ length: 24 }, (_, hour) => 
                  ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => {
                    const data = analyticsData?.heatmapData.find(
                      d => d.day === day && d.hour === hour
                    );
                    const count = data?.count || 0;
                    const intensity = Math.min(count * 20, 100);
                    return (
                      <div
                        key={`${day}-${hour}`}
                        className="w-8 h-8 border border-gray-200 flex items-center justify-center text-xs"
                        style={{
                          backgroundColor: count > 0 ? `rgba(0, 136, 254, ${intensity / 100})` : 'transparent',
                          color: count > 0 ? 'white' : 'inherit',
                        }}
                        title={`${day} ${hour}:00 - ${count} events`}
                      >
                        {count > 0 ? count : ''}
                      </div>
                    );
                  })
                ).flat()}
              </div>
              <div className="mt-4 text-center text-sm text-muted-foreground">
                Hour of day →
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="apps" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Top Applications</CardTitle>
              <CardDescription>
                Most used applications during work hours
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <PieChart>
                  <Pie
                    data={analyticsData?.topApps || []}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ app, percentage }) => `${app} ${percentage}%`}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="hours"
                  >
                    {(analyticsData?.topApps || []).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Exception Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Exception Summary</CardTitle>
          <CardDescription>
            Recent exceptions that need attention
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="flex items-center space-x-2">
              <Badge variant="destructive">{analyticsData?.kpis.lateStarts || 0}</Badge>
              <span className="text-sm">Late Starts</span>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="destructive">{analyticsData?.kpis.missedClockOuts || 0}</Badge>
              <span className="text-sm">Missed Clock Outs</span>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary">{analyticsData?.kpis.exceptions || 0}</Badge>
              <span className="text-sm">Total Exceptions</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

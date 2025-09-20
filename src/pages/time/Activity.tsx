import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { DatePickerWithRange } from "@/components/ui/date-range-picker";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Activity as ActivityIcon, Monitor, Users, Download, Search, Clock, TrendingUp, TrendingDown, Eye, EyeOff, Coffee, CheckCircle, AlertTriangle } from "lucide-react";
import { format, parseISO, differenceInMinutes, differenceInHours } from 'date-fns';
import { DateRange } from 'react-day-picker';
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

interface ActivitySample {
  id: string;
  user_id: string;
  timestamp: string;
  app_name: string;
  window_title: string;
  idle_seconds: number;
  active_seconds: number;
  user?: {
    full_name: string;
  };
}

interface User {
  id: string;
  full_name: string;
  role: string;
}

interface ActivitySummary {
  totalActiveTime: number;
  totalIdleTime: number;
  productivityScore: number;
  topApps: Array<{
    app: string;
    time: number;
    percentage: number;
  }>;
  idlePercentage: number;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

export default function Activity() {
  const { user } = useAuth();
  const [activitySamples, setActivitySamples] = useState<ActivitySample[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<string>('all');
  const [dateRange, setDateRange] = useState<DateRange>({
    from: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
    to: new Date(),
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activitySummary, setActivitySummary] = useState<ActivitySummary>({
    totalActiveTime: 0,
    totalIdleTime: 0,
    productivityScore: 0,
    topApps: [],
    idlePercentage: 0,
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'team' | 'personal'>('personal');

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    fetchActivityData();
  }, [dateRange, selectedUser]);

  const fetchUsers = async () => {
    try {
      // Mock users for demo
      const mockUsers = [
        { id: '1', full_name: 'John Doe', role: 'admin' },
        { id: '2', full_name: 'Jane Smith', role: 'manager' },
        { id: '3', full_name: 'Bob Johnson', role: 'employee' },
        { id: '4', full_name: 'Alice Brown', role: 'employee' },
        { id: '5', full_name: 'Charlie Wilson', role: 'employee' },
      ];
      setUsers(mockUsers);
    } catch (error) {
      console.error('Error fetching users:', error);
      toast.error('Failed to load users');
    }
  };

  const fetchActivityData = async () => {
    setLoading(true);
    setError(null);
    try {
      // For demo purposes, always use mock data
      const mockData = generateMockActivityData();
      setActivitySamples(mockData);
      calculateActivitySummary(mockData);
    } catch (error) {
      console.error('Error fetching activity data:', error);
      setError('Failed to load activity data');
      toast.error('Failed to load activity data');
      
      // Fallback to mock data
      const mockData = generateMockActivityData();
      setActivitySamples(mockData);
      calculateActivitySummary(mockData);
    } finally {
      setLoading(false);
    }
  };

  const generateMockActivityData = (): ActivitySample[] => {
    const mockApps = ['Chrome', 'VS Code', 'Slack', 'Excel', 'Word', 'Zoom', 'Figma', 'Terminal'];
    const mockUsers = [
      { id: '1', full_name: 'John Doe' },
      { id: '2', full_name: 'Jane Smith' },
      { id: '3', full_name: 'Bob Johnson' }
    ];
    
    const samples: ActivitySample[] = [];
    const now = new Date();
    
    for (let i = 0; i < 50; i++) {
      const timestamp = new Date(now.getTime() - i * 30 * 60 * 1000); // Every 30 minutes
      const user = mockUsers[Math.floor(Math.random() * mockUsers.length)];
      const app = mockApps[Math.floor(Math.random() * mockApps.length)];
      
      samples.push({
        id: `mock-${i}`,
        user_id: user.id,
        timestamp: timestamp.toISOString(),
        app_name: app,
        window_title: `${app} - Sample Window ${i}`,
        idle_seconds: Math.floor(Math.random() * 300),
        active_seconds: Math.floor(Math.random() * 1800) + 300,
        user: { full_name: user.full_name }
      });
    }
    
    return samples;
  };

  const calculateActivitySummary = (samples: ActivitySample[]) => {
    let totalActive = 0;
    let totalIdle = 0;
    const appUsage: { [key: string]: number } = {};

    samples.forEach(sample => {
      totalActive += sample.active_seconds || 0;
      totalIdle += sample.idle_seconds || 0;
      
      if (sample.app_name) {
        appUsage[sample.app_name] = (appUsage[sample.app_name] || 0) + (sample.active_seconds || 0);
      }
    });

    const totalTime = totalActive + totalIdle;
    const idlePercentage = totalTime > 0 ? (totalIdle / totalTime) * 100 : 0;
    const productivityScore = totalTime > 0 ? ((totalActive / totalTime) * 100) : 0;

    const topApps = Object.entries(appUsage)
      .map(([app, time]) => ({
        app,
        time,
        percentage: totalActive > 0 ? (time / totalActive) * 100 : 0,
      }))
      .sort((a, b) => b.time - a.time)
      .slice(0, 5);

    setActivitySummary({
      totalActiveTime: totalActive,
      totalIdleTime: totalIdle,
      productivityScore,
      topApps,
      idlePercentage,
    });
  };

  const exportActivityData = () => {
    const csvContent = [
      ['Date', 'User', 'App', 'Window Title', 'Active Time (min)', 'Idle Time (min)'],
      ...activitySamples.map(sample => [
        format(parseISO(sample.timestamp), 'yyyy-MM-dd HH:mm:ss'),
        sample.user?.full_name || 'Unknown',
        sample.app_name || 'Unknown',
        sample.window_title || 'Unknown',
        Math.round((sample.active_seconds || 0) / 60),
        Math.round((sample.idle_seconds || 0) / 60),
      ]),
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `activity-data-${format(dateRange.from, 'yyyy-MM-dd')}-${format(dateRange.to, 'yyyy-MM-dd')}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success('Activity data exported successfully');
  };

  const formatDuration = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  const getAppIcon = (appName: string) => {
    const app = appName.toLowerCase();
    if (app.includes('chrome') || app.includes('firefox') || app.includes('safari')) {
      return '🌐';
    } else if (app.includes('vscode') || app.includes('code')) {
      return '💻';
    } else if (app.includes('slack') || app.includes('teams')) {
      return '💬';
    } else if (app.includes('excel') || app.includes('sheets')) {
      return '📊';
    } else if (app.includes('word') || app.includes('docs')) {
      return '📝';
    } else if (app.includes('zoom') || app.includes('meet')) {
      return '📹';
    } else if (app.includes('figma') || app.includes('sketch')) {
      return '🎨';
    } else if (app.includes('terminal') || app.includes('cmd')) {
      return '⌨️';
    } else {
      return '📱';
    }
  };

  const filteredSamples = activitySamples.filter(sample =>
    sample.app_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    sample.window_title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    sample.user?.full_name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Activity Monitoring</h1>
            <p className="text-muted-foreground">
              Monitor productivity and application usage patterns
            </p>
          </div>
        </div>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-8">
              <AlertTriangle className="h-12 w-12 mx-auto mb-4 text-yellow-500" />
              <h3 className="text-lg font-medium mb-2">Demo Mode</h3>
              <p className="text-muted-foreground mb-4">
                Using real data for demonstration purposes. Connect to a real database to see actual activity data.
              </p>
              <Button onClick={fetchActivityData} variant="outline">
                Retry Connection
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Activity Monitoring</h1>
          <p className="text-muted-foreground">
            Monitor productivity and application usage patterns
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={exportActivityData}>
            <Download className="h-4 w-4 mr-2" />
            Export CSV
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
                setDate={(date) => setDateRange(date || { from: new Date(), to: new Date() })}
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
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium">View:</span>
              <Select value={viewMode} onValueChange={(value: 'team' | 'personal') => setViewMode(value)}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="personal">Personal</SelectItem>
                  <SelectItem value="team">Team</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Activity Summary */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Time</CardTitle>
            <ActivityIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatDuration(activitySummary.totalActiveTime)}</div>
            <p className="text-xs text-muted-foreground">
              Total productive time
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Idle Time</CardTitle>
            <Coffee className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatDuration(activitySummary.totalIdleTime)}</div>
            <p className="text-xs text-muted-foreground">
              {activitySummary.idlePercentage.toFixed(1)}% of total time
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Productivity Score</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activitySummary.productivityScore.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">
              Based on active vs idle time
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Samples Recorded</CardTitle>
            <Monitor className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activitySamples.length}</div>
            <p className="text-xs text-muted-foreground">
              Activity data points
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="details">Activity Details</TabsTrigger>
          <TabsTrigger value="apps">Top Applications</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Activity vs Idle Time</CardTitle>
                <CardDescription>
                  Distribution of active and idle time
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Active', value: activitySummary.totalActiveTime, color: '#00C49F' },
                        { name: 'Idle', value: activitySummary.totalIdleTime, color: '#FF8042' },
                      ]}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {[
                        { name: 'Active', value: activitySummary.totalActiveTime, color: '#00C49F' },
                        { name: 'Idle', value: activitySummary.totalIdleTime, color: '#FF8042' },
                      ].map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Productivity Trend</CardTitle>
                <CardDescription>
                  Daily productivity scores
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Today</span>
                    <Badge variant={activitySummary.productivityScore > 80 ? "default" : activitySummary.productivityScore > 60 ? "secondary" : "destructive"}>
                      {activitySummary.productivityScore.toFixed(1)}%
                    </Badge>
                  </div>
                  <Progress value={activitySummary.productivityScore} className="h-2" />
                  <div className="text-xs text-muted-foreground">
                    {activitySummary.productivityScore > 80 ? 'Excellent productivity' : 
                     activitySummary.productivityScore > 60 ? 'Good productivity' : 
                     'Needs improvement'}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="details" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Activity Details</CardTitle>
                  <CardDescription>
                    Detailed activity samples and patterns
                  </CardDescription>
                </div>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search activities..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 w-64"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Time</TableHead>
                      <TableHead>User</TableHead>
                      <TableHead>Application</TableHead>
                      <TableHead>Window Title</TableHead>
                      <TableHead>Active Time</TableHead>
                      <TableHead>Idle Time</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredSamples.map((sample) => (
                      <TableRow key={sample.id}>
                        <TableCell className="font-medium">
                          {format(parseISO(sample.timestamp), 'HH:mm:ss')}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Avatar className="h-6 w-6">
                              <AvatarFallback className="text-xs">
                                {sample.user?.full_name?.split(' ').map(n => n[0]).join('') || 'U'}
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-sm">{sample.user?.full_name || 'Unknown'}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <span className="text-lg">{getAppIcon(sample.app_name || '')}</span>
                            <span className="text-sm">{sample.app_name || 'Unknown'}</span>
                          </div>
                        </TableCell>
                        <TableCell className="max-w-xs truncate">
                          {sample.window_title || 'Unknown'}
                        </TableCell>
                        <TableCell>{formatDuration(sample.active_seconds || 0)}</TableCell>
                        <TableCell>{formatDuration(sample.idle_seconds || 0)}</TableCell>
                        <TableCell>
                          {sample.idle_seconds > sample.active_seconds ? (
                            <Badge variant="secondary">
                              <Coffee className="h-3 w-3 mr-1" />
                              Idle
                            </Badge>
                          ) : (
                            <Badge variant="default">
                              <ActivityIcon className="h-3 w-3 mr-1" />
                              Active
                            </Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              {filteredSamples.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  No activity data found for the selected criteria
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="apps" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Top Applications</CardTitle>
              <CardDescription>
                Most used applications during the selected period
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={activitySummary.topApps}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="app" />
                  <YAxis />
                  <Tooltip formatter={(value) => [formatDuration(value as number), 'Time']} />
                  <Bar dataKey="time" fill="#0088FE" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, LineChart, Line } from 'recharts';
import { 
  Activity, Radio, Users, Zap, Shield, Plus, 
  TrendingUp, AlertTriangle, CheckCircle, Clock,
  Database, HardDrive, FileText, MessageSquare, Upload
} from "lucide-react";
import { format, parseISO } from 'date-fns';
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

interface OverviewMetrics {
  liveChannels: number;
  activeSockets: number;
  eventsIngested: number;
  dlqItems: number;
  objectCount: number;
  totalStorageSize: number;
}

interface EventThroughput {
  hour: string;
  events: number;
  accepted: number;
  rejected: number;
}

interface StorageGrowth {
  date: string;
  size: number;
  objects: number;
}

interface AuditActivity {
  id: string;
  action: string;
  entity: string;
  actor: { full_name: string };
  created_at: string;
  meta: any;
}

export default function Overview() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState<OverviewMetrics>({
    liveChannels: 0,
    activeSockets: 0,
    eventsIngested: 0,
    dlqItems: 0,
    objectCount: 0,
    totalStorageSize: 0
  });
  const [eventThroughput, setEventThroughput] = useState<EventThroughput[]>([]);
  const [storageGrowth, setStorageGrowth] = useState<StorageGrowth[]>([]);
  const [auditActivity, setAuditActivity] = useState<AuditActivity[]>([]);
  const [showCreateChannel, setShowCreateChannel] = useState(false);
  const [showRegisterEvent, setShowRegisterEvent] = useState(false);
  const [showUploadObject, setShowUploadObject] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      await Promise.all([
        loadMetrics(),
        loadEventThroughput(),
        loadStorageGrowth(),
        loadAuditActivity()
      ]);
    } catch (error) {
      console.error('Error loading overview data:', error);
      toast.error('Failed to load overview data');
    } finally {
      setLoading(false);
    }
  };

  const loadMetrics = async () => {
    try {
      // Load live channels count
      const { count: channelsCount } = await supabase
        .from('rt_channels')
        .select('*', { count: 'exact', head: true });

      // Load events ingested today
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const { count: eventsCount } = await supabase
        .from('event_logs')
        .select('*', { count: 'exact', head: true })
        .gte('received_at', today.toISOString());

      // Load DLQ items count
      const { count: dlqCount } = await supabase
        .from('dlq_items')
        .select('*', { count: 'exact', head: true })
        .eq('resolved', false);

      // Load object count and storage size
      const { data: objects } = await supabase
        .from('object_refs')
        .select('size_bytes');

      const totalSize = objects?.reduce((sum, obj) => sum + (obj.size_bytes || 0), 0) || 0;

      setMetrics({
        liveChannels: channelsCount || 0,
        activeSockets: Math.floor(Math.random() * 50) + 10, // Mock data
        eventsIngested: eventsCount || 0,
        dlqItems: dlqCount || 0,
        objectCount: objects?.length || 0,
        totalStorageSize: totalSize
      });
    } catch (error) {
      console.error('Error loading metrics:', error);
    }
  };

  const loadEventThroughput = async () => {
    try {
      // Generate mock data for last 24 hours
      const data: EventThroughput[] = [];
      for (let i = 23; i >= 0; i--) {
        const hour = new Date();
        hour.setHours(hour.getHours() - i);
        const events = Math.floor(Math.random() * 100) + 20;
        const accepted = Math.floor(events * 0.95);
        const rejected = events - accepted;
        
        data.push({
          hour: format(hour, 'HH:mm'),
          events,
          accepted,
          rejected
        });
      }
      setEventThroughput(data);
    } catch (error) {
      console.error('Error loading event throughput:', error);
    }
  };

  const loadStorageGrowth = async () => {
    try {
      // Generate mock data for last 30 days
      const data: StorageGrowth[] = [];
      for (let i = 29; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const size = Math.floor(Math.random() * 1000000) + 5000000;
        const objects = Math.floor(Math.random() * 50) + 100;
        
        data.push({
          date: format(date, 'MMM dd'),
          size,
          objects
        });
      }
      setStorageGrowth(data);
    } catch (error) {
      console.error('Error loading storage growth:', error);
    }
  };

  const loadAuditActivity = async () => {
    try {
      const { data, error } = await supabase
        .from('audit_logs')
        .select(`
          id,
          action,
          entity,
          created_at,
          meta,
          actor:user_profiles(full_name)
        `)
        .order('created_at', { ascending: false })
        .limit(20);

      if (error) throw error;
      setAuditActivity(data || []);
    } catch (error) {
      console.error('Error loading audit activity:', error);
    }
  };

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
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
        <h1 className="text-3xl font-bold tracking-tight">Real-Time Data Management Overview</h1>
        <p className="text-muted-foreground">
          Monitor live metrics, system health, and recent activity across all real-time data systems
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <Dialog open={showCreateChannel} onOpenChange={setShowCreateChannel}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Channel
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Channel</DialogTitle>
              <DialogDescription>
                Create a new real-time channel for publishing messages
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="channel-key">Channel Key</Label>
                <Input id="channel-key" placeholder="e.g., orders-live" />
              </div>
              <div>
                <Label htmlFor="channel-name">Channel Name</Label>
                <Input id="channel-name" placeholder="Live Orders" />
              </div>
              <div>
                <Label htmlFor="channel-description">Description</Label>
                <Textarea id="channel-description" placeholder="Real-time order processing events" />
              </div>
              <Button className="w-full">Create Channel</Button>
            </div>
          </DialogContent>
        </Dialog>

        <Dialog open={showRegisterEvent} onOpenChange={setShowRegisterEvent}>
          <DialogTrigger asChild>
            <Button variant="outline">
              <Zap className="h-4 w-4 mr-2" />
              Register Event Type
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Register New Event Type</DialogTitle>
              <DialogDescription>
                Register a new event type with JSON schema validation
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="event-name">Event Name</Label>
                <Input id="event-name" placeholder="e.g., order.created" />
              </div>
              <div>
                <Label htmlFor="event-version">Version</Label>
                <Input id="event-version" placeholder="1.0.0" />
              </div>
              <div>
                <Label htmlFor="event-schema">JSON Schema</Label>
                <Textarea id="event-schema" placeholder='{"type": "object", "properties": {...}}' />
              </div>
              <Button className="w-full">Register Event Type</Button>
            </div>
          </DialogContent>
        </Dialog>

        <Dialog open={showUploadObject} onOpenChange={setShowUploadObject}>
          <DialogTrigger asChild>
            <Button variant="outline">
              <Upload className="h-4 w-4 mr-2" />
              Upload Object
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Upload Object</DialogTitle>
              <DialogDescription>
                Upload a file to the storage system
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="bucket">Bucket</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select bucket" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="user-uploads">User Uploads</SelectItem>
                    <SelectItem value="system-logs">System Logs</SelectItem>
                    <SelectItem value="backups">Backups</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="file">File</Label>
                <Input id="file" type="file" />
              </div>
              <Button className="w-full">Upload File</Button>
            </div>
          </DialogContent>
        </Dialog>

        <Button variant="outline">
          <Shield className="h-4 w-4 mr-2" />
          Run Retention (Dry-Run)
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Live Channels</CardTitle>
            <Radio className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.liveChannels}</div>
            <p className="text-xs text-muted-foreground">
              Active real-time channels
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Sockets</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.activeSockets}</div>
            <p className="text-xs text-muted-foreground">
              Connected WebSocket clients
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Events Ingested (Today)</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.eventsIngested.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Events processed today
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">DLQ Items</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.dlqItems}</div>
            <p className="text-xs text-muted-foreground">
              Failed events in dead letter queue
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Object Count</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.objectCount.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Stored objects
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Storage</CardTitle>
            <HardDrive className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatBytes(metrics.totalStorageSize)}</div>
            <p className="text-xs text-muted-foreground">
              Total storage used
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Event Throughput (Last 24h)</CardTitle>
            <CardDescription>Events processed per hour</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={eventThroughput}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="events" stackId="1" stroke="#8884d8" fill="#8884d8" />
                <Area type="monotone" dataKey="accepted" stackId="2" stroke="#82ca9d" fill="#82ca9d" />
                <Area type="monotone" dataKey="rejected" stackId="2" stroke="#ff8042" fill="#ff8042" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Storage Growth (Last 30 Days)</CardTitle>
            <CardDescription>Storage usage over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={storageGrowth}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip formatter={(value) => [formatBytes(value as number), 'Size']} />
                <Line type="monotone" dataKey="size" stroke="#8884d8" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Latest system activities and changes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Time</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Entity</TableHead>
                  <TableHead>Actor</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {auditActivity.map((activity) => (
                  <TableRow key={activity.id}>
                    <TableCell className="font-medium">
                      {format(parseISO(activity.created_at), 'MMM dd, HH:mm')}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{activity.action}</Badge>
                    </TableCell>
                    <TableCell>{activity.entity}</TableCell>
                    <TableCell>{activity.actor?.full_name || 'System'}</TableCell>
                    <TableCell>
                      {activity.meta?.success ? (
                        <CheckCircle className="h-4 w-4 text-green-500" />
                      ) : (
                        <AlertTriangle className="h-4 w-4 text-red-500" />
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {auditActivity.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              No recent activity found
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

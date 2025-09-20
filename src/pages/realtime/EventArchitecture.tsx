import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { 
  Zap, Plus, Send, CheckCircle, XCircle, AlertTriangle,
  RefreshCw, Download, Search, FileText, Database,
  TrendingUp, Clock, Eye, EyeOff
} from "lucide-react";
import { format, parseISO } from 'date-fns';
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

interface EventType {
  id: string;
  name: string;
  version: string;
  schema: any;
  created_at: string;
}

interface EventLog {
  id: string;
  event_type: string;
  version: string;
  payload: any;
  status: 'ACCEPTED' | 'REJECTED' | 'DLQ' | 'REPLAYED';
  error?: string;
  occurred_at: string;
  received_at: string;
}

interface DLQItem {
  id: string;
  event_log_id: string;
  reason: string;
  created_at: string;
  resolved: boolean;
  event_log: EventLog;
}

interface EventMetrics {
  totalEvents: number;
  acceptedEvents: number;
  rejectedEvents: number;
  dlqItems: number;
  topEventTypes: Array<{ name: string; count: number }>;
  latencyP95: number;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

export default function EventArchitecture() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [eventTypes, setEventTypes] = useState<EventType[]>([]);
  const [eventLogs, setEventLogs] = useState<EventLog[]>([]);
  const [dlqItems, setDlqItems] = useState<DLQItem[]>([]);
  const [metrics, setMetrics] = useState<EventMetrics>({
    totalEvents: 0,
    acceptedEvents: 0,
    rejectedEvents: 0,
    dlqItems: 0,
    topEventTypes: [],
    latencyP95: 0
  });
  const [selectedEventType, setSelectedEventType] = useState<EventType | null>(null);
  const [showRegisterEvent, setShowRegisterEvent] = useState(false);
  const [showIngestSimulator, setShowIngestSimulator] = useState(false);
  const [ingestEventType, setIngestEventType] = useState('');
  const [ingestVersion, setIngestVersion] = useState('');
  const [ingestPayload, setIngestPayload] = useState('');
  const [ingestOccurredAt, setIngestOccurredAt] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      await Promise.all([
        loadEventTypes(),
        loadEventLogs(),
        loadDLQItems(),
        loadMetrics()
      ]);
    } catch (error) {
      console.error('Error loading data:', error);
      toast.error('Failed to load event architecture data');
    } finally {
      setLoading(false);
    }
  };

  const loadEventTypes = async () => {
    try {
      const { data, error } = await supabase
        .from('event_types')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setEventTypes(data || []);
    } catch (error) {
      console.error('Error loading event types:', error);
    }
  };

  const loadEventLogs = async () => {
    try {
      const { data, error } = await supabase
        .from('event_logs')
        .select('*')
        .order('received_at', { ascending: false })
        .limit(100);

      if (error) throw error;
      setEventLogs(data || []);
    } catch (error) {
      console.error('Error loading event logs:', error);
    }
  };

  const loadDLQItems = async () => {
    try {
      const { data, error } = await supabase
        .from('dlq_items')
        .select(`
          id,
          event_log_id,
          reason,
          created_at,
          resolved,
          event_log:event_logs(*)
        `)
        .eq('resolved', false)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setDlqItems(data || []);
    } catch (error) {
      console.error('Error loading DLQ items:', error);
    }
  };

  const loadMetrics = async () => {
    try {
      // Mock metrics data
      const mockMetrics: EventMetrics = {
        totalEvents: 15420,
        acceptedEvents: 14649,
        rejectedEvents: 771,
        dlqItems: 45,
        topEventTypes: [
          { name: 'order.created', count: 5234 },
          { name: 'user.login', count: 3120 },
          { name: 'payment.processed', count: 2890 },
          { name: 'inventory.updated', count: 2156 },
          { name: 'system.alert', count: 2020 }
        ],
        latencyP95: 125
      };
      setMetrics(mockMetrics);
    } catch (error) {
      console.error('Error loading metrics:', error);
    }
  };

  const registerEventType = async (name: string, version: string, schema: string) => {
    try {
      let parsedSchema;
      try {
        parsedSchema = JSON.parse(schema);
      } catch {
        toast.error('Invalid JSON schema');
        return;
      }

      const { error } = await supabase
        .from('event_types')
        .insert({
          name,
          version,
          schema: parsedSchema
        });

      if (error) throw error;

      toast.success('Event type registered successfully');
      setShowRegisterEvent(false);
      loadEventTypes();
    } catch (error) {
      console.error('Error registering event type:', error);
      toast.error('Failed to register event type');
    }
  };

  const ingestEvent = async () => {
    try {
      let payload;
      try {
        payload = JSON.parse(ingestPayload);
      } catch {
        toast.error('Invalid JSON payload');
        return;
      }

      const occurredAt = ingestOccurredAt || new Date().toISOString();

      const { error } = await supabase
        .from('event_logs')
        .insert({
          event_type: ingestEventType,
          version: ingestVersion,
          payload,
          status: 'ACCEPTED',
          occurred_at: occurredAt
        });

      if (error) throw error;

      toast.success('Event ingested successfully');
      setShowIngestSimulator(false);
      setIngestPayload('');
      loadEventLogs();
      loadMetrics();
    } catch (error) {
      console.error('Error ingesting event:', error);
      toast.error('Failed to ingest event');
    }
  };

  const replayEvent = async (eventLogId: string) => {
    try {
      const { error } = await supabase
        .from('event_logs')
        .update({ status: 'REPLAYED' })
        .eq('id', eventLogId);

      if (error) throw error;

      toast.success('Event replayed successfully');
      loadEventLogs();
      loadDLQItems();
      loadMetrics();
    } catch (error) {
      console.error('Error replaying event:', error);
      toast.error('Failed to replay event');
    }
  };

  const resolveDLQItem = async (dlqItemId: string) => {
    try {
      const { error } = await supabase
        .from('dlq_items')
        .update({ resolved: true })
        .eq('id', dlqItemId);

      if (error) throw error;

      toast.success('DLQ item resolved successfully');
      loadDLQItems();
      loadMetrics();
    } catch (error) {
      console.error('Error resolving DLQ item:', error);
      toast.error('Failed to resolve DLQ item');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACCEPTED': return 'bg-green-100 text-green-800';
      case 'REJECTED': return 'bg-red-100 text-red-800';
      case 'DLQ': return 'bg-yellow-100 text-yellow-800';
      case 'REPLAYED': return 'bg-blue-100 text-blue-800';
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
        <h1 className="text-3xl font-bold tracking-tight">Event Architecture</h1>
        <p className="text-muted-foreground">
          Manage event schemas, monitor ingestion, and handle dead letter queues
        </p>
      </div>

      {/* Metrics Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Events</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.totalEvents.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              All time events processed
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Accepted</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.acceptedEvents.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              {((metrics.acceptedEvents / metrics.totalEvents) * 100).toFixed(1)}% success rate
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rejected</CardTitle>
            <XCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.rejectedEvents.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Failed validation or processing
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">DLQ Items</CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.dlqItems}</div>
            <p className="text-xs text-muted-foreground">
              Pending resolution
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="schema" className="w-full">
        <TabsList>
          <TabsTrigger value="schema">Schema Registry</TabsTrigger>
          <TabsTrigger value="ingest">Ingest Simulator</TabsTrigger>
          <TabsTrigger value="dlq">DLQ Manager</TabsTrigger>
          <TabsTrigger value="metrics">Metrics</TabsTrigger>
        </TabsList>

        {/* Schema Registry */}
        <TabsContent value="schema" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Event Type Schemas</h2>
            <Dialog open={showRegisterEvent} onOpenChange={setShowRegisterEvent}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Register Event Type
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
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
                    <Textarea
                      id="event-schema"
                      placeholder='{"type": "object", "properties": {...}}'
                      rows={10}
                    />
                  </div>
                  <Button className="w-full" onClick={() => registerEventType('test.event', '1.0.0', '{"type": "object"}')}>
                    Register Event Type
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {eventTypes.map((eventType) => (
              <Card key={eventType.id}>
                <CardHeader>
                  <CardTitle className="text-lg">{eventType.name}</CardTitle>
                  <CardDescription>Version {eventType.version}</CardDescription>
                </CardHeader>
                <CardContent>
                  <pre className="text-xs bg-muted p-2 rounded overflow-x-auto">
                    {JSON.stringify(eventType.schema, null, 2)}
                  </pre>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Ingest Simulator */}
        <TabsContent value="ingest" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Event Ingestion Simulator</h2>
            <Dialog open={showIngestSimulator} onOpenChange={setShowIngestSimulator}>
              <DialogTrigger asChild>
                <Button>
                  <Send className="h-4 w-4 mr-2" />
                  Send Test Event
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Send Test Event</DialogTitle>
                  <DialogDescription>
                    Send a test event to validate schema and processing
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="ingest-event-type">Event Type</Label>
                    <Select value={ingestEventType} onValueChange={setIngestEventType}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select event type" />
                      </SelectTrigger>
                      <SelectContent>
                        {eventTypes.map((et) => (
                          <SelectItem key={et.id} value={et.name}>
                            {et.name} (v{et.version})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="ingest-version">Version</Label>
                    <Input
                      id="ingest-version"
                      value={ingestVersion}
                      onChange={(e) => setIngestVersion(e.target.value)}
                      placeholder="1.0.0"
                    />
                  </div>
                  <div>
                    <Label htmlFor="ingest-payload">JSON Payload</Label>
                    <Textarea
                      id="ingest-payload"
                      value={ingestPayload}
                      onChange={(e) => setIngestPayload(e.target.value)}
                      placeholder='{"key": "value"}'
                      rows={8}
                    />
                  </div>
                  <div>
                    <Label htmlFor="ingest-occurred-at">Occurred At (optional)</Label>
                    <Input
                      id="ingest-occurred-at"
                      type="datetime-local"
                      value={ingestOccurredAt}
                      onChange={(e) => setIngestOccurredAt(e.target.value)}
                    />
                  </div>
                  <Button className="w-full" onClick={ingestEvent}>
                    <Send className="h-4 w-4 mr-2" />
                    Send Event
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Recent Event Logs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Event Type</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Occurred At</TableHead>
                      <TableHead>Received At</TableHead>
                      <TableHead>Error</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {eventLogs.slice(0, 20).map((log) => (
                      <TableRow key={log.id}>
                        <TableCell className="font-medium">
                          {log.event_type} (v{log.version})
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(log.status)}>
                            {log.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {format(parseISO(log.occurred_at), 'MMM dd, HH:mm:ss')}
                        </TableCell>
                        <TableCell>
                          {format(parseISO(log.received_at), 'MMM dd, HH:mm:ss')}
                        </TableCell>
                        <TableCell>
                          {log.error && (
                            <span className="text-red-600 text-sm">{log.error}</span>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* DLQ Manager */}
        <TabsContent value="dlq" className="space-y-4">
          <h2 className="text-xl font-semibold">Dead Letter Queue Manager</h2>
          
          <Card>
            <CardHeader>
              <CardTitle>Failed Events</CardTitle>
              <CardDescription>
                Events that failed processing and require manual intervention
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Event Type</TableHead>
                      <TableHead>Reason</TableHead>
                      <TableHead>Created At</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {dlqItems.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell className="font-medium">
                          {item.event_log.event_type} (v{item.event_log.version})
                        </TableCell>
                        <TableCell>{item.reason}</TableCell>
                        <TableCell>
                          {format(parseISO(item.created_at), 'MMM dd, HH:mm:ss')}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => replayEvent(item.event_log_id)}
                            >
                              <RefreshCw className="h-4 w-4 mr-1" />
                              Replay
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => resolveDLQItem(item.id)}
                            >
                              <CheckCircle className="h-4 w-4 mr-1" />
                              Resolve
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              {dlqItems.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  No DLQ items found
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Metrics */}
        <TabsContent value="metrics" className="space-y-4">
          <h2 className="text-xl font-semibold">Event Metrics</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Top Event Types</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={metrics.topEventTypes} layout="horizontal">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis dataKey="name" type="category" width={120} />
                    <Tooltip />
                    <Bar dataKey="count" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Event Status Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Accepted', value: metrics.acceptedEvents },
                        { name: 'Rejected', value: metrics.rejectedEvents },
                        { name: 'DLQ', value: metrics.dlqItems }
                      ]}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {COLORS.map((color, index) => (
                        <Cell key={`cell-${index}`} fill={color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Performance Metrics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="text-center">
                  <div className="text-2xl font-bold">{metrics.latencyP95}ms</div>
                  <p className="text-sm text-muted-foreground">P95 Latency</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">
                    {((metrics.acceptedEvents / metrics.totalEvents) * 100).toFixed(1)}%
                  </div>
                  <p className="text-sm text-muted-foreground">Success Rate</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">
                    {Math.round(metrics.totalEvents / 24)}/hr
                  </div>
                  <p className="text-sm text-muted-foreground">Average Throughput</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

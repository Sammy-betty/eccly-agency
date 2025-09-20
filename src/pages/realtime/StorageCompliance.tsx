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
import { Switch } from "@/components/ui/switch";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { 
  Shield, Plus, Upload, Download, Trash2, Search, 
  Eye, EyeOff, Lock, Unlock, FileText, Database,
  AlertTriangle, CheckCircle, Clock, Users, Scale,
  HardDrive, File, FolderOpen, Settings
} from "lucide-react";
import { format, parseISO } from 'date-fns';
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

interface Bucket {
  id: string;
  name: string;
  encrypted: boolean;
  retention_days: number;
  created_at: string;
}

interface ObjectRef {
  id: string;
  key: string;
  size_bytes: number;
  content_type: string;
  created_at: string;
  tags: any;
  pii: boolean;
  bucket: { name: string };
}

interface CompliancePolicy {
  id: string;
  key: string;
  title: string;
  body_markdown: string;
  version: string;
  effective_from: string;
  tags: string[];
}

interface ConsentRecord {
  id: string;
  subject_id: string;
  scope: string;
  granted: boolean;
  recorded_at: string;
}

interface StorageMetrics {
  totalBuckets: number;
  totalObjects: number;
  totalSize: number;
  piiObjects: number;
  objectsByType: Array<{ type: string; count: number }>;
  storageGrowth: Array<{ date: string; size: number }>;
}

export default function StorageCompliance() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [buckets, setBuckets] = useState<Bucket[]>([]);
  const [objects, setObjects] = useState<ObjectRef[]>([]);
  const [policies, setPolicies] = useState<CompliancePolicy[]>([]);
  const [consents, setConsents] = useState<ConsentRecord[]>([]);
  const [metrics, setMetrics] = useState<StorageMetrics>({
    totalBuckets: 0,
    totalObjects: 0,
    totalSize: 0,
    piiObjects: 0,
    objectsByType: [],
    storageGrowth: []
  });
  const [selectedBucket, setSelectedBucket] = useState<Bucket | null>(null);
  const [showCreateBucket, setShowCreateBucket] = useState(false);
  const [showUploadObject, setShowUploadObject] = useState(false);
  const [showCreatePolicy, setShowCreatePolicy] = useState(false);
  const [showDSARExport, setShowDSARExport] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [piiFilter, setPiiFilter] = useState<boolean | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [dsarSubjectId, setDsarSubjectId] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      await Promise.all([
        loadBuckets(),
        loadObjects(),
        loadPolicies(),
        loadConsents(),
        loadMetrics()
      ]);
    } catch (error) {
      console.error('Error loading data:', error);
      toast.error('Failed to load storage and compliance data');
    } finally {
      setLoading(false);
    }
  };

  const loadBuckets = async () => {
    try {
      const { data, error } = await supabase
        .from('buckets')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setBuckets(data || []);
    } catch (error) {
      console.error('Error loading buckets:', error);
    }
  };

  const loadObjects = async () => {
    try {
      const { data, error } = await supabase
        .from('object_refs')
        .select(`
          id,
          key,
          size_bytes,
          content_type,
          created_at,
          tags,
          pii,
          bucket:buckets(name)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setObjects(data || []);
    } catch (error) {
      console.error('Error loading objects:', error);
    }
  };

  const loadPolicies = async () => {
    try {
      const { data, error } = await supabase
        .from('compliance_policies')
        .select('*')
        .order('effective_from', { ascending: false });

      if (error) throw error;
      setPolicies(data || []);
    } catch (error) {
      console.error('Error loading policies:', error);
    }
  };

  const loadConsents = async () => {
    try {
      const { data, error } = await supabase
        .from('consent_records')
        .select('*')
        .order('recorded_at', { ascending: false })
        .limit(100);

      if (error) throw error;
      setConsents(data || []);
    } catch (error) {
      console.error('Error loading consents:', error);
    }
  };

  const loadMetrics = async () => {
    try {
      // Mock metrics data
      const mockMetrics: StorageMetrics = {
        totalBuckets: 3,
        totalObjects: 42,
        totalSize: 1567890123, // ~1.5GB
        piiObjects: 8,
        objectsByType: [
          { type: 'image/jpeg', count: 15 },
          { type: 'text/plain', count: 12 },
          { type: 'application/sql', count: 8 },
          { type: 'application/pdf', count: 7 }
        ],
        storageGrowth: [
          { date: 'Jan', size: 1000000000 },
          { date: 'Feb', size: 1200000000 },
          { date: 'Mar', size: 1400000000 },
          { date: 'Apr', size: 1567890123 }
        ]
      };
      setMetrics(mockMetrics);
    } catch (error) {
      console.error('Error loading metrics:', error);
    }
  };

  const createBucket = async (name: string, encrypted: boolean, retentionDays: number) => {
    try {
      const { error } = await supabase
        .from('buckets')
        .insert({
          name,
          encrypted,
          retention_days: retentionDays
        });

      if (error) throw error;

      toast.success('Bucket created successfully');
      setShowCreateBucket(false);
      loadBuckets();
    } catch (error) {
      console.error('Error creating bucket:', error);
      toast.error('Failed to create bucket');
    }
  };

  const uploadObject = async (bucketId: string, file: File) => {
    try {
      // Mock PII detection
      const hasPII = file.name.includes('profile') || file.name.includes('user');
      
      const { error } = await supabase
        .from('object_refs')
        .insert({
          bucket_id: bucketId,
          key: file.name,
          size_bytes: file.size,
          content_type: file.type,
          pii: hasPII,
          tags: { category: 'upload', pii_detected: hasPII }
        });

      if (error) throw error;

      toast.success(`Object uploaded successfully${hasPII ? ' (PII detected)' : ''}`);
      setShowUploadObject(false);
      setSelectedFile(null);
      loadObjects();
      loadMetrics();
    } catch (error) {
      console.error('Error uploading object:', error);
      toast.error('Failed to upload object');
    }
  };

  const deleteObject = async (objectId: string) => {
    try {
      const { error } = await supabase
        .from('object_refs')
        .delete()
        .eq('id', objectId);

      if (error) throw error;

      toast.success('Object deleted successfully');
      loadObjects();
      loadMetrics();
    } catch (error) {
      console.error('Error deleting object:', error);
      toast.error('Failed to delete object');
    }
  };

  const createPolicy = async (key: string, title: string, body: string, version: string) => {
    try {
      const { error } = await supabase
        .from('compliance_policies')
        .insert({
          key,
          title,
          body_markdown: body,
          version,
          effective_from: new Date().toISOString(),
          tags: ['compliance', 'policy']
        });

      if (error) throw error;

      toast.success('Policy created successfully');
      setShowCreatePolicy(false);
      loadPolicies();
    } catch (error) {
      console.error('Error creating policy:', error);
      toast.error('Failed to create policy');
    }
  };

  const generateDSARExport = async (subjectId: string) => {
    try {
      // Mock DSAR export generation
      const exportData = {
        subject_id: subjectId,
        generated_at: new Date().toISOString(),
        data: {
          events: [],
          objects: objects.filter(obj => obj.pii),
          consents: consents.filter(c => c.subject_id === subjectId)
        }
      };

      const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `dsar-export-${subjectId}.json`;
      a.click();
      window.URL.revokeObjectURL(url);

      toast.success('DSAR export generated successfully');
      setShowDSARExport(false);
      setDsarSubjectId('');
    } catch (error) {
      console.error('Error generating DSAR export:', error);
      toast.error('Failed to generate DSAR export');
    }
  };

  const runRetentionDryRun = async () => {
    try {
      // Mock retention dry-run
      const objectsToDelete = objects.filter(obj => {
        const createdAt = new Date(obj.created_at);
        const daysOld = (Date.now() - createdAt.getTime()) / (1000 * 60 * 60 * 24);
        return daysOld > 365; // Objects older than 1 year
      });

      toast.success(`Dry-run complete: ${objectsToDelete.length} objects would be deleted`);
    } catch (error) {
      console.error('Error running retention dry-run:', error);
      toast.error('Failed to run retention dry-run');
    }
  };

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const filteredObjects = objects.filter(obj => {
    const matchesSearch = obj.key.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         obj.bucket.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPiiFilter = piiFilter === null || obj.pii === piiFilter;
    return matchesSearch && matchesPiiFilter;
  });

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
        <h1 className="text-3xl font-bold tracking-tight">Storage & Compliance</h1>
        <p className="text-muted-foreground">
          Manage object storage, PII detection, compliance policies, and data subject rights
        </p>
      </div>

      {/* Metrics Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Buckets</CardTitle>
            <FolderOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.totalBuckets}</div>
            <p className="text-xs text-muted-foreground">
              Storage buckets
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Objects</CardTitle>
            <File className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.totalObjects.toLocaleString()}</div>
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
            <div className="text-2xl font-bold">{formatBytes(metrics.totalSize)}</div>
            <p className="text-xs text-muted-foreground">
              Used storage space
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">PII Objects</CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.piiObjects}</div>
            <p className="text-xs text-muted-foreground">
              Objects with PII detected
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="storage" className="w-full">
        <TabsList>
          <TabsTrigger value="storage">Storage</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
          <TabsTrigger value="dsar">DSAR</TabsTrigger>
          <TabsTrigger value="metrics">Metrics</TabsTrigger>
        </TabsList>

        {/* Storage Management */}
        <TabsContent value="storage" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Storage Management</h2>
            <div className="flex gap-2">
              <Dialog open={showCreateBucket} onOpenChange={setShowCreateBucket}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Create Bucket
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Create New Bucket</DialogTitle>
                    <DialogDescription>
                      Create a new storage bucket with encryption and retention settings
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="bucket-name">Bucket Name</Label>
                      <Input id="bucket-name" placeholder="my-bucket" />
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch id="encrypted" defaultChecked />
                      <Label htmlFor="encrypted">Encrypted at rest</Label>
                    </div>
                    <div>
                      <Label htmlFor="retention-days">Retention Days</Label>
                      <Input id="retention-days" type="number" placeholder="365" defaultValue="365" />
                    </div>
                    <Button className="w-full" onClick={() => createBucket('test-bucket', true, 365)}>
                      Create Bucket
                    </Button>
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
                      Upload a file to storage with automatic PII detection
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="bucket-select">Bucket</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select bucket" />
                        </SelectTrigger>
                        <SelectContent>
                          {buckets.map((bucket) => (
                            <SelectItem key={bucket.id} value={bucket.id}>
                              {bucket.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="file-upload">File</Label>
                      <Input
                        id="file-upload"
                        type="file"
                        onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                      />
                    </div>
                    <Button 
                      className="w-full" 
                      onClick={() => selectedFile && uploadObject(buckets[0]?.id || '', selectedFile)}
                      disabled={!selectedFile}
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Upload File
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {/* Buckets */}
          <Card>
            <CardHeader>
              <CardTitle>Buckets</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Encryption</TableHead>
                      <TableHead>Retention</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {buckets.map((bucket) => (
                      <TableRow key={bucket.id}>
                        <TableCell className="font-medium">{bucket.name}</TableCell>
                        <TableCell>
                          {bucket.encrypted ? (
                            <Badge className="bg-green-100 text-green-800">
                              <Lock className="h-3 w-3 mr-1" />
                              Encrypted
                            </Badge>
                          ) : (
                            <Badge variant="outline">
                              <Unlock className="h-3 w-3 mr-1" />
                              Not Encrypted
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>{bucket.retention_days} days</TableCell>
                        <TableCell>
                          {format(parseISO(bucket.created_at), 'MMM dd, yyyy')}
                        </TableCell>
                        <TableCell>
                          <Button size="sm" variant="outline">
                            <Settings className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          {/* Objects */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Objects</CardTitle>
                <div className="flex gap-2">
                  <div className="relative">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search objects..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-8 w-64"
                    />
                  </div>
                  <Select value={piiFilter?.toString() || 'all'} onValueChange={(value) => setPiiFilter(value === 'all' ? null : value === 'true')}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All</SelectItem>
                      <SelectItem value="true">PII Only</SelectItem>
                      <SelectItem value="false">Non-PII</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Key</TableHead>
                      <TableHead>Bucket</TableHead>
                      <TableHead>Size</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>PII</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredObjects.slice(0, 20).map((obj) => (
                      <TableRow key={obj.id}>
                        <TableCell className="font-medium">{obj.key}</TableCell>
                        <TableCell>{obj.bucket.name}</TableCell>
                        <TableCell>{formatBytes(obj.size_bytes)}</TableCell>
                        <TableCell>{obj.content_type}</TableCell>
                        <TableCell>
                          {obj.pii ? (
                            <Badge className="bg-red-100 text-red-800">
                              <AlertTriangle className="h-3 w-3 mr-1" />
                              PII
                            </Badge>
                          ) : (
                            <Badge variant="outline">Clean</Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          {format(parseISO(obj.created_at), 'MMM dd, yyyy')}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Download className="h-4 w-4" />
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => deleteObject(obj.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Compliance */}
        <TabsContent value="compliance" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Compliance Policies</h2>
            <Dialog open={showCreatePolicy} onOpenChange={setShowCreatePolicy}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Policy
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Create Compliance Policy</DialogTitle>
                  <DialogDescription>
                    Create a new compliance policy with markdown content
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="policy-key">Policy Key</Label>
                    <Input id="policy-key" placeholder="pii-detection" />
                  </div>
                  <div>
                    <Label htmlFor="policy-title">Title</Label>
                    <Input id="policy-title" placeholder="PII Detection Policy" />
                  </div>
                  <div>
                    <Label htmlFor="policy-version">Version</Label>
                    <Input id="policy-version" placeholder="1.0.0" />
                  </div>
                  <div>
                    <Label htmlFor="policy-body">Policy Content (Markdown)</Label>
                    <Textarea
                      id="policy-body"
                      placeholder="# Policy Title\n\nPolicy content in markdown..."
                      rows={10}
                    />
                  </div>
                  <Button className="w-full" onClick={() => createPolicy('test-policy', 'Test Policy', '# Test Policy\n\nContent here', '1.0.0')}>
                    Create Policy
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {/* Policies */}
            <Card>
              <CardHeader>
                <CardTitle>Policies</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {policies.map((policy) => (
                    <div key={policy.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">{policy.title}</h4>
                        <Badge variant="outline">v{policy.version}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        Effective from {format(parseISO(policy.effective_from), 'MMM dd, yyyy')}
                      </p>
                      <div className="prose prose-sm max-w-none">
                        <div dangerouslySetInnerHTML={{ __html: policy.body_markdown }} />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Consents */}
            <Card>
              <CardHeader>
                <CardTitle>Consent Records</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {consents.slice(0, 10).map((consent) => (
                    <div key={consent.id} className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Subject {consent.subject_id}</p>
                          <p className="text-sm text-muted-foreground">{consent.scope}</p>
                        </div>
                        <Badge className={consent.granted ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                          {consent.granted ? 'Granted' : 'Denied'}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {format(parseISO(consent.recorded_at), 'MMM dd, yyyy HH:mm')}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Retention Management */}
          <Card>
            <CardHeader>
              <CardTitle>Retention Management</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                <Button variant="outline" onClick={runRetentionDryRun}>
                  <Eye className="h-4 w-4 mr-2" />
                  Run Retention (Dry-Run)
                </Button>
                <Button variant="outline">
                  <Clock className="h-4 w-4 mr-2" />
                  Schedule Retention
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* DSAR */}
        <TabsContent value="dsar" className="space-y-4">
          <h2 className="text-xl font-semibold">Data Subject Access Requests (DSAR)</h2>
          
          <Card>
            <CardHeader>
              <CardTitle>Generate DSAR Export</CardTitle>
              <CardDescription>
                Generate a comprehensive export of all data related to a specific subject
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="subject-id">Subject ID</Label>
                  <Input
                    id="subject-id"
                    placeholder="Enter subject identifier"
                    value={dsarSubjectId}
                    onChange={(e) => setDsarSubjectId(e.target.value)}
                  />
                </div>
                <Button 
                  onClick={() => generateDSARExport(dsarSubjectId)}
                  disabled={!dsarSubjectId}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Generate Export
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Metrics */}
        <TabsContent value="metrics" className="space-y-4">
          <h2 className="text-xl font-semibold">Storage Metrics</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Objects by Type</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={metrics.objectsByType} layout="horizontal">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis dataKey="type" type="category" width={120} />
                    <Tooltip />
                    <Bar dataKey="count" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Storage Growth</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={metrics.storageGrowth}>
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
        </TabsContent>
      </Tabs>
    </div>
  );
}

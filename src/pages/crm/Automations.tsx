import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { toast } from 'sonner';
import { 
  Plus, Search, Filter, MoreHorizontal, Eye, Edit, Trash2, Zap, Play, Pause, Users, Mail, Calendar, Target,
  Download, FileText, Activity, Clock, CheckCircle, AlertCircle, XCircle, ArrowRight, ArrowLeft, GripVertical,
  PieChart, LineChart, Star, Award, Trophy, MapPin, Globe, Settings, Workflow, Bot, Timer, TrendingUp, BarChart3
} from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

interface Automation {
  id: string;
  name: string;
  description: string | null;
  type: string;
  status: string;
  trigger_type: string;
  trigger_conditions: any;
  steps: any[];
  created_by: string;
  assigned_to: string | null;
  created_at: string;
  updated_at: string;
  last_run: string | null;
  next_run: string | null;
  // Computed fields
  contacts_enrolled?: number;
  contacts_completed?: number;
  contacts_exited?: number;
  success_rate?: number;
  emails_sent?: number;
  emails_opened?: number;
  emails_clicked?: number;
  tasks_created?: number;
  deals_created?: number;
  revenue_generated?: number;
}

const automationTypes = [
  { value: 'email_sequence', label: 'Email Sequence' },
  { value: 'multi_channel', label: 'Multi-Channel' },
  { value: 'task_creation', label: 'Task Creation' },
  { value: 'lead_scoring', label: 'Lead Scoring' },
  { value: 'notification', label: 'Notification' },
  { value: 'webhook', label: 'Webhook' },
  { value: 'conditional_logic', label: 'Conditional Logic' },
  { value: 'data_sync', label: 'Data Sync' }
];

const automationStatuses = [
  { value: 'draft', label: 'Draft', color: 'bg-gray-100 text-gray-800' },
  { value: 'active', label: 'Active', color: 'bg-green-100 text-green-800' },
  { value: 'paused', label: 'Paused', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'completed', label: 'Completed', color: 'bg-blue-100 text-blue-800' },
  { value: 'archived', label: 'Archived', color: 'bg-red-100 text-red-800' }
];

const triggerTypes = [
  { value: 'contact_added', label: 'New Contact Added' },
  { value: 'lead_score_threshold', label: 'Lead Score >= 70' },
  { value: 'deal_stage_changed', label: 'Deal Stage Changed' },
  { value: 'quote_not_responded', label: 'Quote Not Responded' },
  { value: 'form_submitted', label: 'Form Submitted' },
  { value: 'email_opened', label: 'Email Opened' },
  { value: 'email_clicked', label: 'Email Clicked' },
  { value: 'date_based', label: 'Date Based' },
  { value: 'custom_webhook', label: 'Custom Webhook' }
];

export default function Automations() {
  const [automations, setAutomations] = useState<Automation[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [selectedAutomation, setSelectedAutomation] = useState<Automation | null>(null);
  const [viewMode, setViewMode] = useState<'table' | 'workflow' | 'analytics'>('table');
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    type: '',
    status: 'draft',
    trigger_type: '',
    trigger_conditions: {},
    steps: [],
    assigned_to: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      
      // Load automations
      const { data: automationsData, error: automationsError } = await supabase
        .from('automations' as any)
        .select('*')
        .order('created_at', { ascending: false });

      if (automationsError) throw automationsError;

      // Load users for assignment
      const { data: usersData, error: usersError } = await supabase
        .from('user_profiles')
        .select('id, full_name')
        .order('full_name');

      if (usersError) throw usersError;

      // Load automation metrics separately
      const { data: metricsData, error: metricsError } = await supabase
        .from('automation_metrics' as any)
        .select('*');

      if (metricsError) throw metricsError;

      // Process automations data to aggregate metrics
      const processedAutomations = automationsData?.map((automation: any) => {
        const automationMetrics = (metricsData as any[])?.filter((metric: any) => metric.automation_id === automation.id) || [];
        const totalMetrics = automationMetrics.reduce((acc: any, metric: any) => ({
          contacts_enrolled: acc.contacts_enrolled + metric.contacts_enrolled,
          contacts_completed: acc.contacts_completed + metric.contacts_completed,
          contacts_exited: acc.contacts_exited + metric.contacts_exited,
          emails_sent: acc.emails_sent + metric.emails_sent,
          emails_opened: acc.emails_opened + metric.emails_opened,
          emails_clicked: acc.emails_clicked + metric.emails_clicked,
          tasks_created: acc.tasks_created + metric.tasks_created,
          deals_created: acc.deals_created + metric.deals_created,
          revenue_generated: acc.revenue_generated + metric.revenue_generated
        }), {
          contacts_enrolled: 0,
          contacts_completed: 0,
          contacts_exited: 0,
          emails_sent: 0,
          emails_opened: 0,
          emails_clicked: 0,
          tasks_created: 0,
          deals_created: 0,
          revenue_generated: 0
        });

        // Calculate success rate
        const successRate = totalMetrics.contacts_enrolled > 0 
          ? Math.round((totalMetrics.contacts_completed / totalMetrics.contacts_enrolled) * 100)
          : 0;

        return {
          ...automation,
          ...totalMetrics,
          success_rate: successRate
        } as Automation;
      }) || [];

      setAutomations(processedAutomations);
      setUsers(usersData || []);
    } catch (error) {
      console.error('Error loading automations data:', error);
      toast.error('Failed to load automations data');
    } finally {
      setLoading(false);
    }
  };

  const handleAddAutomation = async () => {
    try {
      if (!formData.name.trim()) {
        toast.error('Automation name is required');
        return;
      }

      const automationData = {
        ...formData,
        tenant_id: '00000000-0000-0000-0000-000000000001',
        created_by: '00000000-0000-0000-0000-000000000002',
        assigned_to: formData.assigned_to || null,
        description: formData.description || null,
        trigger_conditions: formData.trigger_conditions || {},
        steps: formData.steps || []
      };

      const { error } = await supabase
        .from('automations' as any)
        .insert([automationData]);

      if (error) throw error;

      toast.success('Automation created successfully');
      setIsAddDialogOpen(false);
      resetForm();
      loadData();
    } catch (error) {
      console.error('Error creating automation:', error);
      toast.error('Failed to create automation');
    }
  };

  const handleEditAutomation = async () => {
    if (!selectedAutomation) return;

    try {
      const updateData = {
        ...formData,
        tenant_id: '00000000-0000-0000-0000-000000000001',
        assigned_to: formData.assigned_to || null,
        description: formData.description || null,
        trigger_conditions: formData.trigger_conditions || {},
        steps: formData.steps || []
      };

      const { error } = await supabase
        .from('automations' as any)
        .update(updateData)
        .eq('id', selectedAutomation.id);

      if (error) throw error;

      toast.success('Automation updated successfully');
      setIsEditDialogOpen(false);
      setSelectedAutomation(null);
      loadData();
    } catch (error) {
      console.error('Error updating automation:', error);
      toast.error('Failed to update automation');
    }
  };

  const handleDeleteAutomation = async (automationId: string) => {
    if (!confirm('Are you sure you want to delete this automation?')) return;

    try {
      const { error } = await supabase
        .from('automations' as any)
        .delete()
        .eq('id', automationId);

      if (error) throw error;

      toast.success('Automation deleted successfully');
      loadData();
    } catch (error) {
      console.error('Error deleting automation:', error);
      toast.error('Failed to delete automation');
    }
  };

  const handleStatusChange = async (automationId: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('automations' as any)
        .update({ status: newStatus })
        .eq('id', automationId);

      if (error) throw error;

      toast.success('Automation status updated successfully');
      loadData();
    } catch (error) {
      console.error('Error updating automation status:', error);
      toast.error('Failed to update automation status');
    }
  };

  const openEditDialog = (automation: Automation) => {
    setSelectedAutomation(automation);
    setFormData({
      name: automation.name,
      description: automation.description || '',
      type: automation.type,
      status: automation.status,
      trigger_type: automation.trigger_type,
      trigger_conditions: automation.trigger_conditions || {},
      steps: automation.steps || [],
      assigned_to: automation.assigned_to || ''
    });
    setIsEditDialogOpen(true);
  };

  const openViewDialog = (automation: Automation) => {
    setSelectedAutomation(automation);
    setIsViewDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      type: '',
      status: 'draft',
      trigger_type: '',
      trigger_conditions: {},
      steps: [],
      assigned_to: ''
    });
  };

  const getStatusColor = (status: string) => {
    const statusConfig = automationStatuses.find(s => s.value === status);
    return statusConfig?.color || 'bg-gray-100 text-gray-800';
  };

  const getTypeLabel = (type: string) => {
    const typeConfig = automationTypes.find(t => t.value === type);
    return typeConfig?.label || type;
  };

  const getTriggerLabel = (triggerType: string) => {
    const triggerConfig = triggerTypes.find(t => t.value === triggerType);
    return triggerConfig?.label || triggerType;
  };

  const getSuccessRateColor = (rate: number) => {
    if (rate >= 70) return "text-green-600";
    if (rate >= 50) return "text-yellow-600";
    return "text-red-600";
  };

  const exportAutomations = () => {
    const csvContent = [
      ['Name', 'Type', 'Trigger', 'Status', 'Contacts Enrolled', 'Contacts Completed', 'Success Rate', 'Emails Sent', 'Tasks Created', 'Revenue Generated'],
      ...filteredAutomations.map(automation => [
        automation.name,
        getTypeLabel(automation.type),
        getTriggerLabel(automation.trigger_type),
        automation.status,
        (automation.contacts_enrolled || 0).toString(),
        (automation.contacts_completed || 0).toString(),
        (automation.success_rate || 0).toString(),
        (automation.emails_sent || 0).toString(),
        (automation.tasks_created || 0).toString(),
        (automation.revenue_generated || 0).toString()
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'automations.csv';
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success('Automations exported successfully');
  };

  const filteredAutomations = automations.filter(automation => {
    const matchesSearch = automation.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         automation.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         getTypeLabel(automation.type).toLowerCase().includes(searchTerm.toLowerCase()) ||
                         getTriggerLabel(automation.trigger_type).toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || automation.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || automation.status === statusFilter;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  // Calculate analytics
  const totalAutomations = filteredAutomations.length;
  const activeAutomations = filteredAutomations.filter(a => a.status === 'active').length;
  const totalContacts = filteredAutomations.reduce((sum, automation) => sum + (automation.contacts_enrolled || 0), 0);
  const totalCompleted = filteredAutomations.reduce((sum, automation) => sum + (automation.contacts_completed || 0), 0);
  const avgSuccessRate = filteredAutomations.length > 0 
    ? Math.round(filteredAutomations.reduce((sum, automation) => sum + (automation.success_rate || 0), 0) / filteredAutomations.length)
    : 0;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-muted-foreground">Loading automations data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Automations</h1>
          <p className="text-muted-foreground">Automate your marketing and sales processes</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={exportAutomations}>
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
          <Button onClick={() => setIsAddDialogOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            New Automation
          </Button>
        </div>
      </div>

      {/* View Mode Toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button
            variant={viewMode === 'table' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('table')}
          >
            <FileText className="w-4 h-4 mr-2" />
            Table
          </Button>
          <Button
            variant={viewMode === 'workflow' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('workflow')}
          >
            <Workflow className="w-4 h-4 mr-2" />
            Workflow
          </Button>
          <Button
            variant={viewMode === 'analytics' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('analytics')}
          >
            <BarChart3 className="w-4 h-4 mr-2" />
            Analytics
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Automations</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalAutomations}</div>
            <p className="text-xs text-muted-foreground">+2 this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Automations</CardTitle>
            <Play className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeAutomations}</div>
            <p className="text-xs text-muted-foreground">Currently running</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Contacts Enrolled</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalContacts.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Across all automations</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Contacts Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCompleted.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Successfully completed</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Success Rate</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${getSuccessRateColor(avgSuccessRate)}`}>
              {avgSuccessRate}%
            </div>
            <p className="text-xs text-muted-foreground">Completion rate</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      {viewMode === 'table' && (
        <Card>
          <CardHeader>
            <CardTitle>Automation Workflows</CardTitle>
            <CardDescription>Manage and monitor your automated marketing and sales workflows</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search automations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-[180px]">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  {automationTypes.map(type => (
                    <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  {automationStatuses.map(status => (
                    <SelectItem key={status.value} value={status.value}>
                      {status.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Automations Table */}
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Automation</TableHead>
                    <TableHead>Trigger</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Contacts</TableHead>
                    <TableHead>Completed</TableHead>
                    <TableHead>Success Rate</TableHead>
                    <TableHead>Last Run</TableHead>
                    <TableHead className="w-[70px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAutomations.map((automation) => (
                    <TableRow key={automation.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{automation.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {automation.steps?.length || 0} steps • {automation.description}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{getTriggerLabel(automation.trigger_type)}</Badge>
                      </TableCell>
                      <TableCell>{getTypeLabel(automation.type)}</TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(automation.status)}>
                          {automationStatuses.find(s => s.value === automation.status)?.label || automation.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <Users className="w-4 h-4 mr-2 text-muted-foreground" />
                          {(automation.contacts_enrolled || 0).toLocaleString()}
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">{(automation.contacts_completed || 0).toLocaleString()}</TableCell>
                      <TableCell>
                        <div className={`font-medium ${getSuccessRateColor(automation.success_rate || 0)}`}>
                          {automation.success_rate || 0}%
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-2 text-muted-foreground" />
                          {automation.last_run ? new Date(automation.last_run).toLocaleDateString() : 'Never'}
                        </div>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => openViewDialog(automation)}>
                              <Eye className="w-4 h-4 mr-2" />
                              View Workflow
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => openEditDialog(automation)}>
                              <Edit className="w-4 h-4 mr-2" />
                              Edit Automation
                            </DropdownMenuItem>
                            {automation.status === "active" ? (
                              <DropdownMenuItem onClick={() => handleStatusChange(automation.id, 'paused')}>
                                <Pause className="w-4 h-4 mr-2" />
                                Pause
                              </DropdownMenuItem>
                            ) : automation.status === "paused" ? (
                              <DropdownMenuItem onClick={() => handleStatusChange(automation.id, 'active')}>
                                <Play className="w-4 h-4 mr-2" />
                                Resume
                              </DropdownMenuItem>
                            ) : automation.status === "draft" ? (
                              <DropdownMenuItem onClick={() => handleStatusChange(automation.id, 'active')}>
                                <Play className="w-4 h-4 mr-2" />
                                Activate
                              </DropdownMenuItem>
                            ) : null}
                            <DropdownMenuItem>
                              <Users className="w-4 h-4 mr-2" />
                              View Enrolled Contacts
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              className="text-red-600"
                              onClick={() => handleDeleteAutomation(automation.id)}
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Workflow View */}
      {viewMode === 'workflow' && (
        <Card>
          <CardHeader>
            <CardTitle>Automation Workflows</CardTitle>
            <CardDescription>Visual representation of your automation workflows and their performance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {filteredAutomations.map((automation) => (
                <div key={automation.id} className="border rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Workflow className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{automation.name}</h3>
                        <p className="text-sm text-muted-foreground">{automation.description}</p>
                      </div>
                    </div>
                    <Badge className={getStatusColor(automation.status)}>
                      {automation.status.charAt(0).toUpperCase() + automation.status.slice(1)}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">{automation.contacts_enrolled || 0}</div>
                      <div className="text-sm text-muted-foreground">Contacts Enrolled</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">{automation.contacts_completed || 0}</div>
                      <div className="text-sm text-muted-foreground">Completed</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className={`text-2xl font-bold ${getSuccessRateColor(automation.success_rate || 0)}`}>
                        {automation.success_rate || 0}%
                      </div>
                      <div className="text-sm text-muted-foreground">Success Rate</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm">
                      <Zap className="w-4 h-4 text-yellow-500" />
                      <span className="font-medium">Trigger:</span>
                      <span>{getTriggerLabel(automation.trigger_type)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Target className="w-4 h-4 text-purple-500" />
                      <span className="font-medium">Type:</span>
                      <span>{getTypeLabel(automation.type)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-gray-500" />
                      <span className="font-medium">Last Run:</span>
                      <span>{automation.last_run ? new Date(automation.last_run).toLocaleDateString() : 'Never'}</span>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Progress value={automation.success_rate || 0} className="w-32" />
                        <span className="text-sm text-muted-foreground">Performance</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" onClick={() => openViewDialog(automation)}>
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => openEditDialog(automation)}>
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              {filteredAutomations.length === 0 && (
                <div className="text-center py-12">
                  <Workflow className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                  <h3 className="text-lg font-semibold mb-2">No Automations Found</h3>
                  <p className="text-muted-foreground mb-4">Create your first automation to see it in workflow view</p>
                  <Button onClick={() => setIsAddDialogOpen(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Create Automation
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Analytics View */}
      {viewMode === 'analytics' && (
        <div className="space-y-6">
          {/* Analytics Overview Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Automations</CardTitle>
                <Zap className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalAutomations}</div>
                <p className="text-xs text-muted-foreground">+2 this month</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Automations</CardTitle>
                <Play className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{activeAutomations}</div>
                <p className="text-xs text-muted-foreground">Currently running</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Contacts</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalContacts.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">Across all automations</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg Success Rate</CardTitle>
                <Target className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${getSuccessRateColor(avgSuccessRate)}`}>
                  {avgSuccessRate.toFixed(1)}%
                </div>
                <p className="text-xs text-muted-foreground">Completion rate</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Automation Performance Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Automation Performance</CardTitle>
                <CardDescription>Success rates by automation type</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredAutomations.map((automation) => (
                    <div key={automation.id} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">{automation.name}</span>
                        <span className="text-muted-foreground">{automation.success_rate || 0}%</span>
                      </div>
                      <Progress 
                        value={automation.success_rate || 0} 
                        className="h-2"
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Top Performing Automations */}
            <Card>
              <CardHeader>
                <CardTitle>Top Performing Automations</CardTitle>
                <CardDescription>Automations with highest success rates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredAutomations
                    .sort((a, b) => (b.success_rate || 0) - (a.success_rate || 0))
                    .slice(0, 5)
                    .map((automation, index) => (
                      <div key={automation.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="flex items-center justify-center w-8 h-8 bg-blue-100 rounded-full">
                            <span className="text-sm font-bold text-blue-600">#{index + 1}</span>
                          </div>
                          <div>
                            <p className="font-medium">{automation.name}</p>
                            <p className="text-sm text-muted-foreground">{getTypeLabel(automation.type)}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium">{automation.success_rate || 0}%</div>
                          <div className="text-sm text-muted-foreground">success rate</div>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Automation Types Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Automation Types Distribution</CardTitle>
              <CardDescription>Breakdown of automations by type</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {automationTypes.map((type) => {
                  const count = filteredAutomations.filter(a => a.type === type.value).length;
                  const percentage = totalAutomations > 0 ? (count / totalAutomations) * 100 : 0;
                  
                  return (
                    <div key={type.value} className="text-center p-4 border rounded-lg">
                      <div className="text-2xl font-bold mb-1">{count}</div>
                      <div className="text-sm text-muted-foreground mb-2">{type.label}</div>
                      <Progress value={percentage} className="h-2" />
                      <div className="text-xs text-muted-foreground mt-1">{percentage.toFixed(1)}%</div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Add Automation Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create New Automation</DialogTitle>
            <DialogDescription>Set up a new marketing or sales automation workflow</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Automation Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter automation name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Automation Type</Label>
                <Select value={formData.type || "none"} onValueChange={(value) => setFormData({ ...formData, type: value === "none" ? "" : value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">Select Type</SelectItem>
                    {automationTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Enter automation description"
                rows={3}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="trigger_type">Trigger Type</Label>
                <Select value={formData.trigger_type || "none"} onValueChange={(value) => setFormData({ ...formData, trigger_type: value === "none" ? "" : value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select trigger" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">Select Trigger</SelectItem>
                    {triggerTypes.map((trigger) => (
                      <SelectItem key={trigger.value} value={trigger.value}>
                        {trigger.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    {automationStatuses.map((status) => (
                      <SelectItem key={status.value} value={status.value}>
                        {status.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="assigned_to">Assigned To</Label>
              <Select value={formData.assigned_to || "none"} onValueChange={(value) => setFormData({ ...formData, assigned_to: value === "none" ? "" : value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select assignee" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Unassigned</SelectItem>
                  {users.map((user) => (
                    <SelectItem key={user.id} value={user.id}>
                      {user.full_name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddAutomation}>
              Create Automation
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Automation Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Automation</DialogTitle>
            <DialogDescription>Update automation information and configuration</DialogDescription>
          </DialogHeader>
          {selectedAutomation && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-name">Automation Name *</Label>
                  <Input
                    id="edit-name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter automation name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-type">Automation Type</Label>
                  <Select value={formData.type || "none"} onValueChange={(value) => setFormData({ ...formData, type: value === "none" ? "" : value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">Select Type</SelectItem>
                      {automationTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-description">Description</Label>
                <Textarea
                  id="edit-description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe what this automation does..."
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-trigger">Trigger Type</Label>
                  <Select value={formData.trigger_type || "none"} onValueChange={(value) => setFormData({ ...formData, trigger_type: value === "none" ? "" : value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select trigger" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">Select Trigger</SelectItem>
                      {triggerTypes.map((trigger) => (
                        <SelectItem key={trigger.value} value={trigger.value}>
                          {trigger.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-status">Status</Label>
                  <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      {automationStatuses.map((status) => (
                        <SelectItem key={status.value} value={status.value}>
                          {status.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-assigned">Assigned To</Label>
                <Select value={formData.assigned_to || "none"} onValueChange={(value) => setFormData({ ...formData, assigned_to: value === "none" ? "" : value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select assignee" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">Unassigned</SelectItem>
                    {users.map((user) => (
                      <SelectItem key={user.id} value={user.id}>
                        {user.first_name} {user.last_name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Current Automation Details */}
              <div className="border-t pt-4">
                <h4 className="font-medium mb-3">Current Configuration</h4>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-muted-foreground">Current Name</Label>
                    <p className="text-sm">{selectedAutomation.name}</p>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-muted-foreground">Current Type</Label>
                    <p className="text-sm">{getTypeLabel(selectedAutomation.type)}</p>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-muted-foreground">Current Status</Label>
                    <Badge className={getStatusColor(selectedAutomation.status)}>
                      {selectedAutomation.status.charAt(0).toUpperCase() + selectedAutomation.status.slice(1)}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-muted-foreground">Current Trigger</Label>
                    <p className="text-sm">{getTriggerLabel(selectedAutomation.trigger_type)}</p>
                  </div>
                </div>
              </div>

              {/* Performance Summary */}
              <div className="border-t pt-4">
                <h4 className="font-medium mb-3">Performance Summary</h4>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <div className="text-lg font-bold text-blue-600">{selectedAutomation.contacts_enrolled || 0}</div>
                    <div className="text-xs text-muted-foreground">Contacts Enrolled</div>
                  </div>
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <div className="text-lg font-bold text-green-600">{selectedAutomation.contacts_completed || 0}</div>
                    <div className="text-xs text-muted-foreground">Completed</div>
                  </div>
                  <div className="text-center p-3 bg-purple-50 rounded-lg">
                    <div className={`text-lg font-bold ${getSuccessRateColor(selectedAutomation.success_rate || 0)}`}>
                      {selectedAutomation.success_rate || 0}%
                    </div>
                    <div className="text-xs text-muted-foreground">Success Rate</div>
                  </div>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditAutomation}>
              Update Automation
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Automation Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Automation Details</DialogTitle>
            <DialogDescription>View detailed automation information and workflow</DialogDescription>
          </DialogHeader>
          {selectedAutomation && (
            <div className="space-y-6">
              {/* Basic Information */}
              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Basic Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Name</Label>
                      <p className="text-lg font-semibold">{selectedAutomation.name}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Description</Label>
                      <p className="text-sm">{selectedAutomation.description || 'No description provided'}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Type</Label>
                      <Badge variant="outline" className="mt-1">
                        {getTypeLabel(selectedAutomation.type)}
                      </Badge>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Status</Label>
                      <Badge className={`mt-1 ${getStatusColor(selectedAutomation.status)}`}>
                        {selectedAutomation.status.charAt(0).toUpperCase() + selectedAutomation.status.slice(1)}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Performance Metrics</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-3 bg-blue-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">{selectedAutomation.contacts_enrolled || 0}</div>
                        <div className="text-sm text-muted-foreground">Contacts Enrolled</div>
                      </div>
                      <div className="text-center p-3 bg-green-50 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">{selectedAutomation.contacts_completed || 0}</div>
                        <div className="text-sm text-muted-foreground">Completed</div>
                      </div>
                    </div>
                    <div className="text-center p-3 bg-purple-50 rounded-lg">
                      <div className={`text-2xl font-bold ${getSuccessRateColor(selectedAutomation.success_rate || 0)}`}>
                        {selectedAutomation.success_rate || 0}%
                      </div>
                      <div className="text-sm text-muted-foreground">Success Rate</div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Trigger Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Trigger Configuration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Trigger Type</Label>
                    <p className="text-sm font-medium">{getTriggerLabel(selectedAutomation.trigger_type)}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Trigger Conditions</Label>
                    <div className="mt-2 p-3 bg-gray-50 rounded-lg">
                      <pre className="text-xs text-muted-foreground whitespace-pre-wrap">
                        {selectedAutomation.trigger_conditions ? 
                          JSON.stringify(selectedAutomation.trigger_conditions, null, 2) : 
                          'No trigger conditions configured'
                        }
                      </pre>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Workflow Steps */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Workflow Steps</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {selectedAutomation.steps && selectedAutomation.steps.length > 0 ? (
                      selectedAutomation.steps.map((step: any, index: number) => (
                        <div key={index} className="flex items-center gap-3 p-3 border rounded-lg">
                          <div className="flex items-center justify-center w-8 h-8 bg-blue-100 rounded-full">
                            <span className="text-sm font-bold text-blue-600">{step.step || index + 1}</span>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{step.type || 'Step'}</span>
                              {step.delay && (
                                <Badge variant="outline" className="text-xs">
                                  {step.delay} day{step.delay > 1 ? 's' : ''} delay
                                </Badge>
                              )}
                            </div>
                            {step.subject && (
                              <p className="text-sm text-muted-foreground">{step.subject}</p>
                            )}
                            {step.description && (
                              <p className="text-sm text-muted-foreground">{step.description}</p>
                            )}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-8 text-muted-foreground">
                        <Workflow className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p>No workflow steps configured</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Timeline */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Timeline</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Created</span>
                    <span className="text-sm text-muted-foreground">
                      {new Date(selectedAutomation.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Last Updated</span>
                    <span className="text-sm text-muted-foreground">
                      {new Date(selectedAutomation.updated_at).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Last Run</span>
                    <span className="text-sm text-muted-foreground">
                      {selectedAutomation.last_run ? 
                        new Date(selectedAutomation.last_run).toLocaleDateString() : 
                        'Never'
                      }
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Next Run</span>
                    <span className="text-sm text-muted-foreground">
                      {selectedAutomation.next_run ? 
                        new Date(selectedAutomation.next_run).toLocaleDateString() : 
                        'Not scheduled'
                      }
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>
              Close
            </Button>
            <Button onClick={() => selectedAutomation && openEditDialog(selectedAutomation)}>
              Edit Automation
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

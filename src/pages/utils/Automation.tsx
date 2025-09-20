import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { 
  Bot, 
  Plus, 
  Play, 
  Pause, 
  Settings, 
  Trash2, 
  Edit, 
  Copy,
  Eye,
  Zap,
  Clock,
  CheckCircle,
  AlertTriangle,
  XCircle,
  ArrowRight,
  Workflow,
  Calendar,
  Mail,
  MessageSquare,
  Bell,
  Database,
  FileText,
  Users,
  Target
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface Automation {
  id: string;
  name: string;
  description: string;
  trigger: string;
  conditions: string[];
  actions: string[];
  status: 'active' | 'inactive' | 'draft';
  lastRun?: string;
  nextRun?: string;
  runCount: number;
  successRate: number;
  isEnabled: boolean;
  createdAt: string;
  updatedAt: string;
}

interface AutomationRun {
  id: string;
  automationId: string;
  automationName: string;
  status: 'success' | 'failed' | 'running';
  startedAt: string;
  completedAt?: string;
  duration?: number;
  recordsProcessed: number;
  errorMessage?: string;
}

const Automation = () => {
  const [automations, setAutomations] = useState<Automation[]>([]);
  const [automationRuns, setAutomationRuns] = useState<AutomationRun[]>([]);
  const [selectedAutomation, setSelectedAutomation] = useState<Automation | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [newAutomation, setNewAutomation] = useState({
    name: '',
    description: '',
    trigger: '',
    conditions: [] as string[],
    actions: [] as string[],
    isEnabled: true
  });

  const triggers = [
    'contact_created',
    'contact_updated',
    'deal_stage_changed',
    'invoice_paid',
    'task_completed',
    'email_opened',
    'form_submitted',
    'time_based',
    'api_webhook'
  ];

  const conditions = [
    'contact_status_equals',
    'deal_value_greater_than',
    'email_domain_contains',
    'last_activity_within_days',
    'contact_source_equals',
    'deal_probability_above'
  ];

  const actions = [
    'send_email',
    'create_task',
    'update_contact',
    'create_deal',
    'send_notification',
    'add_to_campaign',
    'schedule_follow_up',
    'export_data'
  ];

  useEffect(() => {
    loadMockData();
  }, []);

  const loadMockData = () => {
    const mockAutomations: Automation[] = [
      {
        id: '1',
        name: 'Welcome Email Sequence',
        description: 'Automatically send welcome emails to new contacts',
        trigger: 'contact_created',
        conditions: ['contact_status_equals:active'],
        actions: ['send_email:welcome_series', 'add_to_campaign:new_contacts'],
        status: 'active',
        lastRun: '2024-08-27T10:30:00Z',
        nextRun: '2024-08-27T14:00:00Z',
        runCount: 45,
        successRate: 98.5,
        isEnabled: true,
        createdAt: '2024-08-20T09:00:00Z',
        updatedAt: '2024-08-27T10:30:00Z'
      },
      {
        id: '2',
        name: 'Deal Follow-up Reminder',
        description: 'Create follow-up tasks for deals in negotiation stage',
        trigger: 'deal_stage_changed',
        conditions: ['deal_stage_equals:negotiation'],
        actions: ['create_task:follow_up', 'send_notification:deal_reminder'],
        status: 'active',
        lastRun: '2024-08-27T09:15:00Z',
        nextRun: '2024-08-28T09:15:00Z',
        runCount: 23,
        successRate: 95.7,
        isEnabled: true,
        createdAt: '2024-08-15T14:30:00Z',
        updatedAt: '2024-08-27T09:15:00Z'
      },
      {
        id: '3',
        name: 'Invoice Payment Reminder',
        description: 'Send payment reminders for overdue invoices',
        trigger: 'time_based',
        conditions: ['invoice_days_overdue:7'],
        actions: ['send_email:payment_reminder', 'create_task:payment_follow_up'],
        status: 'active',
        lastRun: '2024-08-27T08:00:00Z',
        nextRun: '2024-08-28T08:00:00Z',
        runCount: 156,
        successRate: 92.3,
        isEnabled: true,
        createdAt: '2024-08-10T11:00:00Z',
        updatedAt: '2024-08-27T08:00:00Z'
      },
      {
        id: '4',
        name: 'High-Value Deal Alert',
        description: 'Notify team members about high-value deals',
        trigger: 'deal_stage_changed',
        conditions: ['deal_value_greater_than:10000', 'deal_stage_equals:proposal'],
        actions: ['send_notification:high_value_deal', 'create_task:review_proposal'],
        status: 'inactive',
        lastRun: '2024-08-26T16:45:00Z',
        nextRun: undefined,
        runCount: 8,
        successRate: 100,
        isEnabled: false,
        createdAt: '2024-08-25T13:20:00Z',
        updatedAt: '2024-08-26T16:45:00Z'
      }
    ];

    const mockRuns: AutomationRun[] = [
      {
        id: '1',
        automationId: '1',
        automationName: 'Welcome Email Sequence',
        status: 'success',
        startedAt: '2024-08-27T10:30:00Z',
        completedAt: '2024-08-27T10:32:00Z',
        duration: 120,
        recordsProcessed: 3
      },
      {
        id: '2',
        automationId: '2',
        automationName: 'Deal Follow-up Reminder',
        status: 'success',
        startedAt: '2024-08-27T09:15:00Z',
        completedAt: '2024-08-27T09:16:00Z',
        duration: 60,
        recordsProcessed: 1
      },
      {
        id: '3',
        automationId: '3',
        automationName: 'Invoice Payment Reminder',
        status: 'success',
        startedAt: '2024-08-27T08:00:00Z',
        completedAt: '2024-08-27T08:05:00Z',
        duration: 300,
        recordsProcessed: 12
      },
      {
        id: '4',
        automationId: '1',
        automationName: 'Welcome Email Sequence',
        status: 'failed',
        startedAt: '2024-08-26T14:00:00Z',
        completedAt: '2024-08-26T14:01:00Z',
        duration: 60,
        recordsProcessed: 0,
        errorMessage: 'Email service temporarily unavailable'
      }
    ];

    setAutomations(mockAutomations);
    setAutomationRuns(mockRuns);
  };

  const createAutomation = () => {
    if (!newAutomation.name || !newAutomation.trigger) {
      toast({
        title: "Automation Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    const automation: Automation = {
      id: Date.now().toString(),
      name: newAutomation.name,
      description: newAutomation.description,
      trigger: newAutomation.trigger,
      conditions: newAutomation.conditions,
      actions: newAutomation.actions,
      status: 'draft',
      runCount: 0,
      successRate: 0,
      isEnabled: newAutomation.isEnabled,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setAutomations(prev => [automation, ...prev]);
    setNewAutomation({
      name: '',
      description: '',
      trigger: '',
      conditions: [],
      actions: [],
      isEnabled: true
    });
    setShowCreateModal(false);

    toast({
      title: "Automation Created",
      description: `${automation.name} has been created successfully`,
    });
  };

  const toggleAutomation = (automationId: string) => {
    setAutomations(prev => prev.map(automation => 
      automation.id === automationId 
        ? { ...automation, isEnabled: !automation.isEnabled }
        : automation
    ));
  };

  const deleteAutomation = (automationId: string) => {
    setAutomations(prev => prev.filter(automation => automation.id !== automationId));
    toast({
      title: "Automation Deleted",
      description: "Automation has been removed",
    });
  };

  const runAutomation = (automationId: string) => {
    const automation = automations.find(a => a.id === automationId);
    if (!automation) return;

    const run: AutomationRun = {
      id: Date.now().toString(),
      automationId,
      automationName: automation.name,
      status: 'running',
      startedAt: new Date().toISOString(),
      recordsProcessed: 0
    };

    setAutomationRuns(prev => [run, ...prev]);

    // Simulate automation run
    setTimeout(() => {
      setAutomationRuns(prev => prev.map(r => 
        r.id === run.id 
          ? { 
              ...r, 
              status: 'success', 
              completedAt: new Date().toISOString(),
              duration: Math.floor(Math.random() * 300) + 30,
              recordsProcessed: Math.floor(Math.random() * 10) + 1
            }
          : r
      ));

      setAutomations(prev => prev.map(a => 
        a.id === automationId 
          ? { 
              ...a, 
              lastRun: new Date().toISOString(),
              runCount: a.runCount + 1,
              updatedAt: new Date().toISOString()
            }
          : a
      ));

      toast({
        title: "Automation Complete",
        description: `${automation.name} has finished running`,
      });
    }, 2000);

    toast({
      title: "Automation Started",
      description: `${automation.name} is now running`,
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'inactive': return 'bg-gray-100 text-gray-800';
      case 'draft': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRunStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'bg-green-100 text-green-800';
      case 'failed': return 'bg-red-100 text-red-800';
      case 'running': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRunStatusIcon = (status: string) => {
    switch (status) {
      case 'success': return <CheckCircle className="w-4 h-4" />;
      case 'failed': return <XCircle className="w-4 h-4" />;
      case 'running': return <Clock className="w-4 h-4" />;
      default: return <AlertTriangle className="w-4 h-4" />;
    }
  };

  const getTriggerIcon = (trigger: string) => {
    switch (trigger) {
      case 'contact_created': return <Users className="w-4 h-4" />;
      case 'deal_stage_changed': return <Target className="w-4 h-4" />;
      case 'invoice_paid': return <FileText className="w-4 h-4" />;
      case 'email_opened': return <Mail className="w-4 h-4" />;
      case 'time_based': return <Calendar className="w-4 h-4" />;
      case 'api_webhook': return <Database className="w-4 h-4" />;
      default: return <Zap className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Automation</h1>
          <p className="text-muted-foreground">
            Create and manage automated workflows to streamline your business processes
          </p>
        </div>
        <Button onClick={() => setShowCreateModal(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Create Automation
        </Button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Automations</CardTitle>
            <Bot className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{automations.length}</div>
            <p className="text-xs text-muted-foreground">
              {automations.filter(a => a.isEnabled).length} active
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Runs</CardTitle>
            <Play className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {automations.reduce((acc, a) => acc + a.runCount, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              All time executions
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {automations.length > 0 
                ? Math.round(automations.reduce((acc, a) => acc + a.successRate, 0) / automations.length)
                : 0}%
            </div>
            <p className="text-xs text-muted-foreground">
              Average success rate
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Running Now</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {automationRuns.filter(r => r.status === 'running').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Currently executing
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Automations List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Workflow className="w-5 h-5" />
            Automation Workflows
          </CardTitle>
          <CardDescription>
            Manage your automated workflows and their execution status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {automations.map((automation) => (
              <div key={automation.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    {getTriggerIcon(automation.trigger)}
                    <div>
                      <h3 className="font-medium">{automation.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {automation.description}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge className={getStatusColor(automation.status)}>
                          {automation.status}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {automation.trigger.replace(/_/g, ' ')}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {automation.conditions.length} conditions • {automation.actions.length} actions
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right text-sm">
                    <div className="text-muted-foreground">Last Run</div>
                    <div className="font-medium">
                      {automation.lastRun 
                        ? new Date(automation.lastRun).toLocaleDateString()
                        : 'Never'
                      }
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {automation.runCount} total runs
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={automation.isEnabled}
                      onCheckedChange={() => toggleAutomation(automation.id)}
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => runAutomation(automation.id)}
                      disabled={!automation.isEnabled}
                    >
                      <Play className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSelectedAutomation(automation);
                        setShowEditModal(true);
                      }}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => deleteAutomation(automation.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}

            {automations.length === 0 && (
              <div className="text-center py-12">
                <Bot className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">No automations yet</h3>
                <p className="text-muted-foreground mb-4">
                  Create your first automation to start streamlining your workflows
                </p>
                <Button onClick={() => setShowCreateModal(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Create Automation
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Recent Runs */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Recent Automation Runs
          </CardTitle>
          <CardDescription>
            Monitor the execution of your automation workflows
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {automationRuns.slice(0, 10).map((run) => (
              <div key={run.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  {getRunStatusIcon(run.status)}
                  <div>
                    <h4 className="font-medium text-sm">{run.automationName}</h4>
                    <p className="text-xs text-muted-foreground">
                      Started: {new Date(run.startedAt).toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <Badge className={getRunStatusColor(run.status)}>
                    {getRunStatusIcon(run.status)}
                    {run.status}
                  </Badge>
                  <span className="text-muted-foreground">
                    {run.recordsProcessed} records
                  </span>
                  {run.duration && (
                    <span className="text-muted-foreground">
                      {run.duration}s
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Create Automation Modal */}
      {showCreateModal && (
        <Card className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <CardContent className="p-6 bg-background rounded-lg shadow-lg max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <CardHeader>
              <CardTitle>Create New Automation</CardTitle>
              <CardDescription>
                Define a new automated workflow
              </CardDescription>
            </CardHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="automationName">Automation Name</Label>
                <Input
                  id="automationName"
                  value={newAutomation.name}
                  onChange={(e) => setNewAutomation(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g., Welcome Email Sequence"
                />
              </div>
              <div>
                <Label htmlFor="automationDescription">Description</Label>
                <Textarea
                  id="automationDescription"
                  value={newAutomation.description}
                  onChange={(e) => setNewAutomation(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe what this automation does"
                  rows={3}
                />
              </div>
              <div>
                <Label htmlFor="automationTrigger">Trigger</Label>
                <Select 
                  value={newAutomation.trigger} 
                  onValueChange={(value) => setNewAutomation(prev => ({ ...prev, trigger: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a trigger" />
                  </SelectTrigger>
                  <SelectContent>
                    {triggers.map((trigger) => (
                      <SelectItem key={trigger} value={trigger}>
                        {trigger.replace(/_/g, ' ')}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Conditions</Label>
                  <div className="space-y-2 mt-2">
                    {conditions.slice(0, 4).map((condition) => (
                      <div key={condition} className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id={condition}
                          checked={newAutomation.conditions.includes(condition)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setNewAutomation(prev => ({ 
                                ...prev, 
                                conditions: [...prev.conditions, condition] 
                              }));
                            } else {
                              setNewAutomation(prev => ({ 
                                ...prev, 
                                conditions: prev.conditions.filter(c => c !== condition) 
                              }));
                            }
                          }}
                        />
                        <Label htmlFor={condition} className="text-sm">
                          {condition.replace(/_/g, ' ')}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <Label>Actions</Label>
                  <div className="space-y-2 mt-2">
                    {actions.slice(0, 4).map((action) => (
                      <div key={action} className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id={action}
                          checked={newAutomation.actions.includes(action)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setNewAutomation(prev => ({ 
                                ...prev, 
                                actions: [...prev.actions, action] 
                              }));
                            } else {
                              setNewAutomation(prev => ({ 
                                ...prev, 
                                actions: prev.actions.filter(a => a !== action) 
                              }));
                            }
                          }}
                        />
                        <Label htmlFor={action} className="text-sm">
                          {action.replace(/_/g, ' ')}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  id="automationEnabled"
                  checked={newAutomation.isEnabled}
                  onCheckedChange={(checked) => setNewAutomation(prev => ({ ...prev, isEnabled: checked }))}
                />
                <Label htmlFor="automationEnabled">Enable automation immediately</Label>
              </div>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button 
                  onClick={createAutomation}
                  className="flex-1"
                >
                  Create Automation
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Automation;

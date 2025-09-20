import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FileText, Shield, Eye, Edit, Trash2, Download, Search, CheckCircle, AlertTriangle, Clock, Users, Settings, Lock, MapPin } from "lucide-react";
import { format, parseISO } from 'date-fns';
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import ReactMarkdown from 'react-markdown';

interface Policy {
  id: string;
  key: string;
  title: string;
  body_markdown: string;
  version: string;
  effective_from: string;
  tags: string[];
  created_at: string;
}

interface Acknowledgement {
  id: string;
  policy_id: string;
  user_id: string;
  acknowledged_at: string;
  version: string;
  policy?: {
    title: string;
  };
  user?: {
    full_name: string;
  };
}

interface AuditLog {
  id: string;
  actor_user_id: string;
  action: string;
  entity: string;
  entity_id: string;
  meta: any;
  created_at: string;
  actor?: {
    full_name: string;
  };
}

interface SecuritySettings {
  id: string;
  password_min_length: number;
  password_require_uppercase: boolean;
  password_require_lowercase: boolean;
  password_require_numbers: boolean;
  password_require_special_chars: boolean;
  session_timeout_minutes: number;
  geofence_radius_meters: number;
  geofence_latitude: number;
  geofence_longitude: number;
  ip_allowlist: string[];
  data_retention_days: number;
}

export default function Compliance() {
  const { user } = useAuth();
  const [policies, setPolicies] = useState<Policy[]>([]);
  const [acknowledgements, setAcknowledgements] = useState<Acknowledgement[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [securitySettings, setSecuritySettings] = useState<SecuritySettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isPolicyDialogOpen, setIsPolicyDialogOpen] = useState(false);
  const [isSettingsDialogOpen, setIsSettingsDialogOpen] = useState(false);
  const [editingPolicy, setEditingPolicy] = useState<Policy | null>(null);
  const [selectedPolicy, setSelectedPolicy] = useState<Policy | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [policyFormData, setPolicyFormData] = useState({
    key: '',
    title: '',
    body_markdown: '',
    version: '1.0',
    tags: [] as string[],
  });
  const [settingsFormData, setSettingsFormData] = useState({
    password_min_length: 8,
    password_require_uppercase: true,
    password_require_lowercase: true,
    password_require_numbers: true,
    password_require_special_chars: true,
    session_timeout_minutes: 480,
    geofence_radius_meters: 100,
    geofence_latitude: 40.7128,
    geofence_longitude: -74.0060,
    ip_allowlist: [] as string[],
    data_retention_days: 2555,
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      // For demo purposes, always use mock data
      setPolicies(generateMockPolicies());
      setAcknowledgements(generateMockAcknowledgements());
      setAuditLogs(generateMockAuditLogs());
      setSecuritySettings(generateMockSecuritySettings());
    } catch (error) {
      console.error('Error fetching data:', error);
      setError('Failed to load compliance data');
      toast.error('Failed to load compliance data');
      
      // Fallback to mock data
      setPolicies(generateMockPolicies());
      setAcknowledgements(generateMockAcknowledgements());
      setAuditLogs(generateMockAuditLogs());
      setSecuritySettings(generateMockSecuritySettings());
    } finally {
      setLoading(false);
    }
  };

  const generateMockPolicies = (): Policy[] => {
    return [
      {
        id: '1',
        key: 'timekeeping-policy',
        title: 'Timekeeping and Attendance Policy',
        body_markdown: `# Timekeeping and Attendance Policy

## Overview
This policy establishes guidelines for accurate timekeeping and attendance tracking for all employees.

## Requirements
- All employees must clock in and out using the designated system
- Breaks must be properly logged
- Overtime requires prior approval
- Location tracking may be enabled for security purposes

## Consequences
Violations may result in disciplinary action up to and including termination.`,
        version: '1.0',
        effective_from: new Date().toISOString(),
        tags: ['timekeeping', 'attendance', 'hr'],
        created_at: new Date().toISOString(),
      },
      {
        id: '2',
        key: 'data-security-policy',
        title: 'Data Security and Privacy Policy',
        body_markdown: `# Data Security and Privacy Policy

## Overview
This policy outlines the security measures and privacy protections for company data.

## Requirements
- Use strong passwords and enable 2FA
- Never share login credentials
- Report security incidents immediately
- Follow data retention guidelines

## Consequences
Security violations may result in immediate termination and legal action.`,
        version: '1.0',
        effective_from: new Date().toISOString(),
        tags: ['security', 'privacy', 'data'],
        created_at: new Date().toISOString(),
      },
      {
        id: '3',
        key: 'remote-work-policy',
        title: 'Remote Work and Telecommuting Policy',
        body_markdown: `# Remote Work and Telecommuting Policy

## Overview
This policy governs remote work arrangements and telecommuting practices.

## Requirements
- Maintain regular work hours
- Ensure secure internet connection
- Use approved communication tools
- Complete all assigned tasks on time

## Consequences
Failure to meet remote work requirements may result in return to office or termination.`,
        version: '1.0',
        effective_from: new Date().toISOString(),
        tags: ['remote-work', 'telecommuting', 'hr'],
        created_at: new Date().toISOString(),
      },
    ];
  };

  const generateMockAcknowledgements = (): Acknowledgement[] => {
    return [
      {
        id: '1',
        policy_id: '1',
        user_id: user?.id || '1',
        acknowledged_at: new Date().toISOString(),
        version: '1.0',
        policy: { title: 'Timekeeping and Attendance Policy' },
        user: { full_name: 'John Doe' },
      },
      {
        id: '2',
        policy_id: '2',
        user_id: user?.id || '1',
        acknowledged_at: new Date().toISOString(),
        version: '1.0',
        policy: { title: 'Data Security and Privacy Policy' },
        user: { full_name: 'John Doe' },
      },
    ];
  };

  const generateMockAuditLogs = (): AuditLog[] => {
    return [
      {
        id: '1',
        actor_user_id: '1',
        action: 'created',
        entity: 'policy',
        entity_id: '1',
        meta: { title: 'Timekeeping Policy' },
        created_at: new Date().toISOString(),
        actor: { full_name: 'Admin User' },
      },
      {
        id: '2',
        actor_user_id: '2',
        action: 'acknowledged',
        entity: 'policy',
        entity_id: '1',
        meta: { policy_title: 'Timekeeping Policy' },
        created_at: new Date().toISOString(),
        actor: { full_name: 'John Doe' },
      },
      {
        id: '3',
        actor_user_id: '1',
        action: 'updated',
        entity: 'security_settings',
        entity_id: '1',
        meta: { setting: 'password_policy' },
        created_at: new Date().toISOString(),
        actor: { full_name: 'Admin User' },
      },
    ];
  };

  const generateMockSecuritySettings = (): SecuritySettings => {
    return {
      id: '1',
      password_min_length: 8,
      password_require_uppercase: true,
      password_require_lowercase: true,
      password_require_numbers: true,
      password_require_special_chars: true,
      session_timeout_minutes: 480,
      geofence_radius_meters: 100,
      geofence_latitude: 40.7128,
      geofence_longitude: -74.0060,
      ip_allowlist: [],
      data_retention_days: 2555,
    };
  };

  const fetchPolicies = async () => {
    try {
      // Mock data for demo
      setPolicies(generateMockPolicies());
    } catch (error) {
      console.error('Error fetching policies:', error);
      setPolicies(generateMockPolicies());
    }
  };

  const fetchAcknowledgements = async () => {
    try {
      // Mock data for demo
      setAcknowledgements(generateMockAcknowledgements());
    } catch (error) {
      console.error('Error fetching acknowledgements:', error);
      setAcknowledgements(generateMockAcknowledgements());
    }
  };

  const fetchAuditLogs = async () => {
    try {
      // Mock data for demo
      setAuditLogs(generateMockAuditLogs());
    } catch (error) {
      console.error('Error fetching audit logs:', error);
      setAuditLogs(generateMockAuditLogs());
    }
  };

  const fetchSecuritySettings = async () => {
    try {
      // Mock data for demo
      const mockSettings = generateMockSecuritySettings();
      setSecuritySettings(mockSettings);
      setSettingsFormData({
        password_min_length: mockSettings.password_min_length,
        password_require_uppercase: mockSettings.password_require_uppercase,
        password_require_lowercase: mockSettings.password_require_lowercase,
        password_require_numbers: mockSettings.password_require_numbers,
        password_require_special_chars: mockSettings.password_require_special_chars,
        session_timeout_minutes: mockSettings.session_timeout_minutes,
        geofence_radius_meters: mockSettings.geofence_radius_meters,
        geofence_latitude: mockSettings.geofence_latitude,
        geofence_longitude: mockSettings.geofence_longitude,
        ip_allowlist: mockSettings.ip_allowlist,
        data_retention_days: mockSettings.data_retention_days,
      });
    } catch (error) {
      console.error('Error fetching security settings:', error);
      const mockSettings = generateMockSecuritySettings();
      setSecuritySettings(mockSettings);
      setSettingsFormData({
        password_min_length: mockSettings.password_min_length,
        password_require_uppercase: mockSettings.password_require_uppercase,
        password_require_lowercase: mockSettings.password_require_lowercase,
        password_require_numbers: mockSettings.password_require_numbers,
        password_require_special_chars: mockSettings.password_require_special_chars,
        session_timeout_minutes: mockSettings.session_timeout_minutes,
        geofence_radius_meters: mockSettings.geofence_radius_meters,
        geofence_latitude: mockSettings.geofence_latitude,
        geofence_longitude: mockSettings.geofence_longitude,
        ip_allowlist: mockSettings.ip_allowlist,
        data_retention_days: mockSettings.data_retention_days,
      });
    }
  };

  const handlePolicySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const policyData = {
        ...policyFormData,
        effective_from: new Date().toISOString(),
      };

      if (editingPolicy) {
        const { error } = await supabase
          .from('policies')
          .update(policyData)
          .eq('id', editingPolicy.id);

        if (error) throw error;
        toast.success('Policy updated successfully');
      } else {
        const { error } = await supabase
          .from('policies')
          .insert(policyData);

        if (error) throw error;
        toast.success('Policy created successfully');
      }

      setIsPolicyDialogOpen(false);
      setEditingPolicy(null);
      resetPolicyForm();
      fetchPolicies();
    } catch (error) {
      console.error('Error saving policy:', error);
      toast.error('Failed to save policy');
    }
  };

  const handleSettingsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const settingsData = {
        ...settingsFormData,
        tenant_id: user?.id, // This should be the tenant ID
      };

      if (securitySettings) {
        const { error } = await supabase
          .from('security_settings')
          .update(settingsData)
          .eq('id', securitySettings.id);

        if (error) throw error;
        toast.success('Security settings updated successfully');
      } else {
        const { error } = await supabase
          .from('security_settings')
          .insert(settingsData);

        if (error) throw error;
        toast.success('Security settings created successfully');
      }

      setIsSettingsDialogOpen(false);
      fetchSecuritySettings();
    } catch (error) {
      console.error('Error saving settings:', error);
      toast.error('Failed to save security settings');
    }
  };

  const handleAcknowledgePolicy = async (policyId: string) => {
    try {
      const { error } = await supabase
        .from('acknowledgements')
        .insert({
          policy_id: policyId,
          user_id: user?.id,
          acknowledged_at: new Date().toISOString(),
          version: policies.find(p => p.id === policyId)?.version || '1.0',
        });

      if (error) throw error;
      toast.success('Policy acknowledged successfully');
      fetchAcknowledgements();
    } catch (error) {
      console.error('Error acknowledging policy:', error);
      toast.error('Failed to acknowledge policy');
    }
  };

  const handleDeletePolicy = async (policyId: string) => {
    try {
      const { error } = await supabase
        .from('policies')
        .delete()
        .eq('id', policyId);

      if (error) throw error;
      toast.success('Policy deleted successfully');
      fetchPolicies();
    } catch (error) {
      console.error('Error deleting policy:', error);
      toast.error('Failed to delete policy');
    }
  };

  const resetPolicyForm = () => {
    setPolicyFormData({
      key: '',
      title: '',
      body_markdown: '',
      version: '1.0',
      tags: [],
    });
  };

  const openPolicyDialog = (policy?: Policy) => {
    if (policy) {
      setEditingPolicy(policy);
      setPolicyFormData({
        key: policy.key,
        title: policy.title,
        body_markdown: policy.body_markdown,
        version: policy.version,
        tags: policy.tags,
      });
    } else {
      setEditingPolicy(null);
      resetPolicyForm();
    }
    setIsPolicyDialogOpen(true);
  };

  const openPolicyView = (policy: Policy) => {
    setSelectedPolicy(policy);
  };

  const exportAuditLogs = () => {
    const csvContent = [
      ['Date', 'Actor', 'Action', 'Entity', 'Entity ID', 'Details'],
      ...auditLogs.map(log => [
        format(parseISO(log.created_at), 'yyyy-MM-dd HH:mm:ss'),
        log.actor?.full_name || 'Unknown',
        log.action,
        log.entity,
        log.entity_id || '',
        JSON.stringify(log.meta),
      ]),
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `audit-logs-${format(new Date(), 'yyyy-MM-dd')}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success('Audit logs exported successfully');
  };

  const filteredAuditLogs = auditLogs.filter(log =>
    log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
    log.entity.toLowerCase().includes(searchQuery.toLowerCase()) ||
    log.actor?.full_name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const userAcknowledgements = acknowledgements.filter(ack => ack.user_id === user?.id);
  const unacknowledgedPolicies = policies.filter(policy => 
    !userAcknowledgements.some(ack => ack.policy_id === policy.id)
  );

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
          <h1 className="text-3xl font-bold tracking-tight">Compliance & Security</h1>
          <p className="text-muted-foreground">
            Manage policies, track acknowledgements, and configure security settings
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={() => setIsSettingsDialogOpen(true)}>
            <Settings className="h-4 w-4 mr-2" />
            Security Settings
          </Button>
          <Button onClick={() => openPolicyDialog()}>
            <FileText className="h-4 w-4 mr-2" />
            Create Policy
          </Button>
        </div>
      </div>



      <Tabs defaultValue="policies" className="space-y-4">
        <TabsList>
          <TabsTrigger value="policies">Policies</TabsTrigger>
          <TabsTrigger value="acknowledgements">Acknowledgements</TabsTrigger>
          <TabsTrigger value="audit">Audit Logs</TabsTrigger>
        </TabsList>

        <TabsContent value="policies" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="h-5 w-5 mr-2" />
                  All Policies
                </CardTitle>
                <CardDescription>
                  Company policies and procedures
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {policies.map(policy => (
                    <div key={policy.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-medium">{policy.title}</h4>
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <span>v{policy.version}</span>
                          <span>•</span>
                          <span>{format(parseISO(policy.effective_from), 'MMM dd, yyyy')}</span>
                          {policy.tags.length > 0 && (
                            <>
                              <span>•</span>
                              <div className="flex space-x-1">
                                {policy.tags.slice(0, 2).map(tag => (
                                  <Badge key={tag} variant="secondary" className="text-xs">
                                    {tag}
                                  </Badge>
                                ))}
                                {policy.tags.length > 2 && (
                                  <Badge variant="secondary" className="text-xs">
                                    +{policy.tags.length - 2}
                                  </Badge>
                                )}
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => openPolicyView(policy)}
                        >
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => openPolicyDialog(policy)}
                        >
                          <Edit className="h-3 w-3" />
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="outline" size="sm">
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Policy</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to delete this policy? This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction onClick={() => handleDeletePolicy(policy.id)}>
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <AlertTriangle className="h-5 w-5 mr-2" />
                  Required Actions
                </CardTitle>
                <CardDescription>
                  Policies that need your acknowledgement
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {unacknowledgedPolicies.length > 0 ? (
                    unacknowledgedPolicies.map(policy => (
                      <div key={policy.id} className="p-3 border rounded-lg bg-yellow-50">
                        <h4 className="font-medium">{policy.title}</h4>
                        <p className="text-sm text-muted-foreground mb-3">
                          This policy requires your acknowledgement
                        </p>
                        <Button
                          size="sm"
                          onClick={() => handleAcknowledgePolicy(policy.id)}
                        >
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Acknowledge
                        </Button>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <CheckCircle className="h-8 w-8 mx-auto mb-2 text-green-500" />
                      <p>All policies have been acknowledged</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="acknowledgements" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Policy Acknowledgements</CardTitle>
              <CardDescription>
                Track who has acknowledged which policies
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {acknowledgements.map(ack => (
                  <div key={ack.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <h4 className="font-medium">{ack.policy?.title}</h4>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <span className="flex items-center">
                          <Users className="h-3 w-3 mr-1" />
                          {ack.user?.full_name}
                        </span>
                        <span className="flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {format(parseISO(ack.acknowledged_at), 'MMM dd, yyyy HH:mm')}
                        </span>
                        <span>v{ack.version}</span>
                      </div>
                    </div>
                    <Badge className="bg-green-100 text-green-800">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Acknowledged
                    </Badge>
                  </div>
                ))}
                {acknowledgements.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    No acknowledgements found
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audit" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Audit Logs</CardTitle>
                  <CardDescription>
                    System activity and user actions
                  </CardDescription>
                </div>
                <Button variant="outline" onClick={exportAuditLogs}>
                  <Download className="h-4 w-4 mr-2" />
                  Export CSV
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search audit logs..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <ScrollArea className="h-96">
                <div className="space-y-2">
                  {filteredAuditLogs.map(log => (
                    <div key={log.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-medium">{log.action}</span>
                          <span className="text-muted-foreground">on</span>
                          <span className="font-medium">{log.entity}</span>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <span className="flex items-center">
                            <Users className="h-3 w-3 mr-1" />
                            {log.actor?.full_name || 'Unknown'}
                          </span>
                          <span className="flex items-center">
                            <Clock className="h-3 w-3 mr-1" />
                            {format(parseISO(log.created_at), 'MMM dd, yyyy HH:mm:ss')}
                          </span>
                        </div>
                      </div>
                      {log.meta && Object.keys(log.meta).length > 0 && (
                        <Badge variant="secondary" className="text-xs">
                          Details
                        </Badge>
                      )}
                    </div>
                  ))}
                  {filteredAuditLogs.length === 0 && (
                    <div className="text-center py-8 text-muted-foreground">
                      No audit logs found
                    </div>
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Policy View Dialog */}
      <Dialog open={!!selectedPolicy} onOpenChange={() => setSelectedPolicy(null)}>
        <DialogContent className="max-w-4xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>{selectedPolicy?.title}</DialogTitle>
            <DialogDescription>
              Version {selectedPolicy?.version} • Effective {selectedPolicy?.effective_from && format(parseISO(selectedPolicy.effective_from), 'MMM dd, yyyy')}
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="max-h-96">
            <div className="prose prose-sm max-w-none">
              <ReactMarkdown>{selectedPolicy?.body_markdown || ''}</ReactMarkdown>
            </div>
          </ScrollArea>
          <DialogFooter>
            <Button onClick={() => selectedPolicy && handleAcknowledgePolicy(selectedPolicy.id)}>
              <CheckCircle className="h-4 w-4 mr-2" />
              Acknowledge Policy
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Policy Create/Edit Dialog */}
      <Dialog open={isPolicyDialogOpen} onOpenChange={setIsPolicyDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>
              {editingPolicy ? 'Edit Policy' : 'Create New Policy'}
            </DialogTitle>
            <DialogDescription>
              {editingPolicy ? 'Update policy details below.' : 'Fill in the details to create a new policy.'}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handlePolicySubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="key">Policy Key</Label>
                <Input
                  id="key"
                  value={policyFormData.key}
                  onChange={(e) => setPolicyFormData({ ...policyFormData, key: e.target.value })}
                  placeholder="timekeeping-policy"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="version">Version</Label>
                <Input
                  id="version"
                  value={policyFormData.version}
                  onChange={(e) => setPolicyFormData({ ...policyFormData, version: e.target.value })}
                  placeholder="1.0"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={policyFormData.title}
                onChange={(e) => setPolicyFormData({ ...policyFormData, title: e.target.value })}
                placeholder="Timekeeping Policy"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="body_markdown">Policy Content (Markdown)</Label>
              <Textarea
                id="body_markdown"
                value={policyFormData.body_markdown}
                onChange={(e) => setPolicyFormData({ ...policyFormData, body_markdown: e.target.value })}
                placeholder="# Policy Title

## Overview
Policy description...

## Requirements
- Requirement 1
- Requirement 2

## Consequences
What happens if policy is violated..."
                rows={15}
                required
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsPolicyDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">
                {editingPolicy ? 'Update Policy' : 'Create Policy'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Security Settings Dialog */}
      <Dialog open={isSettingsDialogOpen} onOpenChange={setIsSettingsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Security Settings</DialogTitle>
            <DialogDescription>
              Configure security policies and system settings
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSettingsSubmit} className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Password Policy</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="password_min_length">Minimum Length</Label>
                  <Input
                    id="password_min_length"
                    type="number"
                    value={settingsFormData.password_min_length}
                    onChange={(e) => setSettingsFormData({ ...settingsFormData, password_min_length: parseInt(e.target.value) })}
                    min="6"
                    max="32"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="session_timeout">Session Timeout (minutes)</Label>
                  <Input
                    id="session_timeout"
                    type="number"
                    value={settingsFormData.session_timeout_minutes}
                    onChange={(e) => setSettingsFormData({ ...settingsFormData, session_timeout_minutes: parseInt(e.target.value) })}
                    min="15"
                    max="1440"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Switch
                    id="require_uppercase"
                    checked={settingsFormData.password_require_uppercase}
                    onCheckedChange={(checked) => setSettingsFormData({ ...settingsFormData, password_require_uppercase: checked })}
                  />
                  <Label htmlFor="require_uppercase">Require uppercase letters</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch
                    id="require_lowercase"
                    checked={settingsFormData.password_require_lowercase}
                    onCheckedChange={(checked) => setSettingsFormData({ ...settingsFormData, password_require_lowercase: checked })}
                  />
                  <Label htmlFor="require_lowercase">Require lowercase letters</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch
                    id="require_numbers"
                    checked={settingsFormData.password_require_numbers}
                    onCheckedChange={(checked) => setSettingsFormData({ ...settingsFormData, password_require_numbers: checked })}
                  />
                  <Label htmlFor="require_numbers">Require numbers</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch
                    id="require_special"
                    checked={settingsFormData.password_require_special_chars}
                    onCheckedChange={(checked) => setSettingsFormData({ ...settingsFormData, password_require_special_chars: checked })}
                  />
                  <Label htmlFor="require_special">Require special characters</Label>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-medium">Geofencing</h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="geofence_radius">Radius (meters)</Label>
                  <Input
                    id="geofence_radius"
                    type="number"
                    value={settingsFormData.geofence_radius_meters}
                    onChange={(e) => setSettingsFormData({ ...settingsFormData, geofence_radius_meters: parseInt(e.target.value) })}
                    min="10"
                    max="10000"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="geofence_lat">Latitude</Label>
                  <Input
                    id="geofence_lat"
                    type="number"
                    step="0.000001"
                    value={settingsFormData.geofence_latitude}
                    onChange={(e) => setSettingsFormData({ ...settingsFormData, geofence_latitude: parseFloat(e.target.value) })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="geofence_lng">Longitude</Label>
                  <Input
                    id="geofence_lng"
                    type="number"
                    step="0.000001"
                    value={settingsFormData.geofence_longitude}
                    onChange={(e) => setSettingsFormData({ ...settingsFormData, geofence_longitude: parseFloat(e.target.value) })}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-medium">Data Retention</h3>
              <div className="space-y-2">
                <Label htmlFor="data_retention">Retention Period (days)</Label>
                <Input
                  id="data_retention"
                  type="number"
                  value={settingsFormData.data_retention_days}
                  onChange={(e) => setSettingsFormData({ ...settingsFormData, data_retention_days: parseInt(e.target.value) })}
                  min="30"
                  max="3650"
                />
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsSettingsDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">
                Save Settings
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

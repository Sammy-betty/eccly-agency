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
  Plus, Search, Filter, MoreHorizontal, Eye, Edit, Trash2, Users, DollarSign, 
  Download, FileText, TrendingUp, Target, Clock, Star, Award, BarChart3, 
  ArrowRight, ArrowDown, UserPlus, PhoneCall, Mail, Calendar, MessageSquare,
  CheckCircle, AlertCircle, XCircle, Activity, Zap, Building, User
} from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

interface FunnelStage {
  id: string;
  name: string;
  order: number;
  conversion_rate?: number;
  count?: number;
  value?: number;
}

interface Lead {
  id: string;
  first_name: string;
  last_name: string;
  email: string | null;
  phone: string | null;
  company: string | null;
  job_title: string | null;
  source: string;
  status: string;
  score: number;
  assigned_to: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

const funnelStages: FunnelStage[] = [
  { id: 'visitor', name: 'Visitor', order: 1 },
  { id: 'lead', name: 'Lead', order: 2 },
  { id: 'qualified', name: 'Qualified', order: 3 },
  { id: 'opportunity', name: 'Opportunity', order: 4 },
  { id: 'proposal', name: 'Proposal', order: 5 },
  { id: 'negotiation', name: 'Negotiation', order: 6 },
  { id: 'customer', name: 'Customer', order: 7 }
];

const leadSources = [
  'Website', 'Social Media', 'Email Campaign', 'Referral', 'Cold Call', 
  'Trade Show', 'Content Marketing', 'Paid Ads', 'Webinar', 'Other'
];

const leadStatuses = [
  { value: 'new', label: 'New', color: 'bg-blue-100 text-blue-800' },
  { value: 'contacted', label: 'Contacted', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'qualified', label: 'Qualified', color: 'bg-green-100 text-green-800' },
  { value: 'unqualified', label: 'Unqualified', color: 'bg-red-100 text-red-800' },
  { value: 'converted', label: 'Converted', color: 'bg-purple-100 text-purple-800' },
  { value: 'lost', label: 'Lost', color: 'bg-gray-100 text-gray-800' }
];

export default function Management() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sourceFilter, setSourceFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [stageFilter, setStageFilter] = useState('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [viewMode, setViewMode] = useState<'table' | 'funnel' | 'analytics'>('table');
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    company: '',
    job_title: '',
    source: '',
    status: 'new',
    score: 0,
    assigned_to: '',
    notes: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      
      // Load leads
      const { data: leadsData, error: leadsError } = await supabase
        .from('leads')
        .select('*')
        .order('created_at', { ascending: false });

      if (leadsError) throw leadsError;

      // Load users for assignment
      const { data: usersData, error: usersError } = await supabase
        .from('user_profiles')
        .select('id, full_name')
        .order('full_name');

      if (usersError) throw usersError;

      setLeads(leadsData || []);
      setUsers(usersData || []);
    } catch (error) {
      console.error('Error loading data:', error);
      toast.error('Failed to load management data');
    } finally {
      setLoading(false);
    }
  };

  const handleAddLead = async () => {
    try {
      if (!formData.first_name.trim() || !formData.last_name.trim()) {
        toast.error('First name and last name are required');
        return;
      }

      const leadData = {
        ...formData,
        tenant_id: '00000000-0000-0000-0000-000000000001',
        assigned_to: formData.assigned_to || null,
        email: formData.email || null,
        phone: formData.phone || null,
        company_name: formData.company_name || null,
        job_title: formData.job_title || null,
        notes: formData.notes || null,
        estimated_value: formData.estimated_value || null,
        next_follow_up: formData.next_follow_up || null
      };

      const { error } = await supabase
        .from('leads')
        .insert([leadData]);

      if (error) throw error;

      toast.success('Lead created successfully');
      setIsAddDialogOpen(false);
      resetForm();
      loadData();
    } catch (error) {
      console.error('Error creating lead:', error);
      toast.error('Failed to create lead');
    }
  };

  const handleEditLead = async () => {
    if (!selectedLead) return;

    try {
      const updateData = {
        ...formData,
        tenant_id: '00000000-0000-0000-0000-000000000001',
        assigned_to: formData.assigned_to || null,
        email: formData.email || null,
        phone: formData.phone || null,
        company_name: formData.company_name || null,
        job_title: formData.job_title || null,
        notes: formData.notes || null,
        estimated_value: formData.estimated_value || null,
        next_follow_up: formData.next_follow_up || null
      };

      const { error } = await supabase
        .from('leads')
        .update(updateData)
        .eq('id', selectedLead.id);

      if (error) throw error;

      toast.success('Lead updated successfully');
      setIsEditDialogOpen(false);
      setSelectedLead(null);
      loadData();
    } catch (error) {
      console.error('Error updating lead:', error);
      toast.error('Failed to update lead');
    }
  };

  const handleDeleteLead = async (leadId: string) => {
    if (!confirm('Are you sure you want to delete this lead?')) return;

    try {
      const { error } = await supabase
        .from('leads')
        .delete()
        .eq('id', leadId);

      if (error) throw error;

      toast.success('Lead deleted successfully');
      loadData();
    } catch (error) {
      console.error('Error deleting lead:', error);
      toast.error('Failed to delete lead');
    }
  };

  const handleStageChange = async (leadId: string, newStage: string) => {
    try {
      const { error } = await supabase
        .from('leads')
        .update({ stage: newStage })
        .eq('id', leadId);

      if (error) throw error;

      toast.success('Lead stage updated successfully');
      loadData();
    } catch (error) {
      console.error('Error updating lead stage:', error);
      toast.error('Failed to update lead stage');
    }
  };

  const openEditDialog = (lead: Lead) => {
    setSelectedLead(lead);
    setFormData({
      first_name: lead.first_name,
      last_name: lead.last_name,
      email: lead.email || '',
      phone: lead.phone || '',
      company_name: lead.company_name || '',
      job_title: lead.job_title || '',
      source: lead.source,
      status: lead.status,
      score: lead.score,
      stage: lead.stage,
      assigned_to: lead.assigned_to || '',
      notes: lead.notes || '',
      estimated_value: lead.estimated_value || 0,
      next_follow_up: lead.next_follow_up || ''
    });
    setIsEditDialogOpen(true);
  };

  const openViewDialog = (lead: Lead) => {
    setSelectedLead(lead);
    setIsViewDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      first_name: '',
      last_name: '',
      email: '',
      phone: '',
      company_name: '',
      job_title: '',
      source: '',
      status: 'new',
      score: 0,
      stage: 'visitor',
      assigned_to: '',
      notes: '',
      estimated_value: 0,
      next_follow_up: ''
    });
  };

  const getStatusColor = (status: string) => {
    const statusConfig = leadStatuses.find(s => s.value === status);
    return statusConfig?.color || 'bg-gray-100 text-gray-800';
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    if (score >= 40) return 'text-orange-600';
    return 'text-red-600';
  };

  const filteredLeads = leads.filter(lead => {
    const matchesSearch = lead.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lead.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lead.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lead.company_name?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSource = sourceFilter === 'all' || lead.source === sourceFilter;
    const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;
    const matchesStage = stageFilter === 'all' || lead.stage === stageFilter;
    
    return matchesSearch && matchesSource && matchesStatus && matchesStage;
  });

  // Calculate funnel metrics
  const funnelData = funnelStages.map(stage => {
    const stageLeads = leads.filter(lead => lead.stage === stage.id);
    const count = stageLeads.length;
    const value = stageLeads.reduce((sum, lead) => sum + (lead.estimated_value || 0), 0);
    
    return {
      ...stage,
      count,
      value,
      conversion_rate: 0 // Will be calculated based on previous stage
    };
  });

  // Calculate conversion rates
  funnelData.forEach((stage, index) => {
    if (index > 0) {
      const previousStage = funnelData[index - 1];
      stage.conversion_rate = previousStage.count > 0 ? (stage.count / previousStage.count) * 100 : 0;
    } else {
      stage.conversion_rate = 100; // First stage is 100%
    }
  });

  const totalLeads = filteredLeads.length;
  const qualifiedLeads = filteredLeads.filter(l => l.status === 'qualified').length;
  const convertedLeads = filteredLeads.filter(l => l.status === 'converted').length;
  const totalValue = filteredLeads.reduce((sum, lead) => sum + (lead.estimated_value || 0), 0);
  const avgScore = totalLeads > 0 ? filteredLeads.reduce((sum, lead) => sum + lead.score, 0) / totalLeads : 0;

  const exportLeads = () => {
    const csvContent = [
      ['Name', 'Email', 'Phone', 'Company', 'Job Title', 'Source', 'Status', 'Score', 'Stage', 'Estimated Value', 'Created At'],
      ...filteredLeads.map(lead => [
        `${lead.first_name} ${lead.last_name}`,
        lead.email || '',
        lead.phone || '',
        lead.company_name || '',
        lead.job_title || '',
        lead.source,
        lead.status,
        lead.score.toString(),
        lead.stage,
        lead.estimated_value?.toString() || '0',
        new Date(lead.created_at).toLocaleDateString()
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'leads.csv';
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success('Leads exported successfully');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-muted-foreground">Loading management data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Management</h1>
          <p className="text-muted-foreground">Track and nurture potential customers through the sales funnel</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={exportLeads}>
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
          <Button onClick={() => setIsAddDialogOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            New Lead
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
            variant={viewMode === 'funnel' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('funnel')}
          >
            <Target className="w-4 h-4 mr-2" />
            Funnel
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
            <CardTitle className="text-sm font-medium">Total Leads</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalLeads}</div>
            <p className="text-xs text-muted-foreground">In pipeline</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Qualified</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{qualifiedLeads}</div>
            <p className="text-xs text-muted-foreground">
              {totalLeads > 0 ? ((qualifiedLeads / totalLeads) * 100).toFixed(1) : 0}% of total
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Converted</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{convertedLeads}</div>
            <p className="text-xs text-muted-foreground">
              {totalLeads > 0 ? ((convertedLeads / totalLeads) * 100).toFixed(1) : 0}% conversion rate
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pipeline Value</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalValue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Estimated potential</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Score</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgScore.toFixed(0)}</div>
            <p className="text-xs text-muted-foreground">Lead quality score</p>
          </CardContent>
        </Card>
      </div>

      {/* Continue with the rest of the component... */}
      
      <div className="text-center py-8 text-muted-foreground">
        Management module implementation in progress...
      </div>
    </div>
  );
}

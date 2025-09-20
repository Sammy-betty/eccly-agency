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
  Plus, Search, Filter, MoreHorizontal, Eye, Edit, Trash2, Megaphone, Mail, Users, TrendingUp, Calendar, Play, Pause, BarChart3,
  Download, FileText, Target, DollarSign, Activity, Clock, CheckCircle, AlertCircle, XCircle, Zap, Building, User,
  ArrowRight, ArrowLeft, GripVertical, PieChart, LineChart, Star, Award, Trophy, MapPin, Globe
} from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

interface Campaign {
  id: string;
  name: string;
  description: string | null;
  type: string;
  status: string;
  priority: string;
  start_date: string | null;
  end_date: string | null;
  budget: number;
  spent: number;
  target_audience: string | null;
  goals: string | null;
  success_metrics: string | null;
  assigned_to: string | null;
  created_by: string;
  created_at: string;
  updated_at: string;
  // Computed fields
  contacts_count?: number;
  sent_count?: number;
  opened_count?: number;
  clicked_count?: number;
  converted_count?: number;
  revenue?: number;
}

interface CampaignMetric {
  id: string;
  campaign_id: string;
  date: string;
  contacts_count: number;
  sent_count: number;
  opened_count: number;
  clicked_count: number;
  converted_count: number;
  unsubscribed_count: number;
  revenue: number;
  cost: number;
}

const campaignTypes = [
  { value: 'email_marketing', label: 'Email Marketing' },
  { value: 'social_media', label: 'Social Media' },
  { value: 'event_marketing', label: 'Event Marketing' },
  { value: 'multi_channel', label: 'Multi-Channel' },
  { value: 'content_marketing', label: 'Content Marketing' },
  { value: 'ppc', label: 'PPC' },
  { value: 'direct_mail', label: 'Direct Mail' },
  { value: 'webinar', label: 'Webinar' },
  { value: 'retargeting', label: 'Retargeting' }
];

const campaignStatuses = [
  { value: 'draft', label: 'Draft', color: 'bg-gray-100 text-gray-800' },
  { value: 'active', label: 'Active', color: 'bg-green-100 text-green-800' },
  { value: 'paused', label: 'Paused', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'completed', label: 'Completed', color: 'bg-blue-100 text-blue-800' },
  { value: 'cancelled', label: 'Cancelled', color: 'bg-red-100 text-red-800' }
];

const campaignPriorities = [
  { value: 'low', label: 'Low', color: 'bg-gray-100 text-gray-800' },
  { value: 'medium', label: 'Medium', color: 'bg-blue-100 text-blue-800' },
  { value: 'high', label: 'High', color: 'bg-orange-100 text-orange-800' },
  { value: 'urgent', label: 'Urgent', color: 'bg-red-100 text-red-800' }
];

export default function Campaigns() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [viewMode, setViewMode] = useState<'table' | 'cards' | 'analytics'>('table');
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    type: '',
    status: 'draft',
    priority: 'medium',
    start_date: '',
    end_date: '',
    budget: 0,
    target_audience: '',
    goals: '',
    success_metrics: '',
    assigned_to: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      
      // Load campaigns
      const { data: campaignsData, error: campaignsError } = await supabase
        .from('campaigns' as any)
        .select('*')
        .order('created_at', { ascending: false });

      if (campaignsError) throw campaignsError;

      // Load users for assignment
      const { data: usersData, error: usersError } = await supabase
        .from('user_profiles')
        .select('id, full_name')
        .order('full_name');

      if (usersError) throw usersError;

      // Load campaign metrics separately
      const { data: metricsData, error: metricsError } = await supabase
        .from('campaign_metrics' as any)
        .select('*');

      if (metricsError) throw metricsError;

      // Process campaigns data to aggregate metrics
      const processedCampaigns = campaignsData?.map((campaign: any) => {
        const campaignMetrics = (metricsData as any[])?.filter((metric: any) => metric.campaign_id === campaign.id) || [];
        const totalMetrics = campaignMetrics.reduce((acc: any, metric: any) => ({
          contacts_count: acc.contacts_count + metric.contacts_count,
          sent_count: acc.sent_count + metric.sent_count,
          opened_count: acc.opened_count + metric.opened_count,
          clicked_count: acc.clicked_count + metric.clicked_count,
          converted_count: acc.converted_count + metric.converted_count,
          revenue: acc.revenue + metric.revenue
        }), {
          contacts_count: 0,
          sent_count: 0,
          opened_count: 0,
          clicked_count: 0,
          converted_count: 0,
          revenue: 0
        });

        return {
          ...campaign,
          ...totalMetrics
        } as Campaign;
      }) || [];

      setCampaigns(processedCampaigns);
      setUsers(usersData || []);
    } catch (error) {
      console.error('Error loading campaigns data:', error);
      toast.error('Failed to load campaigns data');
    } finally {
      setLoading(false);
    }
  };

  const handleAddCampaign = async () => {
    try {
      if (!formData.name.trim()) {
        toast.error('Campaign name is required');
        return;
      }

      const campaignData = {
        ...formData,
        tenant_id: '00000000-0000-0000-0000-000000000001',
        created_by: '00000000-0000-0000-0000-000000000002',
        assigned_to: formData.assigned_to || null,
        description: formData.description || null,
        target_audience: formData.target_audience || null,
        goals: formData.goals || null,
        success_metrics: formData.success_metrics || null,
        start_date: formData.start_date || null,
        end_date: formData.end_date || null
      };

      const { error } = await supabase
        .from('campaigns' as any)
        .insert([campaignData]);

      if (error) throw error;

      toast.success('Campaign created successfully');
      setIsAddDialogOpen(false);
      resetForm();
      loadData();
    } catch (error) {
      console.error('Error creating campaign:', error);
      toast.error('Failed to create campaign');
    }
  };

  const handleEditCampaign = async () => {
    if (!selectedCampaign) return;

    try {
      const updateData = {
        ...formData,
        tenant_id: '00000000-0000-0000-0000-000000000001',
        assigned_to: formData.assigned_to || null,
        description: formData.description || null,
        target_audience: formData.target_audience || null,
        goals: formData.goals || null,
        success_metrics: formData.success_metrics || null,
        start_date: formData.start_date || null,
        end_date: formData.end_date || null
      };

      const { error } = await supabase
        .from('campaigns' as any)
        .update(updateData)
        .eq('id', selectedCampaign.id);

      if (error) throw error;

      toast.success('Campaign updated successfully');
      setIsEditDialogOpen(false);
      setSelectedCampaign(null);
      loadData();
    } catch (error) {
      console.error('Error updating campaign:', error);
      toast.error('Failed to update campaign');
    }
  };

  const handleDeleteCampaign = async (campaignId: string) => {
    if (!confirm('Are you sure you want to delete this campaign?')) return;

    try {
      const { error } = await supabase
        .from('campaigns' as any)
        .delete()
        .eq('id', campaignId);

      if (error) throw error;

      toast.success('Campaign deleted successfully');
      loadData();
    } catch (error) {
      console.error('Error deleting campaign:', error);
      toast.error('Failed to delete campaign');
    }
  };

  const handleStatusChange = async (campaignId: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('campaigns' as any)
        .update({ status: newStatus })
        .eq('id', campaignId);

      if (error) throw error;

      toast.success('Campaign status updated successfully');
      loadData();
    } catch (error) {
      console.error('Error updating campaign status:', error);
      toast.error('Failed to update campaign status');
    }
  };

  const openEditDialog = (campaign: Campaign) => {
    setSelectedCampaign(campaign);
    setFormData({
      name: campaign.name,
      description: campaign.description || '',
      type: campaign.type,
      status: campaign.status,
      priority: campaign.priority,
      start_date: campaign.start_date || '',
      end_date: campaign.end_date || '',
      budget: campaign.budget,
      target_audience: campaign.target_audience || '',
      goals: campaign.goals || '',
      success_metrics: campaign.success_metrics || '',
      assigned_to: campaign.assigned_to || ''
    });
    setIsEditDialogOpen(true);
  };

  const openViewDialog = (campaign: Campaign) => {
    setSelectedCampaign(campaign);
    setIsViewDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      type: '',
      status: 'draft',
      priority: 'medium',
      start_date: '',
      end_date: '',
      budget: 0,
      target_audience: '',
      goals: '',
      success_metrics: '',
      assigned_to: ''
    });
  };

  const getStatusColor = (status: string) => {
    const statusConfig = campaignStatuses.find(s => s.value === status);
    return statusConfig?.color || 'bg-gray-100 text-gray-800';
  };

  const getPriorityColor = (priority: string) => {
    const priorityConfig = campaignPriorities.find(p => p.value === priority);
    return priorityConfig?.color || 'bg-gray-100 text-gray-800';
  };

  const getTypeLabel = (type: string) => {
    const typeConfig = campaignTypes.find(t => t.value === type);
    return typeConfig?.label || type;
  };

  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesSearch = campaign.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         campaign.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         getTypeLabel(campaign.type).toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || campaign.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || campaign.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || campaign.priority === priorityFilter;
    
    return matchesSearch && matchesType && matchesStatus && matchesPriority;
  });

  const getOpenRate = (sent: number, opened: number) => {
    return sent > 0 ? Math.round((opened / sent) * 100) : 0;
  };

  const getClickRate = (opened: number, clicked: number) => {
    return opened > 0 ? Math.round((clicked / opened) * 100) : 0;
  };

  const getConversionRate = (sent: number, converted: number) => {
    return sent > 0 ? Math.round((converted / sent) * 100) : 0;
  };

  const exportCampaigns = () => {
    const csvContent = [
      ['Name', 'Type', 'Status', 'Priority', 'Start Date', 'End Date', 'Budget', 'Spent', 'Contacts', 'Sent', 'Opened', 'Clicked', 'Converted', 'Revenue'],
      ...filteredCampaigns.map(campaign => [
        campaign.name,
        getTypeLabel(campaign.type),
        campaign.status,
        campaign.priority,
        campaign.start_date || '',
        campaign.end_date || '',
        campaign.budget.toString(),
        campaign.spent.toString(),
        (campaign.contacts_count || 0).toString(),
        (campaign.sent_count || 0).toString(),
        (campaign.opened_count || 0).toString(),
        (campaign.clicked_count || 0).toString(),
        (campaign.converted_count || 0).toString(),
        (campaign.revenue || 0).toString()
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'campaigns.csv';
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success('Campaigns exported successfully');
  };

  // Calculate analytics
  const totalBudget = filteredCampaigns.reduce((sum, campaign) => sum + campaign.budget, 0);
  const totalSpent = filteredCampaigns.reduce((sum, campaign) => sum + campaign.spent, 0);
  const totalRevenue = filteredCampaigns.reduce((sum, campaign) => sum + (campaign.revenue || 0), 0);
  const activeCampaigns = filteredCampaigns.filter(c => c.status === 'active').length;
  const totalContacts = filteredCampaigns.reduce((sum, campaign) => sum + (campaign.contacts_count || 0), 0);
  const totalSent = filteredCampaigns.reduce((sum, campaign) => sum + (campaign.sent_count || 0), 0);
  const totalOpened = filteredCampaigns.reduce((sum, campaign) => sum + (campaign.opened_count || 0), 0);
  const totalClicked = filteredCampaigns.reduce((sum, campaign) => sum + (campaign.clicked_count || 0), 0);
  const totalConverted = filteredCampaigns.reduce((sum, campaign) => sum + (campaign.converted_count || 0), 0);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-muted-foreground">Loading campaigns data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Campaigns</h1>
          <p className="text-muted-foreground">Create and manage your marketing campaigns</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={exportCampaigns}>
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
          <Button onClick={() => setIsAddDialogOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            New Campaign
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
            variant={viewMode === 'cards' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('cards')}
          >
            <Target className="w-4 h-4 mr-2" />
            Cards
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
            <CardTitle className="text-sm font-medium">Active Campaigns</CardTitle>
            <Megaphone className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeCampaigns}</div>
            <p className="text-xs text-muted-foreground">Currently running</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Budget</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalBudget.toLocaleString()}</div>
            <div className="text-xs text-muted-foreground">
              Spent: ${totalSpent.toLocaleString()} ({totalBudget > 0 ? Math.round((totalSpent/totalBudget)*100) : 0}%)
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              ROI: {totalSpent > 0 ? Math.round(((totalRevenue - totalSpent) / totalSpent) * 100) : 0}%
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Contacts</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalContacts.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Across all campaigns</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {totalSent > 0 ? Math.round((totalConverted / totalSent) * 100) : 0}%
            </div>
            <p className="text-xs text-muted-foreground">Overall performance</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      {viewMode === 'table' && (
        <Card>
          <CardHeader>
            <CardTitle>Campaign Management</CardTitle>
            <CardDescription>Monitor and manage your marketing campaign performance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search campaigns..."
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
                  {campaignTypes.map(type => (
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
                  {campaignStatuses.map(status => (
                    <SelectItem key={status.value} value={status.value}>
                      {status.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priorities</SelectItem>
                  {campaignPriorities.map(priority => (
                    <SelectItem key={priority.value} value={priority.value}>
                      {priority.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Campaigns Table */}
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Campaign</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Budget</TableHead>
                    <TableHead>Contacts</TableHead>
                    <TableHead>Performance</TableHead>
                    <TableHead>Revenue</TableHead>
                    <TableHead className="w-[70px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredCampaigns.map((campaign) => (
                    <TableRow key={campaign.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{campaign.name}</div>
                          <div className="text-sm text-muted-foreground flex items-center">
                            <Calendar className="w-3 h-3 mr-1" />
                            {campaign.start_date || 'No start date'} - {campaign.end_date || 'No end date'}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{getTypeLabel(campaign.type)}</TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(campaign.status)}>
                          {campaignStatuses.find(s => s.value === campaign.status)?.label || campaign.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={getPriorityColor(campaign.priority)}>
                          {campaignPriorities.find(p => p.value === campaign.priority)?.label || campaign.priority}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">${campaign.budget.toLocaleString()}</div>
                          <Progress 
                            value={campaign.budget > 0 ? (campaign.spent / campaign.budget) * 100 : 0} 
                            className="w-16 mt-1"
                          />
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <Users className="w-4 h-4 mr-2 text-muted-foreground" />
                          {(campaign.contacts_count || 0).toLocaleString()}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-center">
                          <div className="font-medium">
                            {getOpenRate(campaign.sent_count || 0, campaign.opened_count || 0)}%
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {(campaign.opened_count || 0).toLocaleString()}/{(campaign.sent_count || 0).toLocaleString()}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">${(campaign.revenue || 0).toLocaleString()}</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => openViewDialog(campaign)}>
                              <Eye className="w-4 h-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => openEditDialog(campaign)}>
                              <Edit className="w-4 h-4 mr-2" />
                              Edit Campaign
                            </DropdownMenuItem>
                            {campaign.status === "active" ? (
                              <DropdownMenuItem onClick={() => handleStatusChange(campaign.id, 'paused')}>
                                <Pause className="w-4 h-4 mr-2" />
                                Pause Campaign
                              </DropdownMenuItem>
                            ) : campaign.status === "paused" ? (
                              <DropdownMenuItem onClick={() => handleStatusChange(campaign.id, 'active')}>
                                <Play className="w-4 h-4 mr-2" />
                                Resume Campaign
                              </DropdownMenuItem>
                            ) : null}
                            <DropdownMenuItem>
                              <BarChart3 className="w-4 h-4 mr-2" />
                              View Analytics
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              className="text-red-600"
                              onClick={() => handleDeleteCampaign(campaign.id)}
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

      {/* Add Campaign Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create New Campaign</DialogTitle>
            <DialogDescription>Set up a new marketing campaign</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Campaign Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter campaign name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Campaign Type</Label>
                <Select value={formData.type || "none"} onValueChange={(value) => setFormData({ ...formData, type: value === "none" ? "" : value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">Select Type</SelectItem>
                    {campaignTypes.map((type) => (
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
                placeholder="Enter campaign description"
                rows={3}
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    {campaignStatuses.map((status) => (
                      <SelectItem key={status.value} value={status.value}>
                        {status.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="priority">Priority</Label>
                <Select value={formData.priority} onValueChange={(value) => setFormData({ ...formData, priority: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    {campaignPriorities.map((priority) => (
                      <SelectItem key={priority.value} value={priority.value}>
                        {priority.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="budget">Budget</Label>
                <Input
                  id="budget"
                  type="number"
                  min="0"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: parseFloat(e.target.value) || 0 })}
                  placeholder="Enter budget"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="start_date">Start Date</Label>
                <Input
                  id="start_date"
                  type="date"
                  value={formData.start_date}
                  onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="end_date">End Date</Label>
                <Input
                  id="end_date"
                  type="date"
                  value={formData.end_date}
                  onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="target_audience">Target Audience</Label>
              <Textarea
                id="target_audience"
                value={formData.target_audience}
                onChange={(e) => setFormData({ ...formData, target_audience: e.target.value })}
                placeholder="Describe your target audience"
                rows={2}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="goals">Goals</Label>
              <Textarea
                id="goals"
                value={formData.goals}
                onChange={(e) => setFormData({ ...formData, goals: e.target.value })}
                placeholder="Define campaign goals"
                rows={2}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="success_metrics">Success Metrics</Label>
              <Textarea
                id="success_metrics"
                value={formData.success_metrics}
                onChange={(e) => setFormData({ ...formData, success_metrics: e.target.value })}
                placeholder="Define success metrics"
                rows={2}
              />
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
            <Button onClick={handleAddCampaign}>
              Create Campaign
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Campaign Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Campaign</DialogTitle>
            <DialogDescription>Update campaign information</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            {/* Similar form fields as Add Dialog */}
            <div className="text-center py-8 text-muted-foreground">
              Edit form implementation in progress...
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditCampaign}>
              Update Campaign
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Campaign Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Campaign Details</DialogTitle>
            <DialogDescription>View detailed campaign information</DialogDescription>
          </DialogHeader>
          {selectedCampaign && (
            <div className="text-center py-8 text-muted-foreground">
              Campaign details view implementation in progress...
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>
              Close
            </Button>
            <Button onClick={() => selectedCampaign && openEditDialog(selectedCampaign)}>
              Edit Campaign
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

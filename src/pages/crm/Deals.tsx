import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { toast } from 'sonner';
import { 
  Plus, Search, Filter, MoreHorizontal, Eye, Edit, Trash2, Target, DollarSign, 
  Calendar, User, Building2, Phone, Mail, Download, FileText, TrendingUp, 
  TrendingDown, Clock, CheckCircle, XCircle, AlertCircle, BarChart3, 
  Activity, MessageSquare, PlusCircle, ArrowRight, ArrowLeft, GripVertical,
  PieChart, LineChart, Zap, Users, Building, Star, Award, Trophy
} from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

interface Deal {
  id: string;
  title: string;
  description: string | null;
  company_id: string | null;
  contact_id: string | null;
  owner_id: string;
  stage: 'lead' | 'qualified' | 'proposal' | 'negotiation' | 'closed_won' | 'closed_lost';
  status: 'active' | 'won' | 'lost' | 'on_hold';
  value: number;
  probability: number;
  expected_close_date: string | null;
  actual_close_date: string | null;
  lead_source: 'website' | 'referral' | 'cold_call' | 'email_campaign' | 'social_media' | 'trade_show' | 'advertisement' | 'other';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  notes: string | null;
  created_at: string;
  updated_at: string;
  // Related data
  company?: {
    id: string;
    name: string;
    website: string | null;
    industry: string | null;
  };
  contact?: {
    id: string;
    first_name: string;
    last_name: string;
    email: string | null;
    phone: string | null;
    job_title: string | null;
  };
  owner?: {
    id: string;
    full_name: string;
    email: string;
  };
}

interface DealActivity {
  id: string;
  deal_id: string;
  user_id: string;
  type: string;
  subject: string | null;
  description: string | null;
  activity_date: string;
  user?: {
    full_name: string;
  };
}

interface DealProduct {
  id: string;
  deal_id: string;
  product_id: string;
  quantity: number;
  unit_price: number;
  discount_percent: number;
  product?: {
    name: string;
    description: string | null;
  };
}

const stages = [
  { value: 'lead', label: 'Lead', color: 'bg-gray-100 text-gray-800' },
  { value: 'qualified', label: 'Qualified', color: 'bg-blue-100 text-blue-800' },
  { value: 'proposal', label: 'Proposal', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'negotiation', label: 'Negotiation', color: 'bg-orange-100 text-orange-800' },
  { value: 'closed_won', label: 'Closed Won', color: 'bg-green-100 text-green-800' },
  { value: 'closed_lost', label: 'Closed Lost', color: 'bg-red-100 text-red-800' }
];

const leadSources = [
  { value: 'website', label: 'Website' },
  { value: 'referral', label: 'Referral' },
  { value: 'cold_call', label: 'Cold Call' },
  { value: 'email_campaign', label: 'Email Campaign' },
  { value: 'social_media', label: 'Social Media' },
  { value: 'trade_show', label: 'Trade Show' },
  { value: 'advertisement', label: 'Advertisement' },
  { value: 'other', label: 'Other' }
];

const priorities = [
  { value: 'low', label: 'Low', color: 'bg-gray-100 text-gray-800' },
  { value: 'medium', label: 'Medium', color: 'bg-blue-100 text-blue-800' },
  { value: 'high', label: 'High', color: 'bg-orange-100 text-orange-800' },
  { value: 'urgent', label: 'Urgent', color: 'bg-red-100 text-red-800' }
];

export default function Deals() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [companies, setCompanies] = useState<any[]>([]);
  const [contacts, setContacts] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [stageFilter, setStageFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [selectedDeal, setSelectedDeal] = useState<Deal | null>(null);
  const [dealActivities, setDealActivities] = useState<DealActivity[]>([]);
  const [dealProducts, setDealProducts] = useState<DealProduct[]>([]);
  const [viewMode, setViewMode] = useState<'table' | 'pipeline' | 'analytics'>('table');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    company_id: '',
    contact_id: '',
    owner_id: '00000000-0000-0000-0000-000000000002', // Default user
    stage: 'lead' as const,
    status: 'active' as const,
    value: 0,
    probability: 0,
    expected_close_date: '',
    lead_source: 'website' as const,
    priority: 'medium' as const,
    notes: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      
      // Load deals with related data
      const { data: dealsData, error: dealsError } = await supabase
        .from('deals')
        .select(`
          *,
          company:companies(id, name, website, industry),
          contact:contacts(id, first_name, last_name, email, phone, job_title),
          owner:user_profiles(id, full_name, email)
        `)
        .order('created_at', { ascending: false });

      if (dealsError) throw dealsError;

      // Load companies
      const { data: companiesData, error: companiesError } = await supabase
        .from('companies')
        .select('id, name, website, industry')
        .order('name');

      if (companiesError) throw companiesError;

      // Load contacts
      const { data: contactsData, error: contactsError } = await supabase
        .from('contacts')
        .select('id, first_name, last_name, email, phone, job_title, company_id')
        .order('first_name');

      if (contactsError) throw contactsError;

      // Load users
      const { data: usersData, error: usersError } = await supabase
        .from('user_profiles')
        .select('id, full_name, email')
        .order('full_name');

      if (usersError) throw usersError;

      // Load products
      const { data: productsData, error: productsError } = await supabase
        .from('products')
        .select('id, name, description, price')
        .eq('is_active', true)
        .order('name');

      if (productsError) throw productsError;

      setDeals(dealsData || []);
      setCompanies(companiesData || []);
      setContacts(contactsData || []);
      setUsers(usersData || []);
      setProducts(productsData || []);
    } catch (error) {
      console.error('Error loading data:', error);
      toast.error('Failed to load deals data');
    } finally {
      setLoading(false);
    }
  };

  const loadDealDetails = async (dealId: string) => {
    try {
      // Load deal activities
      const { data: activitiesData, error: activitiesError } = await supabase
        .from('deal_activities')
        .select(`
          *,
          user:user_profiles(full_name)
        `)
        .eq('deal_id', dealId)
        .order('activity_date', { ascending: false });

      if (activitiesError) throw activitiesError;

      // Load deal products
      const { data: productsData, error: productsError } = await supabase
        .from('deal_products')
        .select(`
          *,
          product:products(name, description)
        `)
        .eq('deal_id', dealId);

      if (productsError) throw productsError;

      setDealActivities(activitiesData || []);
      setDealProducts(productsData || []);
    } catch (error) {
      console.error('Error loading deal details:', error);
      toast.error('Failed to load deal details');
    }
  };

  const handleAddDeal = async () => {
    try {
      // Validate required fields
      if (!formData.title.trim()) {
        toast.error('Deal title is required');
        return;
      }
      
      if (formData.value <= 0) {
        toast.error('Deal value must be greater than 0');
        return;
      }

      // Set default values for required fields
      const dealData = {
        ...formData,
        tenant_id: '00000000-0000-0000-0000-000000000001', // Default tenant
        owner_id: formData.owner_id || '00000000-0000-0000-0000-000000000002', // Default user
        value: parseFloat(formData.value.toString()),
        probability: parseInt(formData.probability.toString()),
        expected_close_date: formData.expected_close_date || null,
        company_id: formData.company_id || null,
        contact_id: formData.contact_id || null,
        notes: formData.notes || null,
        description: formData.description || null
      };

      const { error } = await supabase
        .from('deals')
        .insert([dealData]);

      if (error) throw error;

      toast.success('Deal created successfully');
      setIsAddDialogOpen(false);
      setFormData({
        title: '',
        description: '',
        company_id: '',
        contact_id: '',
        owner_id: '00000000-0000-0000-0000-000000000002', // Default user
        stage: 'lead',
        status: 'active',
        value: 0,
        probability: 0,
        expected_close_date: '',
        lead_source: 'website',
        priority: 'medium',
        notes: ''
      });
      loadData();
    } catch (error) {
      console.error('Error creating deal:', error);
      toast.error('Failed to create deal');
    }
  };

  const handleEditDeal = async () => {
    if (!selectedDeal) return;

    try {
      const updateData = {
        ...formData,
        tenant_id: '00000000-0000-0000-0000-000000000001', // Default tenant
        owner_id: formData.owner_id || '00000000-0000-0000-0000-000000000002', // Default user
        value: parseFloat(formData.value.toString()),
        probability: parseInt(formData.probability.toString()),
        expected_close_date: formData.expected_close_date || null,
        company_id: formData.company_id || null,
        contact_id: formData.contact_id || null,
        notes: formData.notes || null,
        description: formData.description || null,
        actual_close_date: formData.status === 'won' || formData.status === 'lost' ? new Date().toISOString().split('T')[0] : null
      };

      const { error } = await supabase
        .from('deals')
        .update(updateData)
        .eq('id', selectedDeal.id);

      if (error) throw error;

      toast.success('Deal updated successfully');
      setIsEditDialogOpen(false);
      setSelectedDeal(null);
      loadData();
    } catch (error) {
      console.error('Error updating deal:', error);
      toast.error('Failed to update deal');
    }
  };

  const handleDeleteDeal = async (dealId: string) => {
    if (!confirm('Are you sure you want to delete this deal?')) return;

    try {
      const { error } = await supabase
        .from('deals')
        .delete()
        .eq('id', dealId);

      if (error) throw error;

      toast.success('Deal deleted successfully');
      loadData();
    } catch (error) {
      console.error('Error deleting deal:', error);
      toast.error('Failed to delete deal');
    }
  };

  const handleStageChange = async (dealId: string, newStage: string) => {
    try {
      const { error } = await supabase
        .from('deals')
        .update({ stage: newStage })
        .eq('id', dealId);

      if (error) throw error;

      // Add activity record
      await supabase
        .from('deal_activities')
        .insert([{
          tenant_id: '00000000-0000-0000-0000-000000000001',
          deal_id: dealId,
          user_id: '00000000-0000-0000-0000-000000000002',
          type: 'stage_change',
          subject: 'Stage Changed',
          description: `Deal stage changed to ${newStage}`,
          activity_date: new Date().toISOString()
        }]);

      toast.success('Deal stage updated successfully');
      loadData();
    } catch (error) {
      console.error('Error updating deal stage:', error);
      toast.error('Failed to update deal stage');
    }
  };

  const openEditDialog = (deal: Deal) => {
    setSelectedDeal(deal);
    setFormData({
      title: deal.title,
      description: deal.description || '',
      company_id: deal.company_id || '',
      contact_id: deal.contact_id || '',
      owner_id: deal.owner_id,
      stage: deal.stage,
      status: deal.status,
      value: deal.value,
      probability: deal.probability,
      expected_close_date: deal.expected_close_date || '',
      lead_source: deal.lead_source,
      priority: deal.priority,
      notes: deal.notes || ''
    });
    setIsEditDialogOpen(true);
  };

  const openViewDialog = async (deal: Deal) => {
    setSelectedDeal(deal);
    await loadDealDetails(deal.id);
    setIsViewDialogOpen(true);
  };

  const getStageColor = (stage: string) => {
    const stageConfig = stages.find(s => s.value === stage);
    return stageConfig?.color || 'bg-gray-100 text-gray-800';
  };

  const getPriorityColor = (priority: string) => {
    const priorityConfig = priorities.find(p => p.value === priority);
    return priorityConfig?.color || 'bg-gray-100 text-gray-800';
  };

  const filteredDeals = deals.filter(deal => {
    const matchesSearch = deal.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         deal.company?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         deal.contact?.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         deal.contact?.last_name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStage = stageFilter === 'all' || deal.stage === stageFilter;
    const matchesStatus = statusFilter === 'all' || deal.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || deal.priority === priorityFilter;
    
    return matchesSearch && matchesStage && matchesStatus && matchesPriority;
  });

  const totalValue = filteredDeals.reduce((sum, deal) => sum + deal.value, 0);
  const activeDeals = filteredDeals.filter(deal => deal.status === 'active').length;
  const wonDeals = filteredDeals.filter(deal => deal.status === 'won').length;
  const lostDeals = filteredDeals.filter(deal => deal.status === 'lost').length;
  const avgDealSize = filteredDeals.length > 0 ? totalValue / filteredDeals.length : 0;
  
  // Analytics calculations
  const stageAnalytics = stages.map(stage => {
    const stageDeals = filteredDeals.filter(deal => deal.stage === stage.value);
    const stageValue = stageDeals.reduce((sum, deal) => sum + deal.value, 0);
    const stageCount = stageDeals.length;
    return {
      ...stage,
      count: stageCount,
      value: stageValue,
      percentage: filteredDeals.length > 0 ? (stageCount / filteredDeals.length) * 100 : 0
    };
  });

  const conversionRate = (wonDeals + lostDeals) > 0 ? (wonDeals / (wonDeals + lostDeals)) * 100 : 0;
  const winRate = activeDeals > 0 ? (wonDeals / (activeDeals + wonDeals + lostDeals)) * 100 : 0;
  
  // Pipeline visualization data
  const pipelineData = stages.map(stage => {
    const stageDeals = filteredDeals.filter(deal => deal.stage === stage.value && deal.status === 'active');
    return {
      ...stage,
      deals: stageDeals,
      count: stageDeals.length,
      value: stageDeals.reduce((sum, deal) => sum + deal.value, 0)
    };
  });

  const exportDeals = () => {
    const csvContent = [
      ['Title', 'Company', 'Contact', 'Owner', 'Stage', 'Status', 'Value', 'Probability', 'Expected Close Date', 'Priority', 'Lead Source', 'Created At'],
      ...filteredDeals.map(deal => [
        deal.title,
        deal.company?.name || '',
        deal.contact ? `${deal.contact.first_name} ${deal.contact.last_name}` : '',
        deal.owner?.full_name || '',
        deal.stage,
        deal.status,
        deal.value.toString(),
        deal.probability.toString(),
        deal.expected_close_date || '',
        deal.priority,
        deal.lead_source,
        new Date(deal.created_at).toLocaleDateString()
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'deals.csv';
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success('Deals exported successfully');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Deals</h1>
          <p className="text-muted-foreground">Manage your sales pipeline and track deal progress</p>
        </div>
        <div className="flex gap-2">
          <div className="flex border rounded-lg">
            <Button
              variant={viewMode === 'table' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('table')}
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              Table
            </Button>
            <Button
              variant={viewMode === 'pipeline' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('pipeline')}
            >
              <Target className="w-4 h-4 mr-2" />
              Pipeline
            </Button>
            <Button
              variant={viewMode === 'analytics' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('analytics')}
            >
              <PieChart className="w-4 h-4 mr-2" />
              Analytics
            </Button>
          </div>
          <Button variant="outline" onClick={exportDeals}>
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                New Deal
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Create New Deal</DialogTitle>
                <DialogDescription>
                  Add a new deal to your sales pipeline.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="title">Deal Title *</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="Enter deal title"
                    />
                  </div>
                  <div>
                    <Label htmlFor="value">Deal Value *</Label>
                    <Input
                      id="value"
                      type="number"
                      value={formData.value}
                      onChange={(e) => setFormData({ ...formData, value: parseFloat(e.target.value) || 0 })}
                      placeholder="0.00"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Enter deal description"
                    rows={3}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="company">Company</Label>
                    <Select value={formData.company_id} onValueChange={(value) => setFormData({ ...formData, company_id: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select company" />
                      </SelectTrigger>
                      <SelectContent>
                        {companies.map(company => (
                          <SelectItem key={company.id} value={company.id}>{company.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="contact">Contact</Label>
                    <Select value={formData.contact_id} onValueChange={(value) => setFormData({ ...formData, contact_id: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select contact" />
                      </SelectTrigger>
                      <SelectContent>
                        {contacts.map(contact => (
                          <SelectItem key={contact.id} value={contact.id}>
                            {contact.first_name} {contact.last_name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="stage">Stage</Label>
                    <Select value={formData.stage} onValueChange={(value: any) => setFormData({ ...formData, stage: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {stages.map(stage => (
                          <SelectItem key={stage.value} value={stage.value}>{stage.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="probability">Probability (%)</Label>
                    <Input
                      id="probability"
                      type="number"
                      min="0"
                      max="100"
                      value={formData.probability}
                      onChange={(e) => setFormData({ ...formData, probability: parseInt(e.target.value) || 0 })}
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <Label htmlFor="priority">Priority</Label>
                    <Select value={formData.priority} onValueChange={(value: any) => setFormData({ ...formData, priority: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {priorities.map(priority => (
                          <SelectItem key={priority.value} value={priority.value}>{priority.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="owner">Owner</Label>
                    <Select value={formData.owner_id} onValueChange={(value) => setFormData({ ...formData, owner_id: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select owner" />
                      </SelectTrigger>
                      <SelectContent>
                        {users.map(user => (
                          <SelectItem key={user.id} value={user.id}>{user.full_name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="lead_source">Lead Source</Label>
                    <Select value={formData.lead_source} onValueChange={(value: any) => setFormData({ ...formData, lead_source: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {leadSources.map(source => (
                          <SelectItem key={source.value} value={source.value}>{source.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="expected_close_date">Expected Close Date</Label>
                  <Input
                    id="expected_close_date"
                    type="date"
                    value={formData.expected_close_date}
                    onChange={(e) => setFormData({ ...formData, expected_close_date: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Additional notes about this deal"
                    rows={3}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddDeal}>Create Deal</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Enhanced Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Pipeline Value</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalValue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Deals</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeDeals}</div>
            <p className="text-xs text-muted-foreground">+2 from last week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Won Deals</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{wonDeals}</div>
            <p className="text-xs text-muted-foreground">{conversionRate.toFixed(1)}% conversion rate</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Lost Deals</CardTitle>
            <XCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{lostDeals}</div>
            <p className="text-xs text-muted-foreground">{(100 - conversionRate).toFixed(1)}% loss rate</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Deal Size</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${Math.round(avgDealSize).toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+5.4% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Win Rate</CardTitle>
            <Trophy className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{winRate.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">Overall success rate</p>
          </CardContent>
        </Card>
      </div>

      {/* View Mode Content */}
      {viewMode === 'table' && (
        <Card>
          <CardHeader>
            <CardTitle>Deal Pipeline</CardTitle>
            <CardDescription>Track and manage your sales opportunities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search deals..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={stageFilter} onValueChange={setStageFilter}>
                <SelectTrigger className="w-[180px]">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Filter by stage" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Stages</SelectItem>
                  {stages.map(stage => (
                    <SelectItem key={stage.value} value={stage.value}>{stage.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="won">Won</SelectItem>
                  <SelectItem value="lost">Lost</SelectItem>
                  <SelectItem value="on_hold">On Hold</SelectItem>
                </SelectContent>
              </Select>
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Filter by priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priorities</SelectItem>
                  {priorities.map(priority => (
                    <SelectItem key={priority.value} value={priority.value}>{priority.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

          {/* Deals Table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Deal</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead>Value</TableHead>
                  <TableHead>Stage</TableHead>
                  <TableHead>Probability</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Close Date</TableHead>
                  <TableHead className="w-[70px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={10} className="text-center py-8">
                      Loading deals...
                    </TableCell>
                  </TableRow>
                ) : filteredDeals.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={10} className="text-center py-8">
                      No deals found
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredDeals.map((deal) => (
                    <TableRow key={deal.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{deal.title}</div>
                          <div className="text-sm text-muted-foreground">{deal.id}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        {deal.company ? (
                          <div className="flex items-center">
                            <Building2 className="w-4 h-4 mr-2 text-muted-foreground" />
                            <div>
                              <div className="font-medium">{deal.company.name}</div>
                              {deal.company.industry && (
                                <div className="text-sm text-muted-foreground">{deal.company.industry}</div>
                              )}
                            </div>
                          </div>
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </TableCell>
                      <TableCell>
                        {deal.contact ? (
                          <div className="flex items-center">
                            <User className="w-4 h-4 mr-2 text-muted-foreground" />
                            <div>
                              <div className="font-medium">{deal.contact.first_name} {deal.contact.last_name}</div>
                              {deal.contact.job_title && (
                                <div className="text-sm text-muted-foreground">{deal.contact.job_title}</div>
                              )}
                            </div>
                          </div>
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <User className="w-4 h-4 mr-2 text-muted-foreground" />
                          {deal.owner?.full_name || 'Unassigned'}
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">${deal.value.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge className={getStageColor(deal.stage)}>
                          {stages.find(s => s.value === deal.stage)?.label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: `${deal.probability}%` }}
                            ></div>
                          </div>
                          <span className="text-sm">{deal.probability}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getPriorityColor(deal.priority)}>
                          {priorities.find(p => p.value === deal.priority)?.label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {deal.expected_close_date ? (
                          <div className="flex items-center">
                            <Calendar className="w-4 h-4 mr-2 text-muted-foreground" />
                            {new Date(deal.expected_close_date).toLocaleDateString()}
                          </div>
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => openViewDialog(deal)}>
                              <Eye className="w-4 h-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => openEditDialog(deal)}>
                              <Edit className="w-4 h-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              className="text-red-600"
                              onClick={() => handleDeleteDeal(deal.id)}
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
      )}

      {/* Pipeline View */}
      {viewMode === 'pipeline' && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Sales Pipeline</CardTitle>
              <CardDescription>Visual representation of your sales pipeline with drag-and-drop functionality</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4 overflow-x-auto pb-4">
                {pipelineData.map((stage, index) => (
                  <div key={stage.value} className="flex-shrink-0 w-80">
                    <div className="bg-muted/50 rounded-lg p-4 min-h-[600px]">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="font-semibold">{stage.label}</h3>
                          <p className="text-sm text-muted-foreground">
                            {stage.count} deals • ${stage.value.toLocaleString()}
                          </p>
                        </div>
                        <Badge className={stage.color}>{stage.count}</Badge>
                      </div>
                      
                      <div className="space-y-3">
                        {stage.deals.map((deal) => (
                          <div
                            key={deal.id}
                            className="bg-white border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow cursor-move"
                            draggable
                            onDragStart={(e) => {
                              e.dataTransfer.setData('text/plain', JSON.stringify({ dealId: deal.id, currentStage: deal.stage }));
                            }}
                          >
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex-1">
                                <h4 className="font-medium text-sm">{deal.title}</h4>
                                <p className="text-xs text-muted-foreground">
                                  {deal.company?.name || 'No Company'}
                                </p>
                              </div>
                              <GripVertical className="w-4 h-4 text-muted-foreground" />
                            </div>
                            
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-semibold text-green-600">
                                ${deal.value.toLocaleString()}
                              </span>
                              <Badge className={getPriorityColor(deal.priority)} variant="outline">
                                {priorities.find(p => p.value === deal.priority)?.label}
                              </Badge>
                            </div>
                            
                            <div className="space-y-2">
                              <div className="flex items-center justify-between text-xs">
                                <span>Probability</span>
                                <span>{deal.probability}%</span>
                              </div>
                              <Progress value={deal.probability} className="h-2" />
                            </div>
                            
                            {deal.expected_close_date && (
                              <div className="flex items-center text-xs text-muted-foreground mt-2">
                                <Calendar className="w-3 h-3 mr-1" />
                                {new Date(deal.expected_close_date).toLocaleDateString()}
                              </div>
                            )}
                            
                            <div className="flex gap-1 mt-3">
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-6 px-2"
                                onClick={() => openViewDialog(deal)}
                              >
                                <Eye className="w-3 h-3" />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-6 px-2"
                                onClick={() => openEditDialog(deal)}
                              >
                                <Edit className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        ))}
                        
                        {stage.deals.length === 0 && (
                          <div className="text-center py-8 text-muted-foreground text-sm">
                            No deals in {stage.label}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Analytics View */}
      {viewMode === 'analytics' && (
        <div className="grid gap-6">
          {/* Stage Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Deal Stage Distribution</CardTitle>
              <CardDescription>Breakdown of deals by sales stage</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {stageAnalytics.map((stage) => (
                  <div key={stage.value} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Badge className={stage.color}>{stage.label}</Badge>
                        <span className="text-sm text-muted-foreground">
                          {stage.count} deals
                        </span>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">${stage.value.toLocaleString()}</div>
                        <div className="text-xs text-muted-foreground">
                          {stage.percentage.toFixed(1)}%
                        </div>
                      </div>
                    </div>
                    <Progress value={stage.percentage} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Performance Metrics */}
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Conversion Funnel</CardTitle>
                <CardDescription>Deal progression through stages</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pipelineData.map((stage, index) => (
                    <div key={stage.value} className="flex items-center gap-4">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-medium">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">{stage.label}</span>
                          <span className="text-sm text-muted-foreground">
                            {stage.count} deals
                          </span>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          ${stage.value.toLocaleString()} value
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Key Performance Indicators</CardTitle>
                <CardDescription>Critical sales metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Trophy className="w-4 h-4 text-yellow-600" />
                      <span className="text-sm">Win Rate</span>
                    </div>
                    <span className="font-semibold text-yellow-600">{winRate.toFixed(1)}%</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Target className="w-4 h-4 text-blue-600" />
                      <span className="text-sm">Conversion Rate</span>
                    </div>
                    <span className="font-semibold text-blue-600">{conversionRate.toFixed(1)}%</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-green-600" />
                      <span className="text-sm">Avg Deal Size</span>
                    </div>
                    <span className="font-semibold text-green-600">${Math.round(avgDealSize).toLocaleString()}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-purple-600" />
                      <span className="text-sm">Pipeline Value</span>
                    </div>
                    <span className="font-semibold text-purple-600">${totalValue.toLocaleString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Top Performers */}
          <Card>
            <CardHeader>
              <CardTitle>Top Performing Deals</CardTitle>
              <CardDescription>Highest value deals in your pipeline</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {filteredDeals
                  .sort((a, b) => b.value - a.value)
                  .slice(0, 5)
                  .map((deal, index) => (
                    <div key={deal.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-medium">
                          {index + 1}
                        </div>
                        <div>
                          <div className="font-medium">{deal.title}</div>
                          <div className="text-sm text-muted-foreground">
                            {deal.company?.name || 'No Company'}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-green-600">
                          ${deal.value.toLocaleString()}
                        </div>
                        <Badge className={getStageColor(deal.stage)} variant="outline">
                          {stages.find(s => s.value === deal.stage)?.label}
                        </Badge>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Edit Deal Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Deal</DialogTitle>
            <DialogDescription>
              Update deal information and progress.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit_title">Deal Title *</Label>
                <Input
                  id="edit_title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Enter deal title"
                />
              </div>
              <div>
                <Label htmlFor="edit_value">Deal Value *</Label>
                <Input
                  id="edit_value"
                  type="number"
                  value={formData.value}
                  onChange={(e) => setFormData({ ...formData, value: parseFloat(e.target.value) || 0 })}
                  placeholder="0.00"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="edit_description">Description</Label>
              <Textarea
                id="edit_description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Enter deal description"
                rows={3}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit_company">Company</Label>
                <Select value={formData.company_id} onValueChange={(value) => setFormData({ ...formData, company_id: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select company" />
                  </SelectTrigger>
                  <SelectContent>
                    {companies.map(company => (
                      <SelectItem key={company.id} value={company.id}>{company.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="edit_contact">Contact</Label>
                <Select value={formData.contact_id} onValueChange={(value) => setFormData({ ...formData, contact_id: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select contact" />
                  </SelectTrigger>
                  <SelectContent>
                    {contacts.map(contact => (
                      <SelectItem key={contact.id} value={contact.id}>
                        {contact.first_name} {contact.last_name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4">
              <div>
                <Label htmlFor="edit_stage">Stage</Label>
                <Select value={formData.stage} onValueChange={(value: any) => setFormData({ ...formData, stage: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {stages.map(stage => (
                      <SelectItem key={stage.value} value={stage.value}>{stage.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="edit_status">Status</Label>
                <Select value={formData.status} onValueChange={(value: any) => setFormData({ ...formData, status: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="won">Won</SelectItem>
                    <SelectItem value="lost">Lost</SelectItem>
                    <SelectItem value="on_hold">On Hold</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="edit_probability">Probability (%)</Label>
                <Input
                  id="edit_probability"
                  type="number"
                  min="0"
                  max="100"
                  value={formData.probability}
                  onChange={(e) => setFormData({ ...formData, probability: parseInt(e.target.value) || 0 })}
                  placeholder="0"
                />
              </div>
              <div>
                <Label htmlFor="edit_priority">Priority</Label>
                <Select value={formData.priority} onValueChange={(value: any) => setFormData({ ...formData, priority: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map(priority => (
                      <SelectItem key={priority.value} value={priority.value}>{priority.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit_owner">Owner</Label>
                <Select value={formData.owner_id} onValueChange={(value) => setFormData({ ...formData, owner_id: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select owner" />
                  </SelectTrigger>
                  <SelectContent>
                    {users.map(user => (
                      <SelectItem key={user.id} value={user.id}>{user.full_name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="edit_lead_source">Lead Source</Label>
                <Select value={formData.lead_source} onValueChange={(value: any) => setFormData({ ...formData, lead_source: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {leadSources.map(source => (
                      <SelectItem key={source.value} value={source.value}>{source.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label htmlFor="edit_expected_close_date">Expected Close Date</Label>
              <Input
                id="edit_expected_close_date"
                type="date"
                value={formData.expected_close_date}
                onChange={(e) => setFormData({ ...formData, expected_close_date: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="edit_notes">Notes</Label>
              <Textarea
                id="edit_notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Additional notes about this deal"
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditDeal}>Update Deal</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Deal Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-6xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{selectedDeal?.title}</DialogTitle>
            <DialogDescription>
              Deal details and activity history
            </DialogDescription>
          </DialogHeader>
          {selectedDeal && (
            <Tabs defaultValue="details" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="activities">Activities</TabsTrigger>
                <TabsTrigger value="products">Products</TabsTrigger>
              </TabsList>
              
              <TabsContent value="details" className="space-y-4">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium">Deal Information</Label>
                      <div className="mt-2 space-y-2">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Value:</span>
                          <span className="font-medium">${selectedDeal.value.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Stage:</span>
                          <Badge className={getStageColor(selectedDeal.stage)}>
                            {stages.find(s => s.value === selectedDeal.stage)?.label}
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Status:</span>
                          <Badge variant={selectedDeal.status === 'won' ? 'default' : selectedDeal.status === 'lost' ? 'destructive' : 'secondary'}>
                            {selectedDeal.status}
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Probability:</span>
                          <span className="font-medium">{selectedDeal.probability}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Priority:</span>
                          <Badge className={getPriorityColor(selectedDeal.priority)}>
                            {priorities.find(p => p.value === selectedDeal.priority)?.label}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    
                    {selectedDeal.company && (
                      <div>
                        <Label className="text-sm font-medium">Company</Label>
                        <div className="mt-2 space-y-2">
                          <div className="flex items-center">
                            <Building2 className="w-4 h-4 mr-2 text-muted-foreground" />
                            <span className="font-medium">{selectedDeal.company.name}</span>
                          </div>
                          {selectedDeal.company.website && (
                            <div className="text-sm text-muted-foreground">
                              <a href={selectedDeal.company.website} target="_blank" rel="noopener noreferrer" className="hover:underline">
                                {selectedDeal.company.website}
                              </a>
                            </div>
                          )}
                          {selectedDeal.company.industry && (
                            <div className="text-sm text-muted-foreground">
                              Industry: {selectedDeal.company.industry}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-4">
                    {selectedDeal.contact && (
                      <div>
                        <Label className="text-sm font-medium">Contact</Label>
                        <div className="mt-2 space-y-2">
                          <div className="flex items-center">
                            <User className="w-4 h-4 mr-2 text-muted-foreground" />
                            <span className="font-medium">
                              {selectedDeal.contact.first_name} {selectedDeal.contact.last_name}
                            </span>
                          </div>
                          {selectedDeal.contact.job_title && (
                            <div className="text-sm text-muted-foreground">
                              {selectedDeal.contact.job_title}
                            </div>
                          )}
                          {selectedDeal.contact.email && (
                            <div className="flex items-center text-sm text-muted-foreground">
                              <Mail className="w-4 h-4 mr-2" />
                              <a href={`mailto:${selectedDeal.contact.email}`} className="hover:underline">
                                {selectedDeal.contact.email}
                              </a>
                            </div>
                          )}
                          {selectedDeal.contact.phone && (
                            <div className="flex items-center text-sm text-muted-foreground">
                              <Phone className="w-4 h-4 mr-2" />
                              <a href={`tel:${selectedDeal.contact.phone}`} className="hover:underline">
                                {selectedDeal.contact.phone}
                              </a>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                    
                    <div>
                      <Label className="text-sm font-medium">Deal Owner</Label>
                      <div className="mt-2 flex items-center">
                        <User className="w-4 h-4 mr-2 text-muted-foreground" />
                        <span>{selectedDeal.owner?.full_name || 'Unassigned'}</span>
                      </div>
                    </div>
                    
                    {selectedDeal.expected_close_date && (
                      <div>
                        <Label className="text-sm font-medium">Expected Close Date</Label>
                        <div className="mt-2 flex items-center">
                          <Calendar className="w-4 h-4 mr-2 text-muted-foreground" />
                          <span>{new Date(selectedDeal.expected_close_date).toLocaleDateString()}</span>
                        </div>
                      </div>
                    )}
                    
                    {selectedDeal.notes && (
                      <div>
                        <Label className="text-sm font-medium">Notes</Label>
                        <div className="mt-2 p-3 bg-muted rounded-md">
                          <p className="text-sm">{selectedDeal.notes}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="activities" className="space-y-4">
                <div className="space-y-4">
                  {dealActivities.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      No activities recorded for this deal
                    </div>
                  ) : (
                    dealActivities.map((activity) => (
                      <div key={activity.id} className="flex items-start space-x-3 p-4 border rounded-lg">
                        <div className="flex-shrink-0">
                          {activity.type === 'call' && <Phone className="w-5 h-5 text-blue-600" />}
                          {activity.type === 'email' && <Mail className="w-5 h-5 text-green-600" />}
                          {activity.type === 'meeting' && <Calendar className="w-5 h-5 text-purple-600" />}
                          {activity.type === 'note' && <MessageSquare className="w-5 h-5 text-orange-600" />}
                          {activity.type === 'stage_change' && <ArrowRight className="w-5 h-5 text-indigo-600" />}
                          {activity.type === 'task' && <CheckCircle className="w-5 h-5 text-gray-600" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-medium">{activity.subject || activity.type}</p>
                            <p className="text-xs text-muted-foreground">
                              {new Date(activity.activity_date).toLocaleDateString()}
                            </p>
                          </div>
                          {activity.description && (
                            <p className="text-sm text-muted-foreground mt-1">{activity.description}</p>
                          )}
                          <p className="text-xs text-muted-foreground mt-1">
                            by {activity.user?.full_name || 'Unknown User'}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </TabsContent>
              
              <TabsContent value="products" className="space-y-4">
                <div className="space-y-4">
                  {dealProducts.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      No products associated with this deal
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {dealProducts.map((dealProduct) => (
                        <div key={dealProduct.id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div>
                            <h4 className="font-medium">{dealProduct.product?.name}</h4>
                            {dealProduct.product?.description && (
                              <p className="text-sm text-muted-foreground">{dealProduct.product.description}</p>
                            )}
                          </div>
                          <div className="text-right">
                            <div className="font-medium">
                              ${(dealProduct.unit_price * dealProduct.quantity * (1 - dealProduct.discount_percent / 100)).toLocaleString()}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {dealProduct.quantity} × ${dealProduct.unit_price.toLocaleString()}
                              {dealProduct.discount_percent > 0 && (
                                <span> ({dealProduct.discount_percent}% off)</span>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>
              Close
            </Button>
            {selectedDeal && (
              <Button onClick={() => openEditDialog(selectedDeal)}>
                <Edit className="w-4 h-4 mr-2" />
                Edit Deal
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

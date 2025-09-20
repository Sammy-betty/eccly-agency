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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { toast } from 'sonner';
import { 
  Plus, Search, Filter, MoreHorizontal, Eye, Edit, Trash2, Building2, Users, DollarSign, Globe, 
  Download, FileText, Calendar, MapPin, Phone, Mail, Activity, TrendingUp, Target, Clock, 
  Star, Award, BarChart3, PieChart, LineChart, Building, User, MessageSquare, Hash
} from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

interface Company {
  id: string;
  name: string;
  website: string | null;
  industry: string | null;
  size: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  country: string | null;
  postal_code: string | null;
  phone: string | null;
  email: string | null;
  description: string | null;
  logo_url: string | null;
  created_at: string;
  updated_at: string;
  // Computed fields
  contacts_count?: number;
  deals_count?: number;
  deals_value?: number;
  last_activity?: string;
}

interface CompanyContact {
  id: string;
  first_name: string;
  last_name: string;
  email: string | null;
  phone: string | null;
  job_title: string | null;
  department: string | null;
}

const industries = [
  'Technology', 'SaaS', 'Retail', 'Creative', 'Healthcare', 'Finance', 
  'Manufacturing', 'Education', 'Real Estate', 'Consulting', 'Media', 'Other'
];

const companySizes = [
  '1-10', '10-50', '50-100', '100-500', '500-1000', '1000+'
];

export default function Companies() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [companyContacts, setCompanyContacts] = useState<CompanyContact[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [industryFilter, setIndustryFilter] = useState('all');
  const [sizeFilter, setSizeFilter] = useState('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [viewMode, setViewMode] = useState<'table' | 'cards' | 'analytics'>('table');
  const [formData, setFormData] = useState({
    name: '',
    website: '',
    industry: '',
    size: '',
    address: '',
    city: '',
    state: '',
    country: '',
    postal_code: '',
    phone: '',
    email: '',
    description: '',
    logo_url: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      
      // Load companies
      const { data: companiesData, error: companiesError } = await supabase
        .from('companies')
        .select('*')
        .order('created_at', { ascending: false });

      if (companiesError) throw companiesError;

      // Get statistics for each company
      const companiesWithStats = await Promise.all(
        (companiesData || []).map(async (company) => {
          // Get contacts count
          const { data: contactsData } = await supabase
            .from('contacts')
            .select('id')
            .eq('company_id', company.id);

          // Get deals statistics
          const { data: dealsData } = await supabase
            .from('deals')
            .select('value, status')
            .eq('company_id', company.id);

          const contacts_count = contactsData?.length || 0;
          const deals_count = dealsData?.length || 0;
          const deals_value = dealsData?.reduce((sum, deal) => sum + deal.value, 0) || 0;

          return {
            ...company,
            contacts_count,
            deals_count,
            deals_value
          };
        })
      );

      setCompanies(companiesWithStats);
    } catch (error) {
      console.error('Error loading data:', error);
      toast.error('Failed to load companies data');
    } finally {
      setLoading(false);
    }
  };

  const loadCompanyContacts = async (companyId: string) => {
    try {
      const { data: contactsData, error } = await supabase
        .from('contacts')
        .select('id, first_name, last_name, email, phone, job_title, department')
        .eq('company_id', companyId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setCompanyContacts(contactsData || []);
    } catch (error) {
      console.error('Error loading company contacts:', error);
      toast.error('Failed to load company contacts');
    }
  };

  const handleAddCompany = async () => {
    try {
      // Validate required fields
      if (!formData.name.trim()) {
        toast.error('Company name is required');
        return;
      }

      const companyData = {
        ...formData,
        tenant_id: '00000000-0000-0000-0000-000000000001',
        website: formData.website || null,
        industry: formData.industry || null,
        size: formData.size || null,
        address: formData.address || null,
        city: formData.city || null,
        state: formData.state || null,
        country: formData.country || null,
        postal_code: formData.postal_code || null,
        phone: formData.phone || null,
        email: formData.email || null,
        description: formData.description || null,
        logo_url: formData.logo_url || null
      };

      const { error } = await supabase
        .from('companies')
        .insert([companyData]);

      if (error) throw error;

      toast.success('Company created successfully');
      setIsAddDialogOpen(false);
      setFormData({
        name: '',
        website: '',
        industry: '',
        size: '',
        address: '',
        city: '',
        state: '',
        country: '',
        postal_code: '',
        phone: '',
        email: '',
        description: '',
        logo_url: ''
      });
      loadData();
    } catch (error) {
      console.error('Error creating company:', error);
      toast.error('Failed to create company');
    }
  };

  const handleEditCompany = async () => {
    if (!selectedCompany) return;

    try {
      const updateData = {
        ...formData,
        tenant_id: '00000000-0000-0000-0000-000000000001',
        website: formData.website || null,
        industry: formData.industry || null,
        size: formData.size || null,
        address: formData.address || null,
        city: formData.city || null,
        state: formData.state || null,
        country: formData.country || null,
        postal_code: formData.postal_code || null,
        phone: formData.phone || null,
        email: formData.email || null,
        description: formData.description || null,
        logo_url: formData.logo_url || null
      };

      const { error } = await supabase
        .from('companies')
        .update(updateData)
        .eq('id', selectedCompany.id);

      if (error) throw error;

      toast.success('Company updated successfully');
      setIsEditDialogOpen(false);
      setSelectedCompany(null);
      loadData();
    } catch (error) {
      console.error('Error updating company:', error);
      toast.error('Failed to update company');
    }
  };

  const handleDeleteCompany = async (companyId: string) => {
    if (!confirm('Are you sure you want to delete this company? This will also delete all associated contacts and deals.')) return;

    try {
      const { error } = await supabase
        .from('companies')
        .delete()
        .eq('id', companyId);

      if (error) throw error;

      toast.success('Company deleted successfully');
      loadData();
    } catch (error) {
      console.error('Error deleting company:', error);
      toast.error('Failed to delete company');
    }
  };

  const openEditDialog = (company: Company) => {
    setSelectedCompany(company);
    setFormData({
      name: company.name,
      website: company.website || '',
      industry: company.industry || '',
      size: company.size || '',
      address: company.address || '',
      city: company.city || '',
      state: company.state || '',
      country: company.country || '',
      postal_code: company.postal_code || '',
      phone: company.phone || '',
      email: company.email || '',
      description: company.description || '',
      logo_url: company.logo_url || ''
    });
    setIsEditDialogOpen(true);
  };

  const openViewDialog = async (company: Company) => {
    setSelectedCompany(company);
    await loadCompanyContacts(company.id);
    setIsViewDialogOpen(true);
  };

  const getCompanyInitials = (name: string) => {
    return name.split(' ').map(word => word[0]).join('').slice(0, 2).toUpperCase();
  };

  const filteredCompanies = companies.filter(company => {
    const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         company.industry?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         company.city?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         company.country?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesIndustry = industryFilter === 'all' || company.industry === industryFilter;
    const matchesSize = sizeFilter === 'all' || company.size === sizeFilter;
    
    return matchesSearch && matchesIndustry && matchesSize;
  });

  const totalCompanies = filteredCompanies.length;
  const customers = filteredCompanies.length; // All companies are considered customers for now
  const prospects = filteredCompanies.filter(c => !c.deals_count || c.deals_count === 0).length;
  const totalValue = filteredCompanies.reduce((sum, company) => sum + (company.deals_value || 0), 0);

  const exportCompanies = () => {
    const csvContent = [
      ['Name', 'Industry', 'Size', 'Website', 'City', 'State', 'Country', 'Phone', 'Email', 'Contacts', 'Deals', 'Value', 'Created At'],
      ...filteredCompanies.map(company => [
        company.name,
        company.industry || '',
        company.size || '',
        company.website || '',
        company.city || '',
        company.state || '',
        company.country || '',
        company.phone || '',
        company.email || '',
        company.contacts_count?.toString() || '0',
        company.deals_count?.toString() || '0',
        company.deals_value?.toString() || '0',
        new Date(company.created_at).toLocaleDateString()
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'companies.csv';
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success('Companies exported successfully');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-muted-foreground">Loading companies...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Companies</h1>
          <p className="text-muted-foreground">Manage your business accounts and organizations</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={exportCompanies}>
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
          <Button onClick={() => setIsAddDialogOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            New Company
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
            <Building2 className="w-4 h-4 mr-2" />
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
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Companies</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCompanies}</div>
            <p className="text-xs text-muted-foreground">+8% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Companies</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{customers}</div>
            <p className="text-xs text-muted-foreground">Active relationships</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Prospects</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{prospects}</div>
            <p className="text-xs text-muted-foreground">Potential opportunities</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalValue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">From all accounts</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      {viewMode === 'table' && (
        <Card>
          <CardHeader>
            <CardTitle>Company Directory</CardTitle>
            <CardDescription>Manage your business accounts and track relationships</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search companies..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={industryFilter} onValueChange={setIndustryFilter}>
                <SelectTrigger className="w-[180px]">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Filter by industry" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Industries</SelectItem>
                  {industries.map(industry => (
                    <SelectItem key={industry} value={industry}>{industry}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={sizeFilter} onValueChange={setSizeFilter}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Company size" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sizes</SelectItem>
                  {companySizes.map(size => (
                    <SelectItem key={size} value={size}>{size}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Companies Table */}
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Company</TableHead>
                    <TableHead>Industry</TableHead>
                    <TableHead>Size</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Contacts</TableHead>
                    <TableHead>Deals</TableHead>
                    <TableHead>Value</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead className="w-[70px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredCompanies.map((company) => (
                    <TableRow key={company.id}>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={company.logo_url || ""} />
                            <AvatarFallback>{getCompanyInitials(company.name)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium">{company.name}</div>
                            {company.website && (
                              <div className="text-sm text-muted-foreground flex items-center">
                                <Globe className="w-3 h-3 mr-1" />
                                {company.website.replace(/^https?:\/\//, '')}
                              </div>
                            )}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{company.industry || 'N/A'}</TableCell>
                      <TableCell>{company.size ? `${company.size} employees` : 'N/A'}</TableCell>
                      <TableCell>
                        {company.city && company.country ? `${company.city}, ${company.country}` : 'N/A'}
                      </TableCell>
                      <TableCell className="font-medium">{company.contacts_count || 0}</TableCell>
                      <TableCell className="font-medium">{company.deals_count || 0}</TableCell>
                      <TableCell className="font-medium">${(company.deals_value || 0).toLocaleString()}</TableCell>
                      <TableCell>{new Date(company.created_at).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => openViewDialog(company)}>
                              <Eye className="w-4 h-4 mr-2" />
                              View Profile
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => openEditDialog(company)}>
                              <Edit className="w-4 h-4 mr-2" />
                              Edit Company
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => openViewDialog(company)}>
                              <Users className="w-4 h-4 mr-2" />
                              View Contacts
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              className="text-red-600"
                              onClick={() => handleDeleteCompany(company.id)}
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

      {/* Cards View */}
      {viewMode === 'cards' && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredCompanies.map((company) => (
            <Card key={company.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={company.logo_url || ""} />
                    <AvatarFallback>{getCompanyInitials(company.name)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <CardTitle className="text-lg">{company.name}</CardTitle>
                    <CardDescription>{company.industry || 'No Industry'}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  {company.website && (
                    <div className="flex items-center text-sm">
                      <Globe className="w-4 h-4 mr-2 text-muted-foreground" />
                      <a 
                        href={company.website} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        {company.website.replace(/^https?:\/\//, '')}
                      </a>
                    </div>
                  )}
                  {company.city && company.country && (
                    <div className="flex items-center text-sm">
                      <MapPin className="w-4 h-4 mr-2 text-muted-foreground" />
                      {company.city}, {company.country}
                    </div>
                  )}
                  {company.phone && (
                    <div className="flex items-center text-sm">
                      <Phone className="w-4 h-4 mr-2 text-muted-foreground" />
                      {company.phone}
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between pt-2 border-t">
                  <div className="text-sm">
                    <div className="font-medium">{company.contacts_count || 0} contacts</div>
                    <div className="text-muted-foreground">{company.deals_count || 0} deals</div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">${(company.deals_value || 0).toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">Total value</div>
                  </div>
                </div>
                <div className="flex gap-1 pt-2">
                  <Button size="sm" variant="outline" onClick={() => openViewDialog(company)}>
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => openEditDialog(company)}>
                    <Edit className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Analytics View */}
      {viewMode === 'analytics' && (
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Industry Distribution</CardTitle>
              <CardDescription>Companies by industry</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {industries.slice(0, 6).map((industry) => {
                  const industryCompanies = companies.filter(c => c.industry === industry).length;
                  const percentage = totalCompanies > 0 ? (industryCompanies / totalCompanies) * 100 : 0;
                  return (
                    <div key={industry} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{industry}</span>
                        <span className="text-sm text-muted-foreground">{industryCompanies} companies</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full" 
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Top Performing Companies</CardTitle>
              <CardDescription>Companies with highest deal values</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredCompanies
                  .sort((a, b) => (b.deals_value || 0) - (a.deals_value || 0))
                  .slice(0, 5)
                  .map((company, index) => (
                    <div key={company.id} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center justify-center w-6 h-6 bg-primary text-primary-foreground rounded-full text-xs font-medium">
                          {index + 1}
                        </div>
                        <div>
                          <div className="font-medium">{company.name}</div>
                          <div className="text-sm text-muted-foreground">{company.industry}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">${(company.deals_value || 0).toLocaleString()}</div>
                        <div className="text-sm text-muted-foreground">{company.deals_count || 0} deals</div>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Add Company Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Company</DialogTitle>
            <DialogDescription>Create a new company in your database</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Company Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter company name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="website">Website</Label>
                <Input
                  id="website"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  placeholder="https://example.com"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="industry">Industry</Label>
                <Select value={formData.industry || "none"} onValueChange={(value) => setFormData({ ...formData, industry: value === "none" ? "" : value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select industry" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No Industry</SelectItem>
                    {industries.map((industry) => (
                      <SelectItem key={industry} value={industry}>
                        {industry}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="size">Company Size</Label>
                <Select value={formData.size || "none"} onValueChange={(value) => setFormData({ ...formData, size: value === "none" ? "" : value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select size" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No Size</SelectItem>
                    {companySizes.map((size) => (
                      <SelectItem key={size} value={size}>
                        {size}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="Enter street address"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="Enter city"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="state">State/Province</Label>
                <Input
                  id="state"
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  placeholder="Enter state"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="country">Country</Label>
                <Input
                  id="country"
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  placeholder="Enter country"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="postal_code">Postal Code</Label>
                <Input
                  id="postal_code"
                  value={formData.postal_code}
                  onChange={(e) => setFormData({ ...formData, postal_code: e.target.value })}
                  placeholder="Enter postal code"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="Enter phone number"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="Enter company email"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Enter company description"
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddCompany}>
              Create Company
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Company Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Company</DialogTitle>
            <DialogDescription>Update company information</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit_name">Company Name *</Label>
                <Input
                  id="edit_name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter company name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit_website">Website</Label>
                <Input
                  id="edit_website"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  placeholder="https://example.com"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit_industry">Industry</Label>
                <Select value={formData.industry || "none"} onValueChange={(value) => setFormData({ ...formData, industry: value === "none" ? "" : value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select industry" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No Industry</SelectItem>
                    {industries.map((industry) => (
                      <SelectItem key={industry} value={industry}>
                        {industry}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit_size">Company Size</Label>
                <Select value={formData.size || "none"} onValueChange={(value) => setFormData({ ...formData, size: value === "none" ? "" : value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select size" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No Size</SelectItem>
                    {companySizes.map((size) => (
                      <SelectItem key={size} value={size}>
                        {size}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit_address">Address</Label>
              <Input
                id="edit_address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="Enter street address"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit_city">City</Label>
                <Input
                  id="edit_city"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="Enter city"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit_state">State/Province</Label>
                <Input
                  id="edit_state"
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  placeholder="Enter state"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit_country">Country</Label>
                <Input
                  id="edit_country"
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  placeholder="Enter country"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit_postal_code">Postal Code</Label>
                <Input
                  id="edit_postal_code"
                  value={formData.postal_code}
                  onChange={(e) => setFormData({ ...formData, postal_code: e.target.value })}
                  placeholder="Enter postal code"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit_phone">Phone</Label>
                <Input
                  id="edit_phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="Enter phone number"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit_email">Email</Label>
              <Input
                id="edit_email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="Enter company email"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit_description">Description</Label>
              <Textarea
                id="edit_description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Enter company description"
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditCompany}>
              Update Company
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Company Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Company Profile</DialogTitle>
            <DialogDescription>View detailed company information</DialogDescription>
          </DialogHeader>
          {selectedCompany && (
            <Tabs defaultValue="details" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="contacts">Contacts</TabsTrigger>
                <TabsTrigger value="deals">Deals</TabsTrigger>
              </TabsList>
              
              <TabsContent value="details" className="space-y-4">
                <div className="grid gap-6 md:grid-cols-2">
                  <Card>
                    <CardHeader>
                      <CardTitle>Company Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center space-x-4">
                        <Avatar className="h-16 w-16">
                          <AvatarImage src={selectedCompany.logo_url || ""} />
                          <AvatarFallback className="text-lg">
                            {getCompanyInitials(selectedCompany.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="text-xl font-semibold">{selectedCompany.name}</h3>
                          <p className="text-muted-foreground">{selectedCompany.industry || 'No Industry'}</p>
                        </div>
                      </div>
                      <div className="space-y-3">
                        {selectedCompany.website && (
                          <div className="flex items-center">
                            <Globe className="w-4 h-4 mr-3 text-muted-foreground" />
                            <a 
                              href={selectedCompany.website} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-primary hover:underline"
                            >
                              {selectedCompany.website}
                            </a>
                          </div>
                        )}
                        {selectedCompany.phone && (
                          <div className="flex items-center">
                            <Phone className="w-4 h-4 mr-3 text-muted-foreground" />
                            <span>{selectedCompany.phone}</span>
                          </div>
                        )}
                        {selectedCompany.email && (
                          <div className="flex items-center">
                            <Mail className="w-4 h-4 mr-3 text-muted-foreground" />
                            <span>{selectedCompany.email}</span>
                          </div>
                        )}
                        {selectedCompany.size && (
                          <div className="flex items-center">
                            <Users className="w-4 h-4 mr-3 text-muted-foreground" />
                            <span>{selectedCompany.size} employees</span>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Location Information</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {selectedCompany.address && (
                          <div className="flex items-center">
                            <MapPin className="w-4 h-4 mr-3 text-muted-foreground" />
                            <span>{selectedCompany.address}</span>
                          </div>
                        )}
                        {(selectedCompany.city || selectedCompany.state || selectedCompany.country) && (
                          <div className="flex items-center">
                            <MapPin className="w-4 h-4 mr-3 text-muted-foreground" />
                            <span>
                              {[selectedCompany.city, selectedCompany.state, selectedCompany.country]
                                .filter(Boolean)
                                .join(', ')}
                            </span>
                          </div>
                        )}
                        {selectedCompany.postal_code && (
                          <div className="flex items-center">
                            <Hash className="w-4 h-4 mr-3 text-muted-foreground" />
                            <span>{selectedCompany.postal_code}</span>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {selectedCompany.description && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Description</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">{selectedCompany.description}</p>
                    </CardContent>
                  </Card>
                )}

                <Card>
                  <CardHeader>
                    <CardTitle>Statistics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold">{selectedCompany.contacts_count || 0}</div>
                        <div className="text-sm text-muted-foreground">Contacts</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold">{selectedCompany.deals_count || 0}</div>
                        <div className="text-sm text-muted-foreground">Deals</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold">${(selectedCompany.deals_value || 0).toLocaleString()}</div>
                        <div className="text-sm text-muted-foreground">Total Value</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="contacts">
                <Card>
                  <CardHeader>
                    <CardTitle>Company Contacts</CardTitle>
                    <CardDescription>
                      {companyContacts.length} contacts associated with this company
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {companyContacts.length > 0 ? (
                      <div className="space-y-4">
                        {companyContacts.map((contact) => (
                          <div key={contact.id} className="flex items-center justify-between p-3 border rounded-lg">
                            <div className="flex items-center space-x-3">
                              <Avatar className="h-8 w-8">
                                <AvatarFallback>
                                  {contact.first_name[0]}{contact.last_name[0]}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <div className="font-medium">{contact.first_name} {contact.last_name}</div>
                                <div className="text-sm text-muted-foreground">
                                  {contact.job_title || 'No Title'} • {contact.department || 'No Department'}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              {contact.email && (
                                <Button size="sm" variant="outline">
                                  <Mail className="w-4 h-4" />
                                </Button>
                              )}
                              {contact.phone && (
                                <Button size="sm" variant="outline">
                                  <Phone className="w-4 h-4" />
                                </Button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-muted-foreground text-center py-8">No contacts found for this company</p>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="deals">
                <Card>
                  <CardHeader>
                    <CardTitle>Company Deals</CardTitle>
                    <CardDescription>
                      {selectedCompany.deals_count || 0} deals worth ${(selectedCompany.deals_value || 0).toLocaleString()}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8 text-muted-foreground">
                      Deal details will be loaded here
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>
              Close
            </Button>
            <Button onClick={() => selectedCompany && openEditDialog(selectedCompany)}>
              Edit Company
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { 
  Search, Plus, User, Building2, Target, Mail, Phone, Globe, DollarSign, Calendar,
  Loader2, CheckCircle, AlertCircle, Eye, Edit, Trash2, ExternalLink, Clock, MapPin
} from 'lucide-react';

interface SearchResult {
  id: string;
  type: 'contact' | 'company' | 'deal' | 'lead';
  title: string;
  subtitle: string;
  details: string[];
  metadata?: any;
}

interface Contact {
  id: string;
  first_name: string;
  last_name: string;
  email: string | null;
  phone: string | null;
  company: string | null;
  job_title: string | null;
  created_at: string;
}

interface Company {
  id: string;
  name: string;
  industry: string | null;
  website: string | null;
  location: string | null;
  description: string | null;
  created_at: string;
}

interface Deal {
  id: string;
  title: string;
  company_id: string | null;
  contact_id: string | null;
  value: number;
  stage: string;
  close_date: string | null;
  created_at: string;
}

interface Lead {
  id: string;
  first_name: string;
  last_name: string;
  email: string | null;
  phone: string | null;
  company: string | null;
  source: string;
  score: number;
  created_at: string;
}

export default function SearchQuickAdd() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('search');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);

  // Quick Add form states
  const [contactForm, setContactForm] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    company: '',
    job_title: ''
  });
  const [companyForm, setCompanyForm] = useState({
    name: '',
    industry: '',
    website: '',
    location: '',
    description: ''
  });
  const [dealForm, setDealForm] = useState({
    title: '',
    company_id: '',
    contact_id: '',
    value: '',
    stage: 'lead',
    close_date: ''
  });
  const [leadForm, setLeadForm] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    company: '',
    source: 'website',
    score: 0,
    notes: ''
  });

  useEffect(() => {
    loadCompaniesAndContacts();
  }, []);

  const loadCompaniesAndContacts = async () => {
    try {
      // Load companies for dropdowns
      const { data: companiesData, error: companiesError } = await supabase
        .from('companies' as any)
        .select('id, name')
        .order('name');

      if (companiesError) throw companiesError;

      // Load contacts for dropdowns
      const { data: contactsData, error: contactsError } = await supabase
        .from('contacts' as any)
        .select('id, first_name, last_name')
        .order('first_name');

      if (contactsError) throw contactsError;

      setCompanies((companiesData as unknown as Company[]) || []);
      setContacts((contactsData as unknown as Contact[]) || []);
    } catch (error) {
      console.error('Error loading companies and contacts:', error);
    }
  };

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    try {
      const results: SearchResult[] = [];

      // Search contacts
      const { data: contactsData, error: contactsError } = await supabase
        .from('contacts' as any)
        .select('*')
        .or(`first_name.ilike.%${searchTerm}%,last_name.ilike.%${searchTerm}%,email.ilike.%${searchTerm}%,company.ilike.%${searchTerm}%`)
        .limit(5);

      if (!contactsError && contactsData) {
        (contactsData as unknown as Contact[]).forEach((contact: Contact) => {
          results.push({
            id: contact.id,
            type: 'contact',
            title: `${contact.first_name} ${contact.last_name}`,
            subtitle: contact.company || 'No company',
            details: [
              contact.email ? `📧 ${contact.email}` : '',
              contact.phone ? `📞 ${contact.phone}` : '',
              contact.job_title ? `💼 ${contact.job_title}` : ''
            ].filter(Boolean),
            metadata: contact
          });
        });
      }

      // Search companies
      const { data: companiesData, error: companiesError } = await supabase
        .from('companies' as any)
        .select('*')
        .or(`name.ilike.%${searchTerm}%,industry.ilike.%${searchTerm}%,location.ilike.%${searchTerm}%`)
        .limit(5);

      if (!companiesError && companiesData) {
        (companiesData as unknown as Company[]).forEach((company: Company) => {
          results.push({
            id: company.id,
            type: 'company',
            title: company.name,
            subtitle: company.industry || 'No industry',
            details: [
              company.website ? `🌐 ${company.website}` : '',
              company.location ? `📍 ${company.location}` : ''
            ].filter(Boolean),
            metadata: company
          });
        });
      }

      // Search deals
      const { data: dealsData, error: dealsError } = await supabase
        .from('deals' as any)
        .select('*')
        .or(`title.ilike.%${searchTerm}%,stage.ilike.%${searchTerm}%`)
        .limit(5);

      if (!dealsError && dealsData) {
        (dealsData as unknown as Deal[]).forEach((deal: Deal) => {
          results.push({
            id: deal.id,
            type: 'deal',
            title: deal.title,
            subtitle: `$${deal.value.toLocaleString()}`,
            details: [
              `🎯 ${deal.stage}`,
              deal.close_date ? `📅 ${new Date(deal.close_date).toLocaleDateString()}` : ''
            ].filter(Boolean),
            metadata: deal
          });
        });
      }

      // Search leads
      const { data: leadsData, error: leadsError } = await supabase
        .from('leads' as any)
        .select('*')
        .or(`first_name.ilike.%${searchTerm}%,last_name.ilike.%${searchTerm}%,email.ilike.%${searchTerm}%,company.ilike.%${searchTerm}%`)
        .limit(5);

      if (!leadsError && leadsData) {
        (leadsData as unknown as Lead[]).forEach((lead: Lead) => {
          results.push({
            id: lead.id,
            type: 'lead',
            title: `${lead.first_name} ${lead.last_name}`,
            subtitle: lead.company || 'No company',
            details: [
              lead.email ? `📧 ${lead.email}` : '',
              `⭐ Score: ${lead.score}`,
              `📊 Source: ${lead.source}`
            ].filter(Boolean),
            metadata: lead
          });
        });
      }

      setSearchResults(results);
    } catch (error) {
      console.error('Error searching:', error);
      toast.error('Failed to search CRM data');
    } finally {
      setIsSearching(false);
    }
  };

  const handleQuickAddContact = async () => {
    try {
      if (!contactForm.first_name.trim() || !contactForm.last_name.trim()) {
        toast.error('First name and last name are required');
        return;
      }

      const contactData = {
        ...contactForm,
        tenant_id: '00000000-0000-0000-0000-000000000001',
        email: contactForm.email || null,
        phone: contactForm.phone || null,
        company: contactForm.company || null,
        job_title: contactForm.job_title || null
      };

      const { error } = await supabase
        .from('contacts' as any)
        .insert([contactData]);

      if (error) throw error;

      toast.success('Contact added successfully');
      setContactForm({
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        company: '',
        job_title: ''
      });
      loadCompaniesAndContacts();
    } catch (error) {
      console.error('Error adding contact:', error);
      toast.error('Failed to add contact');
    }
  };

  const handleQuickAddCompany = async () => {
    try {
      if (!companyForm.name.trim()) {
        toast.error('Company name is required');
        return;
      }

      const companyData = {
        ...companyForm,
        tenant_id: '00000000-0000-0000-0000-000000000001',
        industry: companyForm.industry || null,
        website: companyForm.website || null,
        location: companyForm.location || null,
        description: companyForm.description || null
      };

      const { error } = await supabase
        .from('companies' as any)
        .insert([companyData]);

      if (error) throw error;

      toast.success('Company added successfully');
      setCompanyForm({
        name: '',
        industry: '',
        website: '',
        location: '',
        description: ''
      });
      loadCompaniesAndContacts();
    } catch (error) {
      console.error('Error adding company:', error);
      toast.error('Failed to add company');
    }
  };

  const handleQuickAddDeal = async () => {
    try {
      if (!dealForm.title.trim()) {
        toast.error('Deal title is required');
        return;
      }

      const dealData = {
        ...dealForm,
        tenant_id: '00000000-0000-0000-0000-000000000001',
        company_id: dealForm.company_id || null,
        contact_id: dealForm.contact_id || null,
        value: parseFloat(dealForm.value) || 0,
        close_date: dealForm.close_date || null
      };

      const { error } = await supabase
        .from('deals' as any)
        .insert([dealData]);

      if (error) throw error;

      toast.success('Deal added successfully');
      setDealForm({
        title: '',
        company_id: '',
        contact_id: '',
        value: '',
        stage: 'lead',
        close_date: ''
      });
    } catch (error) {
      console.error('Error adding deal:', error);
      toast.error('Failed to add deal');
    }
  };

  const handleQuickAddLead = async () => {
    try {
      if (!leadForm.first_name.trim() || !leadForm.last_name.trim()) {
        toast.error('First name and last name are required');
        return;
      }

      const leadData = {
        ...leadForm,
        tenant_id: '00000000-0000-0000-0000-000000000001',
        email: leadForm.email || null,
        phone: leadForm.phone || null,
        company: leadForm.company || null,
        notes: leadForm.notes || null
      };

      const { error } = await supabase
        .from('leads' as any)
        .insert([leadData]);

      if (error) throw error;

      toast.success('Lead added successfully');
      setLeadForm({
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        company: '',
        source: 'website',
        score: 0,
        notes: ''
      });
    } catch (error) {
      console.error('Error adding lead:', error);
      toast.error('Failed to add lead');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Search & Quick Add</h1>
        <p className="text-muted-foreground">Quickly search your CRM data or add new records</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="search">Global Search</TabsTrigger>
          <TabsTrigger value="quick-add">Quick Add</TabsTrigger>
        </TabsList>

        {/* Global Search Tab */}
        <TabsContent value="search" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="w-5 h-5" />
                Global Search
              </CardTitle>
              <CardDescription>Search across all your CRM data - contacts, companies, deals, and leads</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search contacts, companies, deals, leads..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  />
                </div>
                <Button onClick={handleSearch} disabled={isSearching}>
                  {isSearching ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Searching...
                    </>
                  ) : (
                    <>
                      <Search className="w-4 h-4 mr-2" />
                      Search
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {searchTerm && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="w-4 h-4" />
                  Search Results ({searchResults.length})
                </CardTitle>
                <CardDescription>Found {searchResults.length} results for "{searchTerm}"</CardDescription>
              </CardHeader>
              <CardContent>
                {searchResults.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No results found for "{searchTerm}"</p>
                    <p className="text-sm">Try searching with different keywords</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {searchResults.map((result) => (
                      <div key={`${result.type}-${result.id}`} className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              {result.type === 'contact' && <User className="w-4 h-4 text-blue-500" />}
                              {result.type === 'company' && <Building2 className="w-4 h-4 text-green-500" />}
                              {result.type === 'deal' && <Target className="w-4 h-4 text-purple-500" />}
                              {result.type === 'lead' && <User className="w-4 h-4 text-orange-500" />}
                              <h3 className="font-medium">{result.title}</h3>
                              <Badge variant="outline" className="text-xs">
                                {result.type.charAt(0).toUpperCase() + result.type.slice(1)}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">{result.subtitle}</p>
                            <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                              {result.details.map((detail, index) => (
                                <span key={index} className="flex items-center gap-1">
                                  {detail}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="flex items-center gap-2 ml-4">
                            <Button variant="ghost" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Quick Add Tab */}
        <TabsContent value="quick-add" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Quick Add Contact */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Add Contact
                </CardTitle>
                <CardDescription>Quickly add a new contact to your CRM</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="contact-first-name">First Name *</Label>
                  <Input
                    id="contact-first-name"
                    value={contactForm.first_name}
                    onChange={(e) => setContactForm({...contactForm, first_name: e.target.value})}
                    placeholder="John"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="contact-last-name">Last Name *</Label>
                  <Input
                    id="contact-last-name"
                    value={contactForm.last_name}
                    onChange={(e) => setContactForm({...contactForm, last_name: e.target.value})}
                    placeholder="Smith"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="contact-email">Email</Label>
                  <Input
                    id="contact-email"
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                    placeholder="john@company.com"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="contact-phone">Phone</Label>
                  <Input
                    id="contact-phone"
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="contact-company">Company</Label>
                  <Input
                    id="contact-company"
                    value={contactForm.company}
                    onChange={(e) => setContactForm({...contactForm, company: e.target.value})}
                    placeholder="Company Name"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="contact-job-title">Job Title</Label>
                  <Input
                    id="contact-job-title"
                    value={contactForm.job_title}
                    onChange={(e) => setContactForm({...contactForm, job_title: e.target.value})}
                    placeholder="CEO, Marketing Director, etc."
                  />
                </div>
                <Button onClick={handleQuickAddContact} className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Contact
                </Button>
              </CardContent>
            </Card>

            {/* Quick Add Company */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="w-4 h-4" />
                  Add Company
                </CardTitle>
                <CardDescription>Quickly add a new company to your CRM</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="company-name">Company Name</Label>
                  <Input
                    id="company-name"
                    value={companyForm.name}
                    onChange={(e) => setCompanyForm({...companyForm, name: e.target.value})}
                    placeholder="TechCorp Inc."
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="company-industry">Industry</Label>
                  <Select value={companyForm.industry} onValueChange={(value) => setCompanyForm({...companyForm, industry: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select industry" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="technology">Technology</SelectItem>
                      <SelectItem value="saas">SaaS</SelectItem>
                      <SelectItem value="retail">Retail</SelectItem>
                      <SelectItem value="healthcare">Healthcare</SelectItem>
                      <SelectItem value="finance">Finance</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="company-website">Website</Label>
                  <Input
                    id="company-website"
                    value={companyForm.website}
                    onChange={(e) => setCompanyForm({...companyForm, website: e.target.value})}
                    placeholder="https://company.com"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="company-location">Location</Label>
                  <Input
                    id="company-location"
                    value={companyForm.location}
                    onChange={(e) => setCompanyForm({...companyForm, location: e.target.value})}
                    placeholder="San Francisco, CA"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="company-description">Description</Label>
                  <Textarea
                    id="company-description"
                    value={companyForm.description}
                    onChange={(e) => setCompanyForm({...companyForm, description: e.target.value})}
                    placeholder="Brief company description..."
                    rows={3}
                  />
                </div>
                <Button onClick={handleQuickAddCompany} className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Company
                </Button>
              </CardContent>
            </Card>

            {/* Quick Add Deal */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-4 h-4" />
                  Add Deal
                </CardTitle>
                <CardDescription>Quickly add a new deal to your pipeline</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="deal-title">Deal Title</Label>
                  <Input
                    id="deal-title"
                    value={dealForm.title}
                    onChange={(e) => setDealForm({...dealForm, title: e.target.value})}
                    placeholder="Website Redesign Project"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="deal-company">Company</Label>
                  <Select value={dealForm.company_id || "none"} onValueChange={(value) => setDealForm({...dealForm, company_id: value === "none" ? "" : value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select company" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">Select Company</SelectItem>
                      {companies.map((company) => (
                        <SelectItem key={company.id} value={company.id}>
                          {company.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="deal-contact">Contact Person</Label>
                  <Select value={dealForm.contact_id || "none"} onValueChange={(value) => setDealForm({...dealForm, contact_id: value === "none" ? "" : value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select contact" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">Select Contact</SelectItem>
                      {contacts.map((contact) => (
                        <SelectItem key={contact.id} value={contact.id}>
                          {contact.first_name} {contact.last_name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="deal-value">Deal Value ($)</Label>
                  <Input
                    id="deal-value"
                    type="number"
                    value={dealForm.value}
                    onChange={(e) => setDealForm({...dealForm, value: e.target.value})}
                    placeholder="15000"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="deal-stage">Stage</Label>
                  <Select value={dealForm.stage} onValueChange={(value) => setDealForm({...dealForm, stage: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Lead">Lead</SelectItem>
                      <SelectItem value="Qualified">Qualified</SelectItem>
                      <SelectItem value="Proposal">Proposal</SelectItem>
                      <SelectItem value="Negotiation">Negotiation</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="deal-closedate">Expected Close Date</Label>
                  <Input
                    id="deal-closedate"
                    type="date"
                    value={dealForm.close_date}
                    onChange={(e) => setDealForm({...dealForm, close_date: e.target.value})}
                  />
                </div>
                <Button onClick={handleQuickAddDeal} className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Deal
                </Button>
              </CardContent>
            </Card>

            {/* Quick Add Lead */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Add Lead
                </CardTitle>
                <CardDescription>Quickly add a new lead to your pipeline</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="lead-first-name">First Name *</Label>
                  <Input
                    id="lead-first-name"
                    value={leadForm.first_name}
                    onChange={(e) => setLeadForm({...leadForm, first_name: e.target.value})}
                    placeholder="Alex"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="lead-last-name">Last Name *</Label>
                  <Input
                    id="lead-last-name"
                    value={leadForm.last_name}
                    onChange={(e) => setLeadForm({...leadForm, last_name: e.target.value})}
                    placeholder="Thompson"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="lead-email">Email</Label>
                  <Input
                    id="lead-email"
                    type="email"
                    value={leadForm.email}
                    onChange={(e) => setLeadForm({...leadForm, email: e.target.value})}
                    placeholder="alex@company.com"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="lead-phone">Phone</Label>
                  <Input
                    id="lead-phone"
                    value={leadForm.phone}
                    onChange={(e) => setLeadForm({...leadForm, phone: e.target.value})}
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="lead-company">Company</Label>
                  <Input
                    id="lead-company"
                    value={leadForm.company}
                    onChange={(e) => setLeadForm({...leadForm, company: e.target.value})}
                    placeholder="Company Name"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="lead-source">Lead Source</Label>
                  <Select value={leadForm.source} onValueChange={(value) => setLeadForm({...leadForm, source: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Website">Website</SelectItem>
                      <SelectItem value="Referral">Referral</SelectItem>
                      <SelectItem value="Social Media">Social Media</SelectItem>
                      <SelectItem value="Cold Email">Cold Email</SelectItem>
                      <SelectItem value="Trade Show">Trade Show</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="lead-score">Lead Score (0-100)</Label>
                  <Input
                    id="lead-score"
                    type="number"
                    min="0"
                    max="100"
                    value={leadForm.score}
                    onChange={(e) => setLeadForm({...leadForm, score: parseInt(e.target.value) || 0})}
                    placeholder="75"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="lead-notes">Notes</Label>
                  <Textarea
                    id="lead-notes"
                    value={leadForm.notes}
                    onChange={(e) => setLeadForm({...leadForm, notes: e.target.value})}
                    placeholder="Initial notes about the lead..."
                    rows={3}
                  />
                </div>
                <Button onClick={handleQuickAddLead} className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Lead
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

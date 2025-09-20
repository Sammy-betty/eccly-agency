import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { Plus, Search, Edit, Trash2, Copy, Download, Mail, Eye, Send } from 'lucide-react';

interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  content: string;
  type: string;
  category: string;
  is_active: boolean;
  variables: string[];
  created_at: string;
  updated_at: string;
}

const EmailTemplates: React.FC = () => {
  const [templates, setTemplates] = useState<EmailTemplate[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isPreviewDialogOpen, setIsPreviewDialogOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<EmailTemplate | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    subject: '',
    content: '',
    type: 'transactional',
    category: 'general',
    is_active: true,
    variables: ''
  });

  const availableTemplates = [
    {
      id: '1',
      name: 'Welcome Email',
      subject: 'Welcome to {{company_name}}!',
      content: `<h1>Welcome {{customer_name}}!</h1>
<p>Thank you for joining {{company_name}}. We're excited to have you on board.</p>
<p>Your account has been created successfully. You can now access all our features.</p>
<p>Best regards,<br>The {{company_name}} Team</p>`,
      type: 'transactional',
      category: 'onboarding',
      is_active: true,
      variables: ['customer_name', 'company_name'],
      created_at: '2024-01-15',
      updated_at: '2024-08-20'
    },
    {
      id: '2',
      name: 'Password Reset',
      subject: 'Reset your password - {{company_name}}',
      content: `<h2>Password Reset Request</h2>
<p>Hello {{customer_name}},</p>
<p>We received a request to reset your password. Click the link below to reset it:</p>
<p><a href="{{reset_link}}">Reset Password</a></p>
<p>If you didn't request this, please ignore this email.</p>
<p>Best regards,<br>{{company_name}} Support</p>`,
      type: 'transactional',
      category: 'security',
      is_active: true,
      variables: ['customer_name', 'company_name', 'reset_link'],
      created_at: '2024-01-20',
      updated_at: '2024-08-18'
    },
    {
      id: '3',
      name: 'Newsletter Template',
      subject: '{{newsletter_title}} - {{company_name}} Newsletter',
      content: `<h1>{{newsletter_title}}</h1>
<p>Hello {{subscriber_name}},</p>
<p>{{newsletter_content}}</p>
<p>Don't forget to check out our latest updates!</p>
<p>Unsubscribe: <a href="{{unsubscribe_link}}">Click here</a></p>`,
      type: 'marketing',
      category: 'newsletter',
      is_active: true,
      variables: ['subscriber_name', 'newsletter_title', 'newsletter_content', 'unsubscribe_link'],
      created_at: '2024-02-10',
      updated_at: '2024-08-15'
    },
    {
      id: '4',
      name: 'Invoice Notification',
      subject: 'Invoice {{invoice_number}} from {{company_name}}',
      content: `<h2>Invoice {{invoice_number}}</h2>
<p>Dear {{customer_name}},</p>
<p>Your invoice is ready for payment.</p>
<p><strong>Amount:</strong> {{invoice_amount}}<br>
<strong>Due Date:</strong> {{due_date}}</p>
<p>You can view and pay your invoice by clicking the link below:</p>
<p><a href="{{invoice_link}}">View Invoice</a></p>
<p>Thank you for your business!</p>`,
      type: 'transactional',
      category: 'billing',
      is_active: true,
      variables: ['customer_name', 'invoice_number', 'invoice_amount', 'due_date', 'invoice_link'],
      created_at: '2024-03-05',
      updated_at: '2024-08-10'
    }
  ];

  useEffect(() => {
    loadTemplates();
  }, []);

  const loadTemplates = async () => {
    try {
      setLoading(true);
      // Simulate loading from database
      setTimeout(() => {
        setTemplates(availableTemplates);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error loading templates:', error);
      toast.error('Failed to load email templates');
      setLoading(false);
    }
  };

  const handleAddTemplate = async () => {
    try {
      const newTemplate: EmailTemplate = {
        id: Date.now().toString(),
        ...formData,
        variables: formData.variables.split(',').map(v => v.trim()).filter(v => v),
        created_at: new Date().toISOString().split('T')[0],
        updated_at: new Date().toISOString().split('T')[0]
      };

      setTemplates(prev => [newTemplate, ...prev]);
      toast.success('Email template created successfully');
      setIsAddDialogOpen(false);
      setFormData({
        name: '',
        subject: '',
        content: '',
        type: 'transactional',
        category: 'general',
        is_active: true,
        variables: ''
      });
    } catch (error) {
      console.error('Error creating template:', error);
      toast.error('Failed to create email template');
    }
  };

  const handleEditTemplate = async () => {
    if (!selectedTemplate) return;
    
    try {
      setTemplates(prev => prev.map(template => 
        template.id === selectedTemplate.id 
          ? { 
              ...template, 
              ...formData, 
              variables: formData.variables.split(',').map(v => v.trim()).filter(v => v),
              updated_at: new Date().toISOString().split('T')[0] 
            }
          : template
      ));

      toast.success('Email template updated successfully');
      setIsEditDialogOpen(false);
      setSelectedTemplate(null);
      setFormData({
        name: '',
        subject: '',
        content: '',
        type: 'transactional',
        category: 'general',
        is_active: true,
        variables: ''
      });
    } catch (error) {
      console.error('Error updating template:', error);
      toast.error('Failed to update email template');
    }
  };

  const handleDeleteTemplate = async (templateId: string) => {
    if (!confirm('Are you sure you want to delete this template?')) return;
    
    try {
      setTemplates(prev => prev.filter(template => template.id !== templateId));
      toast.success('Email template deleted successfully');
    } catch (error) {
      console.error('Error deleting template:', error);
      toast.error('Failed to delete email template');
    }
  };

  const handleDuplicateTemplate = (template: EmailTemplate) => {
    const duplicatedTemplate: EmailTemplate = {
      ...template,
      id: Date.now().toString(),
      name: `${template.name} (Copy)`,
      created_at: new Date().toISOString().split('T')[0],
      updated_at: new Date().toISOString().split('T')[0]
    };

    setTemplates(prev => [duplicatedTemplate, ...prev]);
    toast.success('Template duplicated successfully');
  };

  const openEditDialog = (template: EmailTemplate) => {
    setSelectedTemplate(template);
    setFormData({
      name: template.name,
      subject: template.subject,
      content: template.content,
      type: template.type,
      category: template.category,
      is_active: template.is_active,
      variables: template.variables.join(', ')
    });
    setIsEditDialogOpen(true);
  };

  const openPreviewDialog = (template: EmailTemplate) => {
    setSelectedTemplate(template);
    setIsPreviewDialogOpen(true);
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'transactional': return <Badge className="bg-blue-100 text-blue-800">Transactional</Badge>;
      case 'marketing': return <Badge className="bg-green-100 text-green-800">Marketing</Badge>;
      case 'notification': return <Badge className="bg-orange-100 text-orange-800">Notification</Badge>;
      default: return <Badge variant="outline">{type}</Badge>;
    }
  };

  const getCategoryBadge = (category: string) => {
    const colors = {
      onboarding: 'bg-purple-100 text-purple-800',
      security: 'bg-red-100 text-red-800',
      newsletter: 'bg-pink-100 text-pink-800',
      billing: 'bg-yellow-100 text-yellow-800',
      general: 'bg-gray-100 text-gray-800'
    };
    return <Badge className={colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800'}>{category}</Badge>;
  };

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || template.type === typeFilter;
    
    return matchesSearch && matchesType;
  });

  const exportTemplates = () => {
    const csvContent = [
      ['Name', 'Subject', 'Type', 'Category', 'Variables', 'Active', 'Created At'],
      ...filteredTemplates.map(template => [
        template.name,
        template.subject,
        template.type,
        template.category,
        template.variables.join('; '),
        template.is_active ? 'Yes' : 'No',
        new Date(template.created_at).toLocaleDateString()
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'email_templates.csv';
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success('Email templates exported successfully');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Email Templates</h1>
          <p className="text-muted-foreground">Manage email templates and communications</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={exportTemplates}>
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                New Template
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Create New Email Template</DialogTitle>
                <DialogDescription>
                  Create a new email template for your communications.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Template Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter template name"
                  />
                </div>
                <div>
                  <Label htmlFor="subject">Email Subject *</Label>
                  <Input
                    id="subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Enter email subject"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="type">Template Type</Label>
                    <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="transactional">Transactional</SelectItem>
                        <SelectItem value="marketing">Marketing</SelectItem>
                        <SelectItem value="notification">Notification</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="category">Category</Label>
                    <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General</SelectItem>
                        <SelectItem value="onboarding">Onboarding</SelectItem>
                        <SelectItem value="security">Security</SelectItem>
                        <SelectItem value="newsletter">Newsletter</SelectItem>
                        <SelectItem value="billing">Billing</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="variables">Variables (comma-separated)</Label>
                  <Input
                    id="variables"
                    value={formData.variables}
                    onChange={(e) => setFormData({ ...formData, variables: e.target.value })}
                    placeholder="customer_name, company_name, invoice_number"
                  />
                  <p className="text-sm text-muted-foreground mt-1">
                    Use these variables in your template with {{variable_name}} syntax
                  </p>
                </div>
                <div>
                  <Label htmlFor="content">Email Content *</Label>
                  <Textarea
                    id="content"
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    placeholder="Enter email content (HTML supported)"
                    rows={10}
                    className="font-mono text-sm"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddTemplate}>Create Template</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Email Templates</CardTitle>
              <CardDescription>
                {filteredTemplates.length} of {templates.length} templates
              </CardDescription>
            </div>
            <div className="flex gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search templates..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="transactional">Transactional</SelectItem>
                  <SelectItem value="marketing">Marketing</SelectItem>
                  <SelectItem value="notification">Notification</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8">Loading templates...</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Template</TableHead>
                  <TableHead>Subject</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Variables</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTemplates.map((template) => (
                  <TableRow key={template.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        <div>
                          <div className="font-medium">{template.name}</div>
                          <div className="text-sm text-muted-foreground">
                            Updated {new Date(template.updated_at).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm max-w-xs truncate">
                        {template.subject}
                      </div>
                    </TableCell>
                    <TableCell>
                      {getTypeBadge(template.type)}
                    </TableCell>
                    <TableCell>
                      {getCategoryBadge(template.category)}
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {template.variables.slice(0, 2).map(variable => (
                          <Badge key={variable} variant="outline" className="text-xs">
                            {variable}
                          </Badge>
                        ))}
                        {template.variables.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{template.variables.length - 2} more
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={template.is_active ? "default" : "secondary"}>
                        {template.is_active ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => openPreviewDialog(template)}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDuplicateTemplate(template)}
                        >
                          <Copy className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => openEditDialog(template)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDeleteTemplate(template.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Edit Template Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Email Template</DialogTitle>
            <DialogDescription>
              Update email template information and content.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="edit_name">Template Name *</Label>
              <Input
                id="edit_name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter template name"
              />
            </div>
            <div>
              <Label htmlFor="edit_subject">Email Subject *</Label>
              <Input
                id="edit_subject"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Enter email subject"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit_type">Template Type</Label>
                <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="transactional">Transactional</SelectItem>
                    <SelectItem value="marketing">Marketing</SelectItem>
                    <SelectItem value="notification">Notification</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="edit_category">Category</Label>
                <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">General</SelectItem>
                    <SelectItem value="onboarding">Onboarding</SelectItem>
                    <SelectItem value="security">Security</SelectItem>
                    <SelectItem value="newsletter">Newsletter</SelectItem>
                    <SelectItem value="billing">Billing</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label htmlFor="edit_variables">Variables (comma-separated)</Label>
              <Input
                id="edit_variables"
                value={formData.variables}
                onChange={(e) => setFormData({ ...formData, variables: e.target.value })}
                placeholder="customer_name, company_name, invoice_number"
              />
            </div>
            <div>
              <Label htmlFor="edit_content">Email Content *</Label>
              <Textarea
                id="edit_content"
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                placeholder="Enter email content (HTML supported)"
                rows={10}
                className="font-mono text-sm"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditTemplate}>Update Template</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Preview Template Dialog */}
      <Dialog open={isPreviewDialogOpen} onOpenChange={setIsPreviewDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Email Template Preview</DialogTitle>
            <DialogDescription>
              Preview of: {selectedTemplate?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Subject</Label>
              <div className="p-3 bg-muted rounded-md">
                {selectedTemplate?.subject}
              </div>
            </div>
            <div>
              <Label>Content</Label>
              <div 
                className="p-4 border rounded-md bg-white"
                dangerouslySetInnerHTML={{ __html: selectedTemplate?.content || '' }}
              />
            </div>
            <div>
              <Label>Variables Used</Label>
              <div className="flex flex-wrap gap-2">
                {selectedTemplate?.variables.map(variable => (
                  <Badge key={variable} variant="outline">
                    {`{{${variable}}}`}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsPreviewDialogOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default EmailTemplates;

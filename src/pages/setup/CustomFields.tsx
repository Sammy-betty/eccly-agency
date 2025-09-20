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
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import { Plus, Search, Edit, Trash2, Download, Settings, Type, Hash, Calendar, CheckSquare, List } from 'lucide-react';

interface CustomField {
  id: string;
  name: string;
  label: string;
  type: string;
  entity: string;
  is_required: boolean;
  is_active: boolean;
  options: string[];
  placeholder: string;
  description: string;
  validation_rules: string;
  created_at: string;
  updated_at: string;
}

const CustomFields: React.FC = () => {
  const [fields, setFields] = useState<CustomField[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [entityFilter, setEntityFilter] = useState('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedField, setSelectedField] = useState<CustomField | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    label: '',
    type: 'text',
    entity: 'customers',
    is_required: false,
    is_active: true,
    options: '',
    placeholder: '',
    description: '',
    validation_rules: ''
  });

  const availableFields = [
    {
      id: '1',
      name: 'customer_industry',
      label: 'Industry',
      type: 'select',
      entity: 'customers',
      is_required: false,
      is_active: true,
      options: ['Technology', 'Healthcare', 'Finance', 'Education', 'Retail'],
      placeholder: 'Select industry',
      description: 'Customer industry classification',
      validation_rules: '',
      created_at: '2024-01-15',
      updated_at: '2024-08-20'
    },
    {
      id: '2',
      name: 'lead_source_detail',
      label: 'Source Detail',
      type: 'text',
      entity: 'leads',
      is_required: false,
      is_active: true,
      options: [],
      placeholder: 'Enter source details',
      description: 'Additional details about lead source',
      validation_rules: 'max:100',
      created_at: '2024-01-20',
      updated_at: '2024-08-18'
    },
    {
      id: '3',
      name: 'contract_priority',
      label: 'Priority Level',
      type: 'select',
      entity: 'contracts',
      is_required: true,
      is_active: true,
      options: ['Low', 'Medium', 'High', 'Critical'],
      placeholder: 'Select priority',
      description: 'Contract priority level',
      validation_rules: '',
      created_at: '2024-02-10',
      updated_at: '2024-08-15'
    },
    {
      id: '4',
      name: 'support_category',
      label: 'Category',
      type: 'select',
      entity: 'support',
      is_required: true,
      is_active: true,
      options: ['Technical', 'Billing', 'General', 'Feature Request', 'Bug Report'],
      placeholder: 'Select category',
      description: 'Support ticket category',
      validation_rules: '',
      created_at: '2024-03-05',
      updated_at: '2024-08-10'
    }
  ];

  useEffect(() => {
    loadFields();
  }, []);

  const loadFields = async () => {
    try {
      setLoading(true);
      // Simulate loading from database
      setTimeout(() => {
        setFields(availableFields);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error loading fields:', error);
      toast.error('Failed to load custom fields');
      setLoading(false);
    }
  };

  const handleAddField = async () => {
    try {
      const newField: CustomField = {
        id: Date.now().toString(),
        ...formData,
        options: formData.options.split(',').map(o => o.trim()).filter(o => o),
        created_at: new Date().toISOString().split('T')[0],
        updated_at: new Date().toISOString().split('T')[0]
      };

      setFields(prev => [newField, ...prev]);
      toast.success('Custom field created successfully');
      setIsAddDialogOpen(false);
      setFormData({
        name: '',
        label: '',
        type: 'text',
        entity: 'customers',
        is_required: false,
        is_active: true,
        options: '',
        placeholder: '',
        description: '',
        validation_rules: ''
      });
    } catch (error) {
      console.error('Error creating field:', error);
      toast.error('Failed to create custom field');
    }
  };

  const handleEditField = async () => {
    if (!selectedField) return;
    
    try {
      setFields(prev => prev.map(field => 
        field.id === selectedField.id 
          ? { 
              ...field, 
              ...formData, 
              options: formData.options.split(',').map(o => o.trim()).filter(o => o),
              updated_at: new Date().toISOString().split('T')[0] 
            }
          : field
      ));

      toast.success('Custom field updated successfully');
      setIsEditDialogOpen(false);
      setSelectedField(null);
      setFormData({
        name: '',
        label: '',
        type: 'text',
        entity: 'customers',
        is_required: false,
        is_active: true,
        options: '',
        placeholder: '',
        description: '',
        validation_rules: ''
      });
    } catch (error) {
      console.error('Error updating field:', error);
      toast.error('Failed to update custom field');
    }
  };

  const handleDeleteField = async (fieldId: string) => {
    if (!confirm('Are you sure you want to delete this custom field?')) return;
    
    try {
      setFields(prev => prev.filter(field => field.id !== fieldId));
      toast.success('Custom field deleted successfully');
    } catch (error) {
      console.error('Error deleting field:', error);
      toast.error('Failed to delete custom field');
    }
  };

  const openEditDialog = (field: CustomField) => {
    setSelectedField(field);
    setFormData({
      name: field.name,
      label: field.label,
      type: field.type,
      entity: field.entity,
      is_required: field.is_required,
      is_active: field.is_active,
      options: field.options.join(', '),
      placeholder: field.placeholder,
      description: field.description,
      validation_rules: field.validation_rules
    });
    setIsEditDialogOpen(true);
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'text': return <Type className="w-4 h-4" />;
      case 'number': return <Hash className="w-4 h-4" />;
      case 'date': return <Calendar className="w-4 h-4" />;
      case 'select': return <List className="w-4 h-4" />;
      case 'checkbox': return <CheckSquare className="w-4 h-4" />;
      default: return <Settings className="w-4 h-4" />;
    }
  };

  const getTypeBadge = (type: string) => {
    const colors = {
      text: 'bg-blue-100 text-blue-800',
      number: 'bg-green-100 text-green-800',
      date: 'bg-purple-100 text-purple-800',
      select: 'bg-orange-100 text-orange-800',
      checkbox: 'bg-pink-100 text-pink-800'
    };
    return <Badge className={colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800'}>{type}</Badge>;
  };

  const getEntityBadge = (entity: string) => {
    const colors = {
      customers: 'bg-blue-100 text-blue-800',
      leads: 'bg-green-100 text-green-800',
      contracts: 'bg-purple-100 text-purple-800',
      support: 'bg-orange-100 text-orange-800',
      estimates: 'bg-pink-100 text-pink-800'
    };
    return <Badge className={colors[entity as keyof typeof colors] || 'bg-gray-100 text-gray-800'}>{entity}</Badge>;
  };

  const filteredFields = fields.filter(field => {
    const matchesSearch = field.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         field.label.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesEntity = entityFilter === 'all' || field.entity === entityFilter;
    
    return matchesSearch && matchesEntity;
  });

  const exportFields = () => {
    const csvContent = [
      ['Name', 'Label', 'Type', 'Entity', 'Required', 'Active', 'Options', 'Created At'],
      ...filteredFields.map(field => [
        field.name,
        field.label,
        field.type,
        field.entity,
        field.is_required ? 'Yes' : 'No',
        field.is_active ? 'Yes' : 'No',
        field.options.join('; '),
        new Date(field.created_at).toLocaleDateString()
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'custom_fields.csv';
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success('Custom fields exported successfully');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Custom Fields</h1>
          <p className="text-muted-foreground">Create and manage custom fields for your data</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={exportFields}>
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                New Field
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Custom Field</DialogTitle>
                <DialogDescription>
                  Create a new custom field to extend your data structure.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Field Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g., customer_industry"
                    />
                  </div>
                  <div>
                    <Label htmlFor="label">Display Label *</Label>
                    <Input
                      id="label"
                      value={formData.label}
                      onChange={(e) => setFormData({ ...formData, label: e.target.value })}
                      placeholder="e.g., Industry"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="type">Field Type</Label>
                    <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="text">Text</SelectItem>
                        <SelectItem value="number">Number</SelectItem>
                        <SelectItem value="date">Date</SelectItem>
                        <SelectItem value="select">Select</SelectItem>
                        <SelectItem value="checkbox">Checkbox</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="entity">Entity</Label>
                    <Select value={formData.entity} onValueChange={(value) => setFormData({ ...formData, entity: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="customers">Customers</SelectItem>
                        <SelectItem value="leads">Leads</SelectItem>
                        <SelectItem value="contracts">Contracts</SelectItem>
                        <SelectItem value="support">Support</SelectItem>
                        <SelectItem value="estimates">Estimates</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                {formData.type === 'select' && (
                  <div>
                    <Label htmlFor="options">Options (comma-separated)</Label>
                    <Input
                      id="options"
                      value={formData.options}
                      onChange={(e) => setFormData({ ...formData, options: e.target.value })}
                      placeholder="Option 1, Option 2, Option 3"
                    />
                  </div>
                )}
                <div>
                  <Label htmlFor="placeholder">Placeholder Text</Label>
                  <Input
                    id="placeholder"
                    value={formData.placeholder}
                    onChange={(e) => setFormData({ ...formData, placeholder: e.target.value })}
                    placeholder="Enter placeholder text"
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Field description"
                    rows={3}
                  />
                </div>
                <div>
                  <Label htmlFor="validation_rules">Validation Rules</Label>
                  <Input
                    id="validation_rules"
                    value={formData.validation_rules}
                    onChange={(e) => setFormData({ ...formData, validation_rules: e.target.value })}
                    placeholder="e.g., required|max:100|email"
                  />
                </div>
                <div className="flex gap-4">
                  <div className="flex items-center space-x-2">
                    <Switch
                      id="required"
                      checked={formData.is_required}
                      onCheckedChange={(checked) => setFormData({ ...formData, is_required: checked })}
                    />
                    <Label htmlFor="required">Required Field</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch
                      id="active"
                      checked={formData.is_active}
                      onCheckedChange={(checked) => setFormData({ ...formData, is_active: checked })}
                    />
                    <Label htmlFor="active">Active</Label>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddField}>Create Field</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Custom Fields</CardTitle>
              <CardDescription>
                {filteredFields.length} of {fields.length} fields
              </CardDescription>
            </div>
            <div className="flex gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search fields..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              <Select value={entityFilter} onValueChange={setEntityFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Entities</SelectItem>
                  <SelectItem value="customers">Customers</SelectItem>
                  <SelectItem value="leads">Leads</SelectItem>
                  <SelectItem value="contracts">Contracts</SelectItem>
                  <SelectItem value="support">Support</SelectItem>
                  <SelectItem value="estimates">Estimates</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8">Loading custom fields...</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Field</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Entity</TableHead>
                  <TableHead>Options</TableHead>
                  <TableHead>Required</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredFields.map((field) => (
                  <TableRow key={field.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getTypeIcon(field.type)}
                        <div>
                          <div className="font-medium">{field.label}</div>
                          <div className="text-sm text-muted-foreground">{field.name}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      {getTypeBadge(field.type)}
                    </TableCell>
                    <TableCell>
                      {getEntityBadge(field.entity)}
                    </TableCell>
                    <TableCell>
                      {field.options.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                          {field.options.slice(0, 2).map(option => (
                            <Badge key={option} variant="outline" className="text-xs">
                              {option}
                            </Badge>
                          ))}
                          {field.options.length > 2 && (
                            <Badge variant="outline" className="text-xs">
                              +{field.options.length - 2} more
                            </Badge>
                          )}
                        </div>
                      ) : (
                        <span className="text-muted-foreground text-sm">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge variant={field.is_required ? "default" : "secondary"}>
                        {field.is_required ? "Yes" : "No"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={field.is_active ? "default" : "secondary"}>
                        {field.is_active ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => openEditDialog(field)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDeleteField(field.id)}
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

      {/* Edit Field Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Custom Field</DialogTitle>
            <DialogDescription>
              Update custom field information and settings.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit_name">Field Name *</Label>
                <Input
                  id="edit_name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., customer_industry"
                />
              </div>
              <div>
                <Label htmlFor="edit_label">Display Label *</Label>
                <Input
                  id="edit_label"
                  value={formData.label}
                  onChange={(e) => setFormData({ ...formData, label: e.target.value })}
                  placeholder="e.g., Industry"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit_type">Field Type</Label>
                <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="text">Text</SelectItem>
                    <SelectItem value="number">Number</SelectItem>
                    <SelectItem value="date">Date</SelectItem>
                    <SelectItem value="select">Select</SelectItem>
                    <SelectItem value="checkbox">Checkbox</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="edit_entity">Entity</Label>
                <Select value={formData.entity} onValueChange={(value) => setFormData({ ...formData, entity: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="customers">Customers</SelectItem>
                    <SelectItem value="leads">Leads</SelectItem>
                    <SelectItem value="contracts">Contracts</SelectItem>
                    <SelectItem value="support">Support</SelectItem>
                    <SelectItem value="estimates">Estimates</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            {formData.type === 'select' && (
              <div>
                <Label htmlFor="edit_options">Options (comma-separated)</Label>
                <Input
                  id="edit_options"
                  value={formData.options}
                  onChange={(e) => setFormData({ ...formData, options: e.target.value })}
                  placeholder="Option 1, Option 2, Option 3"
                />
              </div>
            )}
            <div>
              <Label htmlFor="edit_placeholder">Placeholder Text</Label>
              <Input
                id="edit_placeholder"
                value={formData.placeholder}
                onChange={(e) => setFormData({ ...formData, placeholder: e.target.value })}
                placeholder="Enter placeholder text"
              />
            </div>
            <div>
              <Label htmlFor="edit_description">Description</Label>
              <Textarea
                id="edit_description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Field description"
                rows={3}
              />
            </div>
            <div>
              <Label htmlFor="edit_validation_rules">Validation Rules</Label>
              <Input
                id="edit_validation_rules"
                value={formData.validation_rules}
                onChange={(e) => setFormData({ ...formData, validation_rules: e.target.value })}
                placeholder="e.g., required|max:100|email"
              />
            </div>
            <div className="flex gap-4">
              <div className="flex items-center space-x-2">
                <Switch
                  id="edit_required"
                  checked={formData.is_required}
                  onCheckedChange={(checked) => setFormData({ ...formData, is_required: checked })}
                />
                <Label htmlFor="edit_required">Required Field</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  id="edit_active"
                  checked={formData.is_active}
                  onCheckedChange={(checked) => setFormData({ ...formData, is_active: checked })}
                />
                <Label htmlFor="edit_active">Active</Label>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditField}>Update Field</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CustomFields;

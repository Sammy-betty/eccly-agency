import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { 
  Download, 
  FileText, 
  Settings, 
  Play, 
  Pause, 
  CheckCircle, 
  AlertCircle,
  Clock,
  FileDown,
  Eye,
  Edit,
  Trash2,
  Plus,
  Upload,
  Search,
  Filter,
  Calendar,
  User,
  Building2,
  DollarSign,
  Target
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface ExportTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  fields: string[];
  isActive: boolean;
}

interface ExportJob {
  id: string;
  name: string;
  template: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  progress: number;
  totalRecords: number;
  processedRecords: number;
  createdAt: string;
  completedAt?: string;
  downloadUrl?: string;
}

interface ExportRecord {
  id: string;
  type: 'contact' | 'deal' | 'invoice' | 'proposal';
  name: string;
  status: string;
  value?: number;
  date: string;
  selected: boolean;
}

const BulkPDFExport = () => {
  const [templates, setTemplates] = useState<ExportTemplate[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [exportJobs, setExportJobs] = useState<ExportJob[]>([]);
  const [records, setRecords] = useState<ExportRecord[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedRecords, setSelectedRecords] = useState<string[]>([]);
  const [isExporting, setIsExporting] = useState(false);
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [newTemplate, setNewTemplate] = useState({
    name: '',
    description: '',
    category: '',
    fields: [] as string[]
  });

  const categories = ['all', 'invoices', 'proposals', 'contracts', 'reports', 'certificates'];
  const availableFields = [
    'name', 'email', 'phone', 'company', 'address', 'amount', 'date', 'status',
    'description', 'terms', 'signature', 'logo', 'contact_info', 'payment_terms'
  ];

  useEffect(() => {
    loadMockData();
  }, []);

  const loadMockData = () => {
    // Mock templates
    const mockTemplates: ExportTemplate[] = [
      {
        id: '1',
        name: 'Invoice Template',
        description: 'Professional invoice with company branding',
        category: 'invoices',
        fields: ['name', 'company', 'amount', 'date', 'description'],
        isActive: true
      },
      {
        id: '2',
        name: 'Proposal Template',
        description: 'Detailed proposal template for client projects',
        category: 'proposals',
        fields: ['name', 'company', 'description', 'amount', 'terms'],
        isActive: true
      },
      {
        id: '3',
        name: 'Contract Template',
        description: 'Legal contract template with signature fields',
        category: 'contracts',
        fields: ['name', 'company', 'terms', 'signature', 'date'],
        isActive: true
      },
      {
        id: '4',
        name: 'Report Template',
        description: 'Monthly report template with charts and data',
        category: 'reports',
        fields: ['name', 'date', 'description', 'data'],
        isActive: false
      }
    ];

    // Mock records
    const mockRecords: ExportRecord[] = [
      {
        id: '1',
        type: 'contact',
        name: 'John Doe',
        status: 'active',
        date: '2024-08-27',
        selected: false
      },
      {
        id: '2',
        type: 'deal',
        name: 'Website Redesign Project',
        status: 'negotiation',
        value: 25000,
        date: '2024-08-26',
        selected: false
      },
      {
        id: '3',
        type: 'invoice',
        name: 'INV-001',
        status: 'paid',
        value: 5000,
        date: '2024-08-25',
        selected: false
      },
      {
        id: '4',
        type: 'proposal',
        name: 'Marketing Campaign Proposal',
        status: 'pending',
        value: 15000,
        date: '2024-08-24',
        selected: false
      },
      {
        id: '5',
        type: 'contact',
        name: 'Jane Smith',
        status: 'active',
        date: '2024-08-23',
        selected: false
      }
    ];

    // Mock export jobs
    const mockJobs: ExportJob[] = [
      {
        id: '1',
        name: 'Invoice Batch Export',
        template: 'Invoice Template',
        status: 'completed',
        progress: 100,
        totalRecords: 50,
        processedRecords: 50,
        createdAt: '2024-08-27T10:00:00Z',
        completedAt: '2024-08-27T10:05:00Z',
        downloadUrl: '/api/exports/1/download'
      },
      {
        id: '2',
        name: 'Proposal Export',
        template: 'Proposal Template',
        status: 'processing',
        progress: 65,
        totalRecords: 25,
        processedRecords: 16,
        createdAt: '2024-08-27T09:30:00Z'
      }
    ];

    setTemplates(mockTemplates);
    setRecords(mockRecords);
    setExportJobs(mockJobs);
  };

  const handleRecordSelection = (recordId: string, selected: boolean) => {
    setRecords(prev => prev.map(record => 
      record.id === recordId ? { ...record, selected } : record
    ));
    
    if (selected) {
      setSelectedRecords(prev => [...prev, recordId]);
    } else {
      setSelectedRecords(prev => prev.filter(id => id !== recordId));
    }
  };

  const handleSelectAll = (selected: boolean) => {
    setRecords(prev => prev.map(record => ({ ...record, selected })));
    if (selected) {
      setSelectedRecords(records.map(r => r.id));
    } else {
      setSelectedRecords([]);
    }
  };

  const startExport = async () => {
    if (!selectedTemplate || selectedRecords.length === 0) {
      toast({
        title: "Export Error",
        description: "Please select a template and at least one record",
        variant: "destructive"
      });
      return;
    }

    setIsExporting(true);
    const template = templates.find(t => t.id === selectedTemplate);
    
    const newJob: ExportJob = {
      id: Date.now().toString(),
      name: `Export ${selectedRecords.length} records`,
      template: template?.name || '',
      status: 'processing',
      progress: 0,
      totalRecords: selectedRecords.length,
      processedRecords: 0,
      createdAt: new Date().toISOString()
    };

    setExportJobs(prev => [newJob, ...prev]);

    // Simulate export process
    for (let i = 0; i <= selectedRecords.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 200));
      const progress = Math.round((i / selectedRecords.length) * 100);
      
      setExportJobs(prev => prev.map(job => 
        job.id === newJob.id 
          ? { ...job, progress, processedRecords: i }
          : job
      ));
    }

    // Complete the job
    setExportJobs(prev => prev.map(job => 
      job.id === newJob.id 
        ? { 
            ...job, 
            status: 'completed' as const, 
            progress: 100, 
            completedAt: new Date().toISOString(),
            downloadUrl: `/api/exports/${newJob.id}/download`
          }
        : job
    ));

    setIsExporting(false);
    setSelectedRecords([]);
    setRecords(prev => prev.map(record => ({ ...record, selected: false })));
    
    toast({
      title: "Export Complete",
      description: `${selectedRecords.length} records exported successfully`,
    });
  };

  const downloadExport = (job: ExportJob) => {
    if (job.downloadUrl) {
      // Simulate download
      toast({
        title: "Download Started",
        description: `${job.name} is being downloaded`,
      });
    }
  };

  const deleteJob = (jobId: string) => {
    setExportJobs(prev => prev.filter(job => job.id !== jobId));
    toast({
      title: "Job Deleted",
      description: "Export job has been removed",
    });
  };

  const createTemplate = () => {
    if (!newTemplate.name || !newTemplate.category) {
      toast({
        title: "Template Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    const template: ExportTemplate = {
      id: Date.now().toString(),
      name: newTemplate.name,
      description: newTemplate.description,
      category: newTemplate.category,
      fields: newTemplate.fields,
      isActive: true
    };

    setTemplates(prev => [template, ...prev]);
    setNewTemplate({ name: '', description: '', category: '', fields: [] });
    setShowTemplateModal(false);
    
    toast({
      title: "Template Created",
      description: `${template.name} has been created successfully`,
    });
  };

  const filteredRecords = records.filter(record => {
    const matchesSearch = record.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || record.type === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'processing': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'failed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'contact': return <User className="w-4 h-4" />;
      case 'deal': return <Target className="w-4 h-4" />;
      case 'invoice': return <DollarSign className="w-4 h-4" />;
      case 'proposal': return <FileText className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Bulk PDF Export</h1>
          <p className="text-muted-foreground">
            Export multiple records to PDF using customizable templates
          </p>
        </div>
        <Button onClick={() => setShowTemplateModal(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Create Template
        </Button>
      </div>

      {/* Template Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Export Template
          </CardTitle>
          <CardDescription>
            Select a template for your PDF export
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {templates.map((template) => (
              <Card 
                key={template.id} 
                className={`cursor-pointer transition-all ${
                  selectedTemplate === template.id 
                    ? 'ring-2 ring-primary bg-primary/5' 
                    : 'hover:shadow-md'
                }`}
                onClick={() => setSelectedTemplate(template.id)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-medium">{template.name}</h3>
                    <Badge variant={template.isActive ? "default" : "secondary"}>
                      {template.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    {template.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-xs">
                      {template.category}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {template.fields.length} fields
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Record Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Select Records
          </CardTitle>
          <CardDescription>
            Choose which records to export to PDF
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search records..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Records Table */}
          <div className="space-y-2">
            <div className="flex items-center gap-4 p-3 bg-muted/50 rounded-lg">
              <Checkbox
                checked={selectedRecords.length === records.length && records.length > 0}
                onCheckedChange={handleSelectAll}
              />
              <span className="font-medium">Select All</span>
              <Badge variant="outline">
                {selectedRecords.length} of {records.length} selected
              </Badge>
            </div>

            {filteredRecords.map((record) => (
              <div key={record.id} className="flex items-center gap-4 p-3 border rounded-lg hover:bg-muted/50">
                <Checkbox
                  checked={record.selected}
                  onCheckedChange={(checked) => handleRecordSelection(record.id, checked as boolean)}
                />
                <div className="flex items-center gap-3">
                  {getTypeIcon(record.type)}
                  <div>
                    <h3 className="font-medium">{record.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {record.type} • {new Date(record.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="ml-auto flex items-center gap-3">
                  {record.value && (
                    <Badge variant="outline">
                      ${record.value.toLocaleString()}
                    </Badge>
                  )}
                  <Badge variant="outline">{record.status}</Badge>
                </div>
              </div>
            ))}
          </div>

          {filteredRecords.length === 0 && (
            <div className="text-center py-8">
              <FileText className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No records found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search or category filters
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Export Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Play className="w-5 h-5" />
            Export Actions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">
                {selectedRecords.length > 0 
                  ? `Ready to export ${selectedRecords.length} records using "${templates.find(t => t.id === selectedTemplate)?.name || 'No template'}"`
                  : 'Select records and a template to start exporting'
                }
              </p>
            </div>
            <Button 
              onClick={startExport}
              disabled={!selectedTemplate || selectedRecords.length === 0 || isExporting}
              className="min-w-32"
            >
              {isExporting ? (
                <>
                  <Clock className="w-4 h-4 mr-2 animate-spin" />
                  Exporting...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 mr-2" />
                  Start Export
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Export Jobs */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Export Jobs
          </CardTitle>
          <CardDescription>
            Monitor the progress of your export jobs
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {exportJobs.map((job) => (
              <div key={job.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-medium">{job.name}</h3>
                    <Badge className={getStatusColor(job.status)}>
                      {job.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    Template: {job.template} • {job.totalRecords} records
                  </p>
                  {job.status === 'processing' && (
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${job.progress}%` }}
                      />
                    </div>
                  )}
                  <p className="text-xs text-muted-foreground mt-1">
                    Created: {new Date(job.createdAt).toLocaleString()}
                    {job.completedAt && ` • Completed: ${new Date(job.completedAt).toLocaleString()}`}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {job.status === 'completed' && job.downloadUrl && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => downloadExport(job)}
                    >
                      <FileDown className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deleteJob(job.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}

            {exportJobs.length === 0 && (
              <div className="text-center py-8">
                <Clock className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">No export jobs</h3>
                <p className="text-muted-foreground">
                  Start an export to see job progress here
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Create Template Modal */}
      {showTemplateModal && (
        <Card className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <CardContent className="p-6 bg-background rounded-lg shadow-lg max-w-md w-full mx-4">
            <CardHeader>
              <CardTitle>Create New Template</CardTitle>
              <CardDescription>
                Define a new PDF export template
              </CardDescription>
            </CardHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="templateName">Template Name</Label>
                <Input
                  id="templateName"
                  value={newTemplate.name}
                  onChange={(e) => setNewTemplate(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g., Invoice Template"
                />
              </div>
              <div>
                <Label htmlFor="templateDescription">Description</Label>
                <Textarea
                  id="templateDescription"
                  value={newTemplate.description}
                  onChange={(e) => setNewTemplate(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe the template purpose"
                  rows={3}
                />
              </div>
              <div>
                <Label htmlFor="templateCategory">Category</Label>
                <Select 
                  value={newTemplate.category} 
                  onValueChange={(value) => setNewTemplate(prev => ({ ...prev, category: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.filter(cat => cat !== 'all').map((category) => (
                      <SelectItem key={category} value={category}>
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Available Fields</Label>
                <div className="grid grid-cols-2 gap-2 mt-2 max-h-32 overflow-y-auto">
                  {availableFields.map((field) => (
                    <div key={field} className="flex items-center space-x-2">
                      <Checkbox
                        id={field}
                        checked={newTemplate.fields.includes(field)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setNewTemplate(prev => ({ 
                              ...prev, 
                              fields: [...prev.fields, field] 
                            }));
                          } else {
                            setNewTemplate(prev => ({ 
                              ...prev, 
                              fields: prev.fields.filter(f => f !== field) 
                            }));
                          }
                        }}
                      />
                      <Label htmlFor={field} className="text-sm">{field}</Label>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  onClick={() => setShowTemplateModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button 
                  onClick={createTemplate}
                  className="flex-1"
                >
                  Create Template
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default BulkPDFExport;

import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import { Plus, Search, Download, Layers, Settings, Power, PowerOff, Package, Info } from 'lucide-react';

interface Module {
  id: string;
  name: string;
  description: string;
  version: string;
  author: string;
  status: 'active' | 'inactive' | 'installing' | 'error';
  category: string;
  dependencies: string[];
  features: string[];
  installed_at: string;
  updated_at: string;
}

const Modules: React.FC = () => {
  const [modules, setModules] = useState<Module[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [isInstallDialogOpen, setIsInstallDialogOpen] = useState(false);
  const [installData, setInstallData] = useState({
    name: '',
    description: '',
    version: '',
    author: '',
    category: 'business',
    features: ''
  });

  const availableModules = [
    {
      id: '1',
      name: 'Advanced Reporting',
      description: 'Enhanced reporting capabilities with custom dashboards and analytics',
      version: '2.1.0',
      author: 'CRM Solutions',
      status: 'active' as const,
      category: 'analytics',
      dependencies: ['core'],
      features: ['Custom Dashboards', 'Advanced Filters', 'Export Options', 'Scheduled Reports'],
      installed_at: '2024-01-15',
      updated_at: '2024-08-20'
    },
    {
      id: '2',
      name: 'Email Marketing',
      description: 'Integrated email marketing tools with campaign management',
      version: '1.5.2',
      author: 'Marketing Pro',
      status: 'active' as const,
      category: 'marketing',
      dependencies: ['core', 'customers'],
      features: ['Campaign Builder', 'Email Templates', 'Contact Lists', 'Analytics'],
      installed_at: '2024-02-10',
      updated_at: '2024-08-15'
    },
    {
      id: '3',
      name: 'Inventory Management',
      description: 'Complete inventory tracking and management system',
      version: '3.0.1',
      author: 'Inventory Solutions',
      status: 'inactive' as const,
      category: 'business',
      dependencies: ['core', 'products'],
      features: ['Stock Tracking', 'Low Stock Alerts', 'Purchase Orders', 'Vendor Management'],
      installed_at: '2024-03-05',
      updated_at: '2024-08-10'
    },
    {
      id: '4',
      name: 'Project Management',
      description: 'Comprehensive project tracking and team collaboration tools',
      version: '2.3.0',
      author: 'Project Tools',
      status: 'active' as const,
      category: 'productivity',
      dependencies: ['core', 'users'],
      features: ['Task Management', 'Time Tracking', 'Team Collaboration', 'Progress Reports'],
      installed_at: '2024-04-12',
      updated_at: '2024-08-18'
    },
    {
      id: '5',
      name: 'Advanced Security',
      description: 'Enhanced security features including 2FA and audit logs',
      version: '1.2.0',
      author: 'Security Pro',
      status: 'inactive' as const,
      category: 'security',
      dependencies: ['core'],
      features: ['Two-Factor Auth', 'Audit Logs', 'IP Restrictions', 'Session Management'],
      installed_at: '2024-05-20',
      updated_at: '2024-08-05'
    }
  ];

  useEffect(() => {
    loadModules();
  }, []);

  const loadModules = async () => {
    try {
      setLoading(true);
      // Simulate loading from database
      setTimeout(() => {
        setModules(availableModules);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error loading modules:', error);
      toast.error('Failed to load modules');
      setLoading(false);
    }
  };

  const handleToggleModule = async (moduleId: string, currentStatus: string) => {
    try {
      const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
      
      setModules(prev => prev.map(module => 
        module.id === moduleId 
          ? { ...module, status: newStatus as any, updated_at: new Date().toISOString().split('T')[0] }
          : module
      ));

      toast.success(`Module ${newStatus === 'active' ? 'activated' : 'deactivated'} successfully`);
    } catch (error) {
      console.error('Error toggling module:', error);
      toast.error('Failed to toggle module status');
    }
  };

  const handleInstallModule = async () => {
    try {
      const newModule: Module = {
        id: Date.now().toString(),
        name: installData.name,
        description: installData.description,
        version: installData.version,
        author: installData.author,
        status: 'installing',
        category: installData.category,
        dependencies: ['core'],
        features: installData.features.split(',').map(f => f.trim()).filter(f => f),
        installed_at: new Date().toISOString().split('T')[0],
        updated_at: new Date().toISOString().split('T')[0]
      };

      setModules(prev => [newModule, ...prev]);
      
      // Simulate installation process
      setTimeout(() => {
        setModules(prev => prev.map(module => 
          module.id === newModule.id 
            ? { ...module, status: 'active' as any }
            : module
        ));
        toast.success('Module installed successfully');
      }, 2000);

      setIsInstallDialogOpen(false);
      setInstallData({
        name: '',
        description: '',
        version: '',
        author: '',
        category: 'business',
        features: ''
      });
    } catch (error) {
      console.error('Error installing module:', error);
      toast.error('Failed to install module');
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active': return <Badge className="bg-green-100 text-green-800">Active</Badge>;
      case 'inactive': return <Badge variant="secondary">Inactive</Badge>;
      case 'installing': return <Badge className="bg-blue-100 text-blue-800">Installing</Badge>;
      case 'error': return <Badge variant="destructive">Error</Badge>;
      default: return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getCategoryBadge = (category: string) => {
    const colors = {
      analytics: 'bg-purple-100 text-purple-800',
      marketing: 'bg-pink-100 text-pink-800',
      business: 'bg-blue-100 text-blue-800',
      productivity: 'bg-green-100 text-green-800',
      security: 'bg-red-100 text-red-800'
    };
    return <Badge className={colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800'}>{category}</Badge>;
  };

  const filteredModules = modules.filter(module => {
    const matchesSearch = module.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         module.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         module.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || module.category === categoryFilter;
    
    return matchesSearch && matchesCategory;
  });

  const exportModules = () => {
    const csvContent = [
      ['Name', 'Description', 'Version', 'Author', 'Status', 'Category', 'Features', 'Installed At'],
      ...filteredModules.map(module => [
        module.name,
        module.description,
        module.version,
        module.author,
        module.status,
        module.category,
        module.features.join('; '),
        new Date(module.installed_at).toLocaleDateString()
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'modules.csv';
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success('Modules exported successfully');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Module Management</h1>
          <p className="text-muted-foreground">Manage system modules and features</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={exportModules}>
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
          <Dialog open={isInstallDialogOpen} onOpenChange={setIsInstallDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Install Module
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Install New Module</DialogTitle>
                <DialogDescription>
                  Install a new module to extend system functionality.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Module Name *</Label>
                  <Input
                    id="name"
                    value={installData.name}
                    onChange={(e) => setInstallData({ ...installData, name: e.target.value })}
                    placeholder="Enter module name"
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={installData.description}
                    onChange={(e) => setInstallData({ ...installData, description: e.target.value })}
                    placeholder="Enter module description"
                    rows={3}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="version">Version</Label>
                    <Input
                      id="version"
                      value={installData.version}
                      onChange={(e) => setInstallData({ ...installData, version: e.target.value })}
                      placeholder="1.0.0"
                    />
                  </div>
                  <div>
                    <Label htmlFor="author">Author</Label>
                    <Input
                      id="author"
                      value={installData.author}
                      onChange={(e) => setInstallData({ ...installData, author: e.target.value })}
                      placeholder="Module author"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="features">Features (comma-separated)</Label>
                  <Input
                    id="features"
                    value={installData.features}
                    onChange={(e) => setInstallData({ ...installData, features: e.target.value })}
                    placeholder="Feature 1, Feature 2, Feature 3"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsInstallDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleInstallModule}>Install Module</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Installed Modules</CardTitle>
              <CardDescription>
                {filteredModules.length} of {modules.length} modules
              </CardDescription>
            </div>
            <div className="flex gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search modules..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              <select 
                value={categoryFilter} 
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-3 py-2 border rounded-md text-sm"
              >
                <option value="all">All Categories</option>
                <option value="analytics">Analytics</option>
                <option value="marketing">Marketing</option>
                <option value="business">Business</option>
                <option value="productivity">Productivity</option>
                <option value="security">Security</option>
              </select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8">Loading modules...</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Module</TableHead>
                  <TableHead>Version</TableHead>
                  <TableHead>Author</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Features</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredModules.map((module) => (
                  <TableRow key={module.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium flex items-center gap-2">
                          <Package className="w-4 h-4" />
                          {module.name}
                        </div>
                        <div className="text-sm text-muted-foreground max-w-xs truncate">
                          {module.description}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{module.version}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">{module.author}</div>
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(module.status)}
                    </TableCell>
                    <TableCell>
                      {getCategoryBadge(module.category)}
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {module.features.slice(0, 2).map(feature => (
                          <Badge key={feature} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                        {module.features.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{module.features.length - 2} more
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <div className="flex items-center space-x-2">
                          <Label htmlFor={`toggle-${module.id}`} className="text-sm">
                            {module.status === 'active' ? 'Active' : 'Inactive'}
                          </Label>
                          <Switch
                            id={`toggle-${module.id}`}
                            checked={module.status === 'active'}
                            onCheckedChange={() => handleToggleModule(module.id, module.status)}
                            disabled={module.status === 'installing'}
                          />
                        </div>
                        <Button variant="outline" size="sm">
                          <Settings className="w-4 h-4" />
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
    </div>
  );
};

export default Modules;

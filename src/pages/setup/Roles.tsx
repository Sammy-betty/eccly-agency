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
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';
import { Plus, Search, Edit, Trash2, Lock, Download, Users, Shield, Eye, EyeOff } from 'lucide-react';

interface Role {
  id: string;
  name: string;
  description: string | null;
  permissions: string[];
  is_system: boolean;
  created_at: string;
  user_count?: number;
}

interface Permission {
  id: string;
  name: string;
  description: string;
  category: string;
}

const Roles: React.FC = () => {
  const [roles, setRoles] = useState<Role[]>([]);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    permissions: [] as string[]
  });

  const availablePermissions = [
    { id: 'users.view', name: 'View Users', description: 'View user profiles and information', category: 'Users' },
    { id: 'users.create', name: 'Create Users', description: 'Create new user accounts', category: 'Users' },
    { id: 'users.edit', name: 'Edit Users', description: 'Edit user information and roles', category: 'Users' },
    { id: 'users.delete', name: 'Delete Users', description: 'Delete user accounts', category: 'Users' },
    { id: 'customers.view', name: 'View Customers', description: 'View customer information', category: 'Customers' },
    { id: 'customers.create', name: 'Create Customers', description: 'Create new customer records', category: 'Customers' },
    { id: 'customers.edit', name: 'Edit Customers', description: 'Edit customer information', category: 'Customers' },
    { id: 'customers.delete', name: 'Delete Customers', description: 'Delete customer records', category: 'Customers' },
    { id: 'leads.view', name: 'View Leads', description: 'View lead information', category: 'Leads' },
    { id: 'leads.create', name: 'Create Leads', description: 'Create new lead records', category: 'Leads' },
    { id: 'leads.edit', name: 'Edit Leads', description: 'Edit lead information', category: 'Leads' },
    { id: 'leads.delete', name: 'Delete Leads', description: 'Delete lead records', category: 'Leads' },
    { id: 'support.view', name: 'View Support', description: 'View support tickets', category: 'Support' },
    { id: 'support.create', name: 'Create Support', description: 'Create support tickets', category: 'Support' },
    { id: 'support.edit', name: 'Edit Support', description: 'Edit support tickets', category: 'Support' },
    { id: 'support.delete', name: 'Delete Support', description: 'Delete support tickets', category: 'Support' },
    { id: 'contracts.view', name: 'View Contracts', description: 'View contract information', category: 'Contracts' },
    { id: 'contracts.create', name: 'Create Contracts', description: 'Create new contracts', category: 'Contracts' },
    { id: 'contracts.edit', name: 'Edit Contracts', description: 'Edit contract information', category: 'Contracts' },
    { id: 'contracts.delete', name: 'Delete Contracts', description: 'Delete contracts', category: 'Contracts' },
    { id: 'estimates.view', name: 'View Estimates', description: 'View estimate information', category: 'Estimates' },
    { id: 'estimates.create', name: 'Create Estimates', description: 'Create new estimates', category: 'Estimates' },
    { id: 'estimates.edit', name: 'Edit Estimates', description: 'Edit estimate information', category: 'Estimates' },
    { id: 'estimates.delete', name: 'Delete Estimates', description: 'Delete estimates', category: 'Estimates' },
    { id: 'reports.view', name: 'View Reports', description: 'View system reports', category: 'Reports' },
    { id: 'reports.export', name: 'Export Reports', description: 'Export report data', category: 'Reports' },
    { id: 'settings.view', name: 'View Settings', description: 'View system settings', category: 'Settings' },
    { id: 'settings.edit', name: 'Edit Settings', description: 'Edit system settings', category: 'Settings' },
    { id: 'roles.view', name: 'View Roles', description: 'View role information', category: 'Roles' },
    { id: 'roles.create', name: 'Create Roles', description: 'Create new roles', category: 'Roles' },
    { id: 'roles.edit', name: 'Edit Roles', description: 'Edit role information', category: 'Roles' },
    { id: 'roles.delete', name: 'Delete Roles', description: 'Delete roles', category: 'Roles' }
  ];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      
      // Load roles
      const { data: rolesData, error: rolesError } = await supabase
        .from('roles')
        .select(`
          *,
          user_count:user_profiles(count)
        `)
        .order('created_at', { ascending: false });

      if (rolesError) throw rolesError;

      setRoles(rolesData || []);
      setPermissions(availablePermissions);
    } catch (error) {
      console.error('Error loading data:', error);
      toast.error('Failed to load roles');
    } finally {
      setLoading(false);
    }
  };

  const handleAddRole = async () => {
    try {
      const { error } = await supabase
        .from('roles')
        .insert([{
          ...formData,
          is_system: false
        }]);

      if (error) throw error;
      
      toast.success('Role created successfully');
      setIsAddDialogOpen(false);
      setFormData({
        name: '',
        description: '',
        permissions: []
      });
      loadData();
    } catch (error) {
      console.error('Error creating role:', error);
      toast.error('Failed to create role');
    }
  };

  const handleEditRole = async () => {
    if (!selectedRole) return;
    
    try {
      const { error } = await supabase
        .from('roles')
        .update(formData)
        .eq('id', selectedRole.id);

      if (error) throw error;
      
      toast.success('Role updated successfully');
      setIsEditDialogOpen(false);
      setSelectedRole(null);
      setFormData({
        name: '',
        description: '',
        permissions: []
      });
      loadData();
    } catch (error) {
      console.error('Error updating role:', error);
      toast.error('Failed to update role');
    }
  };

  const handleDeleteRole = async (roleId: string) => {
    if (!confirm('Are you sure you want to delete this role?')) return;
    
    try {
      const { error } = await supabase
        .from('roles')
        .delete()
        .eq('id', roleId);

      if (error) throw error;
      
      toast.success('Role deleted successfully');
      loadData();
    } catch (error) {
      console.error('Error deleting role:', error);
      toast.error('Failed to delete role');
    }
  };

  const filteredRoles = roles.filter(role =>
    role.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    role.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openEditDialog = (role: Role) => {
    setSelectedRole(role);
    setFormData({
      name: role.name,
      description: role.description || '',
      permissions: role.permissions || []
    });
    setIsEditDialogOpen(true);
  };

  const handlePermissionChange = (permissionId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        permissions: [...prev.permissions, permissionId]
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        permissions: prev.permissions.filter(p => p !== permissionId)
      }));
    }
  };

  const exportRoles = () => {
    const csvContent = [
      ['Name', 'Description', 'Permissions', 'System Role', 'User Count', 'Created At'],
      ...filteredRoles.map(role => [
        role.name,
        role.description || '',
        role.permissions.join('; '),
        role.is_system ? 'Yes' : 'No',
        role.user_count?.toString() || '0',
        new Date(role.created_at).toLocaleDateString()
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'roles.csv';
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success('Roles exported successfully');
  };

  const getPermissionCategories = () => {
    const categories = [...new Set(availablePermissions.map(p => p.category))];
    return categories;
  };

  const getPermissionsByCategory = (category: string) => {
    return availablePermissions.filter(p => p.category === category);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Roles & Permissions</h1>
          <p className="text-muted-foreground">Manage user roles and permissions</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={exportRoles}>
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                New Role
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Create New Role</DialogTitle>
                <DialogDescription>
                  Create a new role with specific permissions.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Role Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter role name"
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Enter role description"
                    rows={3}
                  />
                </div>
                <div>
                  <Label>Permissions</Label>
                  <div className="space-y-4 max-h-60 overflow-y-auto border rounded-lg p-4">
                    {getPermissionCategories().map(category => (
                      <div key={category}>
                        <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                          <Shield className="w-4 h-4" />
                          {category}
                        </h4>
                        <div className="grid grid-cols-1 gap-2 ml-6">
                          {getPermissionsByCategory(category).map(permission => (
                            <div key={permission.id} className="flex items-center space-x-2">
                              <Checkbox
                                id={permission.id}
                                checked={formData.permissions.includes(permission.id)}
                                onCheckedChange={(checked) => handlePermissionChange(permission.id, checked as boolean)}
                              />
                              <Label htmlFor={permission.id} className="text-sm">
                                {permission.name}
                              </Label>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddRole}>Create Role</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Roles</CardTitle>
              <CardDescription>
                {filteredRoles.length} of {roles.length} roles
              </CardDescription>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search roles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8">Loading roles...</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Role</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Permissions</TableHead>
                  <TableHead>Users</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRoles.map((role) => (
                  <TableRow key={role.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Lock className="w-4 h-4" />
                        <div>
                          <div className="font-medium">{role.name}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm text-muted-foreground max-w-xs truncate">
                        {role.description || 'No description'}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {role.permissions.slice(0, 3).map(permission => (
                          <Badge key={permission} variant="outline" className="text-xs">
                            {permission}
                          </Badge>
                        ))}
                        {role.permissions.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{role.permissions.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        <span className="text-sm">{role.user_count || 0}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {role.is_system ? (
                        <Badge className="bg-blue-100 text-blue-800">System</Badge>
                      ) : (
                        <Badge variant="outline">Custom</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => openEditDialog(role)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        {!role.is_system && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDeleteRole(role.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Edit Role Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Role</DialogTitle>
            <DialogDescription>
              Update role information and permissions.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="edit_name">Role Name *</Label>
              <Input
                id="edit_name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter role name"
              />
            </div>
            <div>
              <Label htmlFor="edit_description">Description</Label>
              <Textarea
                id="edit_description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Enter role description"
                rows={3}
              />
            </div>
            <div>
              <Label>Permissions</Label>
              <div className="space-y-4 max-h-60 overflow-y-auto border rounded-lg p-4">
                {getPermissionCategories().map(category => (
                  <div key={category}>
                    <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                      <Shield className="w-4 h-4" />
                      {category}
                    </h4>
                    <div className="grid grid-cols-1 gap-2 ml-6">
                      {getPermissionsByCategory(category).map(permission => (
                        <div key={permission.id} className="flex items-center space-x-2">
                          <Checkbox
                            id={`edit_${permission.id}`}
                            checked={formData.permissions.includes(permission.id)}
                            onCheckedChange={(checked) => handlePermissionChange(permission.id, checked as boolean)}
                          />
                          <Label htmlFor={`edit_${permission.id}`} className="text-sm">
                            {permission.name}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditRole}>Update Role</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Roles;

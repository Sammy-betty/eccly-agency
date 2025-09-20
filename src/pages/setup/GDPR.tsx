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
import { Plus, Search, Edit, Download, Shield, FileText, CheckCircle, AlertCircle, Clock, User } from 'lucide-react';

interface GDPRRequest {
  id: string;
  type: 'data_export' | 'data_deletion' | 'data_correction' | 'consent_withdrawal';
  status: 'pending' | 'processing' | 'completed' | 'rejected';
  requester_name: string;
  requester_email: string;
  description: string;
  data_subject_id: string;
  created_at: string;
  completed_at: string | null;
  notes: string;
}

interface ConsentRecord {
  id: string;
  data_subject_id: string;
  consent_type: string;
  granted: boolean;
  granted_at: string;
  withdrawn_at: string | null;
  purpose: string;
  legal_basis: string;
}

const GDPR: React.FC = () => {
  const [requests, setRequests] = useState<GDPRRequest[]>([]);
  const [consents, setConsents] = useState<ConsentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    type: 'data_export' as const,
    requester_name: '',
    requester_email: '',
    description: '',
    data_subject_id: '',
    notes: ''
  });

  const availableRequests = [
    {
      id: '1',
      type: 'data_export' as const,
      status: 'completed' as const,
      requester_name: 'John Doe',
      requester_email: 'john@example.com',
      description: 'Request for personal data export',
      data_subject_id: 'user_123',
      created_at: '2024-01-15',
      completed_at: '2024-01-16',
      notes: 'Data exported successfully'
    },
    {
      id: '2',
      type: 'data_deletion' as const,
      status: 'processing' as const,
      requester_name: 'Jane Smith',
      requester_email: 'jane@example.com',
      description: 'Request for account deletion',
      data_subject_id: 'user_456',
      created_at: '2024-01-20',
      completed_at: null,
      notes: 'Verification in progress'
    },
    {
      id: '3',
      type: 'consent_withdrawal' as const,
      status: 'pending' as const,
      requester_name: 'Bob Johnson',
      requester_email: 'bob@example.com',
      description: 'Withdraw marketing consent',
      data_subject_id: 'user_789',
      created_at: '2024-01-22',
      completed_at: null,
      notes: ''
    }
  ];

  const availableConsents = [
    {
      id: '1',
      data_subject_id: 'user_123',
      consent_type: 'marketing',
      granted: true,
      granted_at: '2024-01-01',
      withdrawn_at: null,
      purpose: 'Email marketing campaigns',
      legal_basis: 'Consent'
    },
    {
      id: '2',
      data_subject_id: 'user_456',
      consent_type: 'analytics',
      granted: false,
      granted_at: '2024-01-01',
      withdrawn_at: '2024-01-15',
      purpose: 'Website analytics',
      legal_basis: 'Consent'
    }
  ];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setTimeout(() => {
        setRequests(availableRequests);
        setConsents(availableConsents);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error loading data:', error);
      toast.error('Failed to load GDPR data');
      setLoading(false);
    }
  };

  const handleAddRequest = async () => {
    try {
      const newRequest: GDPRRequest = {
        id: Date.now().toString(),
        ...formData,
        status: 'pending',
        created_at: new Date().toISOString().split('T')[0],
        completed_at: null
      };

      setRequests(prev => [newRequest, ...prev]);
      toast.success('GDPR request created successfully');
      setIsAddDialogOpen(false);
      setFormData({
        type: 'data_export',
        requester_name: '',
        requester_email: '',
        description: '',
        data_subject_id: '',
        notes: ''
      });
    } catch (error) {
      console.error('Error creating request:', error);
      toast.error('Failed to create GDPR request');
    }
  };

  const handleUpdateRequest = async (requestId: string, newStatus: string) => {
    try {
      setRequests(prev => prev.map(request => 
        request.id === requestId 
          ? { 
              ...request, 
              status: newStatus as any,
              completed_at: newStatus === 'completed' ? new Date().toISOString().split('T')[0] : null
            }
          : request
      ));

      toast.success('Request status updated successfully');
    } catch (error) {
      console.error('Error updating request:', error);
      toast.error('Failed to update request status');
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'data_export': return <Badge className="bg-blue-100 text-blue-800">Data Export</Badge>;
      case 'data_deletion': return <Badge className="bg-red-100 text-red-800">Data Deletion</Badge>;
      case 'data_correction': return <Badge className="bg-yellow-100 text-yellow-800">Data Correction</Badge>;
      case 'consent_withdrawal': return <Badge className="bg-purple-100 text-purple-800">Consent Withdrawal</Badge>;
      default: return <Badge variant="outline">{type}</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending': return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>;
      case 'processing': return <Badge className="bg-blue-100 text-blue-800">Processing</Badge>;
      case 'completed': return <Badge className="bg-green-100 text-green-800">Completed</Badge>;
      case 'rejected': return <Badge className="bg-red-100 text-red-800">Rejected</Badge>;
      default: return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'processing': return <AlertCircle className="w-4 h-4" />;
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'rejected': return <AlertCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const filteredRequests = requests.filter(request => {
    const matchesSearch = request.requester_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.requester_email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const exportRequests = () => {
    const csvContent = [
      ['Type', 'Status', 'Requester', 'Email', 'Description', 'Data Subject ID', 'Created', 'Completed'],
      ...filteredRequests.map(request => [
        request.type,
        request.status,
        request.requester_name,
        request.requester_email,
        request.description,
        request.data_subject_id,
        new Date(request.created_at).toLocaleDateString(),
        request.completed_at ? new Date(request.completed_at).toLocaleDateString() : ''
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'gdpr_requests.csv';
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success('GDPR requests exported successfully');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">GDPR Compliance</h1>
          <p className="text-muted-foreground">Manage GDPR compliance and data protection</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={exportRequests}>
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                New Request
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New GDPR Request</DialogTitle>
                <DialogDescription>
                  Create a new GDPR compliance request.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="type">Request Type</Label>
                  <Select value={formData.type} onValueChange={(value: any) => setFormData({ ...formData, type: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="data_export">Data Export</SelectItem>
                      <SelectItem value="data_deletion">Data Deletion</SelectItem>
                      <SelectItem value="data_correction">Data Correction</SelectItem>
                      <SelectItem value="consent_withdrawal">Consent Withdrawal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="requester_name">Requester Name *</Label>
                    <Input
                      id="requester_name"
                      value={formData.requester_name}
                      onChange={(e) => setFormData({ ...formData, requester_name: e.target.value })}
                      placeholder="Enter requester name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="requester_email">Requester Email *</Label>
                    <Input
                      id="requester_email"
                      type="email"
                      value={formData.requester_email}
                      onChange={(e) => setFormData({ ...formData, requester_email: e.target.value })}
                      placeholder="Enter requester email"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="data_subject_id">Data Subject ID</Label>
                  <Input
                    id="data_subject_id"
                    value={formData.data_subject_id}
                    onChange={(e) => setFormData({ ...formData, data_subject_id: e.target.value })}
                    placeholder="Enter data subject ID"
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Describe the request"
                    rows={3}
                  />
                </div>
                <div>
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Additional notes"
                    rows={2}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddRequest}>Create Request</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>GDPR Requests</CardTitle>
              <CardDescription>
                {filteredRequests.length} of {requests.length} requests
              </CardDescription>
            </div>
            <div className="flex gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search requests..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="processing">Processing</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8">Loading GDPR requests...</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Request</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Requester</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRequests.map((request) => (
                  <TableRow key={request.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getStatusIcon(request.status)}
                        <div>
                          <div className="font-medium">{request.description}</div>
                          <div className="text-sm text-muted-foreground">ID: {request.data_subject_id}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      {getTypeBadge(request.type)}
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(request.status)}
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{request.requester_name}</div>
                        <div className="text-sm text-muted-foreground">{request.requester_email}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {new Date(request.created_at).toLocaleDateString()}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        {request.status === 'pending' && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleUpdateRequest(request.id, 'processing')}
                          >
                            Start Processing
                          </Button>
                        )}
                        {request.status === 'processing' && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleUpdateRequest(request.id, 'completed')}
                          >
                            Mark Complete
                          </Button>
                        )}
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4" />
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

      <Card>
        <CardHeader>
          <CardTitle>Consent Records</CardTitle>
          <CardDescription>
            Track user consent for data processing
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Data Subject</TableHead>
                <TableHead>Consent Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Purpose</TableHead>
                <TableHead>Legal Basis</TableHead>
                <TableHead>Granted</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {consents.map((consent) => (
                <TableRow key={consent.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      <span className="font-medium">{consent.data_subject_id}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{consent.consent_type}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={consent.granted ? "default" : "secondary"}>
                      {consent.granted ? "Granted" : "Withdrawn"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">{consent.purpose}</div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">{consent.legal_basis}</div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      {new Date(consent.granted_at).toLocaleDateString()}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default GDPR;
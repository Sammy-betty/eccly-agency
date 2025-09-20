import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  FileCheck, 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Eye, 
  Download, 
  Send, 
  Calendar, 
  AlertTriangle,
  CheckCircle,
  Clock,
  FileSignature,
  Building,
  User,
  MoreHorizontal,
  DollarSign,
  RefreshCw,
  TrendingUp,
  Users
} from "lucide-react";

interface ClientContract {
  id: string;
  clientName: string;
  company: string;
  contractType: 'Service Agreement' | 'NDA' | 'Partnership' | 'Licensing' | 'Consulting';
  title: string;
  value: number;
  startDate: string;
  endDate: string;
  status: 'Draft' | 'Pending Review' | 'Active' | 'Expired' | 'Terminated';
  signatureStatus: 'Pending' | 'Signed' | 'Expired';
  renewalDate?: string;
  signedDate?: string;
  lastModified: string;
}

interface ContractTemplate {
  id: string;
  name: string;
  type: string;
  description: string;
  lastModified: string;
  usageCount: number;
}

const mockContracts: ClientContract[] = [
  {
    id: "SCT-001",
    clientName: "John Smith",
    company: "Tech Solutions Inc",
    contractType: "Service Agreement",
    title: "Website Development & Maintenance",
    value: 25000,
    startDate: "2024-01-15",
    endDate: "2024-12-31",
    status: "Active",
    signatureStatus: "Signed",
    renewalDate: "2024-11-30",
    signedDate: "2024-01-12",
    lastModified: "2024-01-15"
  },
  {
    id: "SCT-002",
    clientName: "Maria Garcia",
    company: "Global Marketing Corp",
    contractType: "Consulting",
    title: "Digital Marketing Strategy Consultation",
    value: 15000,
    startDate: "2024-02-01",
    endDate: "2024-08-01",
    status: "Active",
    signatureStatus: "Signed",
    renewalDate: "2024-07-15",
    signedDate: "2024-01-28",
    lastModified: "2024-02-01"
  },
  {
    id: "SCT-003",
    clientName: "David Wilson",
    company: "Startup Ventures LLC",
    contractType: "Partnership",
    title: "Strategic Partnership Agreement",
    value: 50000,
    startDate: "2024-03-01",
    endDate: "2025-03-01",
    status: "Pending Review",
    signatureStatus: "Pending",
    lastModified: "2024-02-28"
  },
  {
    id: "SCT-004",
    clientName: "Sarah Brown",
    company: "Enterprise Solutions",
    contractType: "NDA",
    title: "Non-Disclosure Agreement",
    value: 0,
    startDate: "2024-01-10",
    endDate: "2026-01-10",
    status: "Active",
    signatureStatus: "Signed",
    signedDate: "2024-01-08",
    lastModified: "2024-01-10"
  }
];

const mockTemplates: ContractTemplate[] = [
  {
    id: "TPL-001",
    name: "Standard Service Agreement",
    type: "Service Agreement",
    description: "General service contract template with standard terms",
    lastModified: "2024-01-15",
    usageCount: 12
  },
  {
    id: "TPL-002",
    name: "Consulting Agreement",
    type: "Consulting",
    description: "Professional consulting services contract",
    lastModified: "2024-01-20",
    usageCount: 8
  },
  {
    id: "TPL-003",
    name: "Partnership Agreement",
    type: "Partnership",
    description: "Strategic business partnership contract template",
    lastModified: "2024-02-01",
    usageCount: 3
  },
  {
    id: "TPL-004",
    name: "Standard NDA",
    type: "NDA",
    description: "Non-disclosure agreement for confidential information",
    lastModified: "2024-01-10",
    usageCount: 15
  }
];

export default function Contracts() {
  const [contracts, setContracts] = useState(mockContracts);
  const [templates, setTemplates] = useState(mockTemplates);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterType, setFilterType] = useState("all");
  const [showNewContractDialog, setShowNewContractDialog] = useState(false);
  const [showNewTemplateDialog, setShowNewTemplateDialog] = useState(false);

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      'Draft': { color: 'bg-gray-100 text-gray-800' },
      'Pending Review': { color: 'bg-yellow-100 text-yellow-800' },
      'Active': { color: 'bg-green-100 text-green-800' },
      'Expired': { color: 'bg-red-100 text-red-800' },
      'Terminated': { color: 'bg-red-100 text-red-800' },
      'Pending': { color: 'bg-yellow-100 text-yellow-800' },
      'Signed': { color: 'bg-green-100 text-green-800' }
    };
    return statusConfig[status as keyof typeof statusConfig] || statusConfig['Draft'];
  };

  const getSignatureStatusBadge = (status: string) => {
    const statusConfig = {
      'Signed': { icon: CheckCircle, color: 'text-green-600' },
      'Pending': { icon: Clock, color: 'text-yellow-600' },
      'Expired': { icon: AlertTriangle, color: 'text-red-600' }
    };
    return statusConfig[status as keyof typeof statusConfig] || statusConfig['Pending'];
  };

  const filteredContracts = contracts.filter(contract => {
    const matchesSearch = contract.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contract.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contract.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || contract.status.toLowerCase().replace(' ', '') === filterStatus;
    const matchesType = filterType === "all" || contract.contractType.toLowerCase().replace(' ', '') === filterType;
    return matchesSearch && matchesStatus && matchesType;
  });

  const upcomingRenewals = contracts.filter(contract => {
    if (!contract.renewalDate) return false;
    const renewalDate = new Date(contract.renewalDate);
    const today = new Date();
    const thirtyDaysFromNow = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);
    return renewalDate <= thirtyDaysFromNow && renewalDate >= today;
  });

  const totalContractValue = contracts.reduce((sum, contract) => sum + contract.value, 0);
  const activeContracts = contracts.filter(c => c.status === 'Active').length;
  const pendingSignatures = contracts.filter(c => c.signatureStatus === 'Pending').length;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Contracts</h1>
        <p className="text-muted-foreground">Manage client contracts and agreements</p>
      </div>
        <Dialog open={showNewContractDialog} onOpenChange={setShowNewContractDialog}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              New Contract
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Contract</DialogTitle>
              <DialogDescription>
                Create a new client contract or agreement
              </DialogDescription>
            </DialogHeader>
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Client Name</Label>
                  <Input placeholder="Enter client name" />
                </div>
                <div>
                  <Label>Company</Label>
                  <Input placeholder="Enter company name" />
                </div>
              </div>
              <div>
                <Label>Contract Title</Label>
                <Input placeholder="Enter contract title" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Contract Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="service">Service Agreement</SelectItem>
                      <SelectItem value="consulting">Consulting</SelectItem>
                      <SelectItem value="partnership">Partnership</SelectItem>
                      <SelectItem value="nda">NDA</SelectItem>
                      <SelectItem value="licensing">Licensing</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Contract Value</Label>
                  <Input type="number" placeholder="0.00" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Start Date</Label>
                  <Input type="date" />
                </div>
                <div>
                  <Label>End Date</Label>
                  <Input type="date" />
                </div>
              </div>
              <div>
                <Label>Contract Template</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select template" />
                  </SelectTrigger>
                  <SelectContent>
                    {templates.map(template => (
                      <SelectItem key={template.id} value={template.name}>
                        {template.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setShowNewContractDialog(false)}>
                  Cancel
                </Button>
                <Button type="submit">Create Contract</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Contracts</p>
                <p className="text-2xl font-bold">{contracts.length}</p>
              </div>
              <FileCheck className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Contracts</p>
                <p className="text-2xl font-bold">{activeContracts}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Contract Value</p>
                <p className="text-2xl font-bold">${totalContractValue.toLocaleString()}</p>
              </div>
              <DollarSign className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pending Signatures</p>
                <p className="text-2xl font-bold">{pendingSignatures}</p>
              </div>
              <FileSignature className="w-8 h-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Renewals Alert */}
      {upcomingRenewals.length > 0 && (
        <Card className="border-yellow-200 bg-yellow-50">
          <CardContent className="p-4">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
              <div>
                <h3 className="font-medium text-yellow-800">Upcoming Contract Renewals</h3>
                <p className="text-sm text-yellow-700 mt-1">
                  {upcomingRenewals.length} contract(s) require renewal within the next 30 days:
                </p>
                <ul className="mt-2 space-y-1">
                  {upcomingRenewals.map(contract => (
                    <li key={contract.id} className="text-sm text-yellow-700">
                      • {contract.company} ({contract.title}) - Due: {contract.renewalDate}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="contracts" className="space-y-4">
        <TabsList>
          <TabsTrigger value="contracts">Contracts</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
        </TabsList>

        <TabsContent value="contracts" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search contracts..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </div>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-48">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="pendingreview">Pending Review</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="expired">Expired</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger className="w-48">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="serviceagreement">Service Agreement</SelectItem>
                    <SelectItem value="consulting">Consulting</SelectItem>
                    <SelectItem value="partnership">Partnership</SelectItem>
                    <SelectItem value="nda">NDA</SelectItem>
                    <SelectItem value="licensing">Licensing</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Contracts Table */}
      <Card>
        <CardHeader>
              <CardTitle>Client Contracts</CardTitle>
          <CardDescription>
                Manage all client contracts and track their lifecycle
          </CardDescription>
        </CardHeader>
        <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-4 font-medium">Client</th>
                      <th className="text-left p-4 font-medium">Contract</th>
                      <th className="text-left p-4 font-medium">Type</th>
                      <th className="text-left p-4 font-medium">Value</th>
                      <th className="text-left p-4 font-medium">Status</th>
                      <th className="text-left p-4 font-medium">Signature</th>
                      <th className="text-left p-4 font-medium">Dates</th>
                      <th className="text-left p-4 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredContracts.map((contract) => {
                      const statusConfig = getStatusBadge(contract.status);
                      const signatureConfig = getSignatureStatusBadge(contract.signatureStatus);
                      const SignatureIcon = signatureConfig.icon;
                      
                      return (
                        <tr key={contract.id} className="border-b hover:bg-muted/50">
                          <td className="p-4">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                <Building className="w-4 h-4 text-blue-600" />
                              </div>
                              <div>
                                <p className="font-medium">{contract.clientName}</p>
                                <p className="text-sm text-muted-foreground">{contract.company}</p>
                              </div>
                            </div>
                          </td>
                          <td className="p-4">
                            <p className="font-medium">{contract.title}</p>
                            <p className="text-sm text-muted-foreground">ID: {contract.id}</p>
                          </td>
                          <td className="p-4">
                            <Badge variant="outline">{contract.contractType}</Badge>
                          </td>
                          <td className="p-4">
                            <p className="font-medium">${contract.value.toLocaleString()}</p>
                          </td>
                          <td className="p-4">
                            <Badge className={statusConfig.color}>
                              {contract.status}
                            </Badge>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center space-x-2">
                              <SignatureIcon className={`w-4 h-4 ${signatureConfig.color}`} />
                              <span className={`text-sm ${signatureConfig.color}`}>
                                {contract.signatureStatus}
                              </span>
                            </div>
                          </td>
                          <td className="p-4">
                            <p className="text-sm">{contract.startDate}</p>
                            <p className="text-sm text-muted-foreground">to {contract.endDate}</p>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center space-x-2">
                              <Button variant="ghost" size="sm">
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Download className="w-4 h-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="templates" className="space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-medium">Contract Templates</h3>
              <p className="text-sm text-muted-foreground">Manage reusable contract templates</p>
            </div>
            <Dialog open={showNewTemplateDialog} onOpenChange={setShowNewTemplateDialog}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  New Template
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create New Template</DialogTitle>
                  <DialogDescription>
                    Create a new contract template for reuse
                  </DialogDescription>
                </DialogHeader>
                <form className="space-y-4">
                  <div>
                    <Label>Template Name</Label>
                    <Input placeholder="Enter template name" />
                  </div>
                  <div>
                    <Label>Template Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="service">Service Agreement</SelectItem>
                        <SelectItem value="consulting">Consulting</SelectItem>
                        <SelectItem value="partnership">Partnership</SelectItem>
                        <SelectItem value="nda">NDA</SelectItem>
                        <SelectItem value="licensing">Licensing</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Description</Label>
                    <Textarea placeholder="Enter template description" />
                  </div>
                  <div className="flex justify-end space-x-2">
                    <Button type="button" variant="outline" onClick={() => setShowNewTemplateDialog(false)}>
                      Cancel
                    </Button>
                    <Button type="submit">Create Template</Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {templates.map((template) => (
              <Card key={template.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-base">{template.name}</CardTitle>
                      <Badge variant="outline" className="mt-1">{template.type}</Badge>
                    </div>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">{template.description}</p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                    <span>Used {template.usageCount} times</span>
                    <span>Modified: {template.lastModified}</span>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Eye className="w-4 h-4 mr-1" />
                      Preview
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Edit className="w-4 h-4 mr-1" />
                      Edit
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Contract Value Analysis</CardTitle>
                <CardDescription>Contract values by type and status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <span className="text-sm font-medium">Service Agreements</span>
                    <span className="text-lg font-bold text-blue-600">
                      ${contracts.filter(c => c.contractType === 'Service Agreement').reduce((sum, c) => sum + c.value, 0).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="text-sm font-medium">Consulting</span>
                    <span className="text-lg font-bold text-green-600">
                      ${contracts.filter(c => c.contractType === 'Consulting').reduce((sum, c) => sum + c.value, 0).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                    <span className="text-sm font-medium">Partnerships</span>
                    <span className="text-lg font-bold text-purple-600">
                      ${contracts.filter(c => c.contractType === 'Partnership').reduce((sum, c) => sum + c.value, 0).toLocaleString()}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Contract Lifecycle</CardTitle>
                <CardDescription>Distribution by status and signature progress</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {['Draft', 'Pending Review', 'Active', 'Expired'].map((status) => {
                    const count = contracts.filter(c => c.status === status).length;
                    const percentage = contracts.length > 0 ? (count / contracts.length) * 100 : 0;
                    
                    return (
                      <div key={status} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">{status}</span>
                          <span className="text-sm text-muted-foreground">
                            {count} contracts ({percentage.toFixed(0)}%)
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full" 
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="compliance" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Legal Compliance Status</CardTitle>
                <CardDescription>Ensure all contracts meet legal requirements</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="text-sm">Digital Signatures Valid</span>
                  </div>
                  <Badge className="bg-green-100 text-green-800">100%</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="text-sm">Terms & Conditions Current</span>
                  </div>
                  <Badge className="bg-green-100 text-green-800">98%</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="w-5 h-5 text-yellow-600" />
                    <span className="text-sm">Renewal Notifications</span>
                  </div>
                  <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Contract Audit Trail</CardTitle>
                <CardDescription>Recent contract activities and changes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3 p-3 border rounded-lg">
                    <FileSignature className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Contract Signed</p>
                      <p className="text-xs text-muted-foreground">Tech Solutions Inc - Service Agreement</p>
                      <p className="text-xs text-muted-foreground">2 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 p-3 border rounded-lg">
                    <Edit className="w-5 h-5 text-green-600 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Contract Modified</p>
                      <p className="text-xs text-muted-foreground">Global Marketing Corp - Terms Updated</p>
                      <p className="text-xs text-muted-foreground">1 day ago</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 p-3 border rounded-lg">
                    <Plus className="w-5 h-5 text-purple-600 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">New Contract Created</p>
                      <p className="text-xs text-muted-foreground">Startup Ventures LLC - Partnership Agreement</p>
                      <p className="text-xs text-muted-foreground">3 days ago</p>
                    </div>
                  </div>
                </div>
        </CardContent>
      </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

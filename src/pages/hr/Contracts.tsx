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
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { 
  FileText, 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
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
  MoreHorizontal
} from "lucide-react";
import { useForm } from "react-hook-form";

interface Contract {
  id: string;
  employeeName: string;
  position: string;
  department: string;
  contractType: 'Full-time' | 'Part-time' | 'Contract' | 'Intern';
  startDate: string;
  endDate?: string;
  status: 'Active' | 'Pending' | 'Expired' | 'Terminated';
  signatureStatus: 'Pending' | 'Signed' | 'Expired';
  salary: number;
  template: string;
  renewalDate?: string;
  signedDate?: string;
}

interface ContractTemplate {
  id: string;
  name: string;
  type: string;
  description: string;
  lastModified: string;
}

const mockContracts: Contract[] = [
  {
    id: "CNT-001",
    employeeName: "Sarah Johnson",
    position: "Senior Developer",
    department: "Engineering",
    contractType: "Full-time",
    startDate: "2024-01-15",
    status: "Active",
    signatureStatus: "Signed",
    salary: 85000,
    template: "Full-time Employee Contract",
    renewalDate: "2025-01-15",
    signedDate: "2024-01-10"
  },
  {
    id: "CNT-002",
    employeeName: "Michael Chen",
    position: "Marketing Manager",
    department: "Marketing",
    contractType: "Full-time",
    startDate: "2024-02-01",
    status: "Active",
    signatureStatus: "Signed",
    salary: 75000,
    template: "Management Contract",
    renewalDate: "2025-02-01",
    signedDate: "2024-01-28"
  },
  {
    id: "CNT-003",
    employeeName: "Emily Davis",
    position: "UX Designer",
    department: "Design",
    contractType: "Contract",
    startDate: "2024-03-01",
    endDate: "2024-09-01",
    status: "Active",
    signatureStatus: "Pending",
    salary: 65000,
    template: "Contractor Agreement"
  },
  {
    id: "CNT-004",
    employeeName: "James Wilson",
    position: "Sales Representative",
    department: "Sales",
    contractType: "Full-time",
    startDate: "2023-12-01",
    status: "Expired",
    signatureStatus: "Signed",
    salary: 55000,
    template: "Sales Contract",
    renewalDate: "2024-12-01",
    signedDate: "2023-11-28"
  }
];

const mockTemplates: ContractTemplate[] = [
  {
    id: "TPL-001",
    name: "Full-time Employee Contract",
    type: "Employment",
    description: "Standard full-time employment agreement with benefits",
    lastModified: "2024-01-15"
  },
  {
    id: "TPL-002", 
    name: "Part-time Employee Contract",
    type: "Employment",
    description: "Part-time employment agreement with prorated benefits",
    lastModified: "2024-01-10"
  },
  {
    id: "TPL-003",
    name: "Contractor Agreement",
    type: "Contract",
    description: "Independent contractor agreement for project-based work",
    lastModified: "2024-01-20"
  },
  {
    id: "TPL-004",
    name: "Management Contract",
    type: "Executive",
    description: "Executive level contract with additional responsibilities",
    lastModified: "2024-01-25"
  },
  {
    id: "TPL-005",
    name: "Internship Agreement",
    type: "Intern",
    description: "Internship agreement for temporary educational positions",
    lastModified: "2024-02-01"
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
  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);

  const form = useForm();
  const templateForm = useForm();

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      'Active': { variant: 'default' as const, color: 'bg-green-100 text-green-800' },
      'Pending': { variant: 'secondary' as const, color: 'bg-yellow-100 text-yellow-800' },
      'Expired': { variant: 'destructive' as const, color: 'bg-red-100 text-red-800' },
      'Terminated': { variant: 'outline' as const, color: 'bg-gray-100 text-gray-800' }
    };
    return statusConfig[status as keyof typeof statusConfig] || statusConfig['Active'];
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
    const matchesSearch = contract.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contract.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contract.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || contract.status.toLowerCase() === filterStatus;
    const matchesType = filterType === "all" || contract.contractType.toLowerCase() === filterType;
    return matchesSearch && matchesStatus && matchesType;
  });

  const upcomingRenewals = contracts.filter(contract => {
    if (!contract.renewalDate) return false;
    const renewalDate = new Date(contract.renewalDate);
    const today = new Date();
    const thirtyDaysFromNow = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);
    return renewalDate <= thirtyDaysFromNow && renewalDate >= today;
  });

  const onSubmit = (data: any) => {
    const newContract: Contract = {
      id: `CNT-${String(contracts.length + 1).padStart(3, '0')}`,
      employeeName: data.employeeName,
      position: data.position,
      department: data.department,
      contractType: data.contractType,
      startDate: data.startDate,
      endDate: data.endDate,
      status: 'Pending',
      signatureStatus: 'Pending',
      salary: parseFloat(data.salary),
      template: data.template,
      renewalDate: data.renewalDate
    };
    setContracts([...contracts, newContract]);
    setShowNewContractDialog(false);
    form.reset();
  };

  const onTemplateSubmit = (data: any) => {
    const newTemplate: ContractTemplate = {
      id: `TPL-${String(templates.length + 1).padStart(3, '0')}`,
      name: data.name,
      type: data.type,
      description: data.description,
      lastModified: new Date().toISOString().split('T')[0]
    };
    setTemplates([...templates, newTemplate]);
    setShowNewTemplateDialog(false);
    templateForm.reset();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Employee Contracts</h1>
          <p className="text-muted-foreground">Manage employment contracts and agreements</p>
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
                Create a new employment contract for an employee
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="employeeName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Employee Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter employee name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="position"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Position</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter position" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="department"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Department</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select department" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Engineering">Engineering</SelectItem>
                            <SelectItem value="Marketing">Marketing</SelectItem>
                            <SelectItem value="Sales">Sales</SelectItem>
                            <SelectItem value="Design">Design</SelectItem>
                            <SelectItem value="HR">Human Resources</SelectItem>
                            <SelectItem value="Finance">Finance</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="contractType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Contract Type</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select contract type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Full-time">Full-time</SelectItem>
                            <SelectItem value="Part-time">Part-time</SelectItem>
                            <SelectItem value="Contract">Contract</SelectItem>
                            <SelectItem value="Intern">Intern</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="startDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Start Date</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="endDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>End Date (Optional)</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="salary"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Annual Salary</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="Enter salary" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="renewalDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Renewal Date (Optional)</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="template"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Contract Template</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select template" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {templates.map(template => (
                            <SelectItem key={template.id} value={template.name}>
                              {template.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="outline" onClick={() => setShowNewContractDialog(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">Create Contract</Button>
                </div>
              </form>
            </Form>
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
              <FileText className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Contracts</p>
                <p className="text-2xl font-bold">{contracts.filter(c => c.status === 'Active').length}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pending Signatures</p>
                <p className="text-2xl font-bold">{contracts.filter(c => c.signatureStatus === 'Pending').length}</p>
              </div>
              <FileSignature className="w-8 h-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Upcoming Renewals</p>
                <p className="text-2xl font-bold">{upcomingRenewals.length}</p>
              </div>
              <Calendar className="w-8 h-8 text-orange-600" />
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
                      • {contract.employeeName} ({contract.position}) - Due: {contract.renewalDate}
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
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="expired">Expired</SelectItem>
                    <SelectItem value="terminated">Terminated</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger className="w-48">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="full-time">Full-time</SelectItem>
                    <SelectItem value="part-time">Part-time</SelectItem>
                    <SelectItem value="contract">Contract</SelectItem>
                    <SelectItem value="intern">Intern</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Contracts Table */}
          <Card>
            <CardHeader>
              <CardTitle>Employment Contracts</CardTitle>
              <CardDescription>
                Manage all employee contracts and track their status
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-4 font-medium">Employee</th>
                      <th className="text-left p-4 font-medium">Position</th>
                      <th className="text-left p-4 font-medium">Type</th>
                      <th className="text-left p-4 font-medium">Start Date</th>
                      <th className="text-left p-4 font-medium">Status</th>
                      <th className="text-left p-4 font-medium">Signature</th>
                      <th className="text-left p-4 font-medium">Salary</th>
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
                                <User className="w-4 h-4 text-blue-600" />
                              </div>
                              <div>
                                <p className="font-medium">{contract.employeeName}</p>
                                <p className="text-sm text-muted-foreground">{contract.department}</p>
                              </div>
                            </div>
                          </td>
                          <td className="p-4">
                            <p className="font-medium">{contract.position}</p>
                          </td>
                          <td className="p-4">
                            <Badge variant="outline">{contract.contractType}</Badge>
                          </td>
                          <td className="p-4">
                            <p>{contract.startDate}</p>
                            {contract.endDate && (
                              <p className="text-sm text-muted-foreground">End: {contract.endDate}</p>
                            )}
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
                            <p className="font-medium">${contract.salary.toLocaleString()}</p>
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
                <Form {...templateForm}>
                  <form onSubmit={templateForm.handleSubmit(onTemplateSubmit)} className="space-y-4">
                    <FormField
                      control={templateForm.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Template Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter template name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={templateForm.control}
                      name="type"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Template Type</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Employment">Employment</SelectItem>
                              <SelectItem value="Contract">Contract</SelectItem>
                              <SelectItem value="Executive">Executive</SelectItem>
                              <SelectItem value="Intern">Intern</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={templateForm.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Description</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Enter template description" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="flex justify-end space-x-2">
                      <Button type="button" variant="outline" onClick={() => setShowNewTemplateDialog(false)}>
                        Cancel
                      </Button>
                      <Button type="submit">Create Template</Button>
                    </div>
                  </form>
                </Form>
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
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Modified: {template.lastModified}</span>
                  </div>
                  <div className="flex space-x-2 mt-4">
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

        <TabsContent value="compliance" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Legal Compliance Checklist</CardTitle>
                <CardDescription>Ensure all contracts meet legal requirements</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="text-sm">Employment Law Compliance</span>
                  </div>
                  <Badge className="bg-green-100 text-green-800">100%</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="text-sm">Minimum Wage Compliance</span>
                  </div>
                  <Badge className="bg-green-100 text-green-800">100%</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="w-5 h-5 text-yellow-600" />
                    <span className="text-sm">Contract Expiry Tracking</span>
                  </div>
                  <Badge className="bg-yellow-100 text-yellow-800">95%</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="text-sm">Digital Signature Validity</span>
                  </div>
                  <Badge className="bg-green-100 text-green-800">100%</Badge>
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
                      <p className="text-xs text-muted-foreground">Sarah Johnson - Full-time Contract</p>
                      <p className="text-xs text-muted-foreground">2 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 p-3 border rounded-lg">
                    <Edit className="w-5 h-5 text-green-600 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Contract Modified</p>
                      <p className="text-xs text-muted-foreground">Michael Chen - Salary Updated</p>
                      <p className="text-xs text-muted-foreground">1 day ago</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 p-3 border rounded-lg">
                    <Plus className="w-5 h-5 text-purple-600 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">New Contract Created</p>
                      <p className="text-xs text-muted-foreground">Emily Davis - Contractor Agreement</p>
                      <p className="text-xs text-muted-foreground">3 days ago</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 p-3 border rounded-lg">
                    <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Renewal Required</p>
                      <p className="text-xs text-muted-foreground">James Wilson - Contract Expiring</p>
                      <p className="text-xs text-muted-foreground">5 days ago</p>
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

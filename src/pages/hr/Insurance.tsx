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
  Shield, 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Eye, 
  Download, 
  Users,
  DollarSign,
  FileText,
  User,
  MoreHorizontal,
  Stethoscope,
  Building2
} from "lucide-react";

interface InsurancePlan {
  id: string;
  name: string;
  provider: string;
  type: 'Health' | 'Dental' | 'Vision' | 'Life' | 'Disability';
  coverage: string;
  monthlyPremium: number;
  deductible: number;
  maxCoverage: number;
  status: 'Active' | 'Inactive' | 'Pending';
  enrolledEmployees: number;
  startDate: string;
  endDate?: string;
}

interface Enrollment {
  id: string;
  employeeName: string;
  employeeId: string;
  department: string;
  planName: string;
  planType: string;
  enrollmentDate: string;
  status: 'Active' | 'Pending' | 'Cancelled';
  monthlyPremium: number;
  employeeContribution: number;
  dependents: number;
}

interface Claim {
  id: string;
  employeeName: string;
  planType: string;
  claimDate: string;
  provider: string;
  amount: number;
  status: 'Submitted' | 'Processing' | 'Approved' | 'Denied' | 'Paid';
  description: string;
  approvedAmount?: number;
}

const mockPlans: InsurancePlan[] = [
  {
    id: "PLAN-001",
    name: "Comprehensive Health Plus",
    provider: "Blue Cross Blue Shield",
    type: "Health",
    coverage: "Full medical, emergency, prescriptions",
    monthlyPremium: 650,
    deductible: 1000,
    maxCoverage: 500000,
    status: "Active",
    enrolledEmployees: 24,
    startDate: "2024-01-01",
    endDate: "2024-12-31"
  },
  {
    id: "PLAN-002",
    name: "Basic Health Coverage",
    provider: "Aetna",
    type: "Health",
    coverage: "Basic medical and emergency",
    monthlyPremium: 350,
    deductible: 2500,
    maxCoverage: 250000,
    status: "Active",
    enrolledEmployees: 18,
    startDate: "2024-01-01",
    endDate: "2024-12-31"
  },
  {
    id: "PLAN-003",
    name: "Premium Dental Care",
    provider: "Delta Dental",
    type: "Dental",
    coverage: "Preventive, basic, and major dental",
    monthlyPremium: 85,
    deductible: 50,
    maxCoverage: 2000,
    status: "Active",
    enrolledEmployees: 31,
    startDate: "2024-01-01"
  },
  {
    id: "PLAN-004",
    name: "Vision Essentials",
    provider: "VSP",
    type: "Vision",
    coverage: "Eye exams, glasses, contacts",
    monthlyPremium: 25,
    deductible: 0,
    maxCoverage: 500,
    status: "Active",
    enrolledEmployees: 28,
    startDate: "2024-01-01"
  }
];

const mockEnrollments: Enrollment[] = [
  {
    id: "ENR-001",
    employeeName: "Sarah Johnson",
    employeeId: "EMP-001",
    department: "Engineering",
    planName: "Comprehensive Health Plus",
    planType: "Health",
    enrollmentDate: "2024-01-15",
    status: "Active",
    monthlyPremium: 650,
    employeeContribution: 195,
    dependents: 2
  },
  {
    id: "ENR-002",
    employeeName: "Michael Chen",
    employeeId: "EMP-002",
    department: "Marketing",
    planName: "Basic Health Coverage",
    planType: "Health",
    enrollmentDate: "2024-02-01",
    status: "Active",
    monthlyPremium: 350,
    employeeContribution: 105,
    dependents: 1
  }
];

const mockClaims: Claim[] = [
  {
    id: "CLM-001",
    employeeName: "Sarah Johnson",
    planType: "Health",
    claimDate: "2024-03-15",
    provider: "City General Hospital",
    amount: 2500,
    status: "Approved",
    description: "Emergency room visit",
    approvedAmount: 2100
  },
  {
    id: "CLM-002",
    employeeName: "Michael Chen",
    planType: "Dental",
    claimDate: "2024-03-20",
    provider: "Smile Dental Center",
    amount: 450,
    status: "Processing",
    description: "Root canal treatment"
  }
];

export default function Insurance() {
  const [plans, setPlans] = useState(mockPlans);
  const [enrollments, setEnrollments] = useState(mockEnrollments);
  const [claims, setClaims] = useState(mockClaims);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterPlanType, setFilterPlanType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showNewPlanDialog, setShowNewPlanDialog] = useState(false);
  const [showEnrollmentDialog, setShowEnrollmentDialog] = useState(false);

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      'Active': { color: 'bg-green-100 text-green-800' },
      'Pending': { color: 'bg-yellow-100 text-yellow-800' },
      'Inactive': { color: 'bg-gray-100 text-gray-800' },
      'Cancelled': { color: 'bg-red-100 text-red-800' },
      'Approved': { color: 'bg-green-100 text-green-800' },
      'Processing': { color: 'bg-blue-100 text-blue-800' },
      'Submitted': { color: 'bg-yellow-100 text-yellow-800' },
      'Denied': { color: 'bg-red-100 text-red-800' },
      'Paid': { color: 'bg-green-100 text-green-800' }
    };
    return statusConfig[status as keyof typeof statusConfig] || statusConfig['Active'];
  };

  const getPlanTypeIcon = (type: string) => {
    const iconConfig = {
      'Health': { icon: Stethoscope, color: 'text-blue-600' },
      'Dental': { icon: Shield, color: 'text-green-600' },
      'Vision': { icon: Eye, color: 'text-purple-600' },
      'Life': { icon: Shield, color: 'text-orange-600' },
      'Disability': { icon: Users, color: 'text-red-600' }
    };
    return iconConfig[type as keyof typeof iconConfig] || iconConfig['Health'];
  };

  const filteredPlans = plans.filter(plan => {
    const matchesSearch = plan.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         plan.provider.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterPlanType === "all" || plan.type.toLowerCase() === filterPlanType;
    const matchesStatus = filterStatus === "all" || plan.status.toLowerCase() === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const totalEnrollments = enrollments.length;
  const totalMonthlyCost = enrollments.reduce((sum, e) => sum + e.monthlyPremium, 0);
  const totalEmployeeContribution = enrollments.reduce((sum, e) => sum + e.employeeContribution, 0);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Employee Insurance</h1>
        <p className="text-muted-foreground">Manage health insurance and benefits</p>
      </div>
        <div className="flex space-x-2">
          <Dialog open={showEnrollmentDialog} onOpenChange={setShowEnrollmentDialog}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Users className="w-4 h-4 mr-2" />
                Enroll Employee
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Enroll Employee in Plan</DialogTitle>
                <DialogDescription>
                  Enroll an employee in an insurance plan
                </DialogDescription>
              </DialogHeader>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Employee Name</Label>
                    <Input placeholder="Enter employee name" />
                  </div>
                  <div>
                    <Label>Employee ID</Label>
                    <Input placeholder="Enter employee ID" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Department</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Engineering">Engineering</SelectItem>
                        <SelectItem value="Marketing">Marketing</SelectItem>
                        <SelectItem value="Sales">Sales</SelectItem>
                        <SelectItem value="Design">Design</SelectItem>
                        <SelectItem value="HR">Human Resources</SelectItem>
                        <SelectItem value="Finance">Finance</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Insurance Plan</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select plan" />
                      </SelectTrigger>
                      <SelectContent>
                        {plans.filter(p => p.status === 'Active').map(plan => (
                          <SelectItem key={plan.id} value={plan.name}>
                            {plan.name} - {plan.type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label>Monthly Premium</Label>
                    <Input type="number" placeholder="0.00" />
                  </div>
                  <div>
                    <Label>Employee Contribution</Label>
                    <Input type="number" placeholder="0.00" />
                  </div>
                  <div>
                    <Label>Number of Dependents</Label>
                    <Input type="number" placeholder="0" />
                  </div>
                </div>
                <div>
                  <Label>Enrollment Date</Label>
                  <Input type="date" />
                </div>
                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="outline" onClick={() => setShowEnrollmentDialog(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">Enroll Employee</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
          <Dialog open={showNewPlanDialog} onOpenChange={setShowNewPlanDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                New Plan
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add New Insurance Plan</DialogTitle>
                <DialogDescription>
                  Create a new insurance plan for employees
                </DialogDescription>
              </DialogHeader>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Plan Name</Label>
                    <Input placeholder="Enter plan name" />
                  </div>
                  <div>
                    <Label>Insurance Provider</Label>
                    <Input placeholder="Enter provider name" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Plan Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select plan type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Health">Health Insurance</SelectItem>
                        <SelectItem value="Dental">Dental Insurance</SelectItem>
                        <SelectItem value="Vision">Vision Insurance</SelectItem>
                        <SelectItem value="Life">Life Insurance</SelectItem>
                        <SelectItem value="Disability">Disability Insurance</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Monthly Premium</Label>
                    <Input type="number" placeholder="0.00" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Deductible</Label>
                    <Input type="number" placeholder="0.00" />
                  </div>
                  <div>
                    <Label>Maximum Coverage</Label>
                    <Input type="number" placeholder="0.00" />
                  </div>
                </div>
                <div>
                  <Label>Coverage Description</Label>
                  <Textarea placeholder="Describe what this plan covers" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Start Date</Label>
                    <Input type="date" />
                  </div>
                  <div>
                    <Label>End Date (Optional)</Label>
                    <Input type="date" />
                  </div>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="outline" onClick={() => setShowNewPlanDialog(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">Create Plan</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Plans</p>
                <p className="text-2xl font-bold">{plans.filter(p => p.status === 'Active').length}</p>
              </div>
              <Shield className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Enrollments</p>
                <p className="text-2xl font-bold">{totalEnrollments}</p>
              </div>
              <Users className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Monthly Cost</p>
                <p className="text-2xl font-bold">${totalMonthlyCost.toLocaleString()}</p>
              </div>
              <DollarSign className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pending Claims</p>
                <p className="text-2xl font-bold">{claims.filter(c => c.status === 'Processing' || c.status === 'Submitted').length}</p>
              </div>
              <FileText className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="plans" className="space-y-4">
        <TabsList>
          <TabsTrigger value="plans">Insurance Plans</TabsTrigger>
          <TabsTrigger value="enrollments">Enrollments</TabsTrigger>
          <TabsTrigger value="claims">Claims</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="plans" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search plans..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </div>
                <Select value={filterPlanType} onValueChange={setFilterPlanType}>
                  <SelectTrigger className="w-48">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="health">Health</SelectItem>
                    <SelectItem value="dental">Dental</SelectItem>
                    <SelectItem value="vision">Vision</SelectItem>
                    <SelectItem value="life">Life</SelectItem>
                    <SelectItem value="disability">Disability</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-48">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Plans Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPlans.map((plan) => {
              const typeConfig = getPlanTypeIcon(plan.type);
              const TypeIcon = typeConfig.icon;
              const statusConfig = getStatusBadge(plan.status);
              
              return (
                <Card key={plan.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center`}>
                          <TypeIcon className={`w-5 h-5 ${typeConfig.color}`} />
                        </div>
                        <div>
                          <CardTitle className="text-base">{plan.name}</CardTitle>
                          <p className="text-sm text-muted-foreground">{plan.provider}</p>
                        </div>
                      </div>
                      <Badge className={statusConfig.color}>{plan.status}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Type:</span>
                        <Badge variant="outline">{plan.type}</Badge>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Monthly Premium:</span>
                        <span className="font-medium">${plan.monthlyPremium}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Deductible:</span>
                        <span className="font-medium">${plan.deductible.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Max Coverage:</span>
                        <span className="font-medium">${plan.maxCoverage.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Enrolled:</span>
                        <span className="font-medium">{plan.enrolledEmployees} employees</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">{plan.coverage}</p>
                    </div>
                    <div className="flex space-x-2 mt-4">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <Edit className="w-4 h-4 mr-1" />
                        Edit
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="enrollments" className="space-y-4">
      <Card>
        <CardHeader>
              <CardTitle>Employee Enrollments</CardTitle>
          <CardDescription>
                Track employee insurance plan enrollments and contributions
          </CardDescription>
        </CardHeader>
        <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-4 font-medium">Employee</th>
                      <th className="text-left p-4 font-medium">Plan</th>
                      <th className="text-left p-4 font-medium">Type</th>
                      <th className="text-left p-4 font-medium">Status</th>
                      <th className="text-left p-4 font-medium">Premium</th>
                      <th className="text-left p-4 font-medium">Employee Share</th>
                      <th className="text-left p-4 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {enrollments.map((enrollment) => {
                      const statusConfig = getStatusBadge(enrollment.status);
                      
                      return (
                        <tr key={enrollment.id} className="border-b hover:bg-muted/50">
                          <td className="p-4">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                <User className="w-4 h-4 text-blue-600" />
                              </div>
                              <div>
                                <p className="font-medium">{enrollment.employeeName}</p>
                                <p className="text-sm text-muted-foreground">{enrollment.department}</p>
                              </div>
                            </div>
                          </td>
                          <td className="p-4">
                            <p className="font-medium">{enrollment.planName}</p>
                            <p className="text-sm text-muted-foreground">Enrolled: {enrollment.enrollmentDate}</p>
                          </td>
                          <td className="p-4">
                            <Badge variant="outline">{enrollment.planType}</Badge>
                          </td>
                          <td className="p-4">
                            <Badge className={statusConfig.color}>
                              {enrollment.status}
                            </Badge>
                          </td>
                          <td className="p-4">
                            <p className="font-medium">${enrollment.monthlyPremium}</p>
                          </td>
                          <td className="p-4">
                            <p className="font-medium">${enrollment.employeeContribution}</p>
                            <p className="text-xs text-muted-foreground">
                              {((enrollment.employeeContribution / enrollment.monthlyPremium) * 100).toFixed(0)}%
                            </p>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center space-x-2">
                              <Button variant="ghost" size="sm">
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Edit className="w-4 h-4" />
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

        <TabsContent value="claims" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Insurance Claims</CardTitle>
              <CardDescription>
                Monitor and process insurance claims from employees
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {claims.map((claim) => {
                  const statusConfig = getStatusBadge(claim.status);
                  
                  return (
                    <div key={claim.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <Badge className={statusConfig.color}>{claim.status}</Badge>
                            <span className="text-sm text-muted-foreground">Claim #{claim.id}</span>
                          </div>
                          <div>
                            <p className="font-medium">{claim.employeeName} - {claim.planType}</p>
                            <p className="text-sm text-muted-foreground">{claim.description}</p>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2 text-sm">
                              <div>
                                <span className="text-muted-foreground">Amount:</span>
                                <p className="font-medium">${claim.amount.toLocaleString()}</p>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Provider:</span>
                                <p className="font-medium">{claim.provider}</p>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Date:</span>
                                <p className="font-medium">{claim.claimDate}</p>
                              </div>
                              {claim.approvedAmount && (
                                <div>
                                  <span className="text-muted-foreground">Approved:</span>
                                  <p className="font-medium text-green-600">${claim.approvedAmount.toLocaleString()}</p>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <Eye className="w-4 h-4 mr-1" />
                            View
                          </Button>
                          <Button size="sm" variant="outline">
                            <Download className="w-4 h-4 mr-1" />
                            Download
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Cost Analysis</CardTitle>
                <CardDescription>Monthly insurance costs breakdown</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                    <span className="text-sm font-medium">Total Monthly Premiums</span>
                    <span className="text-lg font-bold text-blue-600">${totalMonthlyCost.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                    <span className="text-sm font-medium">Employee Contributions</span>
                    <span className="text-lg font-bold text-green-600">${totalEmployeeContribution.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                    <span className="text-sm font-medium">Company Contribution</span>
                    <span className="text-lg font-bold text-orange-600">
                      ${(totalMonthlyCost - totalEmployeeContribution).toLocaleString()}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Provider Network</CardTitle>
                <CardDescription>Insurance provider relationships</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Array.from(new Set(plans.map(p => p.provider))).map((provider) => (
                    <div key={provider} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Building2 className="w-5 h-5 text-blue-600" />
                        <span className="font-medium">{provider}</span>
                      </div>
                      <Badge variant="outline">
                        {plans.filter(p => p.provider === provider).length} plans
                      </Badge>
                    </div>
                  ))}
                </div>
        </CardContent>
      </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

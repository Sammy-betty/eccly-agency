import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  DollarSign, 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Eye, 
  Download,
  TrendingUp,
  Users,
  Calculator,
  Calendar,
  User,
  MoreHorizontal,
  PiggyBank,
  Receipt,
  Percent,
  CreditCard
} from "lucide-react";

interface Employee {
  id: string;
  name: string;
  position: string;
  department: string;
  baseSalary: number;
  grade: string;
  bonus: number;
  deductions: number;
  netSalary: number;
  payrollStatus: 'Processed' | 'Pending' | 'On Hold';
  lastProcessed: string;
}

interface SalaryGrade {
  id: string;
  grade: string;
  minSalary: number;
  maxSalary: number;
  description: string;
  positions: string[];
}

interface Payslip {
  id: string;
  employeeName: string;
  employeeId: string;
  period: string;
  baseSalary: number;
  overtime: number;
  bonus: number;
  grossPay: number;
  taxDeduction: number;
  insuranceDeduction: number;
  otherDeductions: number;
  netPay: number;
  status: 'Generated' | 'Sent' | 'Acknowledged';
}

const mockEmployees: Employee[] = [
  {
    id: "EMP-001",
    name: "Sarah Johnson",
    position: "Senior Developer",
    department: "Engineering",
    baseSalary: 85000,
    grade: "L5",
    bonus: 8500,
    deductions: 12750,
    netSalary: 80750,
    payrollStatus: "Processed",
    lastProcessed: "2024-03-15"
  },
  {
    id: "EMP-002",
    name: "Michael Chen",
    position: "Marketing Manager",
    department: "Marketing",
    baseSalary: 75000,
    grade: "M4",
    bonus: 5000,
    deductions: 11250,
    netSalary: 68750,
    payrollStatus: "Processed",
    lastProcessed: "2024-03-15"
  },
  {
    id: "EMP-003",
    name: "Emily Davis",
    position: "UX Designer",
    department: "Design",
    baseSalary: 65000,
    grade: "D3",
    bonus: 3250,
    deductions: 9750,
    netSalary: 58500,
    payrollStatus: "Pending",
    lastProcessed: "2024-02-15"
  },
  {
    id: "EMP-004",
    name: "James Wilson",
    position: "Sales Representative",
    department: "Sales",
    baseSalary: 55000,
    grade: "S2",
    bonus: 11000,
    deductions: 8250,
    netSalary: 57750,
    payrollStatus: "On Hold",
    lastProcessed: "2024-03-01"
  }
];

const mockGrades: SalaryGrade[] = [
  {
    id: "L5",
    grade: "L5 - Senior Engineer",
    minSalary: 80000,
    maxSalary: 120000,
    description: "Senior level engineers with 5+ years experience",
    positions: ["Senior Developer", "Senior Engineer", "Tech Lead"]
  },
  {
    id: "M4",
    grade: "M4 - Manager",
    minSalary: 70000,
    maxSalary: 100000,
    description: "Mid-level management positions",
    positions: ["Marketing Manager", "Operations Manager", "Project Manager"]
  },
  {
    id: "D3",
    grade: "D3 - Senior Designer",
    minSalary: 60000,
    maxSalary: 85000,
    description: "Senior design roles with specialized skills",
    positions: ["UX Designer", "UI Designer", "Design Lead"]
  },
  {
    id: "S2",
    grade: "S2 - Sales Associate",
    minSalary: 45000,
    maxSalary: 70000,
    description: "Sales roles with commission structure",
    positions: ["Sales Representative", "Account Executive", "Sales Associate"]
  }
];

const mockPayslips: Payslip[] = [
  {
    id: "PAY-001",
    employeeName: "Sarah Johnson",
    employeeId: "EMP-001",
    period: "March 2024",
    baseSalary: 7083,
    overtime: 450,
    bonus: 708,
    grossPay: 8241,
    taxDeduction: 1648,
    insuranceDeduction: 195,
    otherDeductions: 150,
    netPay: 6248,
    status: "Sent"
  },
  {
    id: "PAY-002",
    employeeName: "Michael Chen",
    employeeId: "EMP-002",
    period: "March 2024",
    baseSalary: 6250,
    overtime: 200,
    bonus: 417,
    grossPay: 6867,
    taxDeduction: 1373,
    insuranceDeduction: 105,
    otherDeductions: 100,
    netPay: 5289,
    status: "Generated"
  }
];

export default function Salary() {
  const [employees, setEmployees] = useState(mockEmployees);
  const [grades, setGrades] = useState(mockGrades);
  const [payslips, setPayslips] = useState(mockPayslips);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterDepartment, setFilterDepartment] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showSalaryDialog, setShowSalaryDialog] = useState(false);
  const [showGradeDialog, setShowGradeDialog] = useState(false);

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      'Processed': { color: 'bg-green-100 text-green-800' },
      'Pending': { color: 'bg-yellow-100 text-yellow-800' },
      'On Hold': { color: 'bg-red-100 text-red-800' },
      'Generated': { color: 'bg-blue-100 text-blue-800' },
      'Sent': { color: 'bg-green-100 text-green-800' },
      'Acknowledged': { color: 'bg-gray-100 text-gray-800' }
    };
    return statusConfig[status as keyof typeof statusConfig] || statusConfig['Pending'];
  };

  const filteredEmployees = employees.filter(employee => {
    const matchesSearch = employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.position.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = filterDepartment === "all" || employee.department.toLowerCase() === filterDepartment;
    const matchesStatus = filterStatus === "all" || employee.payrollStatus.toLowerCase() === filterStatus;
    return matchesSearch && matchesDepartment && matchesStatus;
  });

  const totalPayroll = employees.reduce((sum, emp) => sum + emp.netSalary, 0);
  const avgSalary = employees.length > 0 ? totalPayroll / employees.length : 0;
  const pendingPayroll = employees.filter(emp => emp.payrollStatus === 'Pending').length;
  const totalBonuses = employees.reduce((sum, emp) => sum + emp.bonus, 0);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Salary Management</h1>
        <p className="text-muted-foreground">Manage employee compensation and payroll</p>
      </div>
        <div className="flex space-x-2">
          <Dialog open={showGradeDialog} onOpenChange={setShowGradeDialog}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Calculator className="w-4 h-4 mr-2" />
                Salary Grades
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl">
              <DialogHeader>
                <DialogTitle>Salary Grade Structure</DialogTitle>
                <DialogDescription>
                  Manage salary grades and compensation bands
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                {grades.map((grade) => (
                  <div key={grade.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium">{grade.grade}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{grade.description}</p>
                        <p className="text-sm mt-2">
                          <span className="font-medium">Range:</span> ${grade.minSalary.toLocaleString()} - ${grade.maxSalary.toLocaleString()}
                        </p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {grade.positions.map((position) => (
                            <Badge key={position} variant="outline" className="text-xs">
                              {position}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </DialogContent>
          </Dialog>
          <Dialog open={showSalaryDialog} onOpenChange={setShowSalaryDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Process Payroll
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Process Monthly Payroll</DialogTitle>
                <DialogDescription>
                  Run payroll calculations for the current period
                </DialogDescription>
              </DialogHeader>
              <form className="space-y-4">
                <div>
                  <Label>Pay Period</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select pay period" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="march2024">March 2024</SelectItem>
                      <SelectItem value="april2024">April 2024</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Department</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Departments</SelectItem>
                      <SelectItem value="engineering">Engineering</SelectItem>
                      <SelectItem value="marketing">Marketing</SelectItem>
                      <SelectItem value="sales">Sales</SelectItem>
                      <SelectItem value="design">Design</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="outline" onClick={() => setShowSalaryDialog(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">Process Payroll</Button>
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
                <p className="text-sm font-medium text-muted-foreground">Total Payroll</p>
                <p className="text-2xl font-bold">${totalPayroll.toLocaleString()}</p>
              </div>
              <DollarSign className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Average Salary</p>
                <p className="text-2xl font-bold">${Math.round(avgSalary).toLocaleString()}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pending Payroll</p>
                <p className="text-2xl font-bold">{pendingPayroll}</p>
              </div>
              <Users className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Bonuses</p>
                <p className="text-2xl font-bold">${totalBonuses.toLocaleString()}</p>
              </div>
              <PiggyBank className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="employees" className="space-y-4">
        <TabsList>
          <TabsTrigger value="employees">Employee Salaries</TabsTrigger>
          <TabsTrigger value="payslips">Payslips</TabsTrigger>
          <TabsTrigger value="bonuses">Bonuses & Incentives</TabsTrigger>
          <TabsTrigger value="taxes">Tax & Deductions</TabsTrigger>
        </TabsList>

        <TabsContent value="employees" className="space-y-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search employees..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </div>
                <Select value={filterDepartment} onValueChange={setFilterDepartment}>
                  <SelectTrigger className="w-48">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    <SelectItem value="engineering">Engineering</SelectItem>
                    <SelectItem value="marketing">Marketing</SelectItem>
                    <SelectItem value="sales">Sales</SelectItem>
                    <SelectItem value="design">Design</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

      <Card>
        <CardHeader>
              <CardTitle>Employee Compensation</CardTitle>
              <CardDescription>
                Manage employee salaries, bonuses, and payroll processing
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-4 font-medium">Employee</th>
                      <th className="text-left p-4 font-medium">Grade</th>
                      <th className="text-left p-4 font-medium">Base Salary</th>
                      <th className="text-left p-4 font-medium">Bonus</th>
                      <th className="text-left p-4 font-medium">Net Salary</th>
                      <th className="text-left p-4 font-medium">Status</th>
                      <th className="text-left p-4 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredEmployees.map((employee) => {
                      const statusConfig = getStatusBadge(employee.payrollStatus);
                      
                      return (
                        <tr key={employee.id} className="border-b hover:bg-muted/50">
                          <td className="p-4">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                <User className="w-4 h-4 text-blue-600" />
                              </div>
                              <div>
                                <p className="font-medium">{employee.name}</p>
                                <p className="text-sm text-muted-foreground">{employee.position}</p>
                              </div>
                            </div>
                          </td>
                          <td className="p-4">
                            <Badge variant="outline">{employee.grade}</Badge>
                          </td>
                          <td className="p-4">
                            <p className="font-medium">${employee.baseSalary.toLocaleString()}</p>
                            <p className="text-xs text-muted-foreground">Annual</p>
                          </td>
                          <td className="p-4">
                            <p className="font-medium text-green-600">${employee.bonus.toLocaleString()}</p>
                          </td>
                          <td className="p-4">
                            <p className="font-medium">${employee.netSalary.toLocaleString()}</p>
                          </td>
                          <td className="p-4">
                            <Badge className={statusConfig.color}>
                              {employee.payrollStatus}
                            </Badge>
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

        <TabsContent value="payslips" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Generated Payslips</CardTitle>
          <CardDescription>
                View and manage employee payslips and payment records
          </CardDescription>
        </CardHeader>
        <CardContent>
              <div className="space-y-4">
                {payslips.map((payslip) => {
                  const statusConfig = getStatusBadge(payslip.status);
                  
                  return (
                    <div key={payslip.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <Badge className={statusConfig.color}>{payslip.status}</Badge>
                            <span className="text-sm text-muted-foreground">Payslip #{payslip.id}</span>
                          </div>
                          <div>
                            <p className="font-medium">{payslip.employeeName} - {payslip.period}</p>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2 text-sm">
                              <div>
                                <span className="text-muted-foreground">Gross Pay:</span>
                                <p className="font-medium">${payslip.grossPay.toLocaleString()}</p>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Tax:</span>
                                <p className="font-medium text-red-600">${payslip.taxDeduction}</p>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Insurance:</span>
                                <p className="font-medium text-red-600">${payslip.insuranceDeduction}</p>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Net Pay:</span>
                                <p className="font-medium text-green-600">${payslip.netPay.toLocaleString()}</p>
                              </div>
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

        <TabsContent value="bonuses" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Bonus Distribution</CardTitle>
              <CardDescription>Current period bonus allocations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {employees.map((employee) => (
                  <div key={employee.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{employee.name}</p>
                      <p className="text-sm text-muted-foreground">{employee.department}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-green-600">${employee.bonus.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">
                        {((employee.bonus / employee.baseSalary) * 100).toFixed(1)}% of salary
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="taxes" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Tax Summary</CardTitle>
                <CardDescription>Tax calculations and withholdings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Percent className="w-5 h-5 text-gray-600" />
                      <span className="text-sm font-medium">Federal Tax</span>
                    </div>
                    <span className="text-lg font-bold">22%</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Percent className="w-5 h-5 text-gray-600" />
                      <span className="text-sm font-medium">State Tax</span>
                    </div>
                    <span className="text-lg font-bold">7%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Deduction Categories</CardTitle>
                <CardDescription>Pre-tax and post-tax deductions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Pre-tax Deductions</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Health Insurance</span>
                        <span className="font-medium">$195/month</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>401(k) Contribution</span>
                        <span className="font-medium">6% of salary</span>
                      </div>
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

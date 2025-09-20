import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { 
  Settings, 
  Plus, 
  Edit, 
  Trash2, 
  Save,
  Users,
  Calendar,
  Shield,
  Bell,
  Building,
  FileText,
  Clock,
  Award,
  Target,
  AlertTriangle,
  CheckCircle
} from "lucide-react";

interface Policy {
  id: string;
  title: string;
  category: string;
  description: string;
  lastUpdated: string;
  status: 'Active' | 'Draft' | 'Archived';
}

interface LeavePolicy {
  id: string;
  name: string;
  type: 'Vacation' | 'Sick' | 'Personal' | 'Maternity' | 'Paternity';
  daysPerYear: number;
  carryOver: boolean;
  maxCarryOver: number;
  accrualRate: string;
  eligibility: string;
}

interface Department {
  id: string;
  name: string;
  manager: string;
  employeeCount: number;
  description: string;
}

const mockPolicies: Policy[] = [
  {
    id: "POL-001",
    title: "Code of Conduct",
    category: "General",
    description: "General workplace behavior and ethics guidelines",
    lastUpdated: "2024-01-15",
    status: "Active"
  },
  {
    id: "POL-002",
    title: "Remote Work Policy",
    category: "Work Arrangements",
    description: "Guidelines for remote and hybrid work arrangements",
    lastUpdated: "2024-02-01",
    status: "Active"
  },
  {
    id: "POL-003",
    title: "Anti-Harassment Policy",
    category: "Workplace Safety",
    description: "Zero tolerance policy for harassment and discrimination",
    lastUpdated: "2024-01-10",
    status: "Active"
  },
  {
    id: "POL-004",
    title: "Data Privacy Guidelines",
    category: "Security",
    description: "Employee guidelines for handling sensitive data",
    lastUpdated: "2024-03-01",
    status: "Draft"
  }
];

const mockLeavePolicies: LeavePolicy[] = [
  {
    id: "LV-001",
    name: "Annual Vacation",
    type: "Vacation",
    daysPerYear: 20,
    carryOver: true,
    maxCarryOver: 5,
    accrualRate: "1.67 days per month",
    eligibility: "All full-time employees after 3 months"
  },
  {
    id: "LV-002",
    name: "Sick Leave",
    type: "Sick",
    daysPerYear: 10,
    carryOver: false,
    maxCarryOver: 0,
    accrualRate: "0.83 days per month",
    eligibility: "All employees immediately upon hire"
  },
  {
    id: "LV-003",
    name: "Maternity Leave",
    type: "Maternity",
    daysPerYear: 90,
    carryOver: false,
    maxCarryOver: 0,
    accrualRate: "Lump sum upon eligibility",
    eligibility: "Full-time employees after 12 months"
  }
];

const mockDepartments: Department[] = [
  {
    id: "DEPT-001",
    name: "Engineering",
    manager: "Sarah Johnson",
    employeeCount: 15,
    description: "Software development and technical operations"
  },
  {
    id: "DEPT-002",
    name: "Marketing",
    manager: "Michael Chen",
    employeeCount: 8,
    description: "Brand marketing and digital campaigns"
  },
  {
    id: "DEPT-003",
    name: "Sales",
    manager: "Emily Davis",
    employeeCount: 12,
    description: "Customer acquisition and account management"
  },
  {
    id: "DEPT-004",
    name: "Human Resources",
    manager: "James Wilson",
    employeeCount: 4,
    description: "Employee relations and organizational development"
  }
];

export default function HRSettings() {
  const [policies, setPolicies] = useState(mockPolicies);
  const [leavePolicies, setLeavePolicies] = useState(mockLeavePolicies);
  const [departments, setDepartments] = useState(mockDepartments);
  const [settings, setSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    weeklyReports: true,
    performanceReminders: true,
    birthdayNotifications: true,
    workAnniversaries: true,
    documentApprovals: true,
    leaveRequests: true
  });

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      'Active': { color: 'bg-green-100 text-green-800' },
      'Draft': { color: 'bg-yellow-100 text-yellow-800' },
      'Archived': { color: 'bg-gray-100 text-gray-800' }
    };
    return statusConfig[status as keyof typeof statusConfig] || statusConfig['Active'];
  };

  const getLeaveTypeIcon = (type: string) => {
    const iconConfig = {
      'Vacation': { icon: Calendar, color: 'text-blue-600' },
      'Sick': { icon: Shield, color: 'text-red-600' },
      'Personal': { icon: Users, color: 'text-purple-600' },
      'Maternity': { icon: Users, color: 'text-pink-600' },
      'Paternity': { icon: Users, color: 'text-green-600' }
    };
    return iconConfig[type as keyof typeof iconConfig] || iconConfig['Vacation'];
  };

  const handleSettingsChange = (key: string, value: boolean) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">HR Settings</h1>
        <p className="text-muted-foreground">Configure HR policies and system settings</p>
        </div>
        <Button>
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
      </div>

      <Tabs defaultValue="policies" className="space-y-4">
        <TabsList>
          <TabsTrigger value="policies">Policies</TabsTrigger>
          <TabsTrigger value="leave">Leave Policies</TabsTrigger>
          <TabsTrigger value="performance">Performance Reviews</TabsTrigger>
          <TabsTrigger value="organization">Organization</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>

        <TabsContent value="policies" className="space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-medium">HR Policies & Procedures</h3>
              <p className="text-sm text-muted-foreground">Manage company policies and employee guidelines</p>
            </div>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              New Policy
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {policies.map((policy) => {
              const statusConfig = getStatusBadge(policy.status);
              
              return (
                <Card key={policy.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-base">{policy.title}</CardTitle>
                        <Badge variant="outline" className="mt-1">{policy.category}</Badge>
                      </div>
                      <Badge className={statusConfig.color}>{policy.status}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">{policy.description}</p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Updated: {policy.lastUpdated}</span>
                    </div>
                    <div className="flex space-x-2 mt-4">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Edit className="w-4 h-4 mr-1" />
                        Edit
                      </Button>
                      <Button variant="outline" size="sm">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="leave" className="space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-medium">Leave & Vacation Policies</h3>
              <p className="text-sm text-muted-foreground">Configure leave types, allowances, and accrual rules</p>
            </div>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              New Leave Policy
            </Button>
          </div>

          <div className="space-y-4">
            {leavePolicies.map((leave) => {
              const typeConfig = getLeaveTypeIcon(leave.type);
              const TypeIcon = typeConfig.icon;
              
              return (
                <Card key={leave.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center`}>
                          <TypeIcon className={`w-6 h-6 ${typeConfig.color}`} />
                        </div>
                        <div>
                          <h4 className="font-medium">{leave.name}</h4>
                          <Badge variant="outline">{leave.type}</Badge>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
      </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Days per Year</p>
                        <p className="font-medium">{leave.daysPerYear}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Accrual Rate</p>
                        <p className="font-medium">{leave.accrualRate}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Carry Over</p>
                        <p className="font-medium">
                          {leave.carryOver ? `Yes (${leave.maxCarryOver} max)` : 'No'}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Eligibility</p>
                        <p className="font-medium text-xs">{leave.eligibility}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Review Cycle Settings
                </CardTitle>
                <CardDescription>Configure performance review frequency and timing</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Review Frequency</Label>
                  <Select defaultValue="annual">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                      <SelectItem value="biannual">Bi-annual</SelectItem>
                      <SelectItem value="annual">Annual</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Review Period Start</Label>
                  <Select defaultValue="january">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="january">January</SelectItem>
                      <SelectItem value="april">April</SelectItem>
                      <SelectItem value="july">July</SelectItem>
                      <SelectItem value="october">October</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch defaultChecked />
                  <Label>Auto-generate review reminders</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch defaultChecked />
                  <Label>Require manager approval</Label>
                </div>
              </CardContent>
            </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  Rating Scale
          </CardTitle>
                <CardDescription>Define performance rating criteria</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                    <span className="font-medium">Exceeds Expectations</span>
                    <Badge className="bg-green-100 text-green-800">5</Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                    <span className="font-medium">Meets Expectations</span>
                    <Badge className="bg-blue-100 text-blue-800">4</Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                    <span className="font-medium">Partially Meets</span>
                    <Badge className="bg-yellow-100 text-yellow-800">3</Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                    <span className="font-medium">Below Expectations</span>
                    <Badge className="bg-orange-100 text-orange-800">2</Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                    <span className="font-medium">Unsatisfactory</span>
                    <Badge className="bg-red-100 text-red-800">1</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="organization" className="space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-medium">Organizational Structure</h3>
              <p className="text-sm text-muted-foreground">Manage departments and reporting structure</p>
            </div>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              New Department
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {departments.map((dept) => (
              <Card key={dept.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Building className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <CardTitle className="text-base">{dept.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">Manager: {dept.manager}</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      <Edit className="w-4 h-4" />
                    </Button>
                  </div>
        </CardHeader>
        <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">{dept.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">{dept.employeeCount} employees</span>
                    </div>
                    <Badge variant="outline">{dept.id}</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5" />
                  Notification Preferences
                </CardTitle>
                <CardDescription>Configure system notifications and alerts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Email Notifications</Label>
                      <p className="text-sm text-muted-foreground">Receive notifications via email</p>
                    </div>
                    <Switch 
                      checked={settings.emailNotifications}
                      onCheckedChange={(value) => handleSettingsChange('emailNotifications', value)}
                    />
                  </div>
                  
                  <Separator />
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>SMS Notifications</Label>
                      <p className="text-sm text-muted-foreground">Receive urgent alerts via SMS</p>
                    </div>
                    <Switch 
                      checked={settings.smsNotifications}
                      onCheckedChange={(value) => handleSettingsChange('smsNotifications', value)}
                    />
                  </div>
                  
                  <Separator />
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Weekly Reports</Label>
                      <p className="text-sm text-muted-foreground">Receive weekly HR summary reports</p>
                    </div>
                    <Switch 
                      checked={settings.weeklyReports}
                      onCheckedChange={(value) => handleSettingsChange('weeklyReports', value)}
                    />
                  </div>
                  
                  <Separator />
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Performance Reminders</Label>
                      <p className="text-sm text-muted-foreground">Reminders for upcoming reviews</p>
                    </div>
                    <Switch 
                      checked={settings.performanceReminders}
                      onCheckedChange={(value) => handleSettingsChange('performanceReminders', value)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Event Notifications
                </CardTitle>
                <CardDescription>Configure alerts for employee events and milestones</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Birthday Notifications</Label>
                      <p className="text-sm text-muted-foreground">Celebrate employee birthdays</p>
                    </div>
                    <Switch 
                      checked={settings.birthdayNotifications}
                      onCheckedChange={(value) => handleSettingsChange('birthdayNotifications', value)}
                    />
                  </div>
                  
                  <Separator />
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Work Anniversaries</Label>
                      <p className="text-sm text-muted-foreground">Recognize work milestones</p>
                    </div>
                    <Switch 
                      checked={settings.workAnniversaries}
                      onCheckedChange={(value) => handleSettingsChange('workAnniversaries', value)}
                    />
                  </div>
                  
                  <Separator />
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Document Approvals</Label>
                      <p className="text-sm text-muted-foreground">Notify for pending approvals</p>
                    </div>
                    <Switch 
                      checked={settings.documentApprovals}
                      onCheckedChange={(value) => handleSettingsChange('documentApprovals', value)}
                    />
                  </div>
                  
                  <Separator />
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Leave Requests</Label>
                      <p className="text-sm text-muted-foreground">Alerts for leave applications</p>
                    </div>
                    <Switch 
                      checked={settings.leaveRequests}
                      onCheckedChange={(value) => handleSettingsChange('leaveRequests', value)}
                    />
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
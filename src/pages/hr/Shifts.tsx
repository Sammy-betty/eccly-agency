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
  Clock3, 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Eye, 
  Calendar,
  Users,
  AlertTriangle,
  CheckCircle,
  Clock,
  User,
  MoreHorizontal,
  RefreshCw,
  Timer,
  Coffee,
  Moon,
  Sun
} from "lucide-react";

interface Shift {
  id: string;
  employeeName: string;
  employeeId: string;
  department: string;
  date: string;
  startTime: string;
  endTime: string;
  shiftType: 'Morning' | 'Afternoon' | 'Evening' | 'Night' | 'Custom';
  status: 'Scheduled' | 'Active' | 'Completed' | 'Cancelled';
  hoursWorked: number;
  overtimeHours: number;
  breakTime: number;
  location: string;
}

interface ShiftTemplate {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
  shiftType: string;
  department: string;
  requiredStaff: number;
  description: string;
}

interface SwapRequest {
  id: string;
  requesterName: string;
  requesterId: string;
  targetName: string;
  targetId: string;
  originalShift: string;
  requestedShift: string;
  reason: string;
  status: 'Pending' | 'Approved' | 'Denied';
  requestDate: string;
}

const mockShifts: Shift[] = [
  {
    id: "SHF-001",
    employeeName: "Sarah Johnson",
    employeeId: "EMP-001",
    department: "Engineering",
    date: "2024-03-25",
    startTime: "09:00",
    endTime: "17:00",
    shiftType: "Morning",
    status: "Scheduled",
    hoursWorked: 8,
    overtimeHours: 0,
    breakTime: 60,
    location: "Office A"
  },
  {
    id: "SHF-002",
    employeeName: "Michael Chen",
    employeeId: "EMP-002",
    department: "Customer Service",
    date: "2024-03-25",
    startTime: "14:00",
    endTime: "22:00",
    shiftType: "Afternoon",
    status: "Active",
    hoursWorked: 6,
    overtimeHours: 1,
    breakTime: 45,
    location: "Office B"
  },
  {
    id: "SHF-003",
    employeeName: "Emily Davis",
    employeeId: "EMP-003",
    department: "Security",
    date: "2024-03-24",
    startTime: "22:00",
    endTime: "06:00",
    shiftType: "Night",
    status: "Completed",
    hoursWorked: 8,
    overtimeHours: 0,
    breakTime: 60,
    location: "Main Building"
  },
  {
    id: "SHF-004",
    employeeName: "James Wilson",
    employeeId: "EMP-004",
    department: "Maintenance",
    date: "2024-03-25",
    startTime: "06:00",
    endTime: "14:00",
    shiftType: "Morning",
    status: "Scheduled",
    hoursWorked: 8,
    overtimeHours: 0,
    breakTime: 60,
    location: "Warehouse"
  }
];

const mockTemplates: ShiftTemplate[] = [
  {
    id: "TPL-001",
    name: "Standard Day Shift",
    startTime: "09:00",
    endTime: "17:00",
    shiftType: "Morning",
    department: "General",
    requiredStaff: 5,
    description: "Standard 8-hour day shift with 1-hour lunch break"
  },
  {
    id: "TPL-002",
    name: "Evening Support",
    startTime: "14:00",
    endTime: "22:00",
    shiftType: "Afternoon",
    department: "Customer Service",
    requiredStaff: 3,
    description: "Evening customer support coverage"
  },
  {
    id: "TPL-003",
    name: "Night Security",
    startTime: "22:00",
    endTime: "06:00",
    shiftType: "Night",
    department: "Security",
    requiredStaff: 2,
    description: "Overnight security patrol and monitoring"
  }
];

const mockSwapRequests: SwapRequest[] = [
  {
    id: "SWP-001",
    requesterName: "Sarah Johnson",
    requesterId: "EMP-001",
    targetName: "Michael Chen",
    targetId: "EMP-002",
    originalShift: "March 26, 9:00 AM - 5:00 PM",
    requestedShift: "March 26, 2:00 PM - 10:00 PM",
    reason: "Personal appointment",
    status: "Pending",
    requestDate: "2024-03-24"
  },
  {
    id: "SWP-002",
    requesterName: "James Wilson",
    requesterId: "EMP-004",
    targetName: "Emily Davis",
    targetId: "EMP-003",
    originalShift: "March 27, 6:00 AM - 2:00 PM",
    requestedShift: "March 27, 10:00 PM - 6:00 AM",
    reason: "Family event",
    status: "Approved",
    requestDate: "2024-03-23"
  }
];

export default function Shifts() {
  const [shifts, setShifts] = useState(mockShifts);
  const [templates, setTemplates] = useState(mockTemplates);
  const [swapRequests, setSwapRequests] = useState(mockSwapRequests);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterDate, setFilterDate] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showNewShiftDialog, setShowNewShiftDialog] = useState(false);
  const [showTemplateDialog, setShowTemplateDialog] = useState(false);

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      'Scheduled': { color: 'bg-blue-100 text-blue-800' },
      'Active': { color: 'bg-green-100 text-green-800' },
      'Completed': { color: 'bg-gray-100 text-gray-800' },
      'Cancelled': { color: 'bg-red-100 text-red-800' },
      'Pending': { color: 'bg-yellow-100 text-yellow-800' },
      'Approved': { color: 'bg-green-100 text-green-800' },
      'Denied': { color: 'bg-red-100 text-red-800' }
    };
    return statusConfig[status as keyof typeof statusConfig] || statusConfig['Scheduled'];
  };

  const getShiftTypeIcon = (type: string) => {
    const iconConfig = {
      'Morning': { icon: Sun, color: 'text-yellow-600' },
      'Afternoon': { icon: Clock, color: 'text-orange-600' },
      'Evening': { icon: Clock3, color: 'text-blue-600' },
      'Night': { icon: Moon, color: 'text-purple-600' },
      'Custom': { icon: Timer, color: 'text-gray-600' }
    };
    return iconConfig[type as keyof typeof iconConfig] || iconConfig['Morning'];
  };

  const filteredShifts = shifts.filter(shift => {
    const matchesSearch = shift.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         shift.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDate = !filterDate || shift.date === filterDate;
    const matchesStatus = filterStatus === "all" || shift.status.toLowerCase() === filterStatus;
    return matchesSearch && matchesDate && matchesStatus;
  });

  const todayShifts = shifts.filter(shift => shift.date === new Date().toISOString().split('T')[0]);
  const activeShifts = shifts.filter(shift => shift.status === 'Active');
  const totalHoursToday = todayShifts.reduce((sum, shift) => sum + shift.hoursWorked, 0);
  const totalOvertimeThisWeek = shifts.reduce((sum, shift) => sum + shift.overtimeHours, 0);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Shift Management</h1>
        <p className="text-muted-foreground">Schedule and manage employee work shifts</p>
      </div>
        <div className="flex space-x-2">
          <Dialog open={showTemplateDialog} onOpenChange={setShowTemplateDialog}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <RefreshCw className="w-4 h-4 mr-2" />
                Templates
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Shift Templates</DialogTitle>
                <DialogDescription>
                  Manage reusable shift templates for quick scheduling
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                {templates.map((template) => (
                  <div key={template.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{template.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {template.startTime} - {template.endTime} • {template.department}
                      </p>
                    </div>
                    <Button variant="outline" size="sm">Use Template</Button>
                  </div>
                ))}
              </div>
            </DialogContent>
          </Dialog>
          <Dialog open={showNewShiftDialog} onOpenChange={setShowNewShiftDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Schedule Shift
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Schedule New Shift</DialogTitle>
                <DialogDescription>
                  Create a new shift assignment for an employee
                </DialogDescription>
              </DialogHeader>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Employee</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select employee" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="emp1">Sarah Johnson</SelectItem>
                        <SelectItem value="emp2">Michael Chen</SelectItem>
                        <SelectItem value="emp3">Emily Davis</SelectItem>
                        <SelectItem value="emp4">James Wilson</SelectItem>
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
                        <SelectItem value="eng">Engineering</SelectItem>
                        <SelectItem value="cs">Customer Service</SelectItem>
                        <SelectItem value="sec">Security</SelectItem>
                        <SelectItem value="maint">Maintenance</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label>Date</Label>
                    <Input type="date" />
                  </div>
                  <div>
                    <Label>Start Time</Label>
                    <Input type="time" />
                  </div>
                  <div>
                    <Label>End Time</Label>
                    <Input type="time" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Shift Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select shift type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="morning">Morning</SelectItem>
                        <SelectItem value="afternoon">Afternoon</SelectItem>
                        <SelectItem value="evening">Evening</SelectItem>
                        <SelectItem value="night">Night</SelectItem>
                        <SelectItem value="custom">Custom</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Location</Label>
                    <Input placeholder="Enter work location" />
                  </div>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="outline" onClick={() => setShowNewShiftDialog(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">Schedule Shift</Button>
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
                <p className="text-sm font-medium text-muted-foreground">Today's Shifts</p>
                <p className="text-2xl font-bold">{todayShifts.length}</p>
              </div>
              <Calendar className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Now</p>
                <p className="text-2xl font-bold">{activeShifts.length}</p>
              </div>
              <Users className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Hours Today</p>
                <p className="text-2xl font-bold">{totalHoursToday}</p>
              </div>
              <Clock className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Overtime This Week</p>
                <p className="text-2xl font-bold">{totalOvertimeThisWeek}h</p>
              </div>
              <Timer className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="schedule" className="space-y-4">
        <TabsList>
          <TabsTrigger value="schedule">Schedule</TabsTrigger>
          <TabsTrigger value="requests">Swap Requests</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
        </TabsList>

        <TabsContent value="schedule" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search shifts..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </div>
                <Input
                  type="date"
                  value={filterDate}
                  onChange={(e) => setFilterDate(e.target.value)}
                  className="w-48"
                />
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-48">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="scheduled">Scheduled</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Shifts Table */}
          <Card>
            <CardHeader>
              <CardTitle>Shift Schedule</CardTitle>
              <CardDescription>
                Manage employee shift assignments and track hours
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-4 font-medium">Employee</th>
                      <th className="text-left p-4 font-medium">Date & Time</th>
                      <th className="text-left p-4 font-medium">Shift Type</th>
                      <th className="text-left p-4 font-medium">Hours</th>
                      <th className="text-left p-4 font-medium">Status</th>
                      <th className="text-left p-4 font-medium">Location</th>
                      <th className="text-left p-4 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredShifts.map((shift) => {
                      const statusConfig = getStatusBadge(shift.status);
                      const typeConfig = getShiftTypeIcon(shift.shiftType);
                      const TypeIcon = typeConfig.icon;
                      
                      return (
                        <tr key={shift.id} className="border-b hover:bg-muted/50">
                          <td className="p-4">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                <User className="w-4 h-4 text-blue-600" />
                              </div>
                              <div>
                                <p className="font-medium">{shift.employeeName}</p>
                                <p className="text-sm text-muted-foreground">{shift.department}</p>
                              </div>
                            </div>
                          </td>
                          <td className="p-4">
                            <p className="font-medium">{shift.date}</p>
                            <p className="text-sm text-muted-foreground">
                              {shift.startTime} - {shift.endTime}
                            </p>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center space-x-2">
                              <TypeIcon className={`w-4 h-4 ${typeConfig.color}`} />
                              <Badge variant="outline">{shift.shiftType}</Badge>
                            </div>
                          </td>
                          <td className="p-4">
                            <p className="font-medium">{shift.hoursWorked}h</p>
                            {shift.overtimeHours > 0 && (
                              <p className="text-xs text-orange-600">+{shift.overtimeHours}h OT</p>
                            )}
                          </td>
                          <td className="p-4">
                            <Badge className={statusConfig.color}>
                              {shift.status}
                            </Badge>
                          </td>
                          <td className="p-4">
                            <p className="text-sm">{shift.location}</p>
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

        <TabsContent value="requests" className="space-y-4">
      <Card>
        <CardHeader>
              <CardTitle>Shift Swap Requests</CardTitle>
          <CardDescription>
                Manage employee requests for shift changes and coverage
          </CardDescription>
        </CardHeader>
        <CardContent>
              <div className="space-y-4">
                {swapRequests.map((request) => {
                  const statusConfig = getStatusBadge(request.status);
                  
                  return (
                    <div key={request.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <Badge className={statusConfig.color}>{request.status}</Badge>
                            <span className="text-sm text-muted-foreground">Request #{request.id}</span>
                          </div>
                          <div>
                            <p className="font-medium">
                              {request.requesterName} wants to swap with {request.targetName}
                            </p>
                            <p className="text-sm text-muted-foreground mt-1">
                              From: {request.originalShift}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              To: {request.requestedShift}
                            </p>
                            <p className="text-sm mt-2">
                              <span className="font-medium">Reason:</span> {request.reason}
                            </p>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          {request.status === 'Pending' && (
                            <>
                              <Button size="sm" variant="outline">
                                <CheckCircle className="w-4 h-4 mr-1" />
                                Approve
                              </Button>
                              <Button size="sm" variant="outline">
                                <AlertTriangle className="w-4 h-4 mr-1" />
                                Deny
                              </Button>
                            </>
                          )}
                          <Button size="sm" variant="ghost">
                            <Eye className="w-4 h-4" />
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

        <TabsContent value="templates" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {templates.map((template) => (
              <Card key={template.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-base">{template.name}</CardTitle>
                      <Badge variant="outline" className="mt-1">{template.shiftType}</Badge>
                    </div>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Time:</span>
                      <span className="font-medium">{template.startTime} - {template.endTime}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Department:</span>
                      <span className="font-medium">{template.department}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Required Staff:</span>
                      <span className="font-medium">{template.requiredStaff}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">{template.description}</p>
                  </div>
                  <div className="flex space-x-2 mt-4">
                    <Button variant="outline" size="sm" className="flex-1">
                      Use Template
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
                <CardTitle>Labor Law Compliance</CardTitle>
                <CardDescription>Ensure shifts comply with labor regulations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="text-sm">Maximum Daily Hours</span>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Compliant</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="text-sm">Weekly Hour Limits</span>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Compliant</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="w-5 h-5 text-yellow-600" />
                    <span className="text-sm">Break Requirements</span>
                  </div>
                  <Badge className="bg-yellow-100 text-yellow-800">Review Needed</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="text-sm">Rest Between Shifts</span>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Compliant</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Overtime Analysis</CardTitle>
                <CardDescription>Monitor overtime patterns and costs</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <p className="text-2xl font-bold text-blue-600">{totalOvertimeThisWeek}h</p>
                    <p className="text-sm text-muted-foreground">Total Overtime This Week</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Average per Employee</span>
                      <span className="text-sm font-medium">2.3h</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Overtime Rate</span>
                      <span className="text-sm font-medium">1.5x</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Estimated Cost</span>
                      <span className="text-sm font-medium">$1,250</span>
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

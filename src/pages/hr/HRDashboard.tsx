import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Users, UserCheck, Clock, DollarSign, AlertTriangle, Calendar, TrendingUp, ArrowUp, ArrowDown, CheckCircle, XCircle } from "lucide-react";

const hrKPIs = [
  { label: "Total Employees", value: "24", change: "+2", trend: "up", icon: Users },
  { label: "Active Staff", value: "22", change: "0", trend: "stable", icon: UserCheck },
  { label: "Hours This Week", value: "856", change: "+45", trend: "up", icon: Clock },
  { label: "Payroll (Monthly)", value: "$48,750", change: "+8.5%", trend: "up", icon: DollarSign },
  { label: "On Leave", value: "3", change: "+1", trend: "up", icon: Calendar },
  { label: "Open Positions", value: "2", change: "-1", trend: "down", icon: AlertTriangle },
];

const recentHires = [
  {
    id: "EMP024",
    name: "Sarah Mitchell",
    position: "Frontend Developer",
    department: "Engineering",
    startDate: "2024-01-15",
    status: "onboarding",
    salary: 75000,
    manager: "John Smith"
  },
  {
    id: "EMP023",
    name: "Michael Chen",
    position: "Marketing Specialist",
    department: "Marketing", 
    startDate: "2024-01-08",
    status: "active",
    salary: 55000,
    manager: "Lisa Johnson"
  },
  {
    id: "EMP022",
    name: "Emily Rodriguez",
    position: "UX Designer",
    department: "Design",
    startDate: "2023-12-20",
    status: "active",
    salary: 68000,
    manager: "David Kim"
  }
];

const upcomingEvents = [
  { type: "Performance Review", employee: "John Smith", date: "2024-01-25", priority: "high" },
  { type: "Contract Renewal", employee: "Maria Garcia", date: "2024-01-30", priority: "medium" },
  { type: "Probation End", employee: "Sarah Mitchell", date: "2024-02-15", priority: "medium" },
  { type: "Annual Leave", employee: "Alex Thompson", date: "2024-02-01", priority: "low" },
];

const departmentStats = [
  { name: "Engineering", employees: 8, budget: 65000, utilization: 92 },
  { name: "Marketing", employees: 4, budget: 28000, utilization: 87 },
  { name: "Design", employees: 3, budget: 22000, utilization: 95 },
  { name: "Sales", employees: 5, budget: 32000, utilization: 89 },
  { name: "Operations", employees: 4, budget: 25000, utilization: 78 },
];

const attendanceOverview = [
  { week: "Week 1", present: 95, late: 3, absent: 2 },
  { week: "Week 2", present: 97, late: 2, absent: 1 },
  { week: "Week 3", present: 93, late: 5, absent: 2 },
  { week: "Week 4", present: 96, late: 2, absent: 2 },
];

export default function HRDashboard() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800";
      case "onboarding": return "bg-blue-100 text-blue-800";
      case "on-leave": return "bg-yellow-100 text-yellow-800";
      case "terminated": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-red-100 text-red-800";
      case "medium": return "bg-yellow-100 text-yellow-800";
      case "low": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up": return <ArrowUp className="w-3 h-3 mr-1" />;
      case "down": return <ArrowDown className="w-3 h-3 mr-1" />;
      default: return null;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "up": return "text-green-600";
      case "down": return "text-red-600";
      default: return "text-gray-600";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">HR Management Dashboard</h1>
          <p className="text-muted-foreground">Monitor workforce, track performance, and manage human resources</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Users className="w-4 h-4 mr-2" />
            Add Employee
          </Button>
          <Button>
            <Clock className="w-4 h-4 mr-2" />
            View Timesheets
          </Button>
        </div>
      </div>

      {/* HR KPIs */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {hrKPIs.map((kpi, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{kpi.label}</CardTitle>
              <kpi.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpi.value}</div>
              <div className={`text-xs flex items-center ${getTrendColor(kpi.trend)}`}>
                {getTrendIcon(kpi.trend)}
                {kpi.change} from last month
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Hires */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Hires</CardTitle>
            <CardDescription>New team members and their onboarding status</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentHires.map((employee) => (
              <div key={employee.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-sm">{employee.name}</p>
                    <Badge className={getStatusColor(employee.status)}>
                      {employee.status.replace('-', ' ')}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{employee.position}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>{employee.department}</span>
                    <span>•</span>
                    <span>Started: {employee.startDate}</span>
                    <span>•</span>
                    <span>Manager: {employee.manager}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium">${employee.salary.toLocaleString()}</div>
                  <div className="text-xs text-muted-foreground">Annual</div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Upcoming HR Events */}
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Events</CardTitle>
            <CardDescription>Important HR deadlines and milestones</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="space-y-1">
                  <p className="font-medium text-sm">{event.type}</p>
                  <p className="text-sm text-muted-foreground">{event.employee}</p>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3" />
                    {event.date}
                  </div>
                </div>
                <Badge className={getPriorityColor(event.priority)} variant="outline">
                  {event.priority}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Department Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Department Overview</CardTitle>
            <CardDescription>Employee distribution and utilization by department</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {departmentStats.map((dept, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{dept.name}</span>
                    <span className="text-muted-foreground">({dept.employees} employees)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>${dept.budget.toLocaleString()}</span>
                    <span className="text-muted-foreground">•</span>
                    <span className={`${dept.utilization >= 90 ? 'text-green-600' : dept.utilization >= 80 ? 'text-yellow-600' : 'text-red-600'}`}>
                      {dept.utilization}%
                    </span>
                  </div>
                </div>
                <Progress value={dept.utilization} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Attendance Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Attendance Overview</CardTitle>
            <CardDescription>Weekly attendance patterns and trends</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {attendanceOverview.map((week, index) => (
                <div key={index} className="grid grid-cols-4 gap-4 items-center p-3 border rounded-lg">
                  <div className="font-medium">{week.week}</div>
                  <div className="flex items-center gap-1 text-green-600">
                    <CheckCircle className="w-4 h-4" />
                    <span className="text-sm">{week.present}%</span>
                  </div>
                  <div className="flex items-center gap-1 text-yellow-600">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">{week.late}%</span>
                  </div>
                  <div className="flex items-center gap-1 text-red-600">
                    <XCircle className="w-4 h-4" />
                    <span className="text-sm">{week.absent}%</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-4 mt-4 p-3 bg-muted rounded-lg">
              <div className="text-center">
                <div className="text-sm text-muted-foreground">Average Present</div>
                <div className="font-medium text-green-600">95.3%</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-muted-foreground">Average Late</div>
                <div className="font-medium text-yellow-600">3.0%</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-muted-foreground">Average Absent</div>
                <div className="font-medium text-red-600">1.8%</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-medium">Staff Directory</h3>
              <p className="text-sm text-muted-foreground">Manage employee profiles</p>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
              <Clock className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-medium">Time Tracking</h3>
              <p className="text-sm text-muted-foreground">Hours and attendance</p>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-medium">Payroll</h3>
              <p className="text-sm text-muted-foreground">Salary and benefits</p>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h3 className="font-medium">Performance</h3>
              <p className="text-sm text-muted-foreground">Reviews and goals</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

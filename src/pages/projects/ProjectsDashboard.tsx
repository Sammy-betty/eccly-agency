import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { FolderOpen, Clock, Users, CheckSquare, Calendar, AlertTriangle, Plus, ArrowUp, ArrowDown } from "lucide-react";

const projectStats = [
  { label: "Active Projects", value: "24", change: "+3", trend: "up", icon: FolderOpen },
  { label: "Completed Tasks", value: "147", change: "+12", trend: "up", icon: CheckSquare },
  { label: "Team Members", value: "18", change: "+2", trend: "up", icon: Users },
  { label: "Hours This Week", value: "286", change: "-14", trend: "down", icon: Clock },
];

const activeProjects = [
  {
    id: "P001",
    name: "Website Redesign",
    client: "TechCorp Inc.",
    progress: 75,
    dueDate: "2024-02-15",
    status: "on-track",
    team: 4,
    tasks: { completed: 12, total: 16 }
  },
  {
    id: "P002", 
    name: "Mobile App Development",
    client: "StartupXYZ",
    progress: 45,
    dueDate: "2024-03-20",
    status: "at-risk",
    team: 6,
    tasks: { completed: 8, total: 20 }
  },
  {
    id: "P003",
    name: "Brand Identity Package",
    client: "RetailCorp",
    progress: 90,
    dueDate: "2024-01-30",
    status: "ahead",
    team: 3,
    tasks: { completed: 18, total: 20 }
  },
];

const recentTasks = [
  { id: "T001", title: "Design homepage mockup", project: "Website Redesign", assignee: "Sarah Johnson", priority: "high" },
  { id: "T002", title: "Setup development environment", project: "Mobile App Development", assignee: "Mike Wilson", priority: "medium" },
  { id: "T003", title: "Create logo variations", project: "Brand Identity Package", assignee: "Emily Davis", priority: "low" },
  { id: "T004", title: "User testing session", project: "Website Redesign", assignee: "John Smith", priority: "high" },
];

export default function ProjectsDashboard() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "on-track": return "bg-green-100 text-green-800";
      case "at-risk": return "bg-red-100 text-red-800";
      case "ahead": return "bg-blue-100 text-blue-800";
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Projects Dashboard</h1>
          <p className="text-muted-foreground">Manage your projects, tasks, and team collaboration</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          New Project
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {projectStats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className={`text-xs flex items-center ${
                stat.trend === "up" ? "text-green-600" : "text-red-600"
              }`}>
                {stat.trend === "up" ? (
                  <ArrowUp className="w-3 h-3 mr-1" />
                ) : (
                  <ArrowDown className="w-3 h-3 mr-1" />
                )}
                {stat.change} from last week
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Active Projects */}
        <Card>
          <CardHeader>
            <CardTitle>Active Projects</CardTitle>
            <CardDescription>Current project status and progress</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {activeProjects.map((project) => (
              <div key={project.id} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h4 className="font-medium">{project.name}</h4>
                    <p className="text-sm text-muted-foreground">{project.client}</p>
                  </div>
                  <Badge className={getStatusColor(project.status)}>
                    {project.status.replace('-', ' ')}
                  </Badge>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Progress</span>
                    <span>{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} className="h-2" />
                </div>

                <div className="flex items-center justify-between text-sm text-muted-foreground mt-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    Due: {project.dueDate}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    {project.team} members
                  </span>
                  <span className="flex items-center gap-1">
                    <CheckSquare className="w-3 h-3" />
                    {project.tasks.completed}/{project.tasks.total} tasks
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Tasks */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Tasks</CardTitle>
            <CardDescription>Latest task assignments and updates</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentTasks.map((task) => (
              <div key={task.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="space-y-1">
                  <p className="font-medium text-sm">{task.title}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{task.project}</span>
                    <span>•</span>
                    <span>{task.assignee}</span>
                  </div>
                </div>
                <Badge className={getPriorityColor(task.priority)} variant="outline">
                  {task.priority}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
              <FolderOpen className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-medium">View All Projects</h3>
              <p className="text-sm text-muted-foreground">Manage project portfolio</p>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
              <CheckSquare className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-medium">Task Management</h3>
              <p className="text-sm text-muted-foreground">Assign and track tasks</p>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-medium">Calendar View</h3>
              <p className="text-sm text-muted-foreground">Schedule and deadlines</p>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center">
              <Users className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h3 className="font-medium">Team Workspace</h3>
              <p className="text-sm text-muted-foreground">Collaboration hub</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

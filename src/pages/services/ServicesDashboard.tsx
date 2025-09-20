import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Headphones, Code, Palette, Server, Lightbulb, GraduationCap, Megaphone, TrendingUp, Clock, DollarSign, Users, CheckCircle, ArrowUp, ArrowDown, Calendar, Star } from "lucide-react";

const serviceKPIs = [
  { label: "Active Projects", value: "34", change: "+8", trend: "up", icon: Code },
  { label: "Completed This Month", value: "12", change: "+4", trend: "up", icon: CheckCircle },
  { label: "Service Revenue", value: "$187,500", change: "+22.5%", trend: "up", icon: DollarSign },
  { label: "Client Satisfaction", value: "4.9/5", change: "+0.1", trend: "up", icon: Star },
  { label: "Avg. Project Duration", value: "18 days", change: "-3 days", trend: "down", icon: Clock },
  { label: "Active Clients", value: "28", change: "+5", trend: "up", icon: Users },
];

const activeProjects = [
  {
    id: "PROJ-001",
    title: "E-commerce Platform Development",
    client: "TechCorp Inc.",
    service: "Web Development",
    status: "in-progress",
    progress: 75,
    startDate: "2024-01-05",
    dueDate: "2024-02-15",
    budget: 25000,
    teamSize: 4,
    lead: "Sarah Johnson"
  },
  {
    id: "PROJ-002",
    title: "Brand Identity & Logo Design",
    client: "StartupXYZ",
    service: "Graphic Design",
    status: "review",
    progress: 90,
    startDate: "2024-01-10",
    dueDate: "2024-01-25",
    budget: 8500,
    teamSize: 2,
    lead: "Mike Wilson"
  },
  {
    id: "PROJ-003",
    title: "Podcast Production Setup",
    client: "Media Corp",
    service: "Podcast Studio",
    status: "planning",
    progress: 25,
    startDate: "2024-01-15",
    dueDate: "2024-02-28",
    budget: 15000,
    teamSize: 3,
    lead: "Emily Rodriguez"
  },
  {
    id: "PROJ-004",
    title: "Digital Marketing Strategy",
    client: "RetailCorp",
    service: "Marketing",
    status: "in-progress",
    progress: 60,
    startDate: "2024-01-08",
    dueDate: "2024-02-05",
    budget: 12000,
    teamSize: 3,
    lead: "Alex Thompson"
  }
];

const serviceBreakdown = [
  { service: "Web Development", projects: 12, revenue: 85000, utilization: 92, color: "bg-blue-500" },
  { service: "Graphic Design", projects: 8, revenue: 45000, utilization: 87, color: "bg-purple-500" },
  { service: "Marketing", projects: 6, revenue: 32000, utilization: 78, color: "bg-green-500" },
  { service: "Podcast Studio", projects: 4, revenue: 18000, utilization: 65, color: "bg-orange-500" },
  { service: "Digital Advisory", projects: 3, revenue: 15000, utilization: 70, color: "bg-red-500" },
  { service: "Training", projects: 2, revenue: 8000, utilization: 55, color: "bg-yellow-500" },
];

const teamPerformance = [
  { name: "Sarah Johnson", service: "Web Development", projects: 5, revenue: 62000, rating: 4.9 },
  { name: "Mike Wilson", service: "Graphic Design", projects: 7, revenue: 35000, rating: 4.8 },
  { name: "Emily Rodriguez", service: "Podcast Studio", projects: 3, revenue: 18000, rating: 4.9 },
  { name: "Alex Thompson", service: "Marketing", projects: 4, revenue: 28000, rating: 4.7 },
];

const recentCompletions = [
  { project: "Corporate Website Redesign", client: "Innovation Labs", service: "Web Development", completedDate: "2024-01-18", value: 18000, rating: 5 },
  { project: "Social Media Campaign", client: "FashionCorp", service: "Marketing", completedDate: "2024-01-16", value: 8500, rating: 4.8 },
  { project: "Logo & Branding Package", client: "HealthTech", service: "Graphic Design", completedDate: "2024-01-14", value: 6500, rating: 4.9 },
  { project: "Podcast Launch Strategy", client: "BusinessTalk", service: "Podcast Studio", completedDate: "2024-01-12", value: 12000, rating: 5 },
];

export default function ServicesDashboard() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "planning": return "bg-blue-100 text-blue-800";
      case "in-progress": return "bg-yellow-100 text-yellow-800";
      case "review": return "bg-orange-100 text-orange-800";
      case "completed": return "bg-green-100 text-green-800";
      case "on-hold": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getTrendIcon = (trend: string) => {
    return trend === "up" ? <ArrowUp className="w-3 h-3 mr-1" /> : <ArrowDown className="w-3 h-3 mr-1" />;
  };

  const getTrendColor = (trend: string) => {
    return trend === "up" ? "text-green-600" : "text-red-600";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Services & Creative Studio</h1>
          <p className="text-muted-foreground">Manage creative projects and service delivery across all departments</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Code className="w-4 h-4 mr-2" />
            New Project
          </Button>
          <Button>
            <TrendingUp className="w-4 h-4 mr-2" />
            View Analytics
          </Button>
        </div>
      </div>

      {/* Service KPIs */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {serviceKPIs.map((kpi, index) => (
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
        {/* Active Projects */}
        <Card>
          <CardHeader>
            <CardTitle>Active Projects</CardTitle>
            <CardDescription>Current projects in progress across all service lines</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {activeProjects.map((project) => (
              <div key={project.id} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h4 className="font-medium">{project.title}</h4>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span>{project.client}</span>
                      <span>•</span>
                      <span>{project.service}</span>
                    </div>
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
                    {project.teamSize} members
                  </span>
                  <span className="flex items-center gap-1">
                    <DollarSign className="w-3 h-3" />
                    ${project.budget.toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Service Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Service Line Performance</CardTitle>
            <CardDescription>Revenue and utilization by service category</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {serviceBreakdown.map((service, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${service.color}`}></div>
                    <span className="font-medium">{service.service}</span>
                    <span className="text-muted-foreground">({service.projects} projects)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>${service.revenue.toLocaleString()}</span>
                    <span className="text-muted-foreground">•</span>
                    <span className={`${service.utilization >= 85 ? 'text-green-600' : service.utilization >= 70 ? 'text-yellow-600' : 'text-red-600'}`}>
                      {service.utilization}%
                    </span>
                  </div>
                </div>
                <Progress value={service.utilization} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Team Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Team Performance</CardTitle>
            <CardDescription>Individual contributor metrics and ratings</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {teamPerformance.map((member, index) => (
                <div key={index} className="grid grid-cols-4 gap-4 items-center p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">{member.name}</div>
                    <div className="text-sm text-muted-foreground">{member.service}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm text-muted-foreground">Projects</div>
                    <div className="font-medium">{member.projects}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm text-muted-foreground">Revenue</div>
                    <div className="font-medium">${member.revenue.toLocaleString()}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm text-muted-foreground">Rating</div>
                    <div className="font-medium flex items-center">
                      <Star className="w-3 h-3 mr-1 text-yellow-500" />
                      {member.rating}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Completions */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Completions</CardTitle>
            <CardDescription>Recently delivered projects and client feedback</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentCompletions.map((completion, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="space-y-1">
                  <p className="font-medium text-sm">{completion.project}</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>{completion.client}</span>
                    <span>•</span>
                    <span>{completion.service}</span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Completed: {completion.completedDate}
                  </div>
                </div>
                <div className="text-right space-y-1">
                  <div className="font-medium">${completion.value.toLocaleString()}</div>
                  <div className="flex items-center text-sm">
                    <Star className="w-3 h-3 mr-1 text-yellow-500" />
                    {completion.rating}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Service Quick Actions */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
              <Code className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-medium">Web Development</h3>
              <p className="text-sm text-muted-foreground">Custom web solutions</p>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
              <Palette className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-medium">Graphic Design</h3>
              <p className="text-sm text-muted-foreground">Creative visual solutions</p>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center">
              <Headphones className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h3 className="font-medium">Podcast Studio</h3>
              <p className="text-sm text-muted-foreground">Audio production services</p>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
              <Megaphone className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-medium">Marketing Services</h3>
              <p className="text-sm text-muted-foreground">Digital marketing solutions</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

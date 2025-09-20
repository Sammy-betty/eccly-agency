import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  Code, Plus, Search, Calendar, Globe, Monitor, Smartphone, 
  Database, Cloud, Users, DollarSign, CheckCircle, AlertCircle,
  GitBranch, Zap, Shield, Rocket, Edit, Eye, MoreHorizontal, Clock
} from "lucide-react";

const mockWebProjects = [
  {
    id: "WEB-001",
    title: "E-commerce Platform",
    client: "TechMart Inc.",
    status: "development",
    priority: "high",
    type: "web-app",
    technology: "React/Node.js",
    budget: 75000,
    spent: 45000,
    progress: 60,
    startDate: "2024-01-01",
    deadline: "2024-03-15",
    developer: "Sarah Johnson",
    description: "Full-featured e-commerce platform with payment integration",
    features: ["User Authentication", "Shopping Cart", "Payment Gateway", "Admin Dashboard"],
    repositories: ["frontend-repo", "backend-api", "admin-panel"],
    deployments: {
      staging: "https://staging.techmart.dev",
      production: "https://techmart.com"
    }
  },
  {
    id: "WEB-002",
    title: "Corporate Website",
    client: "Business Corp",
    status: "testing",
    priority: "medium",
    type: "website",
    technology: "Next.js",
    budget: 25000,
    spent: 22000,
    progress: 90,
    startDate: "2023-12-01",
    deadline: "2024-02-01",
    developer: "Alex Thompson",
    description: "Professional corporate website with CMS integration",
    features: ["Responsive Design", "CMS Integration", "SEO Optimization", "Contact Forms"],
    repositories: ["corporate-website"],
    deployments: {
      staging: "https://staging.businesscorp.dev",
      production: "https://businesscorp.com"
    }
  },
  {
    id: "WEB-003",
    title: "Mobile Banking App",
    client: "FinanceSecure",
    status: "planning",
    priority: "critical",
    type: "mobile-app",
    technology: "React Native",
    budget: 120000,
    spent: 8000,
    progress: 15,
    startDate: "2024-01-15",
    deadline: "2024-06-30",
    developer: "Emily Davis",
    description: "Secure mobile banking application with biometric authentication",
    features: ["Biometric Auth", "Account Management", "Transfers", "Investment Tracking"],
    repositories: ["mobile-banking-app"],
    deployments: {
      staging: "In Development",
      production: "Not Deployed"
    }
  }
];

const developmentMilestones = [
  {
    id: "MS-001",
    project: "E-commerce Platform",
    milestone: "User Authentication System",
    status: "completed",
    dueDate: "2024-01-20",
    completedDate: "2024-01-18",
    progress: 100
  },
  {
    id: "MS-002", 
    project: "E-commerce Platform",
    milestone: "Shopping Cart Functionality",
    status: "in-progress",
    dueDate: "2024-02-05",
    completedDate: null,
    progress: 75
  },
  {
    id: "MS-003",
    project: "Corporate Website",
    milestone: "CMS Integration",
    status: "testing",
    dueDate: "2024-01-25",
    completedDate: null,
    progress: 95
  }
];

const techStack = [
  {
    category: "Frontend",
    technologies: [
      { name: "React", projects: 5, level: "Expert" },
      { name: "Next.js", projects: 3, level: "Advanced" },
      { name: "Vue.js", projects: 2, level: "Intermediate" },
      { name: "Angular", projects: 1, level: "Beginner" }
    ]
  },
  {
    category: "Backend", 
    technologies: [
      { name: "Node.js", projects: 6, level: "Expert" },
      { name: "Python/Django", projects: 4, level: "Advanced" },
      { name: "PHP/Laravel", projects: 3, level: "Intermediate" },
      { name: "Java/Spring", projects: 2, level: "Intermediate" }
    ]
  },
  {
    category: "Database",
    technologies: [
      { name: "PostgreSQL", projects: 8, level: "Expert" },
      { name: "MongoDB", projects: 5, level: "Advanced" },
      { name: "MySQL", projects: 4, level: "Advanced" },
      { name: "Redis", projects: 3, level: "Intermediate" }
    ]
  },
  {
    category: "Cloud & DevOps",
    technologies: [
      { name: "AWS", projects: 7, level: "Advanced" },
      { name: "Docker", projects: 6, level: "Advanced" },
      { name: "Kubernetes", projects: 3, level: "Intermediate" },
      { name: "GitHub Actions", projects: 5, level: "Advanced" }
    ]
  }
];

export default function WebDevelopment() {
  const [view, setView] = useState("projects");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterType, setFilterType] = useState("all");

  const filteredProjects = mockWebProjects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.client.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || project.status === filterStatus;
    const matchesType = filterType === "all" || project.type === filterType;
    return matchesSearch && matchesStatus && matchesType;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "planning": return "bg-blue-100 text-blue-800";
      case "development": return "bg-yellow-100 text-yellow-800";
      case "testing": return "bg-orange-100 text-orange-800";
      case "deployed": return "bg-green-100 text-green-800";
      case "maintenance": return "bg-purple-100 text-purple-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical": return "bg-red-100 text-red-800";
      case "high": return "bg-orange-100 text-orange-800";
      case "medium": return "bg-yellow-100 text-yellow-800";
      case "low": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "web-app": return Globe;
      case "website": return Monitor;
      case "mobile-app": return Smartphone;
      case "api": return Database;
      default: return Code;
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Expert": return "bg-green-100 text-green-800";
      case "Advanced": return "bg-blue-100 text-blue-800";
      case "Intermediate": return "bg-yellow-100 text-yellow-800";
      case "Beginner": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const webDevStats = {
    activeProjects: filteredProjects.filter(p => p.status !== "deployed").length,
    totalProjects: filteredProjects.length,
    monthlyRevenue: filteredProjects.reduce((sum, p) => sum + p.spent, 0),
    avgProgress: Math.round(filteredProjects.reduce((sum, p) => sum + p.progress, 0) / filteredProjects.length),
    onTimeDelivery: 92
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Web Development</h1>
          <p className="text-muted-foreground">Custom web applications and digital solutions</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <GitBranch className="w-4 h-4 mr-2" />
            Repository
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </div>
      </div>

      {/* Web Dev Stats */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
            <Code className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{webDevStats.activeProjects}</div>
            <p className="text-xs text-muted-foreground">In development</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
            <Globe className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{webDevStats.totalProjects}</div>
            <p className="text-xs text-muted-foreground">All projects</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${webDevStats.monthlyRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">January 2024</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Progress</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{webDevStats.avgProgress}%</div>
            <p className="text-xs text-muted-foreground">Completion rate</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">On-Time Delivery</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{webDevStats.onTimeDelivery}%</div>
            <p className="text-xs text-muted-foreground">Success rate</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="planning">Planning</SelectItem>
                <SelectItem value="development">Development</SelectItem>
                <SelectItem value="testing">Testing</SelectItem>
                <SelectItem value="deployed">Deployed</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="web-app">Web App</SelectItem>
                <SelectItem value="website">Website</SelectItem>
                <SelectItem value="mobile-app">Mobile App</SelectItem>
                <SelectItem value="api">API</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Main Content Tabs */}
      <Tabs value={view} onValueChange={setView}>
        <TabsList>
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="milestones">Milestones</TabsTrigger>
          <TabsTrigger value="tech-stack">Tech Stack</TabsTrigger>
          <TabsTrigger value="deployments">Deployments</TabsTrigger>
        </TabsList>

        <TabsContent value="projects" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            {filteredProjects.map(project => (
              <Card key={project.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        {React.createElement(getTypeIcon(project.type), { className: "w-5 h-5" })}
                        {project.title}
                      </CardTitle>
                      <CardDescription>{project.client} • {project.developer}</CardDescription>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Badge className={getStatusColor(project.status)}>
                        {project.status}
                      </Badge>
                      <Badge className={getPriorityColor(project.priority)} variant="outline">
                        {project.priority}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{project.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Technology:</span>
                      <p className="font-medium">{project.technology}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Type:</span>
                      <p className="font-medium">{project.type.replace('-', ' ')}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Progress</span>
                      <span>{project.progress}%</span>
                    </div>
                    <Progress value={project.progress} className="h-2" />
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Budget:</span>
                      <p className="font-medium">${project.budget.toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Spent:</span>
                      <p className="font-medium">${project.spent.toLocaleString()}</p>
                    </div>
                  </div>

                  <div>
                    <span className="text-sm text-muted-foreground">Features:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {project.features.slice(0, 3).map(feature => (
                        <Badge key={feature} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                      {project.features.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{project.features.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                    <Button variant="outline" size="sm">
                      <GitBranch className="w-4 h-4 mr-2" />
                      Repository
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="milestones" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Development Milestones</CardTitle>
              <CardDescription>Project milestones and delivery timeline</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {developmentMilestones.map(milestone => (
                  <div key={milestone.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                        {milestone.status === "completed" ? (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        ) : milestone.status === "testing" ? (
                          <AlertCircle className="w-5 h-5 text-orange-600" />
                        ) : (
                          <Clock className="w-5 h-5 text-blue-600" />
                        )}
                      </div>
                      <div>
                        <h4 className="font-medium">{milestone.milestone}</h4>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{milestone.project}</span>
                          <span>•</span>
                          <span>Due: {milestone.dueDate}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-sm">
                            <span>Progress</span>
                            <span>{milestone.progress}%</span>
                          </div>
                          <Progress value={milestone.progress} className="h-2 w-24" />
                        </div>
                      </div>
                      <Badge className={milestone.status === "completed" ? "bg-green-100 text-green-800" : 
                                      milestone.status === "testing" ? "bg-orange-100 text-orange-800" : 
                                      "bg-blue-100 text-blue-800"}>
                        {milestone.status.replace('-', ' ')}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tech-stack" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            {techStack.map(category => (
              <Card key={category.category}>
                <CardHeader>
                  <CardTitle>{category.category}</CardTitle>
                  <CardDescription>Technologies and expertise levels</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {category.technologies.map(tech => (
                      <div key={tech.name} className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">{tech.name}</h4>
                          <p className="text-sm text-muted-foreground">{tech.projects} projects</p>
                        </div>
                        <Badge className={getLevelColor(tech.level)} variant="outline">
                          {tech.level}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="deployments" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Deployment Status</CardTitle>
              <CardDescription>Production and staging environments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockWebProjects.map(project => (
                  <div key={project.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium">{project.title}</h4>
                      <Badge className={getStatusColor(project.status)}>
                        {project.status}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Staging:</span>
                        <p className="font-medium">
                          {project.deployments.staging.startsWith('http') ? (
                            <a href={project.deployments.staging} className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">
                              {project.deployments.staging}
                            </a>
                          ) : (
                            project.deployments.staging
                          )}
                        </p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Production:</span>
                        <p className="font-medium">
                          {project.deployments.production.startsWith('http') ? (
                            <a href={project.deployments.production} className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">
                              {project.deployments.production}
                            </a>
                          ) : (
                            project.deployments.production
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  Lightbulb, TrendingUp, Target, BarChart3, CheckCircle,
  DollarSign, Users, Calendar, FileText, Zap
} from "lucide-react";

const mockConsultingProjects = [
  {
    id: "ADV-001",
    title: "Digital Transformation Strategy",
    client: "Manufacturing Corp",
    status: "active",
    consultant: "Dr. Sarah Mitchell",
    budget: 85000,
    spent: 32000,
    progress: 45,
    startDate: "2024-01-01",
    endDate: "2024-06-30",
    description: "Complete digital transformation roadmap and implementation",
    objectives: ["Process Automation", "Cloud Migration", "Data Analytics", "Digital Culture"],
    roi: "350%"
  },
  {
    id: "ADV-002",
    title: "Technology Stack Modernization",
    client: "FinTech Startup",
    status: "planning",
    consultant: "Alex Rodriguez",
    budget: 45000,
    spent: 12000,
    progress: 25,
    startDate: "2024-01-15",
    endDate: "2024-04-15",
    description: "Legacy system modernization and cloud architecture",
    objectives: ["System Architecture", "Security Enhancement", "Scalability Planning", "Cost Optimization"],
    roi: "210%"
  },
  {
    id: "ADV-003",
    title: "Process Optimization Analysis",
    client: "Retail Chain",
    status: "completed",
    consultant: "Emily Chen",
    budget: 25000,
    spent: 24500,
    progress: 100,
    startDate: "2023-11-01",
    endDate: "2024-01-15",
    description: "Workflow analysis and efficiency improvements",
    objectives: ["Workflow Analysis", "Automation Opportunities", "Cost Reduction", "Performance Metrics"],
    roi: "425%"
  }
];

const serviceCatalog = [
  {
    service: "Digital Strategy",
    description: "Comprehensive digital transformation planning",
    duration: "8-12 weeks",
    pricing: "$25k - $100k",
    deliverables: ["Strategy Document", "Roadmap", "ROI Analysis", "Implementation Plan"]
  },
  {
    service: "Technology Assessment",
    description: "Current technology stack evaluation and recommendations",
    duration: "4-6 weeks",
    pricing: "$15k - $40k",
    deliverables: ["Assessment Report", "Recommendations", "Technology Roadmap", "Budget Planning"]
  },
  {
    service: "Process Optimization",
    description: "Business process analysis and improvement strategies",
    duration: "6-10 weeks",
    pricing: "$20k - $60k",
    deliverables: ["Process Maps", "Optimization Plan", "KPI Framework", "Training Materials"]
  }
];

export default function DigitalAdvisory() {
  const [view, setView] = useState("projects");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "planning": return "bg-blue-100 text-blue-800";
      case "active": return "bg-yellow-100 text-yellow-800";
      case "review": return "bg-orange-100 text-orange-800";
      case "completed": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const advisoryStats = {
    activeProjects: mockConsultingProjects.filter(p => p.status === "active").length,
    totalProjects: mockConsultingProjects.length,
    monthlyRevenue: mockConsultingProjects.reduce((sum, p) => sum + p.spent, 0),
    avgROI: Math.round(mockConsultingProjects.reduce((sum, p) => sum + parseInt(p.roi), 0) / mockConsultingProjects.length),
    clientSatisfaction: 96
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Digital Advisory</h1>
          <p className="text-muted-foreground">Strategic digital consulting and advisory services</p>
        </div>
        <Button>New Consultation</Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
            <Lightbulb className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{advisoryStats.activeProjects}</div>
            <p className="text-xs text-muted-foreground">In progress</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{advisoryStats.totalProjects}</div>
            <p className="text-xs text-muted-foreground">All projects</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${advisoryStats.monthlyRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">January 2024</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average ROI</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{advisoryStats.avgROI}%</div>
            <p className="text-xs text-muted-foreground">Client returns</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Client Satisfaction</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{advisoryStats.clientSatisfaction}%</div>
            <p className="text-xs text-muted-foreground">Satisfaction rate</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs value={view} onValueChange={setView}>
        <TabsList>
          <TabsTrigger value="projects">Active Projects</TabsTrigger>
          <TabsTrigger value="services">Service Catalog</TabsTrigger>
          <TabsTrigger value="roi">ROI Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="projects" className="space-y-4">
          <div className="grid gap-6">
            {mockConsultingProjects.map(project => (
              <Card key={project.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Lightbulb className="w-5 h-5" />
                        {project.title}
                      </CardTitle>
                      <CardDescription>{project.client} • {project.consultant}</CardDescription>
                    </div>
                    <Badge className={getStatusColor(project.status)}>
                      {project.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{project.description}</p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Progress</span>
                      <span>{project.progress}%</span>
                    </div>
                    <Progress value={project.progress} className="h-2" />
                  </div>

                  <div className="grid grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Budget:</span>
                      <p className="font-medium">${project.budget.toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Spent:</span>
                      <p className="font-medium">${project.spent.toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">End Date:</span>
                      <p className="font-medium">{project.endDate}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Expected ROI:</span>
                      <p className="font-medium text-green-600">{project.roi}</p>
                    </div>
                  </div>

                  <div>
                    <span className="text-sm text-muted-foreground">Key Objectives:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {project.objectives.map(objective => (
                        <Badge key={objective} variant="outline" className="text-xs">
                          {objective}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">View Details</Button>
                    <Button variant="outline" size="sm">Update Status</Button>
                    <Button variant="outline" size="sm">Generate Report</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="services" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            {serviceCatalog.map(service => (
              <Card key={service.service}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5" />
                    {service.service}
                  </CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Duration:</span>
                      <p className="font-medium">{service.duration}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Pricing:</span>
                      <p className="font-medium">{service.pricing}</p>
                    </div>
                  </div>
                  
                  <div>
                    <span className="text-sm text-muted-foreground">Deliverables:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {service.deliverables.map(deliverable => (
                        <Badge key={deliverable} variant="outline" className="text-xs">
                          {deliverable}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button className="w-full">Request Consultation</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="roi" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>ROI Performance Analysis</CardTitle>
              <CardDescription>Return on investment metrics for completed projects</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {mockConsultingProjects.map(project => (
                  <div key={project.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-medium">{project.title}</h4>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-green-600" />
                        <span className="font-bold text-green-600">{project.roi} ROI</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Investment:</span>
                        <p className="font-medium">${project.spent.toLocaleString()}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Client:</span>
                        <p className="font-medium">{project.client}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Status:</span>
                        <Badge className={getStatusColor(project.status)} variant="outline">
                          {project.status}
                        </Badge>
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

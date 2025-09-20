import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  Palette, Plus, Search, Image, Layers, Eye, Download, 
  Upload, Star, Edit, CheckCircle, Clock, DollarSign,
  FileImage, Printer, Monitor, Smartphone, Users
} from "lucide-react";

const mockDesignProjects = [
  {
    id: "DES-001",
    title: "Brand Identity Package",
    client: "StartupCo",
    status: "in-progress",
    type: "branding",
    designer: "Alice Chen",
    budget: 15000,
    spent: 8500,
    progress: 65,
    deadline: "2024-02-15",
    description: "Complete brand identity including logo, colors, typography",
    deliverables: ["Logo Design", "Color Palette", "Typography", "Brand Guidelines"],
    revisions: 2,
    maxRevisions: 5
  },
  {
    id: "DES-002",
    title: "Website UI/UX Design",
    client: "TechFlow",
    status: "review",
    type: "ui-ux",
    designer: "Bob Martinez",
    budget: 25000,
    spent: 22000,
    progress: 90,
    deadline: "2024-01-30",
    description: "Modern website design with interactive elements",
    deliverables: ["Wireframes", "UI Mockups", "Prototype", "Style Guide"],
    revisions: 4,
    maxRevisions: 5
  },
  {
    id: "DES-003",
    title: "Print Campaign Design",
    client: "Local Business",
    status: "completed",
    type: "print",
    designer: "Carol Lee",
    budget: 8000,
    spent: 7500,
    progress: 100,
    deadline: "2024-01-20",
    description: "Brochures, flyers, and poster designs",
    deliverables: ["Brochure", "Flyers", "Posters", "Business Cards"],
    revisions: 1,
    maxRevisions: 3
  }
];

const assetLibrary = [
  { id: "ASSET-001", name: "StartupCo Logo", type: "logo", format: "SVG", project: "Brand Identity Package", downloads: 15 },
  { id: "ASSET-002", name: "Color Palette", type: "colors", format: "PDF", project: "Brand Identity Package", downloads: 8 },
  { id: "ASSET-003", name: "Website Mockup", type: "mockup", format: "PNG", project: "Website UI/UX Design", downloads: 25 },
  { id: "ASSET-004", name: "Print Brochure", type: "print", format: "PDF", project: "Print Campaign Design", downloads: 12 }
];

export default function GraphicDesign() {
  const [view, setView] = useState("projects");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterType, setFilterType] = useState("all");

  const filteredProjects = mockDesignProjects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.client.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || project.status === filterStatus;
    const matchesType = filterType === "all" || project.type === filterType;
    return matchesSearch && matchesStatus && matchesType;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "planning": return "bg-blue-100 text-blue-800";
      case "in-progress": return "bg-yellow-100 text-yellow-800";
      case "review": return "bg-orange-100 text-orange-800";
      case "completed": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "branding": return Palette;
      case "ui-ux": return Monitor;
      case "print": return Printer;
      case "digital": return Smartphone;
      default: return Image;
    }
  };

  const designStats = {
    activeProjects: filteredProjects.filter(p => p.status !== "completed").length,
    totalProjects: filteredProjects.length,
    monthlyRevenue: filteredProjects.reduce((sum, p) => sum + p.spent, 0),
    avgProgress: Math.round(filteredProjects.reduce((sum, p) => sum + p.progress, 0) / filteredProjects.length),
    totalAssets: assetLibrary.length
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Graphic Design</h1>
          <p className="text-muted-foreground">Creative visual design and branding services</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Upload className="w-4 h-4 mr-2" />
            Upload Asset
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </div>
      </div>

      {/* Design Stats */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
            <Palette className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{designStats.activeProjects}</div>
            <p className="text-xs text-muted-foreground">In progress</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
            <Layers className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{designStats.totalProjects}</div>
            <p className="text-xs text-muted-foreground">All projects</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${designStats.monthlyRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">January 2024</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Progress</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{designStats.avgProgress}%</div>
            <p className="text-xs text-muted-foreground">Completion rate</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Assets</CardTitle>
            <FileImage className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{designStats.totalAssets}</div>
            <p className="text-xs text-muted-foreground">In library</p>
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
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="review">Review</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="branding">Branding</SelectItem>
                <SelectItem value="ui-ux">UI/UX</SelectItem>
                <SelectItem value="print">Print</SelectItem>
                <SelectItem value="digital">Digital</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Main Content Tabs */}
      <Tabs value={view} onValueChange={setView}>
        <TabsList>
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="assets">Asset Library</TabsTrigger>
          <TabsTrigger value="approval">Approval Workflow</TabsTrigger>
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
                      <CardDescription>{project.client} • {project.designer}</CardDescription>
                    </div>
                    <Badge className={getStatusColor(project.status)}>
                      {project.status.replace('-', ' ')}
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

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Budget:</span>
                      <p className="font-medium">${project.budget.toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Deadline:</span>
                      <p className="font-medium">{project.deadline}</p>
                    </div>
                  </div>

                  <div>
                    <span className="text-sm text-muted-foreground">Deliverables:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {project.deliverables.slice(0, 3).map(deliverable => (
                        <Badge key={deliverable} variant="outline" className="text-xs">
                          {deliverable}
                        </Badge>
                      ))}
                      {project.deliverables.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{project.deliverables.length - 3} more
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
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="assets" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Asset Library</CardTitle>
              <CardDescription>Design assets and downloads</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {assetLibrary.map(asset => (
                  <div key={asset.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                        <FileImage className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-medium">{asset.name}</h4>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{asset.project}</span>
                          <span>•</span>
                          <span>{asset.format}</span>
                          <span>•</span>
                          <span>{asset.downloads} downloads</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-2" />
                        Preview
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="approval" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Approval Workflow</CardTitle>
              <CardDescription>Client feedback and revision management</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockDesignProjects.filter(p => p.status !== "completed").map(project => (
                  <div key={project.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium">{project.title}</h4>
                      <Badge className={getStatusColor(project.status)}>
                        {project.status.replace('-', ' ')}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Client:</span>
                        <p className="font-medium">{project.client}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Revisions:</span>
                        <p className="font-medium">{project.revisions}/{project.maxRevisions}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Deadline:</span>
                        <p className="font-medium">{project.deadline}</p>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <Button variant="outline" size="sm">
                        Request Feedback
                      </Button>
                      <Button variant="outline" size="sm">
                        Send for Approval
                      </Button>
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

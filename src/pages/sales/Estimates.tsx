import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { 
  Calculator, Plus, Search, Send, Eye, Edit, Copy, DollarSign,
  Clock, CheckCircle, FileText, TrendingUp, BarChart3, Calendar
} from "lucide-react";

const mockEstimates = [
  {
    id: "EST-001",
    title: "Website Development Estimate",
    client: "TechCorp Inc.",
    status: "sent",
    totalAmount: 45000,
    createdDate: "2024-01-20",
    expiryDate: "2024-02-19",
    items: [
      { name: "UI/UX Design", quantity: 80, rate: 125, amount: 10000 },
      { name: "Frontend Development", quantity: 120, rate: 150, amount: 18000 },
      { name: "Backend Development", quantity: 100, rate: 160, amount: 16000 },
      { name: "Testing & QA", quantity: 20, rate: 50, amount: 1000 }
    ],
    template: "Web Development",
    assignedTo: "Sarah Johnson",
    notes: "Includes responsive design and basic SEO"
  },
  {
    id: "EST-002",
    title: "Mobile App Development",
    client: "StartupCo",
    status: "draft",
    totalAmount: 75000,
    createdDate: "2024-01-22",
    expiryDate: "2024-02-21",
    items: [
      { name: "App Design", quantity: 60, rate: 140, amount: 8400 },
      { name: "iOS Development", quantity: 200, rate: 180, amount: 36000 },
      { name: "Android Development", quantity: 180, rate: 170, amount: 30600 }
    ],
    template: "Mobile App",
    assignedTo: "Alex Rodriguez",
    notes: "Cross-platform compatibility required"
  },
  {
    id: "EST-003",
    title: "E-commerce Platform",
    client: "Retail Store",
    status: "approved",
    totalAmount: 95000,
    createdDate: "2024-01-15",
    expiryDate: "2024-02-14",
    items: [
      { name: "Platform Setup", quantity: 40, rate: 200, amount: 8000 },
      { name: "Custom Features", quantity: 300, rate: 175, amount: 52500 },
      { name: "Payment Integration", quantity: 80, rate: 160, amount: 12800 },
      { name: "Training & Support", quantity: 50, rate: 100, amount: 5000 }
    ],
    template: "E-commerce",
    assignedTo: "Emily Chen",
    notes: "Multi-vendor marketplace functionality"
  }
];

const estimateTemplates = [
  {
    id: "TEMP-001",
    name: "Web Development",
    category: "Development",
    items: [
      { name: "UI/UX Design", rate: 125, unit: "hour" },
      { name: "Frontend Development", rate: 150, unit: "hour" },
      { name: "Backend Development", rate: 160, unit: "hour" },
      { name: "Testing & QA", rate: 50, unit: "hour" }
    ],
    markup: 15
  },
  {
    id: "TEMP-002",
    name: "Mobile App",
    category: "Development",
    items: [
      { name: "App Design", rate: 140, unit: "hour" },
      { name: "iOS Development", rate: 180, unit: "hour" },
      { name: "Android Development", rate: 170, unit: "hour" }
    ],
    markup: 20
  },
  {
    id: "TEMP-003",
    name: "Digital Marketing",
    category: "Marketing",
    items: [
      { name: "Strategy Development", rate: 200, unit: "hour" },
      { name: "Content Creation", rate: 100, unit: "hour" },
      { name: "Campaign Management", rate: 150, unit: "hour" }
    ],
    markup: 25
  }
];

export default function Estimates() {
  const [view, setView] = useState("estimates");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<string>("");

  const filteredEstimates = mockEstimates.filter(estimate => {
    const matchesSearch = estimate.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         estimate.client.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || estimate.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "draft": return "bg-gray-100 text-gray-800";
      case "sent": return "bg-blue-100 text-blue-800";
      case "approved": return "bg-green-100 text-green-800";
      case "rejected": return "bg-red-100 text-red-800";
      case "expired": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const estimateStats = {
    totalEstimates: mockEstimates.length,
    sentEstimates: mockEstimates.filter(e => e.status !== "draft").length,
    approvedEstimates: mockEstimates.filter(e => e.status === "approved").length,
    totalValue: mockEstimates.reduce((sum, e) => sum + e.totalAmount, 0),
    avgValue: Math.round(mockEstimates.reduce((sum, e) => sum + e.totalAmount, 0) / mockEstimates.length)
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Estimates</h1>
          <p className="text-muted-foreground">Create and send project estimates</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              New Estimate
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Estimate</DialogTitle>
              <DialogDescription>Start with a template or create from scratch</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Estimate Title</label>
                  <Input placeholder="Enter estimate title" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Client</label>
                  <Input placeholder="Client name" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Template</label>
                  <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select template" />
                    </SelectTrigger>
                    <SelectContent>
                      {estimateTemplates.map(template => (
                        <SelectItem key={template.id} value={template.id}>
                          {template.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Valid Until</label>
                  <Input type="date" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Notes</label>
                <Textarea placeholder="Additional notes or terms..." />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>Cancel</Button>
              <Button onClick={() => setIsCreateDialogOpen(false)}>Create Estimate</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Estimate Stats */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Estimates</CardTitle>
            <Calculator className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{estimateStats.totalEstimates}</div>
            <p className="text-xs text-muted-foreground">All estimates</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sent</CardTitle>
            <Send className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{estimateStats.sentEstimates}</div>
            <p className="text-xs text-muted-foreground">Delivered to clients</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Approved</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{estimateStats.approvedEstimates}</div>
            <p className="text-xs text-muted-foreground">Client approved</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Value</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${estimateStats.totalValue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Combined value</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Value</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${estimateStats.avgValue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Per estimate</p>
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
                placeholder="Search estimates..."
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
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="sent">Sent</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
                <SelectItem value="expired">Expired</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Main Content Tabs */}
      <Tabs value={view} onValueChange={setView}>
        <TabsList>
          <TabsTrigger value="estimates">Estimates</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="calculator">Cost Calculator</TabsTrigger>
        </TabsList>

        <TabsContent value="estimates" className="space-y-4">
          <div className="grid gap-6">
            {filteredEstimates.map(estimate => (
              <Card key={estimate.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Calculator className="w-5 h-5" />
                        {estimate.title}
                      </CardTitle>
                      <CardDescription>{estimate.client} • {estimate.assignedTo}</CardDescription>
                    </div>
                    <Badge className={getStatusColor(estimate.status)}>
                      {estimate.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Total Amount:</span>
                      <p className="font-medium text-lg">${estimate.totalAmount.toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Created:</span>
                      <p className="font-medium">{estimate.createdDate}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Expires:</span>
                      <p className="font-medium">{estimate.expiryDate}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Items:</span>
                      <p className="font-medium">{estimate.items.length} line items</p>
                    </div>
                  </div>

                  <div>
                    <span className="text-sm text-muted-foreground">Line Items:</span>
                    <div className="mt-2 space-y-2">
                      {estimate.items.slice(0, 3).map((item, index) => (
                        <div key={index} className="flex justify-between text-sm p-2 bg-muted rounded">
                          <span>{item.name}</span>
                          <span className="font-medium">${item.amount.toLocaleString()}</span>
                        </div>
                      ))}
                      {estimate.items.length > 3 && (
                        <div className="text-xs text-muted-foreground">+{estimate.items.length - 3} more items</div>
                      )}
                    </div>
                  </div>

                  {estimate.notes && (
                    <div className="p-3 bg-muted rounded-lg">
                      <p className="text-sm">{estimate.notes}</p>
                    </div>
                  )}

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4 mr-2" />
                      View
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                    <Button variant="outline" size="sm">
                      <Send className="w-4 h-4 mr-2" />
                      Send
                    </Button>
                    <Button variant="outline" size="sm">
                      <Copy className="w-4 h-4 mr-2" />
                      Duplicate
                    </Button>
                    {estimate.status === "approved" && (
                      <Button size="sm">
                        <FileText className="w-4 h-4 mr-2" />
                        Convert to Invoice
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="templates" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            {estimateTemplates.map(template => (
              <Card key={template.id}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    {template.name}
                  </CardTitle>
                  <CardDescription>{template.category} • {template.markup}% markup</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <span className="text-sm text-muted-foreground">Default Items:</span>
                    <div className="mt-2 space-y-2">
                      {template.items.map((item, index) => (
                        <div key={index} className="flex justify-between text-sm p-2 bg-muted rounded">
                          <span>{item.name}</span>
                          <span className="font-medium">${item.rate}/{item.unit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Eye className="w-4 h-4 mr-2" />
                      Preview
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                    <Button size="sm">
                      <Plus className="w-4 h-4 mr-2" />
                      Use Template
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="calculator" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Dynamic Cost Calculator</CardTitle>
              <CardDescription>Calculate project costs based on scope and timeline</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Project Type</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select project type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="web">Web Development</SelectItem>
                        <SelectItem value="mobile">Mobile App</SelectItem>
                        <SelectItem value="ecommerce">E-commerce</SelectItem>
                        <SelectItem value="marketing">Digital Marketing</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Project Complexity</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select complexity" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="simple">Simple (1x)</SelectItem>
                        <SelectItem value="medium">Medium (1.5x)</SelectItem>
                        <SelectItem value="complex">Complex (2x)</SelectItem>
                        <SelectItem value="enterprise">Enterprise (3x)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Timeline (weeks)</label>
                    <Input type="number" placeholder="Project duration" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Team Size</label>
                    <Input type="number" placeholder="Number of team members" />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-muted rounded-lg">
                    <h4 className="font-medium mb-2">Estimated Cost Breakdown</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Base Cost:</span>
                        <span>$0</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Complexity Multiplier:</span>
                        <span>×1</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Timeline Adjustment:</span>
                        <span>$0</span>
                      </div>
                      <div className="border-t pt-2 flex justify-between font-medium">
                        <span>Total Estimate:</span>
                        <span>$0</span>
                      </div>
                    </div>
                  </div>
                  <Button className="w-full">
                    <Calculator className="w-4 h-4 mr-2" />
                    Generate Estimate
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

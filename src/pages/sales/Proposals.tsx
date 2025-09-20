import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  FileText, Plus, Search, Send, Eye, Edit, Copy, Download,
  Calendar, DollarSign, TrendingUp, CheckCircle, Clock,
  Users, Mail, Signature, BarChart3, Filter, MoreHorizontal
} from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const mockProposals = [
  {
    id: "PROP-001",
    title: "Website Development Project",
    client: "TechCorp Inc.",
    clientContact: "john.doe@techcorp.com",
    status: "sent",
    value: 75000,
    createdDate: "2024-01-15",
    expiryDate: "2024-02-14",
    lastViewed: "2024-01-20T14:30:00",
    viewCount: 8,
    template: "Web Development Standard",
    assignedTo: "Sarah Johnson",
    signatureStatus: "pending",
    conversionProbability: 85,
    followUpDate: "2024-01-25",
    description: "Complete website development with modern UI/UX design"
  },
  {
    id: "PROP-002",
    title: "Digital Marketing Campaign",
    client: "StartupCo",
    clientContact: "maria@startupco.com",
    status: "draft",
    value: 45000,
    createdDate: "2024-01-18",
    expiryDate: "2024-02-17",
    lastViewed: null,
    viewCount: 0,
    template: "Marketing Campaign Template",
    assignedTo: "Alex Rodriguez",
    signatureStatus: "not_sent",
    conversionProbability: 65,
    followUpDate: "2024-01-30",
    description: "6-month comprehensive digital marketing strategy"
  },
  {
    id: "PROP-003",
    title: "Brand Identity Package",
    client: "Design Studio",
    clientContact: "creative@designstudio.com",
    status: "accepted",
    value: 25000,
    createdDate: "2024-01-10",
    expiryDate: "2024-02-09",
    lastViewed: "2024-01-22T09:15:00",
    viewCount: 12,
    template: "Branding Package Template",
    assignedTo: "Emily Chen",
    signatureStatus: "signed",
    conversionProbability: 100,
    followUpDate: null,
    description: "Complete brand identity including logo, guidelines, and assets"
  },
  {
    id: "PROP-004",
    title: "Mobile App Development",
    client: "FinTech Solutions",
    clientContact: "cto@fintech.io",
    status: "rejected",
    value: 120000,
    createdDate: "2024-01-05",
    expiryDate: "2024-02-04",
    lastViewed: "2024-01-16T11:20:00",
    viewCount: 5,
    template: "Mobile App Template",
    assignedTo: "David Wilson",
    signatureStatus: "declined",
    conversionProbability: 0,
    followUpDate: null,
    description: "Cross-platform mobile banking application"
  },
  {
    id: "PROP-005",
    title: "E-commerce Platform",
    client: "Retail Chain",
    clientContact: "manager@retailchain.com",
    status: "under_review",
    value: 95000,
    createdDate: "2024-01-20",
    expiryDate: "2024-02-19",
    lastViewed: "2024-01-23T16:45:00",
    viewCount: 15,
    template: "E-commerce Template",
    assignedTo: "Lisa Park",
    signatureStatus: "pending",
    conversionProbability: 70,
    followUpDate: "2024-01-28",
    description: "Multi-vendor e-commerce platform with inventory management"
  }
];

const proposalTemplates = [
  {
    id: "TEMP-001",
    name: "Web Development Standard",
    category: "Development",
    description: "Standard web development proposal template",
    sections: ["Executive Summary", "Project Scope", "Timeline", "Pricing", "Terms"],
    usageCount: 25,
    avgConversion: 78
  },
  {
    id: "TEMP-002",
    name: "Marketing Campaign Template",
    category: "Marketing",
    description: "Digital marketing campaign proposal",
    sections: ["Campaign Overview", "Strategy", "Deliverables", "Budget", "ROI Projections"],
    usageCount: 18,
    avgConversion: 65
  },
  {
    id: "TEMP-003",
    name: "Branding Package Template",
    category: "Design",
    description: "Complete branding solution proposal",
    sections: ["Brand Analysis", "Design Approach", "Deliverables", "Timeline", "Investment"],
    usageCount: 32,
    avgConversion: 82
  },
  {
    id: "TEMP-004",
    name: "Mobile App Template",
    category: "Development",
    description: "Mobile application development proposal",
    sections: ["App Overview", "Features", "Development Phases", "Technology Stack", "Pricing"],
    usageCount: 15,
    avgConversion: 60
  }
];

const proposalAnalytics = [
  { month: "Jan 2024", sent: 12, viewed: 45, accepted: 8, rejected: 2, pending: 2 },
  { month: "Dec 2023", sent: 15, viewed: 52, accepted: 10, rejected: 3, pending: 2 },
  { month: "Nov 2023", sent: 10, viewed: 38, accepted: 6, rejected: 2, pending: 2 }
];

export default function Proposals() {
  const [view, setView] = useState("proposals");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedProposal, setSelectedProposal] = useState<typeof mockProposals[0] | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const filteredProposals = mockProposals.filter(proposal => {
    const matchesSearch = proposal.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         proposal.client.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || proposal.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "draft": return "bg-gray-100 text-gray-800";
      case "sent": return "bg-blue-100 text-blue-800";
      case "under_review": return "bg-yellow-100 text-yellow-800";
      case "accepted": return "bg-green-100 text-green-800";
      case "rejected": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getSignatureStatusColor = (status: string) => {
    switch (status) {
      case "signed": return "bg-green-100 text-green-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "declined": return "bg-red-100 text-red-800";
      case "not_sent": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const formatDateTime = (dateTime: string) => {
    const date = new Date(dateTime);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const proposalStats = {
    totalProposals: mockProposals.length,
    sentProposals: mockProposals.filter(p => p.status !== "draft").length,
    acceptedProposals: mockProposals.filter(p => p.status === "accepted").length,
    totalValue: mockProposals.reduce((sum, p) => sum + p.value, 0),
    conversionRate: Math.round((mockProposals.filter(p => p.status === "accepted").length / mockProposals.filter(p => p.status !== "draft").length) * 100),
    avgValue: Math.round(mockProposals.reduce((sum, p) => sum + p.value, 0) / mockProposals.length)
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Proposals</h1>
          <p className="text-muted-foreground">Create and manage business proposals</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <BarChart3 className="w-4 h-4 mr-2" />
            Analytics
          </Button>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                New Proposal
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Proposal</DialogTitle>
                <DialogDescription>Start with a template or create from scratch</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Proposal Title</label>
                    <Input placeholder="Enter proposal title" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Client</label>
                    <Input placeholder="Client name" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Template</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select template" />
                      </SelectTrigger>
                      <SelectContent>
                        {proposalTemplates.map(template => (
                          <SelectItem key={template.id} value={template.id}>
                            {template.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Expiry Date</label>
                    <Input type="date" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Description</label>
                  <Textarea placeholder="Brief description of the proposal..." />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Estimated Value</label>
                  <Input type="number" placeholder="Proposal value" />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>Cancel</Button>
                <Button onClick={() => setIsCreateDialogOpen(false)}>Create Proposal</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Proposal Stats */}
      <div className="grid gap-4 md:grid-cols-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Proposals</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{proposalStats.totalProposals}</div>
            <p className="text-xs text-muted-foreground">All proposals</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sent</CardTitle>
            <Send className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{proposalStats.sentProposals}</div>
            <p className="text-xs text-muted-foreground">Delivered to clients</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Accepted</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{proposalStats.acceptedProposals}</div>
            <p className="text-xs text-muted-foreground">Successful proposals</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Value</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${proposalStats.totalValue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Combined value</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{proposalStats.conversionRate}%</div>
            <p className="text-xs text-muted-foreground">Success rate</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Value</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${proposalStats.avgValue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Per proposal</p>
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
                placeholder="Search proposals..."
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
                <SelectItem value="under_review">Under Review</SelectItem>
                <SelectItem value="accepted">Accepted</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Main Content Tabs */}
      <Tabs value={view} onValueChange={setView}>
        <TabsList>
          <TabsTrigger value="proposals">Proposals</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="follow-ups">Follow-ups</TabsTrigger>
        </TabsList>

        <TabsContent value="proposals" className="space-y-4">
          <div className="grid gap-6">
            {filteredProposals.map(proposal => (
              <Card key={proposal.id} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setSelectedProposal(proposal)}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <FileText className="w-5 h-5" />
                        {proposal.title}
                      </CardTitle>
                      <CardDescription>{proposal.client} • {proposal.assignedTo}</CardDescription>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Badge className={getStatusColor(proposal.status)}>
                        {proposal.status.replace('_', ' ')}
                      </Badge>
                      <Badge className={getSignatureStatusColor(proposal.signatureStatus)} variant="outline">
                        {proposal.signatureStatus.replace('_', ' ')}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{proposal.description}</p>
                  
                  <div className="grid grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Value:</span>
                      <p className="font-medium">${proposal.value.toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Created:</span>
                      <p className="font-medium">{proposal.createdDate}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Expires:</span>
                      <p className="font-medium">{proposal.expiryDate}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Views:</span>
                      <p className="font-medium">{proposal.viewCount}</p>
                    </div>
                  </div>

                  {proposal.conversionProbability > 0 && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Conversion Probability</span>
                        <span>{proposal.conversionProbability}%</span>
                      </div>
                      <Progress value={proposal.conversionProbability} className="h-2" />
                    </div>
                  )}

                  {proposal.lastViewed && (
                    <div className="p-3 bg-muted rounded-lg">
                      <div className="flex items-center gap-2 text-sm">
                        <Eye className="w-4 h-4" />
                        <span>Last viewed: {formatDateTime(proposal.lastViewed)}</span>
                      </div>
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
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem>
                          <Copy className="w-4 h-4 mr-2" />
                          Duplicate
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Download className="w-4 h-4 mr-2" />
                          Download PDF
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Signature className="w-4 h-4 mr-2" />
                          Request Signature
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="templates" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            {proposalTemplates.map(template => (
              <Card key={template.id}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    {template.name}
                  </CardTitle>
                  <CardDescription>{template.category} • {template.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Usage Count:</span>
                      <p className="font-medium">{template.usageCount}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Avg Conversion:</span>
                      <p className="font-medium">{template.avgConversion}%</p>
                    </div>
                  </div>

                  <div>
                    <span className="text-sm text-muted-foreground">Sections:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {template.sections.map(section => (
                        <Badge key={section} variant="outline" className="text-xs">
                          {section}
                        </Badge>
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

        <TabsContent value="analytics" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Proposal Performance Analytics</CardTitle>
              <CardDescription>Track conversion rates and proposal metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {proposalAnalytics.map(month => (
                  <div key={month.month} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-medium">{month.month}</h4>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-green-600" />
                        <span className="font-bold text-green-600">
                          {Math.round((month.accepted / month.sent) * 100)}% conversion
                        </span>
                      </div>
                    </div>
                    <div className="grid grid-cols-5 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Sent:</span>
                        <p className="font-medium">{month.sent}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Viewed:</span>
                        <p className="font-medium">{month.viewed}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Accepted:</span>
                        <p className="font-medium text-green-600">{month.accepted}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Rejected:</span>
                        <p className="font-medium text-red-600">{month.rejected}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Pending:</span>
                        <p className="font-medium text-yellow-600">{month.pending}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="follow-ups" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Automated Follow-up Sequences</CardTitle>
              <CardDescription>Manage follow-up schedules and sequences</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockProposals.filter(p => p.followUpDate && p.status !== "accepted" && p.status !== "rejected").map(proposal => (
                  <div key={proposal.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-medium">{proposal.title}</h4>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{proposal.client}</span>
                          <span>•</span>
                          <span>Follow-up: {proposal.followUpDate}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge className={getStatusColor(proposal.status)}>
                        {proposal.status.replace('_', ' ')}
                      </Badge>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Mail className="w-4 h-4 mr-2" />
                          Send Now
                        </Button>
                        <Button variant="outline" size="sm">
                          <Calendar className="w-4 h-4 mr-2" />
                          Reschedule
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Proposal Detail Dialog */}
      {selectedProposal && (
        <Dialog open={!!selectedProposal} onOpenChange={() => setSelectedProposal(null)}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                {selectedProposal.title}
                <Badge className={getStatusColor(selectedProposal.status)}>
                  {selectedProposal.status.replace('_', ' ')}
                </Badge>
              </DialogTitle>
              <DialogDescription>
                {selectedProposal.client} • ${selectedProposal.value.toLocaleString()}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-6 py-4">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Proposal Details</h4>
                    <p className="text-sm text-muted-foreground">{selectedProposal.description}</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Timeline</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <span className="text-muted-foreground">Created:</span>
                        <p>{selectedProposal.createdDate}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Expires:</span>
                        <p>{selectedProposal.expiryDate}</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Engagement Metrics</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <span className="text-muted-foreground">Views:</span>
                        <p className="font-medium">{selectedProposal.viewCount}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Last Viewed:</span>
                        <p className="font-medium">
                          {selectedProposal.lastViewed ? formatDateTime(selectedProposal.lastViewed) : 'Never'}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Signature Status</h4>
                    <Badge className={getSignatureStatusColor(selectedProposal.signatureStatus)}>
                      {selectedProposal.signatureStatus.replace('_', ' ')}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline">
                <Edit className="w-4 h-4 mr-2" />
                Edit Proposal
              </Button>
              <Button variant="outline">
                <Send className="w-4 h-4 mr-2" />
                Send to Client
              </Button>
              <Button onClick={() => setSelectedProposal(null)}>Close</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

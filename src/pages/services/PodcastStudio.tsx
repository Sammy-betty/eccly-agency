import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { 
  Headphones, Plus, Search, Filter, Calendar, Clock, Mic, PlayCircle, 
  PauseCircle, Volume2, Upload, Download, Settings, Edit, Trash2, 
  Music, Radio, Users, DollarSign, CheckCircle, AlertCircle, MoreHorizontal,
  FileAudio, Waveform, Studio, Share2, Star
} from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

// Mock data for podcast projects
const mockPodcastProjects = [
  {
    id: "POD-001",
    title: "Tech Talk Weekly",
    client: "TechCorp Media",
    host: "Sarah Johnson",
    status: "recording",
    priority: "high",
    type: "series",
    episodes: 24,
    duration: "45 min",
    format: "interview",
    startDate: "2024-01-15",
    nextSession: "2024-01-25T14:00:00",
    budget: 15000,
    spent: 8500,
    progress: 65,
    description: "Weekly tech industry insights and interviews",
    equipment: ["Studio A", "Professional Mics", "Audio Interface"],
    postProduction: "editing",
    distribution: ["Spotify", "Apple Podcasts", "YouTube"]
  },
  {
    id: "POD-002", 
    title: "Business Success Stories",
    client: "Entrepreneur Hub",
    host: "Mike Wilson",
    status: "post-production",
    priority: "medium",
    type: "series",
    episodes: 12,
    duration: "30 min",
    format: "solo",
    startDate: "2024-01-10",
    nextSession: "2024-01-28T10:00:00",
    budget: 8000,
    spent: 6200,
    progress: 85,
    description: "Inspiring entrepreneurship stories and advice",
    equipment: ["Studio B", "Lavalier Mics", "Recording Software"],
    postProduction: "mixing",
    distribution: ["Spotify", "Google Podcasts"]
  },
  {
    id: "POD-003",
    title: "Health & Wellness Podcast",
    client: "WellLife Inc.",
    host: "Dr. Emily Davis",
    status: "planning",
    priority: "medium",
    type: "seasonal",
    episodes: 8,
    duration: "60 min",
    format: "panel",
    startDate: "2024-02-01",
    nextSession: "2024-02-05T09:00:00",
    budget: 12000,
    spent: 1500,
    progress: 15,
    description: "Medical professionals discuss health topics",
    equipment: ["Studio C", "Multi-Track Setup", "Video Recording"],
    postProduction: "planning",
    distribution: ["All Platforms", "YouTube Video"]
  },
  {
    id: "POD-004",
    title: "Creative Minds",
    client: "Art Collective",
    host: "Alex Thompson",
    status: "completed",
    priority: "low",
    type: "limited",
    episodes: 6,
    duration: "35 min",
    format: "conversation",
    startDate: "2023-12-01",
    nextSession: null,
    budget: 6000,
    spent: 5800,
    progress: 100,
    description: "Artists and designers share their creative process",
    equipment: ["Portable Setup", "Field Recording"],
    postProduction: "completed",
    distribution: ["Spotify", "Apple Podcasts", "SoundCloud"]
  }
];

const recordingSessions = [
  {
    id: "REC-001",
    project: "Tech Talk Weekly",
    episode: "Episode 24: AI Revolution",
    date: "2024-01-25",
    time: "14:00 - 16:00",
    studio: "Studio A",
    host: "Sarah Johnson",
    guests: ["Dr. AI Expert", "Tech Journalist"],
    status: "scheduled",
    duration: "120 min",
    equipment: ["4x Professional Mics", "Audio Interface", "Headphones"]
  },
  {
    id: "REC-002",
    project: "Business Success Stories", 
    episode: "Episode 12: Scaling Startups",
    date: "2024-01-24",
    time: "10:00 - 11:00",
    studio: "Studio B",
    host: "Mike Wilson",
    guests: [],
    status: "completed",
    duration: "60 min",
    equipment: ["Lavalier Mic", "Recording Software"]
  }
];

const equipmentInventory = [
  {
    id: "EQ-001",
    name: "Studio A - Professional Setup",
    type: "recording-studio",
    status: "available",
    location: "Room 101",
    equipment: ["4x Shure SM7B Mics", "Focusrite Interface", "Monitor Speakers", "Acoustic Treatment"],
    hourlyRate: 150,
    nextBooking: "2024-01-25T14:00:00"
  },
  {
    id: "EQ-002",
    name: "Studio B - Compact Setup",
    type: "recording-studio", 
    status: "booked",
    location: "Room 102",
    equipment: ["2x Audio-Technica Mics", "USB Interface", "Headphones", "Pop Filters"],
    hourlyRate: 100,
    nextBooking: "2024-01-24T10:00:00"
  },
  {
    id: "EQ-003",
    name: "Portable Recording Kit",
    type: "mobile-kit",
    status: "available",
    location: "Equipment Storage",
    equipment: ["Zoom H6 Recorder", "Wireless Mics", "Portable Stands", "Windshields"],
    hourlyRate: 75,
    nextBooking: null
  },
  {
    id: "EQ-004",
    name: "Video Podcast Setup",
    type: "video-studio",
    status: "maintenance", 
    location: "Room 103",
    equipment: ["4K Cameras", "Lighting Kit", "Green Screen", "Streaming Equipment"],
    hourlyRate: 200,
    nextBooking: "2024-01-30T09:00:00"
  }
];

const postProductionQueue = [
  {
    id: "PP-001",
    project: "Tech Talk Weekly",
    episode: "Episode 23",
    stage: "audio-editing",
    assignedTo: "Audio Engineer 1",
    priority: "high",
    deadline: "2024-01-26",
    progress: 75,
    estimatedHours: 8,
    actualHours: 6
  },
  {
    id: "PP-002",
    project: "Business Success Stories",
    episode: "Episode 11",
    stage: "mixing",
    assignedTo: "Audio Engineer 2", 
    priority: "medium",
    deadline: "2024-01-28",
    progress: 90,
    estimatedHours: 4,
    actualHours: 3.5
  }
];

export default function PodcastStudio() {
  const [view, setView] = useState("projects");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterType, setFilterType] = useState("all");
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<typeof mockPodcastProjects[0] | null>(null);

  const filteredProjects = mockPodcastProjects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.client.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || project.status === filterStatus;
    const matchesType = filterType === "all" || project.type === filterType;
    return matchesSearch && matchesStatus && matchesType;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "planning": return "bg-blue-100 text-blue-800";
      case "recording": return "bg-yellow-100 text-yellow-800";
      case "post-production": return "bg-orange-100 text-orange-800";
      case "completed": return "bg-green-100 text-green-800";
      case "on-hold": return "bg-red-100 text-red-800";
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

  const getEquipmentStatusColor = (status: string) => {
    switch (status) {
      case "available": return "bg-green-100 text-green-800";
      case "booked": return "bg-red-100 text-red-800";
      case "maintenance": return "bg-yellow-100 text-yellow-800";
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

  const podcastStats = {
    activeProjects: filteredProjects.filter(p => p.status !== "completed").length,
    totalEpisodes: filteredProjects.reduce((sum, p) => sum + p.episodes, 0),
    recordingSessions: recordingSessions.length,
    monthlyRevenue: filteredProjects.reduce((sum, p) => sum + p.spent, 0),
    equipmentUtilization: Math.round((equipmentInventory.filter(e => e.status === "booked").length / equipmentInventory.length) * 100)
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Podcast Studio</h1>
          <p className="text-muted-foreground">Professional podcast production and audio services</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Calendar className="w-4 h-4 mr-2" />
            Schedule Session
          </Button>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                New Project
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Podcast Project</DialogTitle>
                <DialogDescription>Set up a new podcast production project</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Project Title</label>
                    <Input placeholder="Enter podcast title" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Client</label>
                    <Input placeholder="Client name" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Description</label>
                  <Textarea placeholder="Project description..." />
                </div>
                <div className="grid grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Type</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="series">Series</SelectItem>
                        <SelectItem value="seasonal">Seasonal</SelectItem>
                        <SelectItem value="limited">Limited</SelectItem>
                        <SelectItem value="one-off">One-off</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Format</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Format" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="interview">Interview</SelectItem>
                        <SelectItem value="solo">Solo</SelectItem>
                        <SelectItem value="panel">Panel</SelectItem>
                        <SelectItem value="conversation">Conversation</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Episodes</label>
                    <Input type="number" placeholder="Number of episodes" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Duration</label>
                    <Input placeholder="e.g., 45 min" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Budget</label>
                    <Input type="number" placeholder="Project budget" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Start Date</label>
                    <Input type="date" />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>Cancel</Button>
                <Button onClick={() => setIsCreateDialogOpen(false)}>Create Project</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Podcast Stats */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
            <Radio className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{podcastStats.activeProjects}</div>
            <p className="text-xs text-muted-foreground">In production</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Episodes</CardTitle>
            <FileAudio className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{podcastStats.totalEpisodes}</div>
            <p className="text-xs text-muted-foreground">All projects</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Recording Sessions</CardTitle>
            <Mic className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{podcastStats.recordingSessions}</div>
            <p className="text-xs text-muted-foreground">This week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${podcastStats.monthlyRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">January 2024</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Equipment Usage</CardTitle>
            <Settings className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{podcastStats.equipmentUtilization}%</div>
            <p className="text-xs text-muted-foreground">Utilization rate</p>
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
                <SelectItem value="recording">Recording</SelectItem>
                <SelectItem value="post-production">Post-Production</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="series">Series</SelectItem>
                <SelectItem value="seasonal">Seasonal</SelectItem>
                <SelectItem value="limited">Limited</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Main Content Tabs */}
      <Tabs value={view} onValueChange={setView}>
        <TabsList>
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="sessions">Recording Sessions</TabsTrigger>
          <TabsTrigger value="equipment">Equipment</TabsTrigger>
          <TabsTrigger value="post-production">Post-Production</TabsTrigger>
        </TabsList>

        <TabsContent value="projects" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            {filteredProjects.map(project => (
              <Card key={project.id} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setSelectedProject(project)}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Headphones className="w-5 h-5" />
                        {project.title}
                      </CardTitle>
                      <CardDescription>{project.client} • {project.host}</CardDescription>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Badge className={getStatusColor(project.status)}>
                        {project.status.replace('-', ' ')}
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
                      <span className="text-muted-foreground">Type:</span>
                      <p className="font-medium">{project.type} • {project.format}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Episodes:</span>
                      <p className="font-medium">{project.episodes} × {project.duration}</p>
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

                  {project.nextSession && (
                    <div className="p-3 bg-muted rounded-lg">
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="w-4 h-4" />
                        <span>Next Session: {formatDateTime(project.nextSession)}</span>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <PlayCircle className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem>
                          <Edit className="w-4 h-4 mr-2" />
                          Edit Project
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Calendar className="w-4 h-4 mr-2" />
                          Schedule Session
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Share2 className="w-4 h-4 mr-2" />
                          Share Project
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="sessions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recording Sessions</CardTitle>
              <CardDescription>Scheduled and completed recording sessions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recordingSessions.map(session => (
                  <div key={session.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                        <Mic className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-medium">{session.episode}</h4>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{session.project}</span>
                          <span>•</span>
                          <span>{session.studio}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{session.date} • {session.time}</span>
                          <span>•</span>
                          <span>{session.duration}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex -space-x-2">
                        <Avatar className="h-6 w-6 border-2 border-background">
                          <AvatarFallback className="text-xs">
                            {getInitials(session.host)}
                          </AvatarFallback>
                        </Avatar>
                        {session.guests.map(guest => (
                          <Avatar key={guest} className="h-6 w-6 border-2 border-background">
                            <AvatarFallback className="text-xs">
                              {getInitials(guest)}
                            </AvatarFallback>
                          </Avatar>
                        ))}
                      </div>
                      <Badge className={session.status === "completed" ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800"}>
                        {session.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="equipment" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            {equipmentInventory.map(equipment => (
              <Card key={equipment.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Settings className="w-5 h-5" />
                        {equipment.name}
                      </CardTitle>
                      <CardDescription>{equipment.location}</CardDescription>
                    </div>
                    <Badge className={getEquipmentStatusColor(equipment.status)}>
                      {equipment.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <span className="text-sm text-muted-foreground">Equipment:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {equipment.equipment.map(item => (
                        <Badge key={item} variant="outline" className="text-xs">
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Hourly Rate:</span>
                      <p className="font-medium">${equipment.hourlyRate}/hour</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Type:</span>
                      <p className="font-medium">{equipment.type.replace('-', ' ')}</p>
                    </div>
                  </div>

                  {equipment.nextBooking && (
                    <div className="p-3 bg-muted rounded-lg">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="w-4 h-4" />
                        <span>Next Booking: {formatDateTime(equipment.nextBooking)}</span>
                      </div>
                    </div>
                  )}

                  <Button 
                    className="w-full" 
                    disabled={equipment.status !== "available"}
                  >
                    <Calendar className="w-4 h-4 mr-2" />
                    {equipment.status === "available" ? "Book Equipment" : "Not Available"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="post-production" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Post-Production Queue</CardTitle>
              <CardDescription>Audio editing and production pipeline</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {postProductionQueue.map(item => (
                  <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                        <Volume2 className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-medium">{item.episode}</h4>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{item.project}</span>
                          <span>•</span>
                          <span>{item.stage.replace('-', ' ')}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>Assigned to: {item.assignedTo}</span>
                          <span>•</span>
                          <span>Due: {item.deadline}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-sm">
                            <span>Progress</span>
                            <span>{item.progress}%</span>
                          </div>
                          <Progress value={item.progress} className="h-2 w-24" />
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {item.actualHours}h / {item.estimatedHours}h
                        </div>
                      </div>
                      <Badge className={getPriorityColor(item.priority)} variant="outline">
                        {item.priority}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Project Detail Dialog */}
      {selectedProject && (
        <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                {selectedProject.title}
                <Badge className={getStatusColor(selectedProject.status)}>
                  {selectedProject.status.replace('-', ' ')}
                </Badge>
              </DialogTitle>
              <DialogDescription>
                {selectedProject.client} • {selectedProject.host} • {selectedProject.type}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-6 py-4">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Project Details</h4>
                    <p className="text-sm text-muted-foreground">{selectedProject.description}</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Format & Schedule</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <span className="text-muted-foreground">Episodes:</span>
                        <p>{selectedProject.episodes}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Duration:</span>
                        <p>{selectedProject.duration}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Format:</span>
                        <p>{selectedProject.format}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Type:</span>
                        <p>{selectedProject.type}</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Budget & Progress</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Budget: ${selectedProject.budget.toLocaleString()}</span>
                        <span>Spent: ${selectedProject.spent.toLocaleString()}</span>
                      </div>
                      <Progress value={(selectedProject.spent / selectedProject.budget) * 100} className="h-2" />
                      <div className="flex items-center justify-between text-sm">
                        <span>Progress</span>
                        <span>{selectedProject.progress}%</span>
                      </div>
                      <Progress value={selectedProject.progress} className="h-2" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Production Status</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <span className="text-muted-foreground">Post-Production:</span>
                        <p>{selectedProject.postProduction}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Priority:</span>
                        <Badge className={getPriorityColor(selectedProject.priority)} variant="outline">
                          {selectedProject.priority}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-medium mb-2">Equipment</h4>
                <div className="flex flex-wrap gap-1">
                  {selectedProject.equipment.map(eq => (
                    <Badge key={eq} variant="outline" className="text-xs">
                      {eq}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-medium mb-2">Distribution Platforms</h4>
                <div className="flex flex-wrap gap-1">
                  {selectedProject.distribution.map(platform => (
                    <Badge key={platform} variant="outline" className="text-xs">
                      {platform}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline">
                <Edit className="w-4 h-4 mr-2" />
                Edit Project
              </Button>
              <Button variant="outline">
                <Calendar className="w-4 h-4 mr-2" />
                Schedule Session
              </Button>
              <Button onClick={() => setSelectedProject(null)}>Close</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

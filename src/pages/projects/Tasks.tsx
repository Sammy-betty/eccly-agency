import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/lib/supabase";
import { 
  CheckSquare, Plus, Search, Filter, Calendar, Clock, User, Flag, 
  MoreHorizontal, Edit, Trash2, PlayCircle, PauseCircle, Eye,
  ArrowRight, Timer, AlertCircle, CheckCircle, Users, Target,
  Download, FileText, Save, X
} from "lucide-react";

// Mock data for tasks
const mockTasks = [
  {
    id: "TASK-001",
    title: "Design new homepage layout",
    description: "Create wireframes and mockups for the new homepage design",
    project: "Website Redesign",
    assignee: "Sarah Johnson",
    reporter: "Mike Wilson",
    status: "todo",
    priority: "high",
    type: "Design",
    storyPoints: 8,
    timeEstimate: "16h",
    timeLogged: "0h",
    dueDate: "2024-02-15",
    createdDate: "2024-01-20",
    tags: ["UI/UX", "Homepage"],
    dependencies: [],
    watchers: ["Mike Wilson", "Emily Davis"]
  },
  {
    id: "TASK-002",
    title: "Implement user authentication",
    description: "Set up JWT authentication with login/logout functionality",
    project: "CRM Development", 
    assignee: "Alex Thompson",
    reporter: "Sarah Johnson",
    status: "in-progress",
    priority: "critical",
    type: "Development",
    storyPoints: 13,
    timeEstimate: "24h",
    timeLogged: "8h",
    dueDate: "2024-02-10",
    createdDate: "2024-01-18",
    tags: ["Backend", "Security"],
    dependencies: ["TASK-005"],
    watchers: ["Sarah Johnson"]
  },
  {
    id: "TASK-003",
    title: "Write API documentation",
    description: "Document all REST API endpoints with examples",
    project: "API Development",
    assignee: "Emily Davis",
    reporter: "Alex Thompson", 
    status: "in-review",
    priority: "medium",
    type: "Documentation",
    storyPoints: 5,
    timeEstimate: "12h",
    timeLogged: "10h",
    dueDate: "2024-02-08",
    createdDate: "2024-01-15",
    tags: ["Documentation", "API"],
    dependencies: ["TASK-002"],
    watchers: ["Alex Thompson", "Mike Wilson"]
  },
  {
    id: "TASK-004",
    title: "Database optimization",
    description: "Optimize slow queries and add proper indexing",
    project: "Performance",
    assignee: "Mike Wilson",
    reporter: "Sarah Johnson",
    status: "done",
    priority: "high",
    type: "Optimization",
    storyPoints: 8,
    timeEstimate: "16h", 
    timeLogged: "14h",
    dueDate: "2024-01-30",
    createdDate: "2024-01-10",
    tags: ["Database", "Performance"],
    dependencies: [],
    watchers: ["Sarah Johnson"]
  },
  {
    id: "TASK-005",
    title: "Setup project environment",
    description: "Configure development environment and CI/CD pipeline",
    project: "DevOps",
    assignee: "David Kim",
    reporter: "Mike Wilson",
    status: "done",
    priority: "critical",
    type: "Infrastructure",
    storyPoints: 13,
    timeEstimate: "20h",
    timeLogged: "18h",
    dueDate: "2024-01-25",
    createdDate: "2024-01-08",
    tags: ["DevOps", "CI/CD"],
    dependencies: [],
    watchers: ["Mike Wilson", "Alex Thompson"]
  },
  {
    id: "TASK-006",
    title: "Mobile app testing",
    description: "Comprehensive testing of mobile application across devices",
    project: "Mobile App",
    assignee: "Lisa Chen",
    reporter: "Emily Davis",
    status: "todo",
    priority: "medium",
    type: "Testing",
    storyPoints: 5,
    timeEstimate: "10h",
    timeLogged: "0h",
    dueDate: "2024-02-20",
    createdDate: "2024-01-22",
    tags: ["Mobile", "QA"],
    dependencies: ["TASK-002"],
    watchers: ["Emily Davis"]
  }
];

const taskColumns = [
  { id: "todo", title: "To Do", color: "bg-gray-500" },
  { id: "in-progress", title: "In Progress", color: "bg-blue-500" },
  { id: "in-review", title: "In Review", color: "bg-yellow-500" },
  { id: "done", title: "Done", color: "bg-green-500" }
];

const projects = ["Website Redesign", "CRM Development", "API Development", "Performance", "DevOps", "Mobile App"];
const priorities = ["low", "medium", "high", "critical"];
const taskTypes = ["Development", "Design", "Documentation", "Testing", "Optimization", "Infrastructure"];
const teamMembers = ["Sarah Johnson", "Alex Thompson", "Emily Davis", "Mike Wilson", "David Kim", "Lisa Chen"];

interface Task {
  id: string;
  title: string;
  description: string;
  project: string;
  assignee: string;
  reporter: string;
  status: 'todo' | 'in_progress' | 'review' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'critical';
  type: string;
  storyPoints: number;
  timeEstimate: string;
  timeLogged: string;
  dueDate: string;
  createdDate: string;
  tags: string[];
  dependencies: string[];
  watchers: string[];
}

interface Project {
  id: string;
  name: string;
  status: string;
  progress: number;
}

export default function Tasks() {
  const [view, setView] = useState("kanban");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterProject, setFilterProject] = useState("all");
  const [filterAssignee, setFilterAssignee] = useState("all");
  const [filterPriority, setFilterPriority] = useState("all");
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    project: '',
    assignee: '',
    priority: 'medium',
    type: 'Development',
    dueDate: '',
    timeEstimate: '',
    storyPoints: 1
  });

  // Load data on component mount
  useEffect(() => {
    loadTasks();
    loadProjects();
  }, []);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('project_tasks')
        .select(`
          *,
          projects(name),
          assigned_user:user_profiles!tasks_assigned_to_fkey(full_name),
          created_user:user_profiles!tasks_created_by_fkey(full_name)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;

      const formattedTasks: Task[] = data?.map(task => ({
        id: task.id,
        title: task.title,
        description: task.description || '',
        project: task.projects?.name || 'No Project',
        assignee: task.assigned_user?.full_name || 'Unassigned',
        reporter: task.created_user?.full_name || 'Unknown',
        status: task.status,
        priority: task.priority,
        type: 'Development', // Default type
        storyPoints: 1, // Default story points
        timeEstimate: `${task.estimated_hours || 0}h`,
        timeLogged: `${task.actual_hours || 0}h`,
        dueDate: task.due_date ? new Date(task.due_date).toISOString().split('T')[0] : '',
        createdDate: new Date(task.created_at).toISOString().split('T')[0],
        tags: [],
        dependencies: [],
        watchers: []
      })) || [];

      setTasks(formattedTasks);
    } catch (error) {
      console.error('Error loading tasks:', error);
      toast({
        title: "Error",
        description: "Failed to load tasks",
        variant: "destructive"
      });
      // Fallback to mock data
      setTasks(mockTasks);
    } finally {
      setLoading(false);
    }
  };

  const loadProjects = async () => {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('id, name, status, progress')
        .order('name');

      if (error) throw error;

      setProjects(data || []);
    } catch (error) {
      console.error('Error loading projects:', error);
      // Fallback to mock data
      setProjects([
        { id: '1', name: 'Website Redesign', status: 'active', progress: 65 },
        { id: '2', name: 'Mobile App Development', status: 'active', progress: 30 },
        { id: '3', name: 'Marketing Campaign Q1', status: 'planning', progress: 0 }
      ]);
    }
  };

  const createTask = async () => {
    try {
      if (!newTask.title || !newTask.project) {
        toast({
          title: "Validation Error",
          description: "Please fill in all required fields",
          variant: "destructive"
        });
        return;
      }

      const selectedProject = projects.find(p => p.name === newTask.project);
      
      const { data, error } = await supabase
        .from('project_tasks')
        .insert({
          title: newTask.title,
          description: newTask.description,
          project_id: selectedProject?.id,
          status: 'todo',
          priority: newTask.priority,
          due_date: newTask.dueDate ? new Date(newTask.dueDate).toISOString() : null,
          estimated_hours: parseFloat(newTask.timeEstimate) || 0,
          actual_hours: 0,
          created_by: '00000000-0000-0000-0000-000000000001' // Current user ID
        })
        .select()
        .single();

      if (error) throw error;

      toast({
        title: "Success",
        description: "Task created successfully"
      });

      setNewTask({
        title: '',
        description: '',
        project: '',
        assignee: '',
        priority: 'medium',
        type: 'Development',
        dueDate: '',
        timeEstimate: '',
        storyPoints: 1
      });
      setIsCreateDialogOpen(false);
      loadTasks();
    } catch (error) {
      console.error('Error creating task:', error);
      toast({
        title: "Error",
        description: "Failed to create task",
        variant: "destructive"
      });
    }
  };

  const updateTaskStatus = async (taskId: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('project_tasks')
        .update({ status: newStatus })
        .eq('id', taskId);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Task status updated"
      });

      loadTasks();
    } catch (error) {
      console.error('Error updating task:', error);
      toast({
        title: "Error",
        description: "Failed to update task",
        variant: "destructive"
      });
    }
  };

  const deleteTask = async (taskId: string) => {
    try {
      const { error } = await supabase
        .from('project_tasks')
        .delete()
        .eq('id', taskId);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Task deleted successfully"
      });

      loadTasks();
    } catch (error) {
      console.error('Error deleting task:', error);
      toast({
        title: "Error",
        description: "Failed to delete task",
        variant: "destructive"
      });
    }
  };

  const exportTasksToPDF = () => {
    // Create a simple PDF export functionality
    const taskData = filteredTasks.map(task => ({
      'Task ID': task.id,
      'Title': task.title,
      'Project': task.project,
      'Assignee': task.assignee,
      'Status': task.status,
      'Priority': task.priority,
      'Due Date': task.dueDate,
      'Time Estimate': task.timeEstimate,
      'Time Logged': task.timeLogged
    }));

    // Convert to CSV for now (can be enhanced to actual PDF)
    const csvContent = [
      Object.keys(taskData[0]).join(','),
      ...taskData.map(row => Object.values(row).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tasks-export-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);

    toast({
      title: "Export Complete",
      description: "Tasks exported successfully"
    });
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesProject = filterProject === "all" || task.project === filterProject;
    const matchesAssignee = filterAssignee === "all" || task.assignee === filterAssignee;
    const matchesPriority = filterPriority === "all" || task.priority === filterPriority;
    return matchesSearch && matchesProject && matchesAssignee && matchesPriority;
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical": return "bg-red-100 text-red-800";
      case "high": return "bg-orange-100 text-orange-800";
      case "medium": return "bg-yellow-100 text-yellow-800";
      case "low": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "todo": return "bg-gray-100 text-gray-800";
      case "in-progress": return "bg-blue-100 text-blue-800";
      case "in-review": return "bg-yellow-100 text-yellow-800";
      case "done": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const getProgressPercentage = (timeLogged: string, timeEstimate: string) => {
    const logged = parseInt(timeLogged.replace('h', ''));
    const estimated = parseInt(timeEstimate.replace('h', ''));
    return Math.min((logged / estimated) * 100, 100);
  };

  const TaskCard = ({ task }: { task: Task }) => (
    <Card 
      className="mb-3 cursor-pointer hover:shadow-md transition-shadow" 
      onClick={() => setSelectedTask(task)}
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData('text/plain', JSON.stringify({ taskId: task.id, currentStatus: task.status }));
      }}
    >
      <CardContent className="p-4">
        <div className="space-y-3">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h4 className="font-medium text-sm">{task.title}</h4>
              <p className="text-xs text-muted-foreground mt-1">{task.id}</p>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                  <MoreHorizontal className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={(e) => {
                  e.stopPropagation();
                  setEditingTask(task);
                  setIsEditDialogOpen(true);
                }}>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Task
                </DropdownMenuItem>
                <DropdownMenuItem onClick={(e) => {
                  e.stopPropagation();
                  setSelectedTask(task);
                }}>
                  <Eye className="w-4 h-4 mr-2" />
                  View Details
                </DropdownMenuItem>
                <DropdownMenuItem onClick={(e) => {
                  e.stopPropagation();
                  updateTaskStatus(task.id, task.status === 'todo' ? 'in_progress' : 'todo');
                }}>
                  <PlayCircle className="w-4 h-4 mr-2" />
                  {task.status === 'todo' ? 'Start Task' : 'Toggle Status'}
                </DropdownMenuItem>
                <DropdownMenuItem 
                  className="text-red-600"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (confirm('Are you sure you want to delete this task?')) {
                      deleteTask(task.id);
                    }
                  }}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="flex items-center gap-2">
            <Badge className={getPriorityColor(task.priority)} variant="outline">
              {task.priority}
            </Badge>
            <Badge variant="outline" className="text-xs">
              {task.type}
            </Badge>
          </div>

          <p className="text-xs text-muted-foreground line-clamp-2">{task.description}</p>

          {task.timeEstimate && (
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1">
                  <Timer className="w-3 h-3" />
                  {task.timeLogged} / {task.timeEstimate}
                </span>
                <span>{Math.round(getProgressPercentage(task.timeLogged, task.timeEstimate))}%</span>
              </div>
              <Progress value={getProgressPercentage(task.timeLogged, task.timeEstimate)} className="h-1" />
            </div>
          )}

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Avatar className="h-6 w-6">
                <AvatarFallback className="text-xs">
                  {getInitials(task.assignee)}
                </AvatarFallback>
              </Avatar>
              <span className="text-xs">{task.assignee.split(' ')[0]}</span>
            </div>
            
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="w-3 h-3" />
              {task.dueDate}
            </div>
          </div>

          {task.dependencies.length > 0 && (
            <div className="text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <ArrowRight className="w-3 h-3" />
                Depends on: {task.dependencies.join(', ')}
              </span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );

  const taskStats = {
    total: filteredTasks.length,
    todo: filteredTasks.filter(t => t.status === "todo").length,
    inProgress: filteredTasks.filter(t => t.status === "in-progress").length,
    inReview: filteredTasks.filter(t => t.status === "in-review").length,
    done: filteredTasks.filter(t => t.status === "done").length,
    overdue: filteredTasks.filter(t => new Date(t.dueDate) < new Date() && t.status !== "done").length
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Task Management</h1>
          <p className="text-muted-foreground">Manage and track project tasks across all teams</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={exportTasksToPDF}>
            <Download className="w-4 h-4 mr-2" />
            Export Tasks
          </Button>
          <Button variant="outline">
            <Timer className="w-4 h-4 mr-2" />
            Time Tracking
          </Button>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Create Task
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Task</DialogTitle>
                <DialogDescription>Add a new task to your project workflow</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Task Title *</Label>
                    <Input 
                      id="title"
                      placeholder="Enter task title" 
                      value={newTask.title}
                      onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="project">Project *</Label>
                    <Select value={newTask.project} onValueChange={(value) => setNewTask({...newTask, project: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select project" />
                      </SelectTrigger>
                      <SelectContent>
                        {projects.map(project => (
                          <SelectItem key={project.id} value={project.name}>{project.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea 
                    id="description"
                    placeholder="Describe the task..." 
                    value={newTask.description}
                    onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="assignee">Assignee</Label>
                    <Select value={newTask.assignee} onValueChange={(value) => setNewTask({...newTask, assignee: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Assign to" />
                      </SelectTrigger>
                      <SelectContent>
                        {teamMembers.map(member => (
                          <SelectItem key={member} value={member}>{member}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="priority">Priority</Label>
                    <Select value={newTask.priority} onValueChange={(value) => setNewTask({...newTask, priority: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Priority" />
                      </SelectTrigger>
                      <SelectContent>
                        {priorities.map(priority => (
                          <SelectItem key={priority} value={priority}>
                            {priority.charAt(0).toUpperCase() + priority.slice(1)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="type">Type</Label>
                    <Select value={newTask.type} onValueChange={(value) => setNewTask({...newTask, type: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Type" />
                      </SelectTrigger>
                      <SelectContent>
                        {taskTypes.map(type => (
                          <SelectItem key={type} value={type}>{type}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dueDate">Due Date</Label>
                    <Input 
                      id="dueDate"
                      type="date" 
                      value={newTask.dueDate}
                      onChange={(e) => setNewTask({...newTask, dueDate: e.target.value})}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="timeEstimate">Time Estimate (hours)</Label>
                    <Input 
                      id="timeEstimate"
                      type="number" 
                      placeholder="8" 
                      value={newTask.timeEstimate}
                      onChange={(e) => setNewTask({...newTask, timeEstimate: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="storyPoints">Story Points</Label>
                    <Input 
                      id="storyPoints"
                      type="number" 
                      placeholder="1" 
                      value={newTask.storyPoints}
                      onChange={(e) => setNewTask({...newTask, storyPoints: parseInt(e.target.value) || 1})}
                    />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>Cancel</Button>
                <Button onClick={createTask}>Create Task</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Task Stats */}
      <div className="grid gap-4 md:grid-cols-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Tasks</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{taskStats.total}</div>
            <p className="text-xs text-muted-foreground">All active tasks</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">To Do</CardTitle>
            <CheckSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-600">{taskStats.todo}</div>
            <p className="text-xs text-muted-foreground">Ready to start</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
            <PlayCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{taskStats.inProgress}</div>
            <p className="text-xs text-muted-foreground">Currently working</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Review</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{taskStats.inReview}</div>
            <p className="text-xs text-muted-foreground">Awaiting review</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{taskStats.done}</div>
            <p className="text-xs text-muted-foreground">Finished tasks</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{taskStats.overdue}</div>
            <p className="text-xs text-muted-foreground">Past due date</p>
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
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterProject} onValueChange={setFilterProject}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Project" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Projects</SelectItem>
                {projects.map(project => (
                  <SelectItem key={project} value={project}>{project}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterAssignee} onValueChange={setFilterAssignee}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Assignee" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Assignees</SelectItem>
                {teamMembers.map(member => (
                  <SelectItem key={member} value={member}>{member}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterPriority} onValueChange={setFilterPriority}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priorities</SelectItem>
                {priorities.map(priority => (
                  <SelectItem key={priority} value={priority}>
                    {priority.charAt(0).toUpperCase() + priority.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* View Tabs */}
      <Tabs value={view} onValueChange={setView}>
        <TabsList>
          <TabsTrigger value="kanban">Kanban Board</TabsTrigger>
          <TabsTrigger value="list">List View</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
        </TabsList>

        <TabsContent value="kanban" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {taskColumns.map(column => (
              <div 
                key={column.id} 
                className="space-y-4"
                onDragOver={(e) => {
                  e.preventDefault();
                  e.dataTransfer.dropEffect = 'move';
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  try {
                    const data = JSON.parse(e.dataTransfer.getData('text/plain'));
                    if (data.taskId && data.currentStatus !== column.id) {
                      updateTaskStatus(data.taskId, column.id);
                    }
                  } catch (error) {
                    console.error('Error handling drop:', error);
                  }
                }}
              >
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${column.color}`}></div>
                  <h3 className="font-medium">{column.title}</h3>
                  <Badge variant="outline">
                    {filteredTasks.filter(task => task.status === column.id).length}
                  </Badge>
                </div>
                <div className="space-y-3 min-h-[200px] p-2 border-2 border-dashed border-gray-200 rounded-lg">
                  {filteredTasks
                    .filter(task => task.status === column.id)
                    .map(task => (
                      <TaskCard key={task.id} task={task} />
                    ))}
                  {filteredTasks.filter(task => task.status === column.id).length === 0 && (
                    <div className="text-center text-muted-foreground py-8">
                      No tasks in this column
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="list" className="space-y-4">
          <Card>
            <CardContent className="p-0">
              <div className="divide-y">
                {filteredTasks.map(task => (
                  <div key={task.id} className="p-4 hover:bg-muted/50 cursor-pointer" onClick={() => setSelectedTask(task)}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <CheckSquare className="w-4 h-4 text-muted-foreground" />
                        <div>
                          <h4 className="font-medium">{task.title}</h4>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <span>{task.id}</span>
                            <span>•</span>
                            <span>{task.project}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <Badge className={getStatusColor(task.status)}>
                          {task.status.replace('-', ' ')}
                        </Badge>
                        <Badge className={getPriorityColor(task.priority)} variant="outline">
                          {task.priority}
                        </Badge>
                        <Avatar className="h-6 w-6">
                          <AvatarFallback className="text-xs">
                            {getInitials(task.assignee)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm text-muted-foreground">{task.dueDate}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="timeline" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Project Timeline</CardTitle>
              <CardDescription>Tasks ordered by due date and dependencies</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredTasks
                  .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
                  .map(task => (
                    <div key={task.id} className="flex items-center gap-4 p-3 border rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-medium">{task.title}</h4>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{task.project}</span>
                          <span>•</span>
                          <span>{task.assignee}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getPriorityColor(task.priority)} variant="outline">
                          {task.priority}
                        </Badge>
                        <span className="text-sm">{task.dueDate}</span>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Task Detail Dialog */}
      {selectedTask && (
        <Dialog open={!!selectedTask} onOpenChange={() => setSelectedTask(null)}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                {selectedTask.title}
                <Badge className={getStatusColor(selectedTask.status)}>
                  {selectedTask.status.replace('-', ' ')}
                </Badge>
              </DialogTitle>
              <DialogDescription>{selectedTask.id} • {selectedTask.project}</DialogDescription>
            </DialogHeader>
            <div className="grid gap-6 py-4">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Description</h4>
                    <p className="text-sm text-muted-foreground">{selectedTask.description}</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Time Tracking</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Progress: {selectedTask.timeLogged} / {selectedTask.timeEstimate}</span>
                        <span>{Math.round(getProgressPercentage(selectedTask.timeLogged, selectedTask.timeEstimate))}%</span>
                      </div>
                      <Progress value={getProgressPercentage(selectedTask.timeLogged, selectedTask.timeEstimate)} />
                    </div>
                  </div>
                  {selectedTask.dependencies.length > 0 && (
                    <div>
                      <h4 className="font-medium mb-2">Dependencies</h4>
                      <div className="space-y-1">
                        {selectedTask.dependencies.map(dep => (
                          <div key={dep} className="text-sm text-muted-foreground">• {dep}</div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2">Assignee</h4>
                      <div className="flex items-center gap-2">
                        <Avatar className="h-6 w-6">
                          <AvatarFallback className="text-xs">
                            {getInitials(selectedTask.assignee)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm">{selectedTask.assignee}</span>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Reporter</h4>
                      <div className="flex items-center gap-2">
                        <Avatar className="h-6 w-6">
                          <AvatarFallback className="text-xs">
                            {getInitials(selectedTask.reporter)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm">{selectedTask.reporter}</span>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2">Priority</h4>
                      <Badge className={getPriorityColor(selectedTask.priority)}>
                        {selectedTask.priority}
                      </Badge>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Type</h4>
                      <Badge variant="outline">{selectedTask.type}</Badge>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2">Due Date</h4>
                      <p className="text-sm">{selectedTask.dueDate}</p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Story Points</h4>
                      <p className="text-sm">{selectedTask.storyPoints}</p>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Watchers</h4>
                    <div className="flex items-center gap-2">
                      {selectedTask.watchers.map(watcher => (
                        <Avatar key={watcher} className="h-6 w-6">
                          <AvatarFallback className="text-xs">
                            {getInitials(watcher)}
                          </AvatarFallback>
                        </Avatar>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline">
                <Timer className="w-4 h-4 mr-2" />
                Start Timer
              </Button>
              <Button variant="outline">
                <Edit className="w-4 h-4 mr-2" />
                Edit Task
              </Button>
              <Button onClick={() => setSelectedTask(null)}>Close</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Edit Task Dialog */}
      {editingTask && (
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Edit Task</DialogTitle>
              <DialogDescription>Update task details</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-title">Task Title</Label>
                  <Input 
                    id="edit-title"
                    value={editingTask.title}
                    onChange={(e) => setEditingTask({...editingTask, title: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-project">Project</Label>
                  <Select value={editingTask.project} onValueChange={(value) => setEditingTask({...editingTask, project: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select project" />
                    </SelectTrigger>
                    <SelectContent>
                      {projects.map(project => (
                        <SelectItem key={project.id} value={project.name}>{project.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-description">Description</Label>
                <Textarea 
                  id="edit-description"
                  value={editingTask.description}
                  onChange={(e) => setEditingTask({...editingTask, description: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-priority">Priority</Label>
                  <Select value={editingTask.priority} onValueChange={(value) => setEditingTask({...editingTask, priority: value as any})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Priority" />
                    </SelectTrigger>
                    <SelectContent>
                      {priorities.map(priority => (
                        <SelectItem key={priority} value={priority}>
                          {priority.charAt(0).toUpperCase() + priority.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-status">Status</Label>
                  <Select value={editingTask.status} onValueChange={(value) => setEditingTask({...editingTask, status: value as any})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      {taskColumns.map(column => (
                        <SelectItem key={column.id} value={column.id}>
                          {column.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-dueDate">Due Date</Label>
                  <Input 
                    id="edit-dueDate"
                    type="date" 
                    value={editingTask.dueDate}
                    onChange={(e) => setEditingTask({...editingTask, dueDate: e.target.value})}
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
              <Button onClick={() => {
                // Update task logic here
                setIsEditDialogOpen(false);
                setEditingTask(null);
                loadTasks();
              }}>Save Changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

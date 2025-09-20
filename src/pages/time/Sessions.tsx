import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import {
  Clock,
  Timer,
  Play,
  Pause,
  RotateCcw,
  Plus,
  Settings,
  Target,
  TrendingUp,
  TrendingDown,
  Activity,
  BarChart3,
  Users,
  Zap,
  Coffee,
  Utensils,
  Bed,
  Briefcase,
  Home,
  Car,
  Plane,
  Train,
  Bus,
  Bike,
  Walk,
  Run,
  Dumbbell,
  Book,
  Music,
  Video,
  Gamepad2,
  Phone,
  Mail,
  MessageSquare,
  PhoneCall,
  VideoCall,
  Camera,
  Headphones,
  Volume2,
  VolumeX,
  Wifi,
  WifiOff,
  Battery,
  BatteryCharging,
  Signal,
  SignalHigh,
  SignalMedium,
  SignalLow,
  SignalZero,
  Folder,
  Tag,
  Star,
  StarOff,
  Book as BookIcon,
  FileEdit,
  Languages,
  Translate,
  Globe2,
  Search,
  Filter,
  SortAsc,
  SortDesc,
  Palette,
  Type,
  Image,
  Layout,
  Grid,
  Columns,
  Rows,
  Square,
  Circle,
  Triangle,
  Hexagon,
  Octagon,
  Diamond,
  Flash,
  Lightning,
  Cloud,
  CloudRain,
  Wind,
  Thermometer,
  Droplets,
  Umbrella,
  Snowflake,
  CloudLightning,
  CloudFog,
  CloudDrizzle,
  CloudHail,
  CloudSleet,
  CloudRainWind,
  CloudSnow,
  CloudHaze,
  CloudMist,
  CloudSmog,
  CloudSmoke,
  CloudDust,
  CloudAsh,
  MousePointer,
  Video as VideoIcon,
  File,
  Mic,
  Smile,
  Bot,
  MessageSquare as MessageSquareIcon,
  PhoneCall as PhoneCallIcon,
  VideoCall as VideoCallIcon,
  Mail as MailIcon,
  Camera as CameraIcon,
  Headphones as HeadphonesIcon,
  Wifi as WifiIcon,
  WifiOff as WifiOffIcon,
  Battery as BatteryIcon,
  BatteryCharging as BatteryChargingIcon,
  Signal as SignalIcon,
  SignalHigh as SignalHighIcon,
  SignalMedium as SignalMediumIcon,
  SignalLow as SignalLowIcon,
  SignalZero as SignalZeroIcon,
  Download,
  Upload,
  RefreshCw,
  Save,
  Edit,
  Trash2,
  MoreHorizontal,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Shield,
  User,
  Building,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Info,
  HelpCircle,
  Bell,
  CalendarDays,
  Clock3,
  Smartphone,
  Monitor,
  Tablet,
  PieChart,
  LineChart,
  AreaChart,
  ScatterChart,
  BarChart,
  Calendar,
  StopCircle,
  SkipForward,
  SkipBack,
  Volume1,
  Volume2 as Volume2Icon,
  VolumeX as VolumeXIcon,
  AlarmClock,
  BellOff,
  BellRing,
  Check,
  X,
  Minus,
  Maximize,
  Minimize,
  Fullscreen,
  FullscreenExit
} from "lucide-react";

// Mock data for session types
const sessionTypes = [
  { id: "pomodoro", name: "Pomodoro", duration: 25, breakDuration: 5, longBreakDuration: 15, cycles: 4 },
  { id: "focus", name: "Focus Session", duration: 50, breakDuration: 10, longBreakDuration: 20, cycles: 1 },
  { id: "deep-work", name: "Deep Work", duration: 90, breakDuration: 15, longBreakDuration: 30, cycles: 1 },
  { id: "custom", name: "Custom", duration: 0, breakDuration: 0, longBreakDuration: 0, cycles: 1 }
];

// Mock data for session history
const mockSessionHistory = [
  {
    id: "SESS001",
    type: "pomodoro",
    title: "Website Development",
    startTime: "2024-01-25T09:00:00Z",
    endTime: "2024-01-25T11:30:00Z",
    duration: 150, // minutes
    completedCycles: 4,
    totalCycles: 4,
    focusScore: 85,
    interruptions: 2,
    status: "completed",
    notes: "Made good progress on frontend components"
  },
  {
    id: "SESS002",
    type: "focus",
    title: "Client Meeting Preparation",
    startTime: "2024-01-25T14:00:00Z",
    endTime: "2024-01-25T15:00:00Z",
    duration: 60,
    completedCycles: 1,
    totalCycles: 1,
    focusScore: 90,
    interruptions: 0,
    status: "completed",
    notes: "Prepared presentation and agenda"
  },
  {
    id: "SESS003",
    type: "deep-work",
    title: "Code Review",
    startTime: "2024-01-25T16:00:00Z",
    endTime: "2024-01-25T17:30:00Z",
    duration: 90,
    completedCycles: 1,
    totalCycles: 1,
    focusScore: 75,
    interruptions: 3,
    status: "completed",
    notes: "Reviewed team's pull requests"
  },
  {
    id: "SESS004",
    type: "pomodoro",
    title: "Email Management",
    startTime: "2024-01-25T18:00:00Z",
    endTime: null,
    duration: 0,
    completedCycles: 0,
    totalCycles: 4,
    focusScore: 0,
    interruptions: 0,
    status: "active",
    notes: ""
  }
];

// Mock data for session statistics
const mockSessionStats = {
  totalSessions: 156,
  totalFocusTime: 2340, // minutes
  averageFocusScore: 82.5,
  completedSessions: 142,
  interruptedSessions: 14,
  averageSessionLength: 45.2,
  bestFocusTime: "09:00-11:00",
  weeklyGoal: 20,
  weeklyCompleted: 15
};

// Mock data for session templates
const mockSessionTemplates = [
  {
    id: "TEMP001",
    name: "Morning Deep Work",
    type: "deep-work",
    duration: 90,
    description: "Intensive work session for complex tasks",
    tags: ["morning", "complex", "intensive"],
    isDefault: true
  },
  {
    id: "TEMP002",
    name: "Afternoon Pomodoro",
    type: "pomodoro",
    duration: 100,
    description: "Structured work with regular breaks",
    tags: ["afternoon", "structured", "breaks"],
    isDefault: false
  },
  {
    id: "TEMP003",
    name: "Evening Focus",
    type: "focus",
    duration: 50,
    description: "Short focused session for evening tasks",
    tags: ["evening", "short", "focused"],
    isDefault: false
  }
];

export default function Sessions() {
  const [currentSession, setCurrentSession] = useState<any>(null);
  const [sessionTime, setSessionTime] = useState(0);
  const [breakTime, setBreakTime] = useState(0);
  const [isSessionRunning, setIsSessionRunning] = useState(false);
  const [isBreakRunning, setIsBreakRunning] = useState(false);
  const [currentCycle, setCurrentCycle] = useState(1);
  const [totalCycles, setTotalCycles] = useState(4);
  const [selectedSessionType, setSelectedSessionType] = useState("pomodoro");
  const [sessionTitle, setSessionTitle] = useState("");
  const [isCreateSessionOpen, setIsCreateSessionOpen] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [sound, setSound] = useState(true);

  // Session timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isSessionRunning && sessionTime > 0) {
      interval = setInterval(() => {
        setSessionTime(prev => {
          if (prev <= 1) {
            setIsSessionRunning(false);
            if (currentCycle < totalCycles) {
              setCurrentCycle(prev => prev + 1);
              setBreakTime(selectedSessionType === "pomodoro" ? 5 : 10);
              setIsBreakRunning(true);
            } else {
              // Session completed
              setCurrentSession(null);
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isSessionRunning, sessionTime, currentCycle, totalCycles, selectedSessionType]);

  // Break timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isBreakRunning && breakTime > 0) {
      interval = setInterval(() => {
        setBreakTime(prev => {
          if (prev <= 1) {
            setIsBreakRunning(false);
            if (currentCycle < totalCycles) {
              setSessionTime(25 * 60); // Reset session time
              setIsSessionRunning(true);
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isBreakRunning, breakTime, currentCycle, totalCycles]);

  // Utility functions
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const startSession = () => {
    const sessionType = sessionTypes.find(type => type.id === selectedSessionType);
    if (sessionType) {
      setSessionTime(sessionType.duration * 60);
      setTotalCycles(sessionType.cycles);
      setCurrentCycle(1);
      setIsSessionRunning(true);
      setCurrentSession({
        id: `SESS${Date.now()}`,
        type: selectedSessionType,
        title: sessionTitle || `${sessionType.name} Session`,
        startTime: new Date().toISOString(),
        status: "active"
      });
    }
  };

  const pauseSession = () => {
    setIsSessionRunning(false);
  };

  const resumeSession = () => {
    setIsSessionRunning(true);
  };

  const stopSession = () => {
    setIsSessionRunning(false);
    setIsBreakRunning(false);
    setSessionTime(0);
    setBreakTime(0);
    setCurrentSession(null);
    setCurrentCycle(1);
  };

  const skipBreak = () => {
    setIsBreakRunning(false);
    setBreakTime(0);
    if (currentCycle < totalCycles) {
      setSessionTime(25 * 60);
      setIsSessionRunning(true);
    }
  };

  const getSessionTypeColor = (type: string) => {
    switch (type) {
      case "pomodoro": return "red";
      case "focus": return "blue";
      case "deep-work": return "purple";
      case "custom": return "gray";
      default: return "gray";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-800";
      case "active": return "bg-blue-100 text-blue-800";
      case "interrupted": return "bg-yellow-100 text-yellow-800";
      case "paused": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Focus Sessions</h1>
          <p className="text-muted-foreground">Manage your focus sessions and productivity cycles</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button onClick={() => setIsCreateSessionOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            New Session
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sessions</CardTitle>
            <Timer className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockSessionStats.totalSessions}</div>
            <p className="text-xs text-muted-foreground">All time sessions</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Focus Time</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatDuration(mockSessionStats.totalFocusTime)}</div>
            <p className="text-xs text-muted-foreground">Total focus time</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Focus Score</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockSessionStats.averageFocusScore}%</div>
            <p className="text-xs text-muted-foreground">Average focus score</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Weekly Progress</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockSessionStats.weeklyCompleted}/{mockSessionStats.weeklyGoal}</div>
            <p className="text-xs text-muted-foreground">Sessions this week</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="session" className="space-y-4">
        <TabsList>
          <TabsTrigger value="session">Current Session</TabsTrigger>
          <TabsTrigger value="history">Session History</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* Current Session Tab */}
        <TabsContent value="session">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Session Timer */}
            <Card>
              <CardHeader>
                <CardTitle>Focus Session</CardTitle>
                <CardDescription>Track your current focus session</CardDescription>
              </CardHeader>
              <CardContent>
                {currentSession ? (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-lg font-semibold mb-2">{currentSession.title}</h3>
                      <div className="text-6xl font-mono font-bold mb-4">
                        {isBreakRunning ? formatTime(breakTime) : formatTime(sessionTime)}
                      </div>
                      <div className="text-sm text-muted-foreground mb-4">
                        {isBreakRunning ? "Break Time" : "Focus Time"}
                      </div>
                      <div className="flex items-center justify-center space-x-2 mb-4">
                        <span className="text-sm">Cycle {currentCycle} of {totalCycles}</span>
                        <Progress value={(currentCycle / totalCycles) * 100} className="w-20 h-2" />
                      </div>
                    </div>
                    
                    <div className="flex justify-center gap-4">
                      {isSessionRunning ? (
                        <Button onClick={pauseSession} size="lg" variant="outline">
                          <Pause className="w-4 h-4 mr-2" />
                          Pause
                        </Button>
                      ) : isBreakRunning ? (
                        <Button onClick={skipBreak} size="lg">
                          <SkipForward className="w-4 h-4 mr-2" />
                          Skip Break
                        </Button>
                      ) : (
                        <Button onClick={resumeSession} size="lg">
                          <Play className="w-4 h-4 mr-2" />
                          Resume
                        </Button>
                      )}
                      <Button onClick={stopSession} size="lg" variant="destructive">
                        <StopCircle className="w-4 h-4 mr-2" />
                        Stop
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Timer className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                    <p className="text-muted-foreground mb-4">No active session</p>
                    <Button onClick={() => setIsCreateSessionOpen(true)}>
                      <Plus className="w-4 h-4 mr-2" />
                      Start Session
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Session Settings */}
            <Card>
              <CardHeader>
                <CardTitle>Session Settings</CardTitle>
                <CardDescription>Configure your focus session</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="session-type">Session Type</Label>
                    <Select value={selectedSessionType} onValueChange={setSelectedSessionType}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select session type" />
                      </SelectTrigger>
                      <SelectContent>
                        {sessionTypes.map(type => (
                          <SelectItem key={type.id} value={type.id}>
                            {type.name} ({type.duration}min)
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="session-title">Session Title</Label>
                    <Input
                      id="session-title"
                      placeholder="Enter session title"
                      value={sessionTitle}
                      onChange={(e) => setSessionTitle(e.target.value)}
                      className="mt-1"
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <Switch
                      id="notifications"
                      checked={notifications}
                      onCheckedChange={setNotifications}
                    />
                    <Label htmlFor="notifications">Session Notifications</Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Switch
                      id="sound"
                      checked={sound}
                      onCheckedChange={setSound}
                    />
                    <Label htmlFor="sound">Sound Alerts</Label>
                  </div>

                  {!currentSession && (
                    <Button onClick={startSession} className="w-full">
                      <Play className="w-4 h-4 mr-2" />
                      Start Session
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Session History Tab */}
        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Session History</CardTitle>
              <CardDescription>Review your past focus sessions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Session</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Duration</TableHead>
                      <TableHead>Cycles</TableHead>
                      <TableHead>Focus Score</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockSessionHistory.map((session) => (
                      <TableRow key={session.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{session.title}</div>
                            <div className="text-sm text-muted-foreground">
                              {session.notes}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={`bg-${getSessionTypeColor(session.type)}-100 text-${getSessionTypeColor(session.type)}-800`}>
                            {session.type}
                          </Badge>
                        </TableCell>
                        <TableCell>{formatDuration(session.duration)}</TableCell>
                        <TableCell>
                          {session.completedCycles}/{session.totalCycles}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <span>{session.focusScore}%</span>
                            <Progress value={session.focusScore} className="w-16 h-2" />
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(session.status)}>
                            {session.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {new Date(session.startTime).toLocaleDateString()}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Templates Tab */}
        <TabsContent value="templates">
          <div className="grid gap-6">
            {mockSessionTemplates.map((template) => (
              <Card key={template.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>{template.name}</CardTitle>
                      <CardDescription>{template.description}</CardDescription>
                    </div>
                    <div className="flex items-center space-x-2">
                      {template.isDefault && (
                        <Badge className="bg-blue-100 text-blue-800">Default</Badge>
                      )}
                      <Button variant="outline" size="sm">Use Template</Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold">{template.duration}min</div>
                        <div className="text-sm text-muted-foreground">Duration</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold capitalize">{template.type}</div>
                        <div className="text-sm text-muted-foreground">Type</div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {template.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Session Performance</CardTitle>
                <CardDescription>Key metrics and insights</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Completed Sessions</span>
                    <span className="text-sm">{mockSessionStats.completedSessions}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Interrupted Sessions</span>
                    <span className="text-sm">{mockSessionStats.interruptedSessions}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Average Session Length</span>
                    <span className="text-sm">{mockSessionStats.averageSessionLength}min</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Best Focus Time</span>
                    <span className="text-sm">{mockSessionStats.bestFocusTime}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Weekly Goal Progress</CardTitle>
                <CardDescription>Track your weekly session goals</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold mb-2">
                      {mockSessionStats.weeklyCompleted}/{mockSessionStats.weeklyGoal}
                    </div>
                    <Progress 
                      value={(mockSessionStats.weeklyCompleted / mockSessionStats.weeklyGoal) * 100} 
                      className="h-3" 
                    />
                    <p className="text-sm text-muted-foreground mt-2">
                      {mockSessionStats.weeklyGoal - mockSessionStats.weeklyCompleted} sessions remaining
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

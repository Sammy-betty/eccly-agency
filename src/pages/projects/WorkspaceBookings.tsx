import React, { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/lib/supabase";
import { 
  Clock, Plus, Search, Filter, Calendar as CalendarIcon, Users, MapPin, 
  Settings, Edit, Trash2, CheckCircle, AlertTriangle, User, Building2,
  Wifi, Monitor, Coffee, Mic, Video, Car, MoreHorizontal, Eye, ChevronRight,
  Download, FileText, BarChart3, PieChart, TrendingUp, Activity, 
  DollarSign, CalendarDays, Target, Zap, Star, StarOff, Save, X
} from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

// Mock data for workspace bookings
const mockBookings = [
  {
    id: "BOOK-001",
    type: "meeting-room",
    resourceName: "Conference Room A",
    bookedBy: "Sarah Johnson",
    title: "Team Sprint Planning",
    description: "Weekly sprint planning for the development team",
    startTime: "2024-01-22T09:00:00",
    endTime: "2024-01-22T11:00:00",
    attendees: ["Sarah Johnson", "Alex Thompson", "Emily Davis", "Mike Wilson"],
    status: "confirmed",
    equipment: ["Projector", "Whiteboard", "Video Conferencing"],
    notes: "Please prepare sprint backlog items",
    recurring: false,
    priority: "high"
  },
  {
    id: "BOOK-002", 
    type: "desk",
    resourceName: "Hot Desk 15",
    bookedBy: "David Kim",
    title: "Daily Work Station",
    description: "Hot desk booking for remote work day",
    startTime: "2024-01-22T08:00:00",
    endTime: "2024-01-22T18:00:00",
    attendees: ["David Kim"],
    status: "confirmed",
    equipment: ["Monitor", "Keyboard", "Mouse"],
    notes: "Prefer window seat",
    recurring: true,
    priority: "medium"
  },
  {
    id: "BOOK-003",
    type: "meeting-room",
    resourceName: "Executive Boardroom",
    bookedBy: "Mike Wilson",
    title: "Client Presentation",
    description: "Q1 review presentation for TechCorp",
    startTime: "2024-01-23T14:00:00",
    endTime: "2024-01-23T16:00:00",
    attendees: ["Mike Wilson", "Sarah Johnson", "External Clients"],
    status: "pending",
    equipment: ["Large Display", "Video Conferencing", "Catering"],
    notes: "Setup 30 minutes early",
    recurring: false,
    priority: "critical"
  },
  {
    id: "BOOK-004",
    type: "focus-pod",
    resourceName: "Focus Pod 3",
    bookedBy: "Emily Davis",
    title: "Design Review Session",
    description: "Solo design work and review session",
    startTime: "2024-01-22T13:00:00",
    endTime: "2024-01-22T17:00:00",
    attendees: ["Emily Davis"],
    status: "confirmed",
    equipment: ["Large Monitor", "Drawing Tablet"],
    notes: "Need quiet environment",
    recurring: false,
    priority: "medium"
  },
  {
    id: "BOOK-005",
    type: "phone-booth",
    resourceName: "Phone Booth 2",
    bookedBy: "Alex Thompson",
    title: "Client Call",
    description: "Important client discussion",
    startTime: "2024-01-22T15:30:00",
    endTime: "2024-01-22T16:30:00",
    attendees: ["Alex Thompson"],
    status: "confirmed",
    equipment: ["Phone", "Noise Cancelling"],
    notes: "Privacy required",
    recurring: false,
    priority: "high"
  },
  {
    id: "BOOK-006",
    type: "collaboration-space",
    resourceName: "Creative Lab",
    bookedBy: "Lisa Chen",
    title: "Brainstorming Session",
    description: "Product feature brainstorming with design team",
    startTime: "2024-01-24T10:00:00",
    endTime: "2024-01-24T12:00:00",
    attendees: ["Lisa Chen", "Emily Davis", "Sarah Johnson"],
    status: "confirmed",
    equipment: ["Whiteboard", "Sticky Notes", "Markers"],
    notes: "Creative environment setup",
    recurring: false,
    priority: "medium"
  }
];

const workspaceResources = [
  {
    id: "conf-a",
    name: "Conference Room A",
    type: "meeting-room",
    capacity: 8,
    equipment: ["Projector", "Whiteboard", "Video Conferencing", "WiFi"],
    location: "Floor 2, East Wing",
    hourlyRate: 25,
    features: ["Air Conditioning", "Natural Light", "Sound Proofing"]
  },
  {
    id: "exec-board",
    name: "Executive Boardroom", 
    type: "meeting-room",
    capacity: 12,
    equipment: ["Large Display", "Video Conferencing", "Audio System", "Catering Setup"],
    location: "Floor 3, Executive Suite",
    hourlyRate: 50,
    features: ["Premium Furniture", "City View", "Private Entrance"]
  },
  {
    id: "focus-pods",
    name: "Focus Pods (4 units)",
    type: "focus-pod",
    capacity: 1,
    equipment: ["Monitor", "Adjustable Desk", "Ergonomic Chair"],
    location: "Floor 1, Quiet Zone",
    hourlyRate: 15,
    features: ["Sound Isolation", "Privacy Glass", "Personal Climate Control"]
  },
  {
    id: "hot-desks",
    name: "Hot Desks (20 units)",
    type: "desk",
    capacity: 1,
    equipment: ["Monitor", "Keyboard", "Mouse", "Docking Station"],
    location: "Floor 1, Open Area",
    hourlyRate: 10,
    features: ["Flexible Seating", "Power Outlets", "Storage Locker"]
  },
  {
    id: "phone-booths",
    name: "Phone Booths (6 units)",
    type: "phone-booth",
    capacity: 1,
    equipment: ["Phone", "Charging Ports", "Ventilation"],
    location: "All Floors",
    hourlyRate: 8,
    features: ["Noise Cancelling", "Privacy", "Compact Design"]
  },
  {
    id: "creative-lab",
    name: "Creative Lab",
    type: "collaboration-space", 
    capacity: 6,
    equipment: ["Interactive Whiteboard", "Moveable Furniture", "Art Supplies"],
    location: "Floor 2, Creative Wing",
    hourlyRate: 30,
    features: ["Flexible Layout", "Natural Light", "Inspiration Wall"]
  }
];

const bookingTypes = ["meeting-room", "desk", "focus-pod", "phone-booth", "collaboration-space"];
const priorities = ["low", "medium", "high", "critical"];
const statuses = ["confirmed", "pending", "cancelled"];
const teamMembers = ["Sarah Johnson", "Alex Thompson", "Emily Davis", "Mike Wilson", "David Kim", "Lisa Chen"];

interface WorkspaceBooking {
  id: string;
  title: string;
  description: string;
  start_time: string;
  end_time: string;
  resource_name: string;
  resource_type: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed' | 'no-show';
  priority: 'low' | 'medium' | 'high' | 'critical';
  attendees: string[];
  booked_by: string;
  equipment_requested: string[];
  special_requirements: string;
  cost: number;
  notes: string;
}

interface WorkspaceResource {
  id: string;
  name: string;
  type: string;
  description: string;
  capacity: number;
  location: string;
  floor: string;
  hourly_rate: number;
  daily_rate: number;
  equipment: string[];
  features: string[];
  amenities: string[];
  is_active: boolean;
  requires_approval: boolean;
}

export default function WorkspaceBookings() {
  const [view, setView] = useState("calendar");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<WorkspaceBooking | null>(null);
  const [bookings, setBookings] = useState<WorkspaceBooking[]>([]);
  const [resources, setResources] = useState<WorkspaceResource[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingBooking, setEditingBooking] = useState<WorkspaceBooking | null>(null);
  const [editingResource, setEditingResource] = useState<WorkspaceResource | null>(null);
  const [isEditResourceDialogOpen, setIsEditResourceDialogOpen] = useState(false);
  const [analytics, setAnalytics] = useState({
    totalBookings: 0,
    totalRevenue: 0,
    utilizationRate: 0,
    popularResources: [],
    bookingTrends: []
  });

  const [newBooking, setNewBooking] = useState({
    title: '',
    description: '',
    start_time: '',
    end_time: '',
    resource_id: '',
    priority: 'medium',
    attendees: [] as string[],
    equipment_requested: [] as string[],
    special_requirements: '',
    notes: ''
  });

  const [newResource, setNewResource] = useState({
    name: '',
    type: '',
    description: '',
    capacity: 0,
    location: '',
    floor: '',
    hourly_rate: 0,
    daily_rate: 0,
    equipment: [] as string[],
    features: [] as string[],
    amenities: [] as string[],
    requires_approval: false
  });

  useEffect(() => {
    loadBookings();
    loadResources();
    loadAnalytics();
  }, []);

  const loadBookings = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('workspace_bookings')
        .select(`
          *,
          workspace_resources(name, type)
        `)
        .order('start_time', { ascending: false });

      if (error) throw error;

      const formattedBookings: WorkspaceBooking[] = data?.map(booking => ({
        id: booking.id,
        title: booking.title,
        description: booking.description || '',
        start_time: booking.start_time,
        end_time: booking.end_time,
        resource_name: booking.workspace_resources?.name || 'Unknown',
        resource_type: booking.workspace_resources?.type || 'unknown',
        status: booking.status,
        priority: booking.priority,
        attendees: booking.attendees || [],
        booked_by: booking.booked_by,
        equipment_requested: booking.equipment_requested || [],
        special_requirements: booking.special_requirements || '',
        cost: booking.cost || 0,
        notes: booking.notes || ''
      })) || [];

      setBookings(formattedBookings);
    } catch (error) {
      console.error('Error loading bookings:', error);
      toast({
        title: "Error",
        description: "Failed to load workspace bookings",
        variant: "destructive"
      });
      // Fallback to mock data
      setBookings(mockBookings.map(booking => ({
        id: booking.id,
        title: booking.title,
        description: booking.description,
        start_time: booking.startTime,
        end_time: booking.endTime,
        resource_name: booking.resourceName,
        resource_type: booking.type,
        status: booking.status,
        priority: booking.priority,
        attendees: booking.attendees,
        booked_by: booking.bookedBy,
        equipment_requested: booking.equipment,
        special_requirements: booking.notes || '',
        cost: 0,
        notes: booking.notes || ''
      })));
    } finally {
      setLoading(false);
    }
  };

  const loadResources = async () => {
    try {
      const { data, error } = await supabase
        .from('workspace_resources')
        .select('*')
        .eq('tenant_id', '00000000-0000-0000-0000-000000000001')
        .eq('is_active', true)
        .order('name');

      if (error) throw error;

      setResources(data || []);
    } catch (error) {
      console.error('Error loading resources:', error);
      // Fallback to mock data
      setResources(workspaceResources.map(resource => ({
        id: resource.id,
        name: resource.name,
        type: resource.type,
        description: resource.description || '',
        capacity: resource.capacity,
        location: resource.location,
        floor: resource.location.split(',')[0] || '',
        hourly_rate: resource.hourlyRate,
        daily_rate: resource.hourlyRate * 8,
        equipment: resource.equipment,
        features: resource.features,
        amenities: [],
        is_active: true,
        requires_approval: false
      })));
    }
  };

  const createBooking = async () => {
    try {
      if (!newBooking.title || !newBooking.start_time || !newBooking.end_time || !newBooking.resource_id) {
        toast({
          title: "Validation Error",
          description: "Please fill in all required fields",
          variant: "destructive"
        });
        return;
      }

      const { error } = await supabase
        .from('workspace_bookings')
        .insert({
          title: newBooking.title,
          description: newBooking.description,
          start_time: newBooking.start_time,
          end_time: newBooking.end_time,
          resource_id: newBooking.resource_id,
          status: 'pending',
          priority: newBooking.priority,
          attendees: newBooking.attendees,
          equipment_requested: newBooking.equipment_requested,
          special_requirements: newBooking.special_requirements,
          notes: newBooking.notes,
          booked_by: '00000000-0000-0000-0000-000000000001' // Current user ID
        });

      if (error) throw error;

      toast({
        title: "Success",
        description: "Workspace booking created successfully"
      });

      setNewBooking({
        title: '',
        description: '',
        start_time: '',
        end_time: '',
        resource_id: '',
        priority: 'medium',
        attendees: [],
        equipment_requested: [],
        special_requirements: '',
        notes: ''
      });
      setIsCreateDialogOpen(false);
      loadBookings();
    } catch (error) {
      console.error('Error creating booking:', error);
      toast({
        title: "Error",
        description: "Failed to create workspace booking",
        variant: "destructive"
      });
    }
  };

  const updateBookingStatus = async (bookingId: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('workspace_bookings')
        .update({ status: newStatus })
        .eq('id', bookingId);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Booking status updated"
      });

      loadBookings();
    } catch (error) {
      console.error('Error updating booking:', error);
      toast({
        title: "Error",
        description: "Failed to update booking status",
        variant: "destructive"
      });
    }
  };

  const deleteBooking = async (bookingId: string) => {
    try {
      const { error } = await supabase
        .from('workspace_bookings')
        .delete()
        .eq('id', bookingId);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Booking deleted successfully"
      });

      loadBookings();
    } catch (error) {
      console.error('Error deleting booking:', error);
      toast({
        title: "Error",
        description: "Failed to delete booking",
        variant: "destructive"
      });
    }
  };

  const exportBookingsToPDF = () => {
    if (filteredBookings.length === 0) {
      toast({
        title: "No Data",
        description: "No bookings to export",
        variant: "destructive"
      });
      return;
    }

    const bookingData = filteredBookings.map(booking => ({
      'Booking ID': booking.id,
      'Title': booking.title,
      'Resource': booking.resource_name,
      'Type': booking.resource_type,
      'Start Time': new Date(booking.start_time).toLocaleString(),
      'End Time': new Date(booking.end_time).toLocaleString(),
      'Status': booking.status,
      'Priority': booking.priority,
      'Attendees': booking.attendees.length,
      'Cost': `$${booking.cost || 0}`,
      'Booked By': booking.booked_by,
      'Description': booking.description || '',
      'Equipment': booking.equipment_requested?.join(', ') || '',
      'Notes': booking.notes || ''
    }));

    const csvContent = [
      Object.keys(bookingData[0]).join(','),
      ...bookingData.map(row => Object.values(row).map(value => 
        typeof value === 'string' && value.includes(',') ? `"${value}"` : value
      ).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `workspace-bookings-export-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    toast({
      title: "Export Complete",
      description: `${filteredBookings.length} bookings exported successfully`
    });
  };

  const loadAnalytics = async () => {
    try {
      // Calculate analytics from bookings and resources
      const totalBookings = bookings.length;
      const totalRevenue = bookings.reduce((sum, booking) => sum + (booking.cost || 0), 0);
      const utilizationRate = resources.length > 0 ? (totalBookings / (resources.length * 30)) * 100 : 0;
      
      // Popular resources
      const resourceUsage = bookings.reduce((acc, booking) => {
        acc[booking.resource_name] = (acc[booking.resource_name] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);
      
      const popularResources = Object.entries(resourceUsage)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 5)
        .map(([name, count]) => ({ name, count }));

      setAnalytics({
        totalBookings,
        totalRevenue,
        utilizationRate: Math.round(utilizationRate),
        popularResources,
        bookingTrends: [] // TODO: Implement booking trends
      });
    } catch (error) {
      console.error('Error loading analytics:', error);
    }
  };

  const handleCreateResource = async () => {
    if (!newResource.name || !newResource.type) {
      toast({
        title: "Validation Error",
        description: "Name and type are required",
        variant: "destructive"
      });
      return;
    }

    try {
      const { data, error } = await supabase
        .from('workspace_resources')
        .insert([{
          tenant_id: '00000000-0000-0000-0000-000000000001',
          name: newResource.name,
          type: newResource.type,
          description: newResource.description,
          capacity: newResource.capacity,
          location: newResource.location,
          floor: newResource.floor,
          hourly_rate: newResource.hourly_rate,
          daily_rate: newResource.daily_rate,
          equipment: newResource.equipment,
          features: newResource.features,
          amenities: newResource.amenities,
          is_active: true,
          requires_approval: newResource.requires_approval,
          created_by: '00000000-0000-0000-0000-000000000001'
        }])
        .select()
        .single();

      if (error) throw error;

      toast({
        title: "Success",
        description: "Resource created successfully"
      });

      // Reset form
      setNewResource({
        name: '',
        type: '',
        description: '',
        capacity: 0,
        location: '',
        floor: '',
        hourly_rate: 0,
        daily_rate: 0,
        equipment: [],
        features: [],
        amenities: [],
        requires_approval: false
      });

      loadResources();
      loadAnalytics();
    } catch (error) {
      console.error('Error creating resource:', error);
      toast({
        title: "Error",
        description: "Failed to create resource",
        variant: "destructive"
      });
    }
  };

  const createResource = async (resourceData: Partial<WorkspaceResource>) => {
    try {
      const { data, error } = await supabase
        .from('workspace_resources')
        .insert([{
          tenant_id: '00000000-0000-0000-0000-000000000001',
          name: resourceData.name,
          type: resourceData.type,
          description: resourceData.description,
          capacity: resourceData.capacity,
          location: resourceData.location,
          floor: resourceData.floor,
          hourly_rate: resourceData.hourly_rate,
          daily_rate: resourceData.daily_rate,
          equipment: resourceData.equipment,
          features: resourceData.features,
          amenities: resourceData.amenities,
          is_active: true,
          requires_approval: resourceData.requires_approval || false,
          created_by: '00000000-0000-0000-0000-000000000001'
        }])
        .select()
        .single();

      if (error) throw error;

      toast({
        title: "Success",
        description: "Resource created successfully"
      });

      loadResources();
      loadAnalytics();
    } catch (error) {
      console.error('Error creating resource:', error);
      toast({
        title: "Error",
        description: "Failed to create resource",
        variant: "destructive"
      });
    }
  };

  const updateResource = async (resourceData: Partial<WorkspaceResource>) => {
    try {
      const { error } = await supabase
        .from('workspace_resources')
        .update({
          name: resourceData.name,
          type: resourceData.type,
          description: resourceData.description,
          capacity: resourceData.capacity,
          location: resourceData.location,
          floor: resourceData.floor,
          hourly_rate: resourceData.hourly_rate,
          daily_rate: resourceData.daily_rate,
          equipment: resourceData.equipment,
          features: resourceData.features,
          amenities: resourceData.amenities,
          is_active: resourceData.is_active,
          requires_approval: resourceData.requires_approval
        })
        .eq('id', resourceData.id);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Resource updated successfully"
      });

      loadResources();
      loadAnalytics();
    } catch (error) {
      console.error('Error updating resource:', error);
      toast({
        title: "Error",
        description: "Failed to update resource",
        variant: "destructive"
      });
    }
  };

  const deleteResource = async (resourceId: string) => {
    if (!confirm('Are you sure you want to delete this resource? This action cannot be undone.')) {
      return;
    }

    try {
      const { error } = await supabase
        .from('workspace_resources')
        .delete()
        .eq('id', resourceId);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Resource deleted successfully"
      });

      loadResources();
      loadAnalytics();
    } catch (error) {
      console.error('Error deleting resource:', error);
      toast({
        title: "Error",
        description: "Failed to delete resource",
        variant: "destructive"
      });
    }
  };

  const handleEditResource = (resource: WorkspaceResource) => {
    setEditingResource(resource);
    setIsEditResourceDialogOpen(true);
  };

  const handleUpdateResource = async () => {
    if (!editingResource) return;

    try {
      const { error } = await supabase
        .from('workspace_resources')
        .update({
          name: editingResource.name,
          type: editingResource.type,
          description: editingResource.description,
          capacity: editingResource.capacity,
          location: editingResource.location,
          floor: editingResource.floor,
          hourly_rate: editingResource.hourly_rate,
          daily_rate: editingResource.daily_rate,
          equipment: editingResource.equipment,
          features: editingResource.features,
          amenities: editingResource.amenities,
          is_active: editingResource.is_active,
          requires_approval: editingResource.requires_approval
        })
        .eq('id', editingResource.id);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Resource updated successfully"
      });

      setIsEditResourceDialogOpen(false);
      setEditingResource(null);
      loadResources();
      loadAnalytics();
    } catch (error) {
      console.error('Error updating resource:', error);
      toast({
        title: "Error",
        description: "Failed to update resource",
        variant: "destructive"
      });
    }
  };

  const filteredBookings = bookings.filter(booking => {
    const matchesSearch = booking.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booking.resource_name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || booking.resource_type === filterType;
    const matchesStatus = filterStatus === "all" || booking.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const getTypeColor = (type: string) => {
    switch (type) {
      case "meeting-room": return "bg-blue-100 text-blue-800";
      case "desk": return "bg-green-100 text-green-800";
      case "focus-pod": return "bg-purple-100 text-purple-800";
      case "phone-booth": return "bg-orange-100 text-orange-800";
      case "collaboration-space": return "bg-pink-100 text-pink-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed": return "bg-green-100 text-green-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "cancelled": return "bg-red-100 text-red-800";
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

  const formatTime = (dateTime: string) => {
    const date = new Date(dateTime);
    return date.toLocaleString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getTodayBookings = () => {
    const today = new Date().toDateString();
    return filteredBookings.filter(booking => 
      new Date(booking.startTime).toDateString() === today
    );
  };

  const getResourceIcon = (type: string) => {
    switch (type) {
      case "meeting-room": return Building2;
      case "desk": return Monitor;
      case "focus-pod": return User;
      case "phone-booth": return Mic;
      case "collaboration-space": return Users;
      default: return MapPin;
    }
  };

  const bookingStats = {
    totalBookings: filteredBookings.length,
    todayBookings: getTodayBookings().length,
    confirmedBookings: filteredBookings.filter(b => b.status === "confirmed").length,
    pendingBookings: filteredBookings.filter(b => b.status === "pending").length,
    availableResources: workspaceResources.length
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Workspace Bookings</h1>
          <p className="text-muted-foreground">Manage workspace and meeting room reservations</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={exportBookingsToPDF}>
            <Download className="w-4 h-4 mr-2" />
            Export Bookings
          </Button>
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            Manage Resources
          </Button>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                New Booking
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Booking</DialogTitle>
                <DialogDescription>Reserve a workspace or meeting room</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="booking-title">Booking Title *</Label>
                    <Input 
                      id="booking-title"
                      placeholder="Enter booking title" 
                      value={newBooking.title}
                      onChange={(e) => setNewBooking({...newBooking, title: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="booking-priority">Priority</Label>
                    <Select value={newBooking.priority} onValueChange={(value) => setNewBooking({...newBooking, priority: value})}>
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
                </div>
                <div className="space-y-2">
                  <Label htmlFor="booking-description">Description</Label>
                  <Textarea 
                    id="booking-description"
                    placeholder="Booking description..." 
                    value={newBooking.description}
                    onChange={(e) => setNewBooking({...newBooking, description: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="booking-start">Start Date & Time *</Label>
                    <Input 
                      id="booking-start"
                      type="datetime-local" 
                      value={newBooking.start_time}
                      onChange={(e) => setNewBooking({...newBooking, start_time: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="booking-end">End Date & Time *</Label>
                    <Input 
                      id="booking-end"
                      type="datetime-local" 
                      value={newBooking.end_time}
                      onChange={(e) => setNewBooking({...newBooking, end_time: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="booking-resource">Resource *</Label>
                  <Select value={newBooking.resource_id} onValueChange={(value) => setNewBooking({...newBooking, resource_id: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select resource" />
                    </SelectTrigger>
                    <SelectContent>
                      {resources.map(resource => (
                        <SelectItem key={resource.id} value={resource.id}>
                          {resource.name} ({resource.type}) - ${resource.hourly_rate}/hour
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="booking-requirements">Special Requirements</Label>
                  <Textarea 
                    id="booking-requirements"
                    placeholder="Equipment, setup, catering requirements..." 
                    value={newBooking.special_requirements}
                    onChange={(e) => setNewBooking({...newBooking, special_requirements: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="booking-notes">Notes</Label>
                  <Textarea 
                    id="booking-notes"
                    placeholder="Additional notes..." 
                    value={newBooking.notes}
                    onChange={(e) => setNewBooking({...newBooking, notes: e.target.value})}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>Cancel</Button>
                <Button onClick={createBooking}>Create Booking</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Booking Stats */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
            <CalendarIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{bookingStats.totalBookings}</div>
            <p className="text-xs text-muted-foreground">All reservations</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{bookingStats.todayBookings}</div>
            <p className="text-xs text-muted-foreground">Today's bookings</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Confirmed</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{bookingStats.confirmedBookings}</div>
            <p className="text-xs text-muted-foreground">Confirmed bookings</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{bookingStats.pendingBookings}</div>
            <p className="text-xs text-muted-foreground">Awaiting approval</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resources</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{bookingStats.availableResources}</div>
            <p className="text-xs text-muted-foreground">Available spaces</p>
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
                placeholder="Search bookings..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Resource Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {bookingTypes.map(type => (
                  <SelectItem key={type} value={type}>
                    {type.charAt(0).toUpperCase() + type.slice(1).replace('-', ' ')}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                {statuses.map(status => (
                  <SelectItem key={status} value={status}>
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Main Content Tabs */}
      <Tabs value={view} onValueChange={setView}>
        <TabsList>
          <TabsTrigger value="calendar">Calendar View</TabsTrigger>
          <TabsTrigger value="list">Booking List</TabsTrigger>
          <TabsTrigger value="resources">Resources</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="manage">Manage Resources</TabsTrigger>
        </TabsList>

        <TabsContent value="calendar" className="space-y-4">
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle>Select Date</CardTitle>
                <CardDescription>Choose a date to view bookings</CardDescription>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border"
                />
              </CardContent>
            </Card>
            
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>
                  {selectedDate ? `Bookings for ${selectedDate.toLocaleDateString()}` : "Today's Bookings"}
                </CardTitle>
                <CardDescription>Scheduled workspace reservations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {getTodayBookings().map(booking => (
                    <div key={booking.id} className="flex items-center gap-4 p-4 border rounded-lg cursor-pointer hover:bg-muted/50" onClick={() => setSelectedBooking(booking)}>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium">{booking.title}</h4>
                          <Badge className={getTypeColor(booking.type)} variant="outline">
                            {booking.type.replace('-', ' ')}
                          </Badge>
                          <Badge className={getStatusColor(booking.status)}>
                            {booking.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{booking.resourceName}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {formatTime(booking.startTime)} - {formatTime(booking.endTime)}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            {booking.attendees.length} attendees
                          </span>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                    </div>
                  ))}
                  {getTodayBookings().length === 0 && (
                    <div className="text-center py-8 text-muted-foreground">
                      No bookings scheduled for today
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="list" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>All Bookings</CardTitle>
              <CardDescription>Complete list of workspace reservations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredBookings.map(booking => (
                  <div key={booking.id} className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:bg-muted/50" onClick={() => setSelectedBooking(booking)}>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                        {React.createElement(getResourceIcon(booking.resource_type), { className: "w-5 h-5" })}
                      </div>
                      <div>
                        <h4 className="font-medium">{booking.title}</h4>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{booking.resource_name}</span>
                          <span>•</span>
                          <span>{booking.booked_by}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{formatDateTime(booking.start_time)} - {formatTime(booking.end_time)}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <Badge className={getTypeColor(booking.resource_type)} variant="outline">
                          {booking.resource_type.replace('-', ' ')}
                        </Badge>
                        <Badge className={getStatusColor(booking.status)}>
                          {booking.status}
                        </Badge>
                        <Badge className={getPriorityColor(booking.priority)} variant="outline">
                          {booking.priority}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={(e) => {
                              e.stopPropagation();
                              setEditingBooking(booking);
                              setIsEditDialogOpen(true);
                            }}>
                              <Edit className="w-4 h-4 mr-2" />
                              Edit Booking
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={(e) => {
                              e.stopPropagation();
                              updateBookingStatus(booking.id, booking.status === 'pending' ? 'confirmed' : 'pending');
                            }}>
                              <CheckCircle className="w-4 h-4 mr-2" />
                              {booking.status === 'pending' ? 'Confirm' : 'Mark Pending'}
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              className="text-red-600"
                              onClick={(e) => {
                                e.stopPropagation();
                                if (confirm('Are you sure you want to delete this booking?')) {
                                  deleteBooking(booking.id);
                                }
                              }}
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                        <div className="flex -space-x-2">
                          {booking.attendees.slice(0, 3).map(attendee => (
                            <Avatar key={attendee} className="h-6 w-6 border-2 border-background">
                              <AvatarFallback className="text-xs">
                                {getInitials(attendee)}
                              </AvatarFallback>
                            </Avatar>
                          ))}
                          {booking.attendees.length > 3 && (
                            <div className="h-6 w-6 rounded-full bg-muted border-2 border-background flex items-center justify-center text-xs">
                              +{booking.attendees.length - 3}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="resources" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            {resources.map(resource => (
              <Card key={resource.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        {React.createElement(getResourceIcon(resource.type), { className: "w-5 h-5" })}
                        {resource.name}
                      </CardTitle>
                      <CardDescription>{resource.location}</CardDescription>
                    </div>
                    <Badge className={getTypeColor(resource.type)}>
                      {resource.type.replace('-', ' ')}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Capacity:</span>
                      <p className="font-medium">{resource.capacity} {resource.capacity === 1 ? 'person' : 'people'}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Rate:</span>
                      <p className="font-medium">${resource.hourly_rate}/hour</p>
                    </div>
                  </div>
                  
                  <div>
                    <span className="text-sm text-muted-foreground">Equipment:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {resource.equipment.map(eq => (
                        <Badge key={eq} variant="outline" className="text-xs">
                          {eq}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-sm text-muted-foreground">Features:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {resource.features.map(feature => (
                        <Badge key={feature} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1"
                      onClick={() => {
                        setNewBooking({
                          ...newBooking,
                          resource_id: resource.id
                        });
                        setIsCreateDialogOpen(true);
                      }}
                    >
                      <CalendarIcon className="w-4 h-4 mr-2" />
                      Book Now
                    </Button>
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
                <CalendarDays className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{analytics.totalBookings}</div>
                <p className="text-xs text-muted-foreground">
                  All time bookings
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${analytics.totalRevenue.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">
                  Generated from bookings
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Utilization Rate</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{analytics.utilizationRate}%</div>
                <p className="text-xs text-muted-foreground">
                  Resource utilization
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Resources</CardTitle>
                <Building2 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{resources.length}</div>
                <p className="text-xs text-muted-foreground">
                  Available for booking
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Popular Resources</CardTitle>
                <CardDescription>Most booked resources</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analytics.popularResources.map((resource, index) => (
                    <div key={resource.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                          <span className="text-sm font-medium">{index + 1}</span>
                        </div>
                        <div>
                          <p className="text-sm font-medium">{resource.name}</p>
                          <p className="text-xs text-muted-foreground">{resource.count} bookings</p>
                        </div>
                      </div>
                      <div className="text-sm font-medium">{resource.count}</div>
                    </div>
                  ))}
                  {analytics.popularResources.length === 0 && (
                    <p className="text-sm text-muted-foreground">No booking data available</p>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Resource Types</CardTitle>
                <CardDescription>Distribution by type</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {['meeting-room', 'desk', 'focus-pod', 'phone-booth', 'collaboration-space'].map(type => {
                    const count = resources.filter(r => r.type === type).length;
                    const percentage = resources.length > 0 ? (count / resources.length) * 100 : 0;
                    return (
                      <div key={type} className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="capitalize">{type.replace('-', ' ')}</span>
                          <span className="font-medium">{count}</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-primary rounded-full transition-all duration-300"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="manage" className="space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold">Manage Resources</h3>
              <p className="text-sm text-muted-foreground">Create, edit, and manage workspace resources</p>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Resource
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Add New Resource</DialogTitle>
                  <DialogDescription>Create a new workspace resource</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="resource-name">Name *</Label>
                      <Input 
                        id="resource-name" 
                        placeholder="Resource name" 
                        value={newResource.name}
                        onChange={(e) => setNewResource({...newResource, name: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="resource-type">Type *</Label>
                      <Select value={newResource.type} onValueChange={(value) => setNewResource({...newResource, type: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="meeting-room">Meeting Room</SelectItem>
                          <SelectItem value="desk">Desk</SelectItem>
                          <SelectItem value="focus-pod">Focus Pod</SelectItem>
                          <SelectItem value="phone-booth">Phone Booth</SelectItem>
                          <SelectItem value="collaboration-space">Collaboration Space</SelectItem>
                          <SelectItem value="training-room">Training Room</SelectItem>
                          <SelectItem value="event-space">Event Space</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="resource-description">Description</Label>
                    <Textarea 
                      id="resource-description" 
                      placeholder="Resource description" 
                      value={newResource.description}
                      onChange={(e) => setNewResource({...newResource, description: e.target.value})}
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="resource-capacity">Capacity</Label>
                      <Input 
                        id="resource-capacity" 
                        type="number" 
                        placeholder="0" 
                        value={newResource.capacity}
                        onChange={(e) => setNewResource({...newResource, capacity: parseInt(e.target.value) || 0})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="resource-location">Location</Label>
                      <Input 
                        id="resource-location" 
                        placeholder="Building/Floor" 
                        value={newResource.location}
                        onChange={(e) => setNewResource({...newResource, location: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="resource-floor">Floor</Label>
                      <Input 
                        id="resource-floor" 
                        placeholder="Floor number" 
                        value={newResource.floor}
                        onChange={(e) => setNewResource({...newResource, floor: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="resource-hourly-rate">Hourly Rate ($)</Label>
                      <Input 
                        id="resource-hourly-rate" 
                        type="number" 
                        step="0.01"
                        placeholder="0.00" 
                        value={newResource.hourly_rate}
                        onChange={(e) => setNewResource({...newResource, hourly_rate: parseFloat(e.target.value) || 0})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="resource-daily-rate">Daily Rate ($)</Label>
                      <Input 
                        id="resource-daily-rate" 
                        type="number" 
                        step="0.01"
                        placeholder="0.00" 
                        value={newResource.daily_rate}
                        onChange={(e) => setNewResource({...newResource, daily_rate: parseFloat(e.target.value) || 0})}
                      />
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input 
                      type="checkbox" 
                      id="requires-approval"
                      checked={newResource.requires_approval}
                      onChange={(e) => setNewResource({...newResource, requires_approval: e.target.checked})}
                    />
                    <Label htmlFor="requires-approval">Requires approval for bookings</Label>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setNewResource({
                    name: '',
                    type: '',
                    description: '',
                    capacity: 0,
                    location: '',
                    floor: '',
                    hourly_rate: 0,
                    daily_rate: 0,
                    equipment: [],
                    features: [],
                    amenities: [],
                    requires_approval: false
                  })}>Cancel</Button>
                  <Button onClick={handleCreateResource}>Create Resource</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid gap-4">
            {resources.map(resource => (
              <Card key={resource.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-lg">{resource.name}</CardTitle>
                      <CardDescription className="flex items-center gap-2">
                        <Badge variant="outline" className="capitalize">
                          {resource.type.replace('-', ' ')}
                        </Badge>
                        <span>•</span>
                        <span>{resource.capacity} people</span>
                        <span>•</span>
                        <span>{resource.location}</span>
                        <span>•</span>
                        <span>${resource.hourly_rate}/hour</span>
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={resource.is_active ? "default" : "secondary"}>
                        {resource.is_active ? "Active" : "Inactive"}
                      </Badge>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleEditResource(resource)}>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => updateResource({ ...resource, is_active: !resource.is_active })}
                          >
                            {resource.is_active ? (
                              <>
                                <StarOff className="w-4 h-4 mr-2" />
                                Deactivate
                              </>
                            ) : (
                              <>
                                <Star className="w-4 h-4 mr-2" />
                                Activate
                              </>
                            )}
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => deleteResource(resource.id)}
                            className="text-destructive"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <p className="text-sm text-muted-foreground">{resource.description}</p>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Equipment:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {resource.equipment?.map((item, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {item}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <span className="font-medium">Features:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {resource.features?.map((feature, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {feature}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t">
                      <div className="text-sm text-muted-foreground">
                        {resource.requires_approval ? "Requires approval" : "Auto-approved"}
                      </div>
                      <div className="text-sm font-medium">
                        Daily: ${resource.daily_rate}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Edit Resource Dialog */}
      {editingResource && (
        <Dialog open={isEditResourceDialogOpen} onOpenChange={setIsEditResourceDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Edit Resource</DialogTitle>
              <DialogDescription>Update resource information</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-resource-name">Name *</Label>
                  <Input 
                    id="edit-resource-name" 
                    placeholder="Resource name" 
                    value={editingResource.name}
                    onChange={(e) => setEditingResource({...editingResource, name: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="edit-resource-type">Type *</Label>
                  <Select value={editingResource.type} onValueChange={(value) => setEditingResource({...editingResource, type: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="meeting-room">Meeting Room</SelectItem>
                      <SelectItem value="desk">Desk</SelectItem>
                      <SelectItem value="focus-pod">Focus Pod</SelectItem>
                      <SelectItem value="phone-booth">Phone Booth</SelectItem>
                      <SelectItem value="collaboration-space">Collaboration Space</SelectItem>
                      <SelectItem value="training-room">Training Room</SelectItem>
                      <SelectItem value="event-space">Event Space</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="edit-resource-description">Description</Label>
                <Textarea 
                  id="edit-resource-description" 
                  placeholder="Resource description" 
                  value={editingResource.description}
                  onChange={(e) => setEditingResource({...editingResource, description: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="edit-resource-capacity">Capacity</Label>
                  <Input 
                    id="edit-resource-capacity" 
                    type="number" 
                    placeholder="0" 
                    value={editingResource.capacity}
                    onChange={(e) => setEditingResource({...editingResource, capacity: parseInt(e.target.value) || 0})}
                  />
                </div>
                <div>
                  <Label htmlFor="edit-resource-location">Location</Label>
                  <Input 
                    id="edit-resource-location" 
                    placeholder="Building/Floor" 
                    value={editingResource.location}
                    onChange={(e) => setEditingResource({...editingResource, location: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="edit-resource-floor">Floor</Label>
                  <Input 
                    id="edit-resource-floor" 
                    placeholder="Floor number" 
                    value={editingResource.floor}
                    onChange={(e) => setEditingResource({...editingResource, floor: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-resource-hourly-rate">Hourly Rate ($)</Label>
                  <Input 
                    id="edit-resource-hourly-rate" 
                    type="number" 
                    step="0.01"
                    placeholder="0.00" 
                    value={editingResource.hourly_rate}
                    onChange={(e) => setEditingResource({...editingResource, hourly_rate: parseFloat(e.target.value) || 0})}
                  />
                </div>
                <div>
                  <Label htmlFor="edit-resource-daily-rate">Daily Rate ($)</Label>
                  <Input 
                    id="edit-resource-daily-rate" 
                    type="number" 
                    step="0.01"
                    placeholder="0.00" 
                    value={editingResource.daily_rate}
                    onChange={(e) => setEditingResource({...editingResource, daily_rate: parseFloat(e.target.value) || 0})}
                  />
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="edit-requires-approval"
                    checked={editingResource.requires_approval}
                    onChange={(e) => setEditingResource({...editingResource, requires_approval: e.target.checked})}
                  />
                  <Label htmlFor="edit-requires-approval">Requires approval for bookings</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="edit-is-active"
                    checked={editingResource.is_active}
                    onChange={(e) => setEditingResource({...editingResource, is_active: e.target.checked})}
                  />
                  <Label htmlFor="edit-is-active">Active</Label>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => {
                setIsEditResourceDialogOpen(false);
                setEditingResource(null);
              }}>Cancel</Button>
              <Button onClick={handleUpdateResource}>Update Resource</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Booking Detail Dialog */}
      {selectedBooking && (
        <Dialog open={!!selectedBooking} onOpenChange={() => setSelectedBooking(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                {selectedBooking.title}
                <Badge className={getStatusColor(selectedBooking.status)}>
                  {selectedBooking.status}
                </Badge>
              </DialogTitle>
              <DialogDescription>
                {selectedBooking.resourceName} • {formatDateTime(selectedBooking.startTime)} - {formatTime(selectedBooking.endTime)}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div>
                <h4 className="font-medium mb-2">Description</h4>
                <p className="text-sm text-muted-foreground">{selectedBooking.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-2">Booked By</h4>
                  <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarFallback className="text-xs">
                        {getInitials(selectedBooking.bookedBy)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm">{selectedBooking.bookedBy}</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Type & Priority</h4>
                  <div className="flex gap-2">
                    <Badge className={getTypeColor(selectedBooking.type)}>
                      {selectedBooking.type.replace('-', ' ')}
                    </Badge>
                    <Badge className={getPriorityColor(selectedBooking.priority)}>
                      {selectedBooking.priority}
                    </Badge>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Attendees ({selectedBooking.attendees.length})</h4>
                <div className="flex items-center gap-2 flex-wrap">
                  {selectedBooking.attendees.map(attendee => (
                    <div key={attendee} className="flex items-center gap-2 bg-muted rounded-full px-3 py-1">
                      <Avatar className="h-5 w-5">
                        <AvatarFallback className="text-xs">
                          {getInitials(attendee)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-xs">{attendee}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Equipment Required</h4>
                <div className="flex flex-wrap gap-1">
                  {selectedBooking.equipment.map(eq => (
                    <Badge key={eq} variant="outline" className="text-xs">
                      {eq}
                    </Badge>
                  ))}
                </div>
              </div>

              {selectedBooking.notes && (
                <div>
                  <h4 className="font-medium mb-2">Notes</h4>
                  <p className="text-sm text-muted-foreground">{selectedBooking.notes}</p>
                </div>
              )}

              {selectedBooking.recurring && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>This is a recurring booking</span>
                </div>
              )}
            </div>
            <DialogFooter>
              <Button variant="outline">
                <Edit className="w-4 h-4 mr-2" />
                Edit Booking
              </Button>
              <Button variant="outline" className="text-red-600">
                <Trash2 className="w-4 h-4 mr-2" />
                Cancel
              </Button>
              <Button onClick={() => setSelectedBooking(null)}>Close</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Edit Booking Dialog */}
      {editingBooking && (
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Edit Booking</DialogTitle>
              <DialogDescription>Update booking details</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-booking-title">Booking Title</Label>
                  <Input 
                    id="edit-booking-title"
                    value={editingBooking.title}
                    onChange={(e) => setEditingBooking({...editingBooking, title: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-booking-priority">Priority</Label>
                  <Select value={editingBooking.priority} onValueChange={(value) => setEditingBooking({...editingBooking, priority: value})}>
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
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-booking-description">Description</Label>
                <Textarea 
                  id="edit-booking-description"
                  value={editingBooking.description}
                  onChange={(e) => setEditingBooking({...editingBooking, description: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-booking-start">Start Date & Time</Label>
                  <Input 
                    id="edit-booking-start"
                    type="datetime-local" 
                    value={editingBooking.start_time ? new Date(editingBooking.start_time).toISOString().slice(0, 16) : ''}
                    onChange={(e) => setEditingBooking({...editingBooking, start_time: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-booking-end">End Date & Time</Label>
                  <Input 
                    id="edit-booking-end"
                    type="datetime-local" 
                    value={editingBooking.end_time ? new Date(editingBooking.end_time).toISOString().slice(0, 16) : ''}
                    onChange={(e) => setEditingBooking({...editingBooking, end_time: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-booking-status">Status</Label>
                <Select value={editingBooking.status} onValueChange={(value) => setEditingBooking({...editingBooking, status: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    {statuses.map(status => (
                      <SelectItem key={status} value={status}>
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
              <Button onClick={() => {
                // Update booking logic here
                setIsEditDialogOpen(false);
                setEditingBooking(null);
                loadBookings();
              }}>Save Changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

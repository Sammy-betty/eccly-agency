import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CalendarDays, Plus, Search, Users, MapPin, Clock, DollarSign, CheckCircle, Building2, Utensils, Mic, Video, Music, Edit, Trash2, MoreHorizontal, Download, BarChart3, TrendingUp, Activity, PieChart } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/lib/supabase";

interface EventSpace {
  id: string;
  name: string;
  type: string;
  description: string;
  capacity: number;
  location: string;
  floor: string;
  area_sqft: number;
  hourly_rate: number;
  daily_rate: number;
  setup_fee: number;
  equipment: string[];
  amenities: string[];
  features: string[];
  is_active: boolean;
  requires_approval: boolean;
  min_booking_hours: number;
  max_booking_hours: number;
  advance_booking_days: number;
}

interface EventBooking {
  id: string;
  space_id: string;
  title: string;
  description: string;
  event_type: string;
  start_time: string;
  end_time: string;
  status: string;
  expected_attendees: number;
  actual_attendees: number;
  booked_by: string;
  contact_email: string;
  contact_phone: string;
  setup_requirements: string;
  total_cost: number;
  deposit_amount: number;
  deposit_paid: boolean;
  notes: string;
  space_name: string;
  space_type: string;
  space_capacity: number;
}

const mockEventSpaces = [
  {
    id: "EVS-001",
    name: "Grand Ballroom",
    description: "Elegant ballroom perfect for large events and galas",
    capacity: 200,
    area: "2,500 sq ft",
    location: "Floor 1, Main Building",
    hourlyRate: 500,
    amenities: ["Stage", "Sound System", "Lighting", "A/C", "Catering Kitchen"],
    layout: "Theater",
    availability: "available",
    upcomingEvents: 3,
    monthlyRevenue: 15000,
    features: ["Dance Floor", "VIP Section", "Bar Area"]
  },
  {
    id: "EVS-002",
    name: "Conference Center",
    description: "Professional conference space for corporate events",
    capacity: 150,
    area: "1,800 sq ft",
    location: "Floor 2, Executive Wing",
    hourlyRate: 350,
    amenities: ["Projectors", "Whiteboards", "Video Conferencing", "WiFi", "Breakout Rooms"],
    layout: "Classroom",
    availability: "booked",
    upcomingEvents: 5,
    monthlyRevenue: 12500,
    features: ["Modular Setup", "Translation Booth", "Recording Equipment"]
  },
  {
    id: "EVS-003",
    name: "Rooftop Terrace",
    description: "Outdoor event space with city views",
    capacity: 100,
    area: "1,200 sq ft",
    location: "Rooftop, Main Building",
    hourlyRate: 400,
    amenities: ["Weather Protection", "Heating", "Bar Setup", "Garden Lighting"],
    layout: "Cocktail",
    availability: "available",
    upcomingEvents: 2,
    monthlyRevenue: 8000,
    features: ["City View", "Garden Setting", "Sunset Views"]
  },
  {
    id: "EVS-004",
    name: "Creative Studio",
    description: "Flexible creative space for workshops and presentations",
    capacity: 50,
    area: "800 sq ft",
    location: "Floor 2, Creative Wing",
    hourlyRate: 200,
    amenities: ["Art Supplies", "Easels", "Natural Light", "Flexible Furniture"],
    layout: "Workshop",
    availability: "maintenance",
    upcomingEvents: 1,
    monthlyRevenue: 4000,
    features: ["Artistic Environment", "Inspiration Wall", "Creative Tools"]
  }
];

const mockBookings = [
  {
    id: "EVB-001",
    spaceName: "Grand Ballroom",
    eventName: "Annual Tech Conference",
    client: "TechCorp Inc.",
    date: "2024-02-15",
    time: "09:00 - 18:00",
    attendees: 180,
    status: "confirmed",
    revenue: 4500,
    setup: "Theater"
  },
  {
    id: "EVB-002",
    spaceName: "Conference Center",
    eventName: "Product Launch",
    client: "StartupXYZ",
    date: "2024-02-18",
    time: "14:00 - 17:00",
    attendees: 120,
    status: "pending",
    revenue: 1050,
    setup: "Presentation"
  }
];

export default function EventSpaces() {
  const [view, setView] = useState("spaces");
  const [searchTerm, setSearchTerm] = useState("");
  const [spaces, setSpaces] = useState<EventSpace[]>([]);
  const [bookings, setBookings] = useState<EventBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [isNewSpaceDialogOpen, setIsNewSpaceDialogOpen] = useState(false);
  const [isNewBookingDialogOpen, setIsNewBookingDialogOpen] = useState(false);
  const [editingSpace, setEditingSpace] = useState<EventSpace | null>(null);
  const [isEditSpaceDialogOpen, setIsEditSpaceDialogOpen] = useState(false);
  const [analytics, setAnalytics] = useState({
    totalSpaces: 0,
    availableSpaces: 0,
    totalCapacity: 0,
    monthlyRevenue: 0,
    upcomingEvents: 0,
    utilizationRate: 0,
    popularSpaces: [] as any[],
    totalBookings: 0,
    confirmedBookings: 0,
    pendingBookings: 0,
    cancelledBookings: 0,
    eventTypeDistribution: {} as Record<string, number>,
    monthlyTrends: {} as Record<string, number>
  });
  const [newSpace, setNewSpace] = useState({
    name: '',
    type: '',
    description: '',
    capacity: 0,
    location: '',
    floor: '',
    area_sqft: 0,
    hourly_rate: 0,
    daily_rate: 0,
    setup_fee: 0,
    equipment: [] as string[],
    amenities: [] as string[],
    features: [] as string[],
    requires_approval: false,
    min_booking_hours: 1,
    max_booking_hours: 24,
    advance_booking_days: 30
  });
  const [newBooking, setNewBooking] = useState({
    space_id: '',
    title: '',
    description: '',
    event_type: '',
    start_time: '',
    end_time: '',
    expected_attendees: 1,
    contact_email: '',
    contact_phone: '',
    setup_requirements: '',
    deposit_amount: 0
  });
  const { toast } = useToast();

  useEffect(() => {
    loadSpaces();
    loadBookings();
    loadAnalytics();
  }, []);

  const loadSpaces = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('event_spaces')
        .select('*')
        .eq('tenant_id', '00000000-0000-0000-0000-000000000001')
        .eq('is_active', true)
        .order('name');

      if (error) throw error;
      setSpaces(data || []);
    } catch (error) {
      console.error('Error loading event spaces:', error);
      toast({
        title: "Error",
        description: "Failed to load event spaces",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const loadBookings = async () => {
    try {
      const { data, error } = await supabase
        .from('event_bookings')
        .select(`
          *,
          event_spaces!inner(name, type, capacity)
        `)
        .eq('tenant_id', '00000000-0000-0000-0000-000000000001')
        .order('start_time', { ascending: false });

      if (error) throw error;
      
      const bookingsWithSpaceInfo = data?.map(booking => ({
        ...booking,
        space_name: booking.event_spaces.name,
        space_type: booking.event_spaces.type,
        space_capacity: booking.event_spaces.capacity
      })) || [];
      
      setBookings(bookingsWithSpaceInfo);
    } catch (error) {
      console.error('Error loading event bookings:', error);
      toast({
        title: "Error",
        description: "Failed to load event bookings",
        variant: "destructive"
      });
    }
  };

  const loadAnalytics = async () => {
    try {
      const totalSpaces = spaces.length;
      const availableSpaces = spaces.filter(space => {
        const now = new Date();
        const hasActiveBooking = bookings.some(booking => 
          booking.space_id === space.id && 
          booking.status === 'confirmed' &&
          new Date(booking.start_time) <= now &&
          new Date(booking.end_time) >= now
        );
        return !hasActiveBooking;
      }).length;
      
      const totalCapacity = spaces.reduce((sum, space) => sum + space.capacity, 0);
      const monthlyRevenue = bookings
        .filter(booking => {
          const bookingDate = new Date(booking.start_time);
          const now = new Date();
          return bookingDate.getMonth() === now.getMonth() && 
                 bookingDate.getFullYear() === now.getFullYear();
        })
        .reduce((sum, booking) => sum + (booking.total_cost || 0), 0);
      
      const upcomingEvents = bookings.filter(booking => 
        new Date(booking.start_time) > new Date() && 
        booking.status === 'confirmed'
      ).length;
      
      const utilizationRate = totalSpaces > 0 ? ((totalSpaces - availableSpaces) / totalSpaces) * 100 : 0;
      
      const popularSpaces = spaces.map(space => {
        const spaceBookings = bookings.filter(booking => booking.space_id === space.id);
        return {
          name: space.name,
          bookings: spaceBookings.length,
          revenue: spaceBookings.reduce((sum, booking) => sum + (booking.total_cost || 0), 0)
        };
      }).sort((a, b) => b.bookings - a.bookings).slice(0, 5);

      // Calculate additional analytics
      const totalBookings = bookings.length;
      const confirmedBookings = bookings.filter(b => b.status === 'confirmed').length;
      const pendingBookings = bookings.filter(b => b.status === 'pending').length;
      const cancelledBookings = bookings.filter(b => b.status === 'cancelled').length;
      
      const eventTypeDistribution = bookings.reduce((acc, booking) => {
        acc[booking.event_type] = (acc[booking.event_type] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      const monthlyTrends = bookings.reduce((acc, booking) => {
        const month = new Date(booking.start_time).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
        acc[month] = (acc[month] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      setAnalytics({
        totalSpaces,
        availableSpaces,
        totalCapacity,
        monthlyRevenue,
        upcomingEvents,
        utilizationRate,
        popularSpaces,
        totalBookings,
        confirmedBookings,
        pendingBookings,
        cancelledBookings,
        eventTypeDistribution,
        monthlyTrends
      });
    } catch (error) {
      console.error('Error loading analytics:', error);
    }
  };

  const handleCreateSpace = async () => {
    try {
      const { error } = await supabase
        .from('event_spaces')
        .insert([{
          tenant_id: '00000000-0000-0000-0000-000000000001',
          ...newSpace,
          created_by: '00000000-0000-0000-0000-000000000001'
        }]);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Event space created successfully"
      });

      setNewSpace({
        name: '',
        type: '',
        description: '',
        capacity: 0,
        location: '',
        floor: '',
        area_sqft: 0,
        hourly_rate: 0,
        daily_rate: 0,
        setup_fee: 0,
        equipment: [],
        amenities: [],
        features: [],
        requires_approval: false,
        min_booking_hours: 1,
        max_booking_hours: 24,
        advance_booking_days: 30
      });

      setIsNewSpaceDialogOpen(false);
      loadSpaces();
      loadAnalytics();
    } catch (error) {
      console.error('Error creating event space:', error);
      toast({
        title: "Error",
        description: "Failed to create event space",
        variant: "destructive"
      });
    }
  };

  const handleCreateBooking = async () => {
    try {
      const { error } = await supabase
        .from('event_bookings')
        .insert([{
          tenant_id: '00000000-0000-0000-0000-000000000001',
          ...newBooking,
          booked_by: '00000000-0000-0000-0000-000000000001',
          created_by: '00000000-0000-0000-0000-000000000001'
        }]);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Event booking created successfully"
      });

      setNewBooking({
        space_id: '',
        title: '',
        description: '',
        event_type: '',
        start_time: '',
        end_time: '',
        expected_attendees: 1,
        contact_email: '',
        contact_phone: '',
        setup_requirements: '',
        deposit_amount: 0
      });

      setIsNewBookingDialogOpen(false);
      loadBookings();
      loadAnalytics();
    } catch (error) {
      console.error('Error creating event booking:', error);
      toast({
        title: "Error",
        description: "Failed to create event booking",
        variant: "destructive"
      });
    }
  };

  const exportBookings = () => {
    if (bookings.length === 0) {
      toast({
        title: "No Data",
        description: "No bookings to export",
        variant: "destructive"
      });
      return;
    }

    const bookingData = bookings.map(booking => ({
      'ID': booking.id,
      'Event Title': booking.title,
      'Space': booking.space_name,
      'Type': booking.event_type,
      'Start Time': new Date(booking.start_time).toLocaleString(),
      'End Time': new Date(booking.end_time).toLocaleString(),
      'Status': booking.status,
      'Expected Attendees': booking.expected_attendees,
      'Contact Email': booking.contact_email,
      'Contact Phone': booking.contact_phone,
      'Total Cost': `$${booking.total_cost || 0}`,
      'Deposit Amount': `$${booking.deposit_amount || 0}`,
      'Deposit Paid': booking.deposit_paid ? 'Yes' : 'No',
      'Setup Requirements': booking.setup_requirements || '',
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
    a.download = `event-bookings-export-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    toast({
      title: "Export Complete",
      description: `${bookings.length} bookings exported successfully`
    });
  };

  const filteredSpaces = spaces.filter(space =>
    space.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    space.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case "available": return "bg-green-100 text-green-800";
      case "booked": return "bg-red-100 text-red-800";
      case "maintenance": return "bg-yellow-100 text-yellow-800";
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

  const eventStats = {
    totalSpaces: analytics.totalSpaces,
    availableSpaces: analytics.availableSpaces,
    totalCapacity: analytics.totalCapacity,
    monthlyRevenue: analytics.monthlyRevenue,
    upcomingEvents: analytics.upcomingEvents
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Event Spaces</h1>
          <p className="text-muted-foreground">Manage event venues and space bookings</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={exportBookings}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Dialog open={isNewBookingDialogOpen} onOpenChange={setIsNewBookingDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <CalendarDays className="w-4 h-4 mr-2" />
                Book Space
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Book Event Space</DialogTitle>
                <DialogDescription>Create a new event booking</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="booking-space">Event Space</Label>
                    <Select value={newBooking.space_id} onValueChange={(value) => setNewBooking({...newBooking, space_id: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a space" />
                      </SelectTrigger>
                      <SelectContent>
                        {spaces.map(space => (
                          <SelectItem key={space.id} value={space.id}>
                            {space.name} - {space.capacity} people
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="booking-type">Event Type</Label>
                    <Select value={newBooking.event_type} onValueChange={(value) => setNewBooking({...newBooking, event_type: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select event type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="conference">Conference</SelectItem>
                        <SelectItem value="meeting">Meeting</SelectItem>
                        <SelectItem value="training">Training</SelectItem>
                        <SelectItem value="workshop">Workshop</SelectItem>
                        <SelectItem value="seminar">Seminar</SelectItem>
                        <SelectItem value="networking">Networking</SelectItem>
                        <SelectItem value="exhibition">Exhibition</SelectItem>
                        <SelectItem value="party">Party</SelectItem>
                        <SelectItem value="wedding">Wedding</SelectItem>
                        <SelectItem value="corporate-event">Corporate Event</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="booking-title">Event Title</Label>
                  <Input 
                    id="booking-title" 
                    placeholder="Enter event title" 
                    value={newBooking.title}
                    onChange={(e) => setNewBooking({...newBooking, title: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="booking-description">Description</Label>
                  <Textarea 
                    id="booking-description" 
                    placeholder="Event description" 
                    value={newBooking.description}
                    onChange={(e) => setNewBooking({...newBooking, description: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="booking-start">Start Time</Label>
                    <Input 
                      id="booking-start" 
                      type="datetime-local" 
                      value={newBooking.start_time}
                      onChange={(e) => setNewBooking({...newBooking, start_time: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="booking-end">End Time</Label>
                    <Input 
                      id="booking-end" 
                      type="datetime-local" 
                      value={newBooking.end_time}
                      onChange={(e) => setNewBooking({...newBooking, end_time: e.target.value})}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="booking-attendees">Expected Attendees</Label>
                    <Input 
                      id="booking-attendees" 
                      type="number" 
                      min="1"
                      value={newBooking.expected_attendees}
                      onChange={(e) => setNewBooking({...newBooking, expected_attendees: parseInt(e.target.value) || 1})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="booking-deposit">Deposit Amount</Label>
                    <Input 
                      id="booking-deposit" 
                      type="number" 
                      min="0"
                      step="0.01"
                      value={newBooking.deposit_amount}
                      onChange={(e) => setNewBooking({...newBooking, deposit_amount: parseFloat(e.target.value) || 0})}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="booking-email">Contact Email</Label>
                    <Input 
                      id="booking-email" 
                      type="email" 
                      placeholder="contact@example.com"
                      value={newBooking.contact_email}
                      onChange={(e) => setNewBooking({...newBooking, contact_email: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="booking-phone">Contact Phone</Label>
                    <Input 
                      id="booking-phone" 
                      type="tel" 
                      placeholder="+1-555-0123"
                      value={newBooking.contact_phone}
                      onChange={(e) => setNewBooking({...newBooking, contact_phone: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="booking-setup">Setup Requirements</Label>
                  <Textarea 
                    id="booking-setup" 
                    placeholder="Special setup requirements" 
                    value={newBooking.setup_requirements}
                    onChange={(e) => setNewBooking({...newBooking, setup_requirements: e.target.value})}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsNewBookingDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleCreateBooking}>Create Booking</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Dialog open={isNewSpaceDialogOpen} onOpenChange={setIsNewSpaceDialogOpen}>
            <DialogTrigger asChild>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
                Add Space
          </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add Event Space</DialogTitle>
                <DialogDescription>Create a new event space</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="space-name">Space Name</Label>
                    <Input 
                      id="space-name" 
                      placeholder="Enter space name" 
                      value={newSpace.name}
                      onChange={(e) => setNewSpace({...newSpace, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="space-type">Space Type</Label>
                    <Select value={newSpace.type} onValueChange={(value) => setNewSpace({...newSpace, type: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select space type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="conference-hall">Conference Hall</SelectItem>
                        <SelectItem value="meeting-room">Meeting Room</SelectItem>
                        <SelectItem value="training-room">Training Room</SelectItem>
                        <SelectItem value="auditorium">Auditorium</SelectItem>
                        <SelectItem value="exhibition-hall">Exhibition Hall</SelectItem>
                        <SelectItem value="outdoor-space">Outdoor Space</SelectItem>
                        <SelectItem value="rooftop">Rooftop</SelectItem>
                        <SelectItem value="lounge">Lounge</SelectItem>
                        <SelectItem value="cafeteria">Cafeteria</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="space-description">Description</Label>
                  <Textarea 
                    id="space-description" 
                    placeholder="Space description" 
                    value={newSpace.description}
                    onChange={(e) => setNewSpace({...newSpace, description: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="space-capacity">Capacity</Label>
                    <Input 
                      id="space-capacity" 
                      type="number" 
                      min="1"
                      value={newSpace.capacity}
                      onChange={(e) => setNewSpace({...newSpace, capacity: parseInt(e.target.value) || 0})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="space-location">Location</Label>
                    <Input 
                      id="space-location" 
                      placeholder="Building/Area" 
                      value={newSpace.location}
                      onChange={(e) => setNewSpace({...newSpace, location: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="space-floor">Floor</Label>
                    <Input 
                      id="space-floor" 
                      placeholder="Floor number" 
                      value={newSpace.floor}
                      onChange={(e) => setNewSpace({...newSpace, floor: e.target.value})}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="space-area">Area (sq ft)</Label>
                    <Input 
                      id="space-area" 
                      type="number" 
                      min="0"
                      step="0.01"
                      value={newSpace.area_sqft}
                      onChange={(e) => setNewSpace({...newSpace, area_sqft: parseFloat(e.target.value) || 0})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="space-hourly">Hourly Rate</Label>
                    <Input 
                      id="space-hourly" 
                      type="number" 
                      min="0"
                      step="0.01"
                      value={newSpace.hourly_rate}
                      onChange={(e) => setNewSpace({...newSpace, hourly_rate: parseFloat(e.target.value) || 0})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="space-daily">Daily Rate</Label>
                    <Input 
                      id="space-daily" 
                      type="number" 
                      min="0"
                      step="0.01"
                      value={newSpace.daily_rate}
                      onChange={(e) => setNewSpace({...newSpace, daily_rate: parseFloat(e.target.value) || 0})}
                    />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsNewSpaceDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleCreateSpace}>Create Space</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Event Stats */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Spaces</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{eventStats.totalSpaces}</div>
            <p className="text-xs text-muted-foreground">Event venues</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{eventStats.availableSpaces}</div>
            <p className="text-xs text-muted-foreground">Ready to book</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Capacity</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{eventStats.totalCapacity}</div>
            <p className="text-xs text-muted-foreground">Maximum attendees</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">${eventStats.monthlyRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Events</CardTitle>
            <CalendarDays className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{eventStats.upcomingEvents}</div>
            <p className="text-xs text-muted-foreground">Scheduled events</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search event spaces..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      <Tabs value={view} onValueChange={setView}>
        <TabsList>
          <TabsTrigger value="spaces">Event Spaces</TabsTrigger>
          <TabsTrigger value="bookings">Bookings</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="spaces" className="space-y-4">
          {loading ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">Loading event spaces...</p>
            </div>
          ) : filteredSpaces.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No event spaces found</p>
            </div>
          ) : (
          <div className="grid gap-6 md:grid-cols-2">
              {filteredSpaces.map(space => {
                const isAvailable = !bookings.some(booking => 
                  booking.space_id === space.id && 
                  booking.status === 'confirmed' &&
                  new Date(booking.start_time) <= new Date() &&
                  new Date(booking.end_time) >= new Date()
                );
                
                return (
              <Card key={space.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Building2 className="w-5 h-5" />
                        {space.name}
                      </CardTitle>
                      <CardDescription>{space.description}</CardDescription>
                    </div>
                        <Badge className={isAvailable ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                          {isAvailable ? "Available" : "Booked"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Capacity:</span>
                      <p className="font-medium flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {space.capacity} people
                      </p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Area:</span>
                          <p className="font-medium">{space.area_sqft} sq ft</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Location:</span>
                      <p className="font-medium flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                            {space.location} - {space.floor}
                      </p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Rate:</span>
                          <p className="font-medium">${space.hourly_rate}/hour</p>
                    </div>
                  </div>

                  <div>
                    <span className="text-sm text-muted-foreground">Amenities:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {space.amenities.map(amenity => (
                        <Badge key={amenity} variant="outline" className="text-xs">
                          {amenity}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-sm text-muted-foreground">Features:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {space.features.map(feature => (
                        <Badge key={feature} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          className="flex-1" 
                          disabled={!isAvailable}
                          onClick={() => {
                            setNewBooking({...newBooking, space_id: space.id});
                            setIsNewBookingDialogOpen(true);
                          }}
                        >
                      <CalendarDays className="w-4 h-4 mr-2" />
                      Book Space
                    </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm">
                              <MoreHorizontal className="w-4 h-4" />
                    </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent>
                            <DropdownMenuItem onClick={() => {
                              setEditingSpace(space);
                              setIsEditSpaceDialogOpen(true);
                            }}>
                              <Edit className="w-4 h-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">
                              <Trash2 className="w-4 h-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                  </div>
                </CardContent>
              </Card>
                );
              })}
          </div>
          )}
        </TabsContent>

        <TabsContent value="bookings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Event Bookings</CardTitle>
              <CardDescription>Current and upcoming event bookings</CardDescription>
            </CardHeader>
            <CardContent>
              {bookings.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No bookings found</p>
                </div>
              ) : (
              <div className="space-y-4">
                  {bookings.map(booking => (
                  <div key={booking.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                        <h4 className="font-medium">{booking.title}</h4>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{booking.space_name}</span>
                        <span>•</span>
                          <span>{booking.event_type}</span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <CalendarDays className="w-3 h-3" />
                            {new Date(booking.start_time).toLocaleDateString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                            {new Date(booking.start_time).toLocaleTimeString()} - {new Date(booking.end_time).toLocaleTimeString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                            {booking.expected_attendees} attendees
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge className={getStatusColor(booking.status)}>
                        {booking.status}
                      </Badge>
                      <div className="text-right">
                          <div className="font-medium">${booking.total_cost || 0}</div>
                          <div className="text-sm text-muted-foreground">
                            {booking.deposit_paid ? 'Deposit paid' : 'Deposit pending'}
                          </div>
                        </div>
                    </div>
                  </div>
                ))}
              </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Space Utilization
                </CardTitle>
                <CardDescription>Current space usage and availability</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Utilization Rate</span>
                    <span className="font-medium">{analytics.utilizationRate.toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full" 
                      style={{ width: `${analytics.utilizationRate}%` }}
                    ></div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Available:</span>
                    <p className="font-medium text-green-600">{analytics.availableSpaces}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Total:</span>
                    <p className="font-medium">{analytics.totalSpaces}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Revenue Overview
                </CardTitle>
                <CardDescription>Monthly revenue and booking trends</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">${analytics.monthlyRevenue.toLocaleString()}</div>
                  <p className="text-sm text-muted-foreground">This Month</p>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Upcoming:</span>
                    <p className="font-medium text-orange-600">{analytics.upcomingEvents}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Capacity:</span>
                    <p className="font-medium text-blue-600">{analytics.totalCapacity}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CalendarDays className="w-5 h-5" />
                  Booking Status
                </CardTitle>
                <CardDescription>Current booking status distribution</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Confirmed</span>
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-600 h-2 rounded-full" 
                          style={{ width: `${analytics.totalBookings > 0 ? (analytics.confirmedBookings / analytics.totalBookings) * 100 : 0}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium">{analytics.confirmedBookings}</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Pending</span>
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-yellow-600 h-2 rounded-full" 
                          style={{ width: `${analytics.totalBookings > 0 ? (analytics.pendingBookings / analytics.totalBookings) * 100 : 0}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium">{analytics.pendingBookings}</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Cancelled</span>
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-red-600 h-2 rounded-full" 
                          style={{ width: `${analytics.totalBookings > 0 ? (analytics.cancelledBookings / analytics.totalBookings) * 100 : 0}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium">{analytics.cancelledBookings}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Popular Spaces
                </CardTitle>
                <CardDescription>Most booked event spaces</CardDescription>
              </CardHeader>
              <CardContent>
                {analytics.popularSpaces.length === 0 ? (
                  <p className="text-muted-foreground text-center py-4">No booking data available</p>
                ) : (
                  <div className="space-y-3">
                    {analytics.popularSpaces.map((space, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p className="font-medium">{space.name}</p>
                          <p className="text-sm text-muted-foreground">{space.bookings} bookings</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">${space.revenue.toLocaleString()}</p>
                          <p className="text-sm text-muted-foreground">Revenue</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="w-5 h-5" />
                  Event Type Distribution
                </CardTitle>
                <CardDescription>Distribution of event types</CardDescription>
              </CardHeader>
              <CardContent>
                {Object.keys(analytics.eventTypeDistribution).length === 0 ? (
                  <p className="text-muted-foreground text-center py-4">No event type data available</p>
                ) : (
                  <div className="space-y-3">
                    {Object.entries(analytics.eventTypeDistribution).map(([type, count]) => (
                      <div key={type} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p className="font-medium capitalize">{type.replace('-', ' ')}</p>
                          <p className="text-sm text-muted-foreground">{count} events</p>
                        </div>
                        <div className="text-right">
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: `${analytics.totalBookings > 0 ? (count / analytics.totalBookings) * 100 : 0}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

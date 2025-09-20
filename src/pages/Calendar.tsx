import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/lib/supabase";
import { CalendarDays, Plus, ChevronLeft, ChevronRight, Clock, MapPin, Users, Edit, Trash2, Eye } from "lucide-react";

interface CalendarEvent {
  id: string;
  title: string;
  description: string;
  start_time: string;
  end_time: string;
  all_day: boolean;
  event_type: string;
  location: string;
  attendees: string[];
  project_id?: string;
  task_id?: string;
  created_by: string;
}

interface WorkspaceBooking {
  id: string;
  title: string;
  description: string;
  start_time: string;
  end_time: string;
  resource_name: string;
  resource_type: string;
  status: string;
  attendees: string[];
  booked_by: string;
}

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [bookings, setBookings] = useState<WorkspaceBooking[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [isCreateEventOpen, setIsCreateEventOpen] = useState(false);
  const [isCreateBookingOpen, setIsCreateBookingOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [selectedBooking, setSelectedBooking] = useState<WorkspaceBooking | null>(null);
  const [view, setView] = useState<'calendar' | 'events' | 'bookings'>('calendar');
  const [loading, setLoading] = useState(true);

  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    start_time: '',
    end_time: '',
    all_day: false,
    event_type: 'meeting',
    location: '',
    attendees: [] as string[]
  });

  const [newBooking, setNewBooking] = useState({
    title: '',
    description: '',
    start_time: '',
    end_time: '',
    resource_id: '',
    attendees: [] as string[]
  });

  const eventTypes = ['meeting', 'task', 'deadline', 'milestone', 'personal', 'other'];
  const teamMembers = ['Sarah Johnson', 'Alex Thompson', 'Emily Davis', 'Mike Wilson', 'David Kim', 'Lisa Chen'];

  useEffect(() => {
    loadEvents();
    loadBookings();
  }, []);

  const loadEvents = async () => {
    try {
      const { data, error } = await supabase
        .from('calendar_events')
        .select('*')
        .order('start_time');

      if (error) throw error;
      setEvents(data || []);
    } catch (error) {
      console.error('Error loading events:', error);
      toast({
        title: "Error",
        description: "Failed to load calendar events",
        variant: "destructive"
      });
    }
  };

  const loadBookings = async () => {
    try {
      const { data, error } = await supabase
        .from('workspace_bookings')
        .select(`
          *,
          workspace_resources(name, type)
        `)
        .order('start_time');

      if (error) throw error;
      
      const formattedBookings: WorkspaceBooking[] = data?.map(booking => ({
        id: booking.id,
        title: booking.title,
        description: booking.description,
        start_time: booking.start_time,
        end_time: booking.end_time,
        resource_name: booking.workspace_resources?.name || 'Unknown',
        resource_type: booking.workspace_resources?.type || 'unknown',
        status: booking.status,
        attendees: booking.attendees || [],
        booked_by: booking.booked_by
      })) || [];

      setBookings(formattedBookings);
    } catch (error) {
      console.error('Error loading bookings:', error);
      toast({
        title: "Error",
        description: "Failed to load workspace bookings",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const createEvent = async () => {
    try {
      if (!newEvent.title || !newEvent.start_time) {
        toast({
          title: "Validation Error",
          description: "Please fill in all required fields",
          variant: "destructive"
        });
        return;
      }

      const { error } = await supabase
        .from('calendar_events')
        .insert({
          title: newEvent.title,
          description: newEvent.description,
          start_time: newEvent.start_time,
          end_time: newEvent.end_time,
          all_day: newEvent.all_day,
          event_type: newEvent.event_type,
          location: newEvent.location,
          attendees: newEvent.attendees,
          created_by: '00000000-0000-0000-0000-000000000001'
        });

      if (error) throw error;

      toast({
        title: "Success",
        description: "Event created successfully"
      });

      setNewEvent({
        title: '',
        description: '',
        start_time: '',
        end_time: '',
        all_day: false,
        event_type: 'meeting',
        location: '',
        attendees: []
      });
      setIsCreateEventOpen(false);
      loadEvents();
    } catch (error) {
      console.error('Error creating event:', error);
      toast({
        title: "Error",
        description: "Failed to create event",
        variant: "destructive"
      });
    }
  };

  const deleteEvent = async (eventId: string) => {
    try {
      const { error } = await supabase
        .from('calendar_events')
        .delete()
        .eq('id', eventId);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Event deleted successfully"
      });

      loadEvents();
    } catch (error) {
      console.error('Error deleting event:', error);
      toast({
        title: "Error",
        description: "Failed to delete event",
        variant: "destructive"
      });
    }
  };

  const goToPreviousMonth = () => {
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    return { daysInMonth, startingDayOfWeek };
  };

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentDate);
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const getEventsForDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    return events.filter(event => {
      const eventDate = new Date(event.start_time).toISOString().split('T')[0];
      return eventDate === dateStr;
    });
  };

  const getBookingsForDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    return bookings.filter(booking => {
      const bookingDate = new Date(booking.start_time).toISOString().split('T')[0];
      return bookingDate === dateStr;
    });
  };

  const formatTime = (dateTime: string) => {
    return new Date(dateTime).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const renderCalendarDays = () => {
    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(<div key={`empty-${i}`} className="h-12"></div>);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
      const isCurrentDay = day === new Date().getDate() && 
                     currentDate.getMonth() === new Date().getMonth() && 
                     currentDate.getFullYear() === new Date().getFullYear();
      
      const dayEvents = getEventsForDate(date);
      const dayBookings = getBookingsForDate(date);
      
      days.push(
        <div
          key={day}
          className={`h-12 flex flex-col items-center justify-center border border-gray-200 hover:bg-gray-50 cursor-pointer relative ${
            isCurrentDay ? 'bg-blue-100 border-blue-300 font-bold' : ''
          }`}
          onClick={() => setSelectedDate(date)}
        >
          <span className="text-sm">{day}</span>
          {(dayEvents.length > 0 || dayBookings.length > 0) && (
            <div className="flex gap-1 mt-1">
              {dayEvents.slice(0, 2).map((_, index) => (
                <div key={index} className="w-1 h-1 bg-blue-500 rounded-full"></div>
              ))}
              {dayBookings.slice(0, 2).map((_, index) => (
                <div key={index} className="w-1 h-1 bg-green-500 rounded-full"></div>
              ))}
            </div>
          )}
        </div>
      );
    }
    
    return days;
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Calendar & Workspace</h1>
          <p className="text-muted-foreground">Manage your projects, tasks, and team collaboration</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={isCreateBookingOpen} onOpenChange={setIsCreateBookingOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Plus className="w-4 h-4 mr-2" />
                Book Workspace
              </Button>
            </DialogTrigger>
          </Dialog>
          <Dialog open={isCreateEventOpen} onOpenChange={setIsCreateEventOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                New Event
              </Button>
            </DialogTrigger>
          </Dialog>
        </div>
      </div>

      {/* View Tabs */}
      <div className="flex gap-2">
        <Button 
          variant={view === 'calendar' ? 'default' : 'outline'} 
          onClick={() => setView('calendar')}
        >
          Calendar View
        </Button>
        <Button 
          variant={view === 'events' ? 'default' : 'outline'} 
          onClick={() => setView('events')}
        >
          Events List
        </Button>
        <Button 
          variant={view === 'bookings' ? 'default' : 'outline'} 
          onClick={() => setView('bookings')}
        >
          Workspace Bookings
        </Button>
      </div>

      {view === 'calendar' && (
        <>
          {/* Calendar Navigation */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <Button variant="outline" onClick={goToPreviousMonth}>
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <CardTitle className="text-xl">
                  {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                </CardTitle>
                <Button variant="outline" onClick={goToNextMonth}>
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-1">
                {/* Day headers */}
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <div key={day} className="h-12 flex items-center justify-center font-semibold text-gray-600 bg-gray-50">
                    {day}
                  </div>
                ))}
                
                {/* Calendar days */}
                {renderCalendarDays()}
              </div>
            </CardContent>
          </Card>

          {/* Selected Date Events */}
          {selectedDate && (
            <Card>
              <CardHeader>
                <CardTitle>
                  Events for {selectedDate.toLocaleDateString()}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {getEventsForDate(selectedDate).map(event => (
                    <div key={event.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        <div>
                          <h4 className="font-medium">{event.title}</h4>
                          <p className="text-sm text-muted-foreground">
                            {formatTime(event.start_time)} - {formatTime(event.end_time)}
                            {event.location && ` • ${event.location}`}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={() => setSelectedEvent(event)}>
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => deleteEvent(event.id)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                  {getBookingsForDate(selectedDate).map(booking => (
                    <div key={booking.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <div>
                          <h4 className="font-medium">{booking.title}</h4>
                          <p className="text-sm text-muted-foreground">
                            {formatTime(booking.start_time)} - {formatTime(booking.end_time)}
                            {` • ${booking.resource_name}`}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={() => setSelectedBooking(booking)}>
                          <Eye className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                  {getEventsForDate(selectedDate).length === 0 && getBookingsForDate(selectedDate).length === 0 && (
                    <p className="text-muted-foreground text-center py-4">No events or bookings for this date</p>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </>
      )}

      {view === 'events' && (
        <Card>
          <CardHeader>
            <CardTitle>All Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {events.map(event => (
                <div key={event.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                      <CalendarDays className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-medium">{event.title}</h4>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {new Date(event.start_time).toLocaleDateString()} {formatTime(event.start_time)} - {formatTime(event.end_time)}
                        </span>
                        {event.location && (
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {event.location}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{event.event_type}</Badge>
                    <Button variant="outline" size="sm" onClick={() => setSelectedEvent(event)}>
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => deleteEvent(event.id)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
              {events.length === 0 && (
                <p className="text-muted-foreground text-center py-8">No events scheduled</p>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {view === 'bookings' && (
        <Card>
          <CardHeader>
            <CardTitle>Workspace Bookings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {bookings.map(booking => (
                <div key={booking.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-medium">{booking.title}</h4>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {new Date(booking.start_time).toLocaleDateString()} {formatTime(booking.start_time)} - {formatTime(booking.end_time)}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {booking.resource_name}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{booking.resource_type}</Badge>
                    <Badge className={booking.status === 'confirmed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                      {booking.status}
                    </Badge>
                    <Button variant="outline" size="sm" onClick={() => setSelectedBooking(booking)}>
                      <Eye className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
              {bookings.length === 0 && (
                <p className="text-muted-foreground text-center py-8">No workspace bookings</p>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Create Event Dialog */}
      <Dialog open={isCreateEventOpen} onOpenChange={setIsCreateEventOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Create New Event</DialogTitle>
            <DialogDescription>Add a new event to your calendar</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="event-title">Event Title *</Label>
                <Input 
                  id="event-title"
                  placeholder="Enter event title" 
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({...newEvent, title: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="event-type">Event Type</Label>
                <Select value={newEvent.event_type} onValueChange={(value) => setNewEvent({...newEvent, event_type: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    {eventTypes.map(type => (
                      <SelectItem key={type} value={type}>
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="event-description">Description</Label>
              <Textarea 
                id="event-description"
                placeholder="Event description..." 
                value={newEvent.description}
                onChange={(e) => setNewEvent({...newEvent, description: e.target.value})}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="event-start">Start Date & Time *</Label>
                <Input 
                  id="event-start"
                  type="datetime-local" 
                  value={newEvent.start_time}
                  onChange={(e) => setNewEvent({...newEvent, start_time: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="event-end">End Date & Time *</Label>
                <Input 
                  id="event-end"
                  type="datetime-local" 
                  value={newEvent.end_time}
                  onChange={(e) => setNewEvent({...newEvent, end_time: e.target.value})}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="event-location">Location</Label>
              <Input 
                id="event-location"
                placeholder="Event location..." 
                value={newEvent.location}
                onChange={(e) => setNewEvent({...newEvent, location: e.target.value})}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateEventOpen(false)}>Cancel</Button>
            <Button onClick={createEvent}>Create Event</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Event Detail Dialog */}
      {selectedEvent && (
        <Dialog open={!!selectedEvent} onOpenChange={() => setSelectedEvent(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{selectedEvent.title}</DialogTitle>
              <DialogDescription>
                {new Date(selectedEvent.start_time).toLocaleDateString()} • {formatTime(selectedEvent.start_time)} - {formatTime(selectedEvent.end_time)}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              {selectedEvent.description && (
                <div>
                  <h4 className="font-medium mb-2">Description</h4>
                  <p className="text-sm text-muted-foreground">{selectedEvent.description}</p>
                </div>
              )}
              {selectedEvent.location && (
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{selectedEvent.location}</span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <Badge variant="outline">{selectedEvent.event_type}</Badge>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setSelectedEvent(null)}>Close</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Booking Detail Dialog */}
      {selectedBooking && (
        <Dialog open={!!selectedBooking} onOpenChange={() => setSelectedBooking(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{selectedBooking.title}</DialogTitle>
              <DialogDescription>
                {new Date(selectedBooking.start_time).toLocaleDateString()} • {formatTime(selectedBooking.start_time)} - {formatTime(selectedBooking.end_time)}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              {selectedBooking.description && (
                <div>
                  <h4 className="font-medium mb-2">Description</h4>
                  <p className="text-sm text-muted-foreground">{selectedBooking.description}</p>
                </div>
              )}
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">{selectedBooking.resource_name}</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline">{selectedBooking.resource_type}</Badge>
                <Badge className={selectedBooking.status === 'confirmed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                  {selectedBooking.status}
                </Badge>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setSelectedBooking(null)}>Close</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

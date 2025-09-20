import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, CalendarGrid, Plus, Edit, Trash2, Eye, Users, MapPin, Clock, CheckCircle, AlertCircle, Calendar as CalendarIcon } from "lucide-react";
import { format, addDays, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay, parseISO, addWeeks, subWeeks } from 'date-fns';
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

interface Shift {
  id: string;
  title: string;
  location: string;
  start_time: string;
  end_time: string;
  assigned_to: string;
  created_by: string;
  status: 'planned' | 'published' | 'completed' | 'cancelled';
  notes?: string;
  assigned_user?: {
    full_name: string;
  };
  created_user?: {
    full_name: string;
  };
}

interface User {
  id: string;
  full_name: string;
  role: string;
}

export default function Shifts() {
  const { user } = useAuth();
  const [shifts, setShifts] = useState<Shift[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingShift, setEditingShift] = useState<Shift | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    start_time: '',
    end_time: '',
    assigned_to: '',
    notes: '',
  });

  useEffect(() => {
    fetchShifts();
    fetchUsers();
  }, [currentWeek]);

  const fetchShifts = async () => {
    try {
      const weekStart = startOfWeek(currentWeek);
      const weekEnd = endOfWeek(currentWeek);

      const { data, error } = await supabase
        .from('shifts')
        .select(`
          *,
          assigned_user:user_profiles!shifts_assigned_to_fkey(full_name),
          created_user:user_profiles!shifts_created_by_fkey(full_name)
        `)
        .gte('start_time', weekStart.toISOString())
        .lte('end_time', weekEnd.toISOString())
        .order('start_time');

      if (error) throw error;
      setShifts(data || []);
    } catch (error) {
      console.error('Error fetching shifts:', error);
      toast.error('Failed to load shifts');
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const { data, error } = await supabase
        .from('user_profiles')
        .select('id, full_name, role')
        .order('full_name');

      if (error) throw error;
      setUsers(data || []);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const shiftData = {
        ...formData,
        start_time: new Date(formData.start_time).toISOString(),
        end_time: new Date(formData.end_time).toISOString(),
        created_by: user?.id,
        status: 'planned' as const,
      };

      if (editingShift) {
        const { error } = await supabase
          .from('shifts')
          .update(shiftData)
          .eq('id', editingShift.id);

        if (error) throw error;
        toast.success('Shift updated successfully');
      } else {
        const { error } = await supabase
          .from('shifts')
          .insert(shiftData);

        if (error) throw error;
        toast.success('Shift created successfully');
      }

      setIsDialogOpen(false);
      setEditingShift(null);
      resetForm();
      fetchShifts();
    } catch (error) {
      console.error('Error saving shift:', error);
      toast.error('Failed to save shift');
    }
  };

  const handleDelete = async (shiftId: string) => {
    try {
      const { error } = await supabase
        .from('shifts')
        .delete()
        .eq('id', shiftId);

      if (error) throw error;
      toast.success('Shift deleted successfully');
      fetchShifts();
    } catch (error) {
      console.error('Error deleting shift:', error);
      toast.error('Failed to delete shift');
    }
  };

  const handlePublish = async (shiftId: string) => {
    try {
      const { error } = await supabase
        .from('shifts')
        .update({ status: 'published' })
        .eq('id', shiftId);

      if (error) throw error;
      toast.success('Shift published successfully');
      fetchShifts();
    } catch (error) {
      console.error('Error publishing shift:', error);
      toast.error('Failed to publish shift');
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      location: '',
      start_time: '',
      end_time: '',
      assigned_to: '',
      notes: '',
    });
  };

  const openEditDialog = (shift: Shift) => {
    setEditingShift(shift);
    setFormData({
      title: shift.title,
      location: shift.location,
      start_time: format(parseISO(shift.start_time), "yyyy-MM-dd'T'HH:mm"),
      end_time: format(parseISO(shift.end_time), "yyyy-MM-dd'T'HH:mm"),
      assigned_to: shift.assigned_to,
      notes: shift.notes || '',
    });
    setIsDialogOpen(true);
  };

  const openCreateDialog = () => {
    setEditingShift(null);
    resetForm();
    setIsDialogOpen(true);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'published':
        return <Badge className="bg-green-100 text-green-800"><CheckCircle className="h-3 w-3 mr-1" />Published</Badge>;
      case 'completed':
        return <Badge className="bg-blue-100 text-blue-800"><CheckCircle className="h-3 w-3 mr-1" />Completed</Badge>;
      case 'cancelled':
        return <Badge variant="destructive"><AlertCircle className="h-3 w-3 mr-1" />Cancelled</Badge>;
      default:
        return <Badge variant="secondary"><Clock className="h-3 w-3 mr-1" />Planned</Badge>;
    }
  };

  const weekDays = eachDayOfInterval({
    start: startOfWeek(currentWeek),
    end: endOfWeek(currentWeek),
  });

  const getShiftsForDay = (date: Date) => {
    return shifts.filter(shift => 
      isSameDay(parseISO(shift.start_time), date)
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Shift Scheduling</h1>
          <p className="text-muted-foreground">
            Manage and schedule employee shifts
          </p>
        </div>
        <Button onClick={openCreateDialog}>
          <Plus className="h-4 w-4 mr-2" />
          Create Shift
        </Button>
      </div>

      {/* Week Navigation */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={() => setCurrentWeek(subWeeks(currentWeek, 1))}
            >
              Previous Week
            </Button>
            <div className="text-center">
              <h3 className="text-lg font-semibold">
                {format(startOfWeek(currentWeek), 'MMM dd')} - {format(endOfWeek(currentWeek), 'MMM dd, yyyy')}
              </h3>
            </div>
            <Button
              variant="outline"
              onClick={() => setCurrentWeek(addWeeks(currentWeek, 1))}
            >
              Next Week
            </Button>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="calendar" className="space-y-4">
        <TabsList>
          <TabsTrigger value="calendar">Calendar View</TabsTrigger>
          <TabsTrigger value="list">List View</TabsTrigger>
        </TabsList>

        <TabsContent value="calendar" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Weekly Schedule</CardTitle>
              <CardDescription>
                Click on a shift to view details or edit
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-8 gap-1">
                {/* Header */}
                <div className="p-2 font-medium text-sm border-b">Time</div>
                {weekDays.map(day => (
                  <div key={day.toISOString()} className="p-2 font-medium text-sm border-b text-center">
                    <div>{format(day, 'EEE')}</div>
                    <div className="text-xs text-muted-foreground">{format(day, 'MMM dd')}</div>
                  </div>
                ))}

                {/* Time slots */}
                {Array.from({ length: 24 }, (_, hour) => (
                  <React.Fragment key={hour}>
                    <div className="p-1 text-xs text-muted-foreground border-r">
                      {format(new Date().setHours(hour), 'HH:mm')}
                    </div>
                    {weekDays.map(day => {
                      const dayShifts = getShiftsForDay(day);
                      const hourShifts = dayShifts.filter(shift => {
                        const startHour = parseISO(shift.start_time).getHours();
                        const endHour = parseISO(shift.end_time).getHours();
                        return hour >= startHour && hour < endHour;
                      });

                      return (
                        <div key={`${day.toISOString()}-${hour}`} className="p-1 border-r border-b min-h-[60px]">
                          {hourShifts.map(shift => (
                            <div
                              key={shift.id}
                              className="text-xs p-1 mb-1 rounded bg-blue-100 text-blue-800 cursor-pointer hover:bg-blue-200"
                              onClick={() => openEditDialog(shift)}
                              title={`${shift.title} - ${shift.assigned_user?.full_name}`}
                            >
                              <div className="font-medium truncate">{shift.title}</div>
                              <div className="truncate">{shift.assigned_user?.full_name}</div>
                            </div>
                          ))}
                        </div>
                      );
                    })}
                  </React.Fragment>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="list" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>All Shifts</CardTitle>
              <CardDescription>
                Manage shifts in list format
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {shifts.map(shift => (
                  <div key={shift.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div>
                        <h4 className="font-medium">{shift.title}</h4>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <span className="flex items-center">
                            <MapPin className="h-3 w-3 mr-1" />
                            {shift.location}
                          </span>
                          <span className="flex items-center">
                            <Clock className="h-3 w-3 mr-1" />
                            {format(parseISO(shift.start_time), 'MMM dd, HH:mm')} - {format(parseISO(shift.end_time), 'HH:mm')}
                          </span>
                          <span className="flex items-center">
                            <Users className="h-3 w-3 mr-1" />
                            {shift.assigned_user?.full_name}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getStatusBadge(shift.status)}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openEditDialog(shift)}
                      >
                        <Edit className="h-3 w-3" />
                      </Button>
                      {shift.status === 'planned' && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handlePublish(shift.id)}
                        >
                          <CheckCircle className="h-3 w-3" />
                        </Button>
                      )}
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="outline" size="sm">
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete Shift</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure you want to delete this shift? This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDelete(shift.id)}>
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </div>
                ))}
                {shifts.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    No shifts found for this week
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Create/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>
              {editingShift ? 'Edit Shift' : 'Create New Shift'}
            </DialogTitle>
            <DialogDescription>
              {editingShift ? 'Update shift details below.' : 'Fill in the details to create a new shift.'}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Morning Shift"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="Main Office"
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="start_time">Start Time</Label>
                <Input
                  id="start_time"
                  type="datetime-local"
                  value={formData.start_time}
                  onChange={(e) => setFormData({ ...formData, start_time: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="end_time">End Time</Label>
                <Input
                  id="end_time"
                  type="datetime-local"
                  value={formData.end_time}
                  onChange={(e) => setFormData({ ...formData, end_time: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="assigned_to">Assigned To</Label>
              <Select
                value={formData.assigned_to}
                onValueChange={(value) => setFormData({ ...formData, assigned_to: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select employee" />
                </SelectTrigger>
                <SelectContent>
                  {users.map((user) => (
                    <SelectItem key={user.id} value={user.id}>
                      {user.full_name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Additional notes..."
                rows={3}
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">
                {editingShift ? 'Update Shift' : 'Create Shift'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

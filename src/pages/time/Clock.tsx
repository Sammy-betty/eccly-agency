import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Clock as ClockIcon, LogIn, LogOut, Coffee, MapPin, AlertTriangle, CheckCircle, Timer, Users, Building } from "lucide-react";
import { format, differenceInSeconds, differenceInMinutes, differenceInHours } from 'date-fns';
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

interface ClockEvent {
  id: string;
  type: 'CLOCK_IN' | 'CLOCK_OUT' | 'BREAK_START' | 'BREAK_END';
  timestamp: string;
  notes?: string;
  geo_lat?: number;
  geo_lng?: number;
}

interface CurrentStatus {
  isClockedIn: boolean;
  isOnBreak: boolean;
  currentSessionStart?: string;
  currentBreakStart?: string;
  totalWorkTime: number;
  totalBreakTime: number;
}

export default function Clock() {
  const { user } = useAuth();
  const [currentStatus, setCurrentStatus] = useState<CurrentStatus>({
    isClockedIn: false,
    isOnBreak: false,
    totalWorkTime: 0,
    totalBreakTime: 0,
  });
  const [recentEvents, setRecentEvents] = useState<ClockEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [isConfirmDialogOpen, setIsConfirmDialogOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState<string>('');
  const [geofencingEnabled, setGeofencingEnabled] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [deviceId, setDeviceId] = useState<string>('');

  useEffect(() => {
    initializeDevice();
    fetchCurrentStatus();
    fetchRecentEvents();
    startLocationTracking();
    
    // Update timer every second
    const timer = setInterval(() => {
      updateTimers();
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const initializeDevice = () => {
    // Generate or retrieve device ID from localStorage
    let deviceId = localStorage.getItem('deviceId');
    if (!deviceId) {
      deviceId = `device-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      localStorage.setItem('deviceId', deviceId);
    }
    setDeviceId(deviceId);
  };

  const startLocationTracking = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCurrentLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          console.log('Location access denied or unavailable');
        }
      );
    }
  };

  const fetchCurrentStatus = async () => {
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      // Get today's clock events
      const { data: events, error } = await supabase
        .from('clock_events')
        .select('*')
        .eq('user_id', user?.id)
        .gte('timestamp', today.toISOString())
        .order('timestamp', { ascending: false });

      if (error) throw error;

      if (events && events.length > 0) {
        const lastEvent = events[0];
        const isClockedIn = lastEvent.type === 'CLOCK_IN' || lastEvent.type === 'BREAK_END';
        const isOnBreak = lastEvent.type === 'BREAK_START';

        // Find current session start
        let currentSessionStart: string | undefined;
        for (let i = events.length - 1; i >= 0; i--) {
          if (events[i].type === 'CLOCK_IN') {
            currentSessionStart = events[i].timestamp;
            break;
          }
        }

        // Find current break start
        let currentBreakStart: string | undefined;
        if (isOnBreak) {
          currentBreakStart = lastEvent.timestamp;
        }

        setCurrentStatus({
          isClockedIn,
          isOnBreak,
          currentSessionStart,
          currentBreakStart,
          totalWorkTime: 0,
          totalBreakTime: 0,
        });
      }
    } catch (error) {
      console.error('Error fetching current status:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRecentEvents = async () => {
    try {
      const { data: events, error } = await supabase
        .from('clock_events')
        .select('*')
        .eq('user_id', user?.id)
        .order('timestamp', { ascending: false })
        .limit(10);

      if (error) throw error;
      setRecentEvents(events || []);
    } catch (error) {
      console.error('Error fetching recent events:', error);
    }
  };

  const updateTimers = () => {
    setCurrentStatus(prev => {
      let totalWorkTime = prev.totalWorkTime;
      let totalBreakTime = prev.totalBreakTime;

      if (prev.currentSessionStart) {
        const sessionStart = new Date(prev.currentSessionStart);
        const now = new Date();
        
        if (prev.isOnBreak && prev.currentBreakStart) {
          // Calculate work time up to break start
          const breakStart = new Date(prev.currentBreakStart);
          totalWorkTime = differenceInSeconds(breakStart, sessionStart);
          totalBreakTime = differenceInSeconds(now, breakStart);
        } else if (prev.isClockedIn) {
          // Calculate total work time
          totalWorkTime = differenceInSeconds(now, sessionStart);
        }
      }

      return {
        ...prev,
        totalWorkTime,
        totalBreakTime,
      };
    });
  };

  const handleClockAction = async (action: string) => {
    try {
      let eventType: 'CLOCK_IN' | 'CLOCK_OUT' | 'BREAK_START' | 'BREAK_END';
      
      switch (action) {
        case 'clock_in':
          eventType = 'CLOCK_IN';
          break;
        case 'clock_out':
          eventType = 'CLOCK_OUT';
          break;
        case 'break_start':
          eventType = 'BREAK_START';
          break;
        case 'break_end':
          eventType = 'BREAK_END';
          break;
        default:
          throw new Error('Invalid action');
      }

      // Validate action sequence
      if (!validateActionSequence(action)) {
        return;
      }

      const eventData = {
        user_id: user?.id,
        type: eventType,
        timestamp: new Date().toISOString(),
        device_id: deviceId,
        geo_lat: currentLocation?.lat,
        geo_lng: currentLocation?.lng,
        notes: '',
      };

      const { error } = await supabase
        .from('clock_events')
        .insert(eventData);

      if (error) throw error;

      toast.success(`${action.replace('_', ' ').toUpperCase()} recorded successfully`);
      
      // Refresh data
      await fetchCurrentStatus();
      await fetchRecentEvents();
    } catch (error) {
      console.error('Error recording clock event:', error);
      toast.error('Failed to record clock event');
    }
  };

  const validateActionSequence = (action: string): boolean => {
    const { isClockedIn, isOnBreak } = currentStatus;

    switch (action) {
      case 'clock_in':
        if (isClockedIn) {
          toast.error('You are already clocked in');
          return false;
        }
        break;
      case 'clock_out':
        if (!isClockedIn) {
          toast.error('You are not clocked in');
          return false;
        }
        if (isOnBreak) {
          setPendingAction('clock_out');
          setIsConfirmDialogOpen(true);
          return false;
        }
        break;
      case 'break_start':
        if (!isClockedIn) {
          toast.error('You must be clocked in to start a break');
          return false;
        }
        if (isOnBreak) {
          toast.error('You are already on break');
          return false;
        }
        break;
      case 'break_end':
        if (!isOnBreak) {
          toast.error('You are not on break');
          return false;
        }
        break;
    }

    return true;
  };

  const formatDuration = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'CLOCK_IN':
        return <LogIn className="h-4 w-4 text-green-600" />;
      case 'CLOCK_OUT':
        return <LogOut className="h-4 w-4 text-red-600" />;
      case 'BREAK_START':
        return <Coffee className="h-4 w-4 text-orange-600" />;
      case 'BREAK_END':
        return <CheckCircle className="h-4 w-4 text-blue-600" />;
             default:
         return <ClockIcon className="h-4 w-4" />;
    }
  };

  const getEventLabel = (type: string) => {
    switch (type) {
      case 'CLOCK_IN':
        return 'Clock In';
      case 'CLOCK_OUT':
        return 'Clock Out';
      case 'BREAK_START':
        return 'Break Start';
      case 'BREAK_END':
        return 'Break End';
      default:
        return type;
    }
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
          <h1 className="text-3xl font-bold tracking-tight">Clock-In/Out System</h1>
          <p className="text-muted-foreground">
            Track your work hours and manage breaks
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Switch
              id="geofencing"
              checked={geofencingEnabled}
              onCheckedChange={setGeofencingEnabled}
            />
            <Label htmlFor="geofencing">Geofencing</Label>
          </div>
          {currentLocation && (
            <Badge variant="outline" className="flex items-center space-x-1">
              <MapPin className="h-3 w-3" />
              <span>Location Available</span>
            </Badge>
          )}
        </div>
      </div>

      {/* Current Status */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Status</CardTitle>
            {currentStatus.isClockedIn ? (
              <Badge className="bg-green-100 text-green-800">
                <CheckCircle className="h-3 w-3 mr-1" />
                Clocked In
              </Badge>
            ) : (
              <Badge variant="secondary">
                <LogOut className="h-3 w-3 mr-1" />
                Clocked Out
              </Badge>
            )}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {currentStatus.isOnBreak ? 'On Break' : currentStatus.isClockedIn ? 'Working' : 'Not Working'}
            </div>
            <p className="text-xs text-muted-foreground">
              {currentStatus.isClockedIn && currentStatus.currentSessionStart
                ? `Since ${format(new Date(currentStatus.currentSessionStart), 'HH:mm')}`
                : 'Ready to clock in'}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Work Time</CardTitle>
            <Timer className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatDuration(currentStatus.totalWorkTime)}
            </div>
            <p className="text-xs text-muted-foreground">
              Today's work time
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Break Time</CardTitle>
            <Coffee className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatDuration(currentStatus.totalBreakTime)}
            </div>
            <p className="text-xs text-muted-foreground">
              Today's break time
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Time</CardTitle>
                         <ClockIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {format(new Date(), 'HH:mm:ss')}
            </div>
            <p className="text-xs text-muted-foreground">
              {format(new Date(), 'EEEE, MMMM do')}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Clock Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Clock Actions</CardTitle>
          <CardDescription>
            Record your work status and manage breaks
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Button
              size="lg"
              className="h-20 text-lg"
              onClick={() => handleClockAction('clock_in')}
              disabled={currentStatus.isClockedIn}
            >
              <LogIn className="h-6 w-6 mr-2" />
              Clock In
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="h-20 text-lg"
              onClick={() => handleClockAction('break_start')}
              disabled={!currentStatus.isClockedIn || currentStatus.isOnBreak}
            >
              <Coffee className="h-6 w-6 mr-2" />
              Start Break
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="h-20 text-lg"
              onClick={() => handleClockAction('break_end')}
              disabled={!currentStatus.isOnBreak}
            >
              <CheckCircle className="h-6 w-6 mr-2" />
              End Break
            </Button>

            <Button
              size="lg"
              variant="destructive"
              className="h-20 text-lg"
              onClick={() => handleClockAction('clock_out')}
              disabled={!currentStatus.isClockedIn}
            >
              <LogOut className="h-6 w-6 mr-2" />
              Clock Out
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Recent Events */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Events</CardTitle>
          <CardDescription>
            Your recent clock events for today
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentEvents.length > 0 ? (
              recentEvents.map((event) => (
                <div key={event.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getEventIcon(event.type)}
                    <div>
                      <div className="font-medium">{getEventLabel(event.type)}</div>
                      <div className="text-sm text-muted-foreground">
                        {format(new Date(event.timestamp), 'MMM dd, yyyy HH:mm:ss')}
                      </div>
                    </div>
                  </div>
                  {event.notes && (
                    <div className="text-sm text-muted-foreground">
                      {event.notes}
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                No clock events found for today
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Confirmation Dialog */}
      <AlertDialog open={isConfirmDialogOpen} onOpenChange={setIsConfirmDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Clock Out</AlertDialogTitle>
            <AlertDialogDescription>
              You are currently on break. Do you want to end your break and clock out, or just end your break?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => {
              handleClockAction('break_end');
              setIsConfirmDialogOpen(false);
            }}>
              End Break Only
            </AlertDialogAction>
            <AlertDialogAction onClick={() => {
              handleClockAction('break_end');
              setTimeout(() => handleClockAction('clock_out'), 100);
              setIsConfirmDialogOpen(false);
            }}>
              End Break & Clock Out
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

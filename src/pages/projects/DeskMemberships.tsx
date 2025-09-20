import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/lib/supabase";
import { MapPin, Plus, Search, Monitor, Users, Clock, DollarSign, CheckCircle, AlertTriangle, UserCheck, CreditCard, Calendar, Building2, Edit, Trash2, MoreHorizontal, Download, BarChart3, TrendingUp, Activity } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

// TypeScript interfaces
interface DeskMembership {
  id: string;
  member_id: string;
  member_name: string;
  member_email: string;
  plan_id: string;
  plan_name: string;
  plan_type: string;
  status: 'pending' | 'active' | 'suspended' | 'expired' | 'cancelled';
  start_date: string;
  end_date: string;
  billing_period: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'annually';
  price: number;
  payment_status: 'pending' | 'paid' | 'overdue' | 'failed' | 'refunded';
  assigned_location: string;
  check_in_count: number;
  last_check_in: string | null;
  notes: string;
  created_at: string;
}

interface MembershipPlan {
  id: string;
  name: string;
  type: string;
  description: string;
  features: string[];
  pricing: Record<string, number>;
  max_capacity: number;
  is_active: boolean;
  requires_approval: boolean;
}

const mockMemberships = [
  {
    id: "MEM-001",
    memberName: "Sarah Johnson",
    email: "sarah@company.com",
    membershipType: "Hot Desk",
    plan: "Monthly",
    status: "active",
    startDate: "2024-01-01",
    endDate: "2024-01-31",
    price: 299,
    deskAssigned: "Hot Desk Pool",
    checkIns: 18,
    lastCheckIn: "2024-01-20",
    paymentStatus: "paid"
  },
  {
    id: "MEM-002",
    memberName: "Alex Thompson",
    email: "alex@techstart.com",
    membershipType: "Dedicated Desk",
    plan: "Quarterly",
    status: "active",
    startDate: "2024-01-01",
    endDate: "2024-03-31",
    price: 849,
    deskAssigned: "Desk 15A",
    checkIns: 22,
    lastCheckIn: "2024-01-22",
    paymentStatus: "paid"
  },
  {
    id: "MEM-003",
    memberName: "Emily Davis",
    email: "emily@design.co",
    membershipType: "Private Office",
    plan: "Monthly",
    status: "active",
    startDate: "2024-01-15",
    endDate: "2024-02-14",
    price: 899,
    deskAssigned: "Office 3B",
    checkIns: 8,
    lastCheckIn: "2024-01-21",
    paymentStatus: "paid"
  },
  {
    id: "MEM-004",
    memberName: "Mike Wilson",
    email: "mike@consulting.net",
    membershipType: "Hot Desk",
    plan: "Weekly",
    status: "pending",
    startDate: "2024-01-22",
    endDate: "2024-01-28",
    price: 89,
    deskAssigned: "Pending Assignment",
    checkIns: 0,
    lastCheckIn: "Never",
    paymentStatus: "pending"
  }
];

const membershipPlans = [
  {
    id: "hot-desk",
    name: "Hot Desk",
    description: "Flexible desk access in shared workspace",
    features: ["Shared workspace access", "WiFi included", "Coffee/tea", "Meeting room access"],
    pricing: {
      daily: 29,
      weekly: 89,
      monthly: 299
    },
    availability: 45
  },
  {
    id: "dedicated-desk",
    name: "Dedicated Desk",
    description: "Your own desk in shared office space",
    features: ["Personal desk space", "Storage locker", "24/7 access", "Meeting room credits"],
    pricing: {
      monthly: 499,
      quarterly: 849,
      annually: 2999
    },
    availability: 12
  },
  {
    id: "private-office",
    name: "Private Office",
    description: "Fully private office space",
    features: ["Private office", "Door lock", "Phone booth", "Unlimited meeting rooms"],
    pricing: {
      monthly: 899,
      quarterly: 2399,
      annually: 8999
    },
    availability: 3
  }
];

export default function DeskMemberships() {
  const [view, setView] = useState("members");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterType, setFilterType] = useState("all");
  const [memberships, setMemberships] = useState<DeskMembership[]>([]);
  const [plans, setPlans] = useState<MembershipPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMembership, setSelectedMembership] = useState<DeskMembership | null>(null);
  const [isNewMemberDialogOpen, setIsNewMemberDialogOpen] = useState(false);
  const [isCheckInDialogOpen, setIsCheckInDialogOpen] = useState(false);
  const [checkInData, setCheckInData] = useState({
    membership_id: '',
    location: '',
    notes: ''
  });
  const [activeCheckIns, setActiveCheckIns] = useState<Record<string, boolean>>({});
  const [analytics, setAnalytics] = useState({
    totalMembers: 0,
    activeMembers: 0,
    pendingMembers: 0,
    revenue: 0,
    checkInsToday: 0
  });

  const [newMembership, setNewMembership] = useState({
    member_id: '',
    plan_id: '',
    start_date: '',
    billing_period: 'monthly' as const,
    assigned_location: '',
    notes: ''
  });

  useEffect(() => {
    loadMemberships();
    loadPlans();
    loadAnalytics();
    loadActiveCheckIns();
  }, []);

  const loadActiveCheckIns = async () => {
    try {
      const { data, error } = await supabase
        .from('membership_check_ins')
        .select('membership_id')
        .is('check_out_time', null);

      if (error) throw error;

      const activeCheckInsMap: Record<string, boolean> = {};
      data.forEach(checkIn => {
        activeCheckInsMap[checkIn.membership_id] = true;
      });

      setActiveCheckIns(activeCheckInsMap);
    } catch (error) {
      console.error('Error loading active check-ins:', error);
    }
  };

  const loadMemberships = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('desk_memberships')
        .select(`
          *,
          user_profiles!desk_memberships_member_id_fkey(full_name, email),
          membership_plans!desk_memberships_plan_id_fkey(name, type)
        `)
        .eq('tenant_id', '00000000-0000-0000-0000-000000000001')
        .order('created_at', { ascending: false });

      if (error) throw error;

      const formattedMemberships = data.map(membership => ({
        ...membership,
        member_name: membership.user_profiles?.full_name || 'Unknown Member',
        member_email: membership.user_profiles?.email || 'unknown@example.com',
        plan_name: membership.membership_plans?.name || 'Unknown Plan',
        plan_type: membership.membership_plans?.type || 'unknown'
      }));

      setMemberships(formattedMemberships);
    } catch (error) {
      console.error('Error loading memberships:', error);
      toast({
        title: "Error",
        description: "Failed to load memberships",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const loadPlans = async () => {
    try {
      const { data, error } = await supabase
        .from('membership_plans')
        .select('*')
        .eq('tenant_id', '00000000-0000-0000-0000-000000000001')
        .eq('is_active', true)
        .order('name');

      if (error) throw error;
      setPlans(data || []);
    } catch (error) {
      console.error('Error loading plans:', error);
      // Fallback to mock data
      setPlans(membershipPlans.map(plan => ({
        id: plan.id,
        name: plan.name,
        type: plan.id,
        description: plan.description,
        features: plan.features,
        pricing: plan.pricing,
        max_capacity: plan.availability,
        is_active: true,
        requires_approval: false
      })));
    }
  };

  const loadAnalytics = async () => {
    try {
      const totalMembers = memberships.length;
      const activeMembers = memberships.filter(m => m.status === 'active').length;
      const pendingMembers = memberships.filter(m => m.status === 'pending').length;
      const revenue = memberships.filter(m => m.payment_status === 'paid').reduce((sum, m) => sum + m.price, 0);
      const checkInsToday = memberships.filter(m => {
        if (!m.last_check_in) return false;
        const today = new Date().toDateString();
        const lastCheckIn = new Date(m.last_check_in).toDateString();
        return today === lastCheckIn;
      }).length;

      setAnalytics({
        totalMembers,
        activeMembers,
        pendingMembers,
        revenue,
        checkInsToday
      });
    } catch (error) {
      console.error('Error loading analytics:', error);
    }
  };

  const createMembership = async () => {
    if (!newMembership.member_id || !newMembership.plan_id) {
      toast({
        title: "Validation Error",
        description: "Member and plan are required",
        variant: "destructive"
      });
      return;
    }

    try {
      const selectedPlan = plans.find(p => p.id === newMembership.plan_id);
      if (!selectedPlan) {
        toast({
          title: "Error",
          description: "Selected plan not found",
          variant: "destructive"
        });
        return;
      }

      const price = selectedPlan.pricing[newMembership.billing_period] || 0;

      const { data, error } = await supabase
        .from('desk_memberships')
        .insert([{
          tenant_id: '00000000-0000-0000-0000-000000000001',
          member_id: newMembership.member_id,
          plan_id: newMembership.plan_id,
          status: 'pending',
          start_date: newMembership.start_date,
          billing_period: newMembership.billing_period,
          price: price,
          payment_status: 'pending',
          assigned_location: newMembership.assigned_location,
          notes: newMembership.notes,
          created_by: '00000000-0000-0000-0000-000000000001'
        }])
        .select()
        .single();

      if (error) throw error;

      toast({
        title: "Success",
        description: "Membership created successfully"
      });

      // Reset form
      setNewMembership({
        member_id: '',
        plan_id: '',
        start_date: '',
        billing_period: 'monthly',
        assigned_location: '',
        notes: ''
      });

      setIsNewMemberDialogOpen(false);
      loadMemberships();
      loadAnalytics();
    } catch (error) {
      console.error('Error creating membership:', error);
      toast({
        title: "Error",
        description: "Failed to create membership",
        variant: "destructive"
      });
    }
  };

  const updateMembershipStatus = async (membershipId: string, status: string) => {
    try {
      const { error } = await supabase
        .from('desk_memberships')
        .update({ status })
        .eq('id', membershipId);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Membership status updated successfully"
      });

      loadMemberships();
      loadAnalytics();
    } catch (error) {
      console.error('Error updating membership:', error);
      toast({
        title: "Error",
        description: "Failed to update membership",
        variant: "destructive"
      });
    }
  };

  const deleteMembership = async (membershipId: string) => {
    if (!confirm('Are you sure you want to delete this membership? This action cannot be undone.')) {
      return;
    }

    try {
      const { error } = await supabase
        .from('desk_memberships')
        .delete()
        .eq('id', membershipId);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Membership deleted successfully"
      });

      loadMemberships();
      loadAnalytics();
    } catch (error) {
      console.error('Error deleting membership:', error);
      toast({
        title: "Error",
        description: "Failed to delete membership",
        variant: "destructive"
      });
    }
  };

  const exportMemberships = () => {
    if (filteredMemberships.length === 0) {
      toast({
        title: "No Data",
        description: "No memberships to export",
        variant: "destructive"
      });
      return;
    }

    const membershipData = filteredMemberships.map(membership => ({
      'ID': membership.id,
      'Member Name': membership.member_name,
      'Email': membership.member_email,
      'Plan': membership.plan_name,
      'Type': membership.plan_type,
      'Status': membership.status,
      'Start Date': membership.start_date,
      'End Date': membership.end_date,
      'Billing Period': membership.billing_period,
      'Price': `$${membership.price}`,
      'Payment Status': membership.payment_status,
      'Assigned Location': membership.assigned_location,
      'Check-ins': membership.check_in_count,
      'Last Check-in': membership.last_check_in || 'Never',
      'Notes': membership.notes || ''
    }));

    const csvContent = [
      Object.keys(membershipData[0]).join(','),
      ...membershipData.map(row => Object.values(row).map(value => 
        typeof value === 'string' && value.includes(',') ? `"${value}"` : value
      ).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `desk-memberships-export-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    toast({
      title: "Export Complete",
      description: `${filteredMemberships.length} memberships exported successfully`
    });
  };

  const handleCheckIn = async () => {
    if (!checkInData.membership_id) {
      toast({
        title: "Validation Error",
        description: "Please select a membership",
        variant: "destructive"
      });
      return;
    }

    try {
      const { error } = await supabase
        .from('membership_check_ins')
        .insert([{
          membership_id: checkInData.membership_id,
          check_in_time: new Date().toISOString(),
          location: checkInData.location,
          notes: checkInData.notes
        }]);

      if (error) throw error;

      toast({
        title: "Check-in Successful",
        description: "Member checked in successfully"
      });

      // Reset form
      setCheckInData({
        membership_id: '',
        location: '',
        notes: ''
      });

      setIsCheckInDialogOpen(false);
      loadMemberships();
      loadAnalytics();
      loadActiveCheckIns();
    } catch (error) {
      console.error('Error checking in:', error);
      toast({
        title: "Error",
        description: "Failed to check in member",
        variant: "destructive"
      });
    }
  };

  const handleCheckOut = async (membershipId: string) => {
    try {
      // Find the latest check-in for this membership
      const { data: checkIns, error: fetchError } = await supabase
        .from('membership_check_ins')
        .select('*')
        .eq('membership_id', membershipId)
        .is('check_out_time', null)
        .order('check_in_time', { ascending: false })
        .limit(1);

      if (fetchError) throw fetchError;

      if (!checkIns || checkIns.length === 0) {
        toast({
          title: "No Active Check-in",
          description: "No active check-in found for this member",
          variant: "destructive"
        });
        return;
      }

      const { error } = await supabase
        .from('membership_check_ins')
        .update({ check_out_time: new Date().toISOString() })
        .eq('id', checkIns[0].id);

      if (error) throw error;

      toast({
        title: "Check-out Successful",
        description: "Member checked out successfully"
      });

      loadMemberships();
      loadAnalytics();
      loadActiveCheckIns();
    } catch (error) {
      console.error('Error checking out:', error);
      toast({
        title: "Error",
        description: "Failed to check out member",
        variant: "destructive"
      });
    }
  };

  const filteredMemberships = memberships.filter(membership => {
    const matchesSearch = membership.member_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         membership.member_email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || membership.status === filterStatus;
    const matchesType = filterType === "all" || membership.plan_type === filterType;
    return matchesSearch && matchesStatus && matchesType;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "expired": return "bg-red-100 text-red-800";
      case "suspended": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case "paid": return "bg-green-100 text-green-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "overdue": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Hot Desk": return "bg-blue-100 text-blue-800";
      case "Dedicated Desk": return "bg-purple-100 text-purple-800";
      case "Private Office": return "bg-orange-100 text-orange-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const membershipStats = {
    totalMembers: analytics.totalMembers,
    activeMembers: analytics.activeMembers,
    pendingMembers: analytics.pendingMembers,
    revenue: analytics.revenue,
    checkInsToday: analytics.checkInsToday
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Desk Memberships</h1>
          <p className="text-muted-foreground">Manage workspace memberships and desk assignments</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={exportMemberships}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Dialog open={isCheckInDialogOpen} onOpenChange={setIsCheckInDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <UserCheck className="w-4 h-4 mr-2" />
                Check In/Out
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Member Check In/Out</DialogTitle>
                <DialogDescription>Check members in or out of the workspace</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div>
                  <Label htmlFor="checkin-membership">Select Member</Label>
                  <Select value={checkInData.membership_id} onValueChange={(value) => setCheckInData({...checkInData, membership_id: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a member" />
                    </SelectTrigger>
                    <SelectContent>
                      {memberships.filter(m => m.status === 'active').map(membership => (
                        <SelectItem key={membership.id} value={membership.id}>
                          {membership.member_name} - {membership.plan_name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="checkin-location">Location</Label>
                  <Input 
                    id="checkin-location" 
                    placeholder="Desk/Office location" 
                    value={checkInData.location}
                    onChange={(e) => setCheckInData({...checkInData, location: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="checkin-notes">Notes (Optional)</Label>
                  <Textarea 
                    id="checkin-notes" 
                    placeholder="Additional notes" 
                    value={checkInData.notes}
                    onChange={(e) => setCheckInData({...checkInData, notes: e.target.value})}
                  />
                </div>
              </div>
              <DialogFooter className="flex gap-2">
                <Button variant="outline" onClick={() => setIsCheckInDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleCheckIn}>Check In</Button>
                {checkInData.membership_id && (
                  <Button variant="outline" onClick={() => {
                    handleCheckOut(checkInData.membership_id);
                    setIsCheckInDialogOpen(false);
                  }}>
                    Check Out
                  </Button>
                )}
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Dialog open={isNewMemberDialogOpen} onOpenChange={setIsNewMemberDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                New Member
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add New Member</DialogTitle>
                <DialogDescription>Create a new desk membership</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="member-id">Member ID</Label>
                    <Input 
                      id="member-id" 
                      placeholder="Select member" 
                      value={newMembership.member_id}
                      onChange={(e) => setNewMembership({...newMembership, member_id: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="plan-id">Membership Plan</Label>
                    <Select value={newMembership.plan_id} onValueChange={(value) => setNewMembership({...newMembership, plan_id: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select plan" />
                      </SelectTrigger>
                      <SelectContent>
                        {plans.map(plan => (
                          <SelectItem key={plan.id} value={plan.id}>
                            {plan.name} - ${plan.pricing[newMembership.billing_period] || 0}/{newMembership.billing_period}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="start-date">Start Date</Label>
                    <Input 
                      id="start-date" 
                      type="date" 
                      value={newMembership.start_date}
                      onChange={(e) => setNewMembership({...newMembership, start_date: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="billing-period">Billing Period</Label>
                    <Select value={newMembership.billing_period} onValueChange={(value: any) => setNewMembership({...newMembership, billing_period: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select period" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                        <SelectItem value="monthly">Monthly</SelectItem>
                        <SelectItem value="quarterly">Quarterly</SelectItem>
                        <SelectItem value="annually">Annually</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="assigned-location">Assigned Location</Label>
                  <Input 
                    id="assigned-location" 
                    placeholder="Desk/Office location" 
                    value={newMembership.assigned_location}
                    onChange={(e) => setNewMembership({...newMembership, assigned_location: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea 
                    id="notes" 
                    placeholder="Additional notes" 
                    value={newMembership.notes}
                    onChange={(e) => setNewMembership({...newMembership, notes: e.target.value})}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsNewMemberDialogOpen(false)}>Cancel</Button>
                <Button onClick={createMembership}>Create Membership</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Membership Stats */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Members</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{membershipStats.totalMembers}</div>
            <p className="text-xs text-muted-foreground">All memberships</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{membershipStats.activeMembers}</div>
            <p className="text-xs text-muted-foreground">Active members</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{membershipStats.pendingMembers}</div>
            <p className="text-xs text-muted-foreground">Awaiting approval</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">${membershipStats.revenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Check-ins Today</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{membershipStats.checkInsToday}</div>
            <p className="text-xs text-muted-foreground">Today's activity</p>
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
                placeholder="Search members..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Membership Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Hot Desk">Hot Desk</SelectItem>
                <SelectItem value="Dedicated Desk">Dedicated Desk</SelectItem>
                <SelectItem value="Private Office">Private Office</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="expired">Expired</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      <Tabs value={view} onValueChange={setView}>
        <TabsList>
          <TabsTrigger value="members">Members</TabsTrigger>
          <TabsTrigger value="plans">Membership Plans</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="members" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Membership Directory</CardTitle>
              <CardDescription>Manage all workspace memberships and desk assignments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {loading ? (
                  <div className="text-center py-8">
                    <div className="text-muted-foreground">Loading memberships...</div>
                  </div>
                ) : filteredMemberships.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="text-muted-foreground">No memberships found</div>
                  </div>
                ) : (
                  filteredMemberships.map(membership => (
                    <div key={membership.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50">
                      <div className="flex items-center gap-4">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback>
                            {getInitials(membership.member_name)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-medium">{membership.member_name}</h4>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <span>{membership.member_email}</span>
                            <span>•</span>
                            <span>{membership.id}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <MapPin className="w-3 h-3" />
                            <span>{membership.assigned_location}</span>
                            <span>•</span>
                            <span>{membership.check_in_count} check-ins</span>
                            {activeCheckIns[membership.id] && (
                              <>
                                <span>•</span>
                                <span className="text-green-600 font-medium">Currently in</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="font-medium">${membership.price}</div>
                          <div className="text-sm text-muted-foreground">{membership.billing_period}</div>
                        </div>
                        <div className="flex flex-col gap-2">
                          <Badge className={getTypeColor(membership.plan_name)} variant="outline">
                            {membership.plan_name}
                          </Badge>
                          <Badge className={getStatusColor(membership.status)}>
                            {membership.status}
                          </Badge>
                        </div>
                        <Badge className={getPaymentStatusColor(membership.payment_status)} variant="outline">
                          {membership.payment_status}
                        </Badge>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => setSelectedMembership(membership)}>
                              <Edit className="w-4 h-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                            {membership.status === 'pending' && (
                              <DropdownMenuItem onClick={() => updateMembershipStatus(membership.id, 'active')}>
                                <CheckCircle className="w-4 h-4 mr-2" />
                                Activate
                              </DropdownMenuItem>
                            )}
                            {membership.status === 'active' && (
                              <DropdownMenuItem onClick={() => updateMembershipStatus(membership.id, 'suspended')}>
                                <AlertTriangle className="w-4 h-4 mr-2" />
                                Suspend
                              </DropdownMenuItem>
                            )}
                            {membership.status === 'active' && (
                              <DropdownMenuItem onClick={() => handleCheckOut(membership.id)}>
                                <UserCheck className="w-4 h-4 mr-2" />
                                Check Out
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem 
                              onClick={() => deleteMembership(membership.id)}
                              className="text-destructive"
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="plans" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-3">
            {plans.map(plan => (
              <Card key={plan.id}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Monitor className="w-5 h-5" />
                    {plan.name}
                  </CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="text-sm text-muted-foreground mb-2">Pricing:</div>
                    <div className="space-y-1">
                      {Object.entries(plan.pricing).map(([period, price]) => (
                        <div key={period} className="flex justify-between text-sm">
                          <span className="capitalize">{period}:</span>
                          <span className="font-medium">${price}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-2">Features:</div>
                    <ul className="space-y-1">
                      {plan.features.map(feature => (
                        <li key={feature} className="text-sm flex items-center gap-2">
                          <CheckCircle className="w-3 h-3 text-green-500" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-2 border-t">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Max Capacity:</span>
                      <span className="font-medium">{plan.max_capacity} person(s)</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Approval Required:</span>
                      <span className="font-medium">{plan.requires_approval ? 'Yes' : 'No'}</span>
                    </div>
                  </div>
                  <Button className="w-full" onClick={() => setIsNewMemberDialogOpen(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Member
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Members</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{analytics.totalMembers}</div>
                <p className="text-xs text-muted-foreground">
                  All memberships
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Members</CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{analytics.activeMembers}</div>
                <p className="text-xs text-muted-foreground">
                  Currently active
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">${analytics.revenue.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">
                  From active memberships
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Check-ins Today</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-600">{analytics.checkInsToday}</div>
                <p className="text-xs text-muted-foreground">
                  Today's activity
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Membership Types</CardTitle>
                <CardDescription>Distribution by membership type</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {['hot-desk', 'dedicated-desk', 'private-office', 'virtual-office'].map(type => {
                    const count = memberships.filter(m => m.plan_type === type).length;
                    const percentage = memberships.length > 0 ? (count / memberships.length) * 100 : 0;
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

            <Card>
              <CardHeader>
                <CardTitle>Membership Status</CardTitle>
                <CardDescription>Current status distribution</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {['active', 'pending', 'suspended', 'expired'].map(status => {
                    const count = memberships.filter(m => m.status === status).length;
                    const percentage = memberships.length > 0 ? (count / memberships.length) * 100 : 0;
                    return (
                      <div key={status} className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="capitalize">{status}</span>
                          <span className="font-medium">{count}</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all duration-300 ${
                              status === 'active' ? 'bg-green-500' :
                              status === 'pending' ? 'bg-yellow-500' :
                              status === 'suspended' ? 'bg-orange-500' : 'bg-red-500'
                            }`}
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
      </Tabs>
    </div>
  );
}

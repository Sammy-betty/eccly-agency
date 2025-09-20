import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { 
  RefreshCw, Plus, Search, DollarSign, TrendingUp, Calendar,
  Users, CreditCard, PauseCircle, PlayCircle, XCircle, BarChart3
} from "lucide-react";

const mockSubscriptions = [
  {
    id: "SUB-001",
    client: "TechCorp Inc.",
    plan: "Premium Website Maintenance",
    status: "active",
    amount: 299,
    billingCycle: "monthly",
    startDate: "2024-01-01",
    nextBilling: "2024-02-01",
    lastPayment: "2024-01-01",
    mrr: 299,
    totalPaid: 299,
    paymentMethod: "Credit Card",
    description: "Monthly website maintenance and updates",
    features: ["24/7 Monitoring", "Security Updates", "Performance Optimization", "Monthly Reports"]
  },
  {
    id: "SUB-002",
    client: "StartupCo",
    plan: "Basic Hosting Package",
    status: "active",
    amount: 49,
    billingCycle: "monthly",
    startDate: "2023-12-15",
    nextBilling: "2024-02-15",
    lastPayment: "2024-01-15",
    mrr: 49,
    totalPaid: 147,
    paymentMethod: "Bank Transfer",
    description: "Shared hosting with basic features",
    features: ["10GB Storage", "Basic Support", "SSL Certificate"]
  },
  {
    id: "SUB-003",
    client: "Design Agency",
    plan: "Enterprise Cloud Services",
    status: "paused",
    amount: 899,
    billingCycle: "monthly",
    startDate: "2023-11-01",
    nextBilling: "2024-02-01",
    lastPayment: "2023-12-01",
    mrr: 0,
    totalPaid: 1798,
    paymentMethod: "Credit Card",
    description: "Full cloud infrastructure management",
    features: ["Unlimited Storage", "Priority Support", "Custom Solutions", "Dedicated Account Manager"]
  },
  {
    id: "SUB-004",
    client: "Local Business",
    plan: "SEO Monitoring",
    status: "cancelled",
    amount: 199,
    billingCycle: "monthly",
    startDate: "2023-06-01",
    nextBilling: null,
    lastPayment: "2023-12-01",
    mrr: 0,
    totalPaid: 1393,
    paymentMethod: "Credit Card",
    description: "Monthly SEO performance monitoring",
    features: ["Keyword Tracking", "Monthly Reports", "Competitor Analysis"]
  }
];

const subscriptionPlans = [
  {
    id: "PLAN-001",
    name: "Basic Hosting",
    description: "Starter hosting package for small websites",
    price: 49,
    billingCycle: "monthly",
    features: ["10GB Storage", "Basic Support", "SSL Certificate"],
    subscribers: 25,
    mrr: 1225
  },
  {
    id: "PLAN-002",
    name: "Premium Website Maintenance",
    description: "Complete website care and maintenance",
    price: 299,
    billingCycle: "monthly",
    features: ["24/7 Monitoring", "Security Updates", "Performance Optimization", "Monthly Reports"],
    subscribers: 15,
    mrr: 4485
  },
  {
    id: "PLAN-003",
    name: "Enterprise Cloud Services",
    description: "Full cloud infrastructure management",
    price: 899,
    billingCycle: "monthly",
    features: ["Unlimited Storage", "Priority Support", "Custom Solutions", "Dedicated Account Manager"],
    subscribers: 5,
    mrr: 4495
  },
  {
    id: "PLAN-004",
    name: "SEO Monitoring",
    description: "Monthly SEO performance monitoring",
    price: 199,
    billingCycle: "monthly",
    features: ["Keyword Tracking", "Monthly Reports", "Competitor Analysis"],
    subscribers: 12,
    mrr: 2388
  }
];

const churnAnalysis = [
  { month: "Jan 2024", newSubscriptions: 8, cancellations: 2, churnRate: 4.2, mrr: 12593 },
  { month: "Dec 2023", newSubscriptions: 12, cancellations: 3, churnRate: 6.1, mrr: 11850 },
  { month: "Nov 2023", newSubscriptions: 15, cancellations: 1, churnRate: 2.1, mrr: 11200 },
  { month: "Oct 2023", newSubscriptions: 10, cancellations: 4, churnRate: 8.5, mrr: 10450 }
];

export default function Subscriptions() {
  const [view, setView] = useState("subscriptions");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const filteredSubscriptions = mockSubscriptions.filter(subscription => {
    const matchesSearch = subscription.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         subscription.plan.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || subscription.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800";
      case "paused": return "bg-yellow-100 text-yellow-800";
      case "cancelled": return "bg-red-100 text-red-800";
      case "past_due": return "bg-orange-100 text-orange-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getBillingCycleColor = (cycle: string) => {
    switch (cycle) {
      case "monthly": return "bg-blue-100 text-blue-800";
      case "yearly": return "bg-purple-100 text-purple-800";
      case "quarterly": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const subscriptionStats = {
    totalSubscriptions: mockSubscriptions.length,
    activeSubscriptions: mockSubscriptions.filter(s => s.status === "active").length,
    totalMRR: mockSubscriptions.reduce((sum, s) => sum + s.mrr, 0),
    avgSubscriptionValue: Math.round(mockSubscriptions.filter(s => s.status === "active").reduce((sum, s) => sum + s.amount, 0) / mockSubscriptions.filter(s => s.status === "active").length),
    churnRate: 4.2
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Subscriptions</h1>
          <p className="text-muted-foreground">Manage recurring billing and subscriptions</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              New Subscription
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Subscription</DialogTitle>
              <DialogDescription>Set up a new recurring billing subscription</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Client</label>
                  <Input placeholder="Select client" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Subscription Plan</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select plan" />
                    </SelectTrigger>
                    <SelectContent>
                      {subscriptionPlans.map(plan => (
                        <SelectItem key={plan.id} value={plan.id}>
                          {plan.name} - ${plan.price}/{plan.billingCycle}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Amount</label>
                  <Input type="number" placeholder="Subscription amount" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Billing Cycle</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select cycle" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                      <SelectItem value="yearly">Yearly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Start Date</label>
                  <Input type="date" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Payment Method</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select payment method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="credit_card">Credit Card</SelectItem>
                    <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                    <SelectItem value="paypal">PayPal</SelectItem>
                    <SelectItem value="invoice">Invoice</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>Cancel</Button>
              <Button onClick={() => setIsCreateDialogOpen(false)}>Create Subscription</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Subscription Stats */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Subscriptions</CardTitle>
            <RefreshCw className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{subscriptionStats.totalSubscriptions}</div>
            <p className="text-xs text-muted-foreground">All subscriptions</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{subscriptionStats.activeSubscriptions}</div>
            <p className="text-xs text-muted-foreground">Currently active</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Recurring Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${subscriptionStats.totalMRR.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">MRR</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Subscription Value</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${subscriptionStats.avgSubscriptionValue}</div>
            <p className="text-xs text-muted-foreground">Average value</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Churn Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{subscriptionStats.churnRate}%</div>
            <p className="text-xs text-muted-foreground">Monthly churn</p>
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
                placeholder="Search subscriptions..."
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
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="paused">Paused</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
                <SelectItem value="past_due">Past Due</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Main Content Tabs */}
      <Tabs value={view} onValueChange={setView}>
        <TabsList>
          <TabsTrigger value="subscriptions">Subscriptions</TabsTrigger>
          <TabsTrigger value="plans">Subscription Plans</TabsTrigger>
          <TabsTrigger value="analytics">MRR Analytics</TabsTrigger>
          <TabsTrigger value="churn">Churn Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="subscriptions" className="space-y-4">
          <div className="grid gap-6">
            {filteredSubscriptions.map(subscription => (
              <Card key={subscription.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <RefreshCw className="w-5 h-5" />
                        {subscription.plan}
                      </CardTitle>
                      <CardDescription>{subscription.client}</CardDescription>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Badge className={getStatusColor(subscription.status)}>
                        {subscription.status}
                      </Badge>
                      <Badge className={getBillingCycleColor(subscription.billingCycle)} variant="outline">
                        {subscription.billingCycle}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{subscription.description}</p>
                  
                  <div className="grid grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Amount:</span>
                      <p className="font-medium text-lg">${subscription.amount}/{subscription.billingCycle === "monthly" ? "mo" : subscription.billingCycle === "yearly" ? "yr" : "qtr"}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Next Billing:</span>
                      <p className="font-medium">{subscription.nextBilling || "N/A"}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Last Payment:</span>
                      <p className="font-medium">{subscription.lastPayment}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Total Paid:</span>
                      <p className="font-medium">${subscription.totalPaid.toLocaleString()}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Payment Method:</span>
                      <p className="font-medium">{subscription.paymentMethod}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">MRR Contribution:</span>
                      <p className="font-medium">${subscription.mrr}</p>
                    </div>
                  </div>

                  {subscription.features && (
                    <div>
                      <span className="text-sm text-muted-foreground">Features:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {subscription.features.slice(0, 4).map(feature => (
                          <Badge key={feature} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                        {subscription.features.length > 4 && (
                          <Badge variant="outline" className="text-xs">
                            +{subscription.features.length - 4} more
                          </Badge>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="flex gap-2">
                    {subscription.status === "active" && (
                      <>
                        <Button variant="outline" size="sm">
                          <PauseCircle className="w-4 h-4 mr-2" />
                          Pause
                        </Button>
                        <Button variant="outline" size="sm">
                          <CreditCard className="w-4 h-4 mr-2" />
                          Update Payment
                        </Button>
                      </>
                    )}
                    {subscription.status === "paused" && (
                      <Button variant="outline" size="sm">
                        <PlayCircle className="w-4 h-4 mr-2" />
                        Resume
                      </Button>
                    )}
                    <Button variant="outline" size="sm">
                      <XCircle className="w-4 h-4 mr-2" />
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="plans" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            {subscriptionPlans.map(plan => (
              <Card key={plan.id}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <RefreshCw className="w-5 h-5" />
                    {plan.name}
                  </CardTitle>
                  <CardDescription>${plan.price}/{plan.billingCycle}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{plan.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Subscribers:</span>
                      <p className="font-medium">{plan.subscribers}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">MRR:</span>
                      <p className="font-medium">${plan.mrr.toLocaleString()}</p>
                    </div>
                  </div>

                  <div>
                    <span className="text-sm text-muted-foreground">Features:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {plan.features.map(feature => (
                        <Badge key={feature} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      Edit Plan
                    </Button>
                    <Button size="sm">
                      View Subscribers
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
              <CardTitle>Monthly Recurring Revenue Trends</CardTitle>
              <CardDescription>Track MRR growth and subscription metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {churnAnalysis.map(month => (
                  <div key={month.month} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-medium">{month.month}</h4>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-green-600" />
                        <span className="font-bold text-green-600">
                          ${month.mrr.toLocaleString()} MRR
                        </span>
                      </div>
                    </div>
                    <div className="grid grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">New Subscriptions:</span>
                        <p className="font-medium text-green-600">+{month.newSubscriptions}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Cancellations:</span>
                        <p className="font-medium text-red-600">-{month.cancellations}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Churn Rate:</span>
                        <p className="font-medium">{month.churnRate}%</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Net Growth:</span>
                        <p className="font-medium text-green-600">+{month.newSubscriptions - month.cancellations}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="churn" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Churn Analysis</CardTitle>
              <CardDescription>Understand subscription cancellation patterns</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid gap-4 md:grid-cols-3">
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-2xl font-bold text-red-600">4.2%</div>
                      <p className="text-xs text-muted-foreground">Monthly Churn Rate</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-2xl font-bold text-green-600">95.8%</div>
                      <p className="text-xs text-muted-foreground">Retention Rate</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-2xl font-bold">$2,450</div>
                      <p className="text-xs text-muted-foreground">Avg Customer LTV</p>
                    </CardContent>
                  </Card>
                </div>
                <div className="space-y-4">
                  <h4 className="font-medium">Churn Reasons (Last 30 Days)</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Cost concerns</span>
                      <div className="flex items-center gap-2">
                        <Progress value={35} className="w-24 h-2" />
                        <span className="text-sm font-medium">35%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Switched to competitor</span>
                      <div className="flex items-center gap-2">
                        <Progress value={25} className="w-24 h-2" />
                        <span className="text-sm font-medium">25%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">No longer needed</span>
                      <div className="flex items-center gap-2">
                        <Progress value={20} className="w-24 h-2" />
                        <span className="text-sm font-medium">20%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Service issues</span>
                      <div className="flex items-center gap-2">
                        <Progress value={15} className="w-24 h-2" />
                        <span className="text-sm font-medium">15%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Other</span>
                      <div className="flex items-center gap-2">
                        <Progress value={5} className="w-24 h-2" />
                        <span className="text-sm font-medium">5%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
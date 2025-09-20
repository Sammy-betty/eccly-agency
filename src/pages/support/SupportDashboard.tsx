import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { LifeBuoy, MessageSquare, Inbox, Clock, CheckCircle, AlertTriangle, Users, TrendingUp, ArrowUp, ArrowDown, Calendar, Star } from "lucide-react";

const supportKPIs = [
  { label: "Open Tickets", value: "47", change: "+12", trend: "up", icon: LifeBuoy },
  { label: "Avg. Response Time", value: "2.4h", change: "-0.8h", trend: "down", icon: Clock },
  { label: "Resolution Rate", value: "94.2%", change: "+2.1%", trend: "up", icon: CheckCircle },
  { label: "Customer Satisfaction", value: "4.8/5", change: "+0.2", trend: "up", icon: Star },
  { label: "Active Conversations", value: "23", change: "+5", trend: "up", icon: MessageSquare },
  { label: "Knowledge Base Views", value: "1,247", change: "+156", trend: "up", icon: TrendingUp },
];

const recentTickets = [
  {
    id: "TKT-001",
    subject: "Login Issues with Dashboard",
    customer: "John Smith",
    company: "TechCorp Inc.",
    priority: "high",
    status: "open",
    category: "Technical",
    assignee: "Sarah Johnson",
    created: "2024-01-20",
    lastUpdate: "2 hours ago"
  },
  {
    id: "TKT-002", 
    subject: "Billing Question - Invoice #INV-2024-003",
    customer: "Mike Wilson",
    company: "StartupXYZ",
    priority: "medium",
    status: "pending",
    category: "Billing",
    assignee: "Emily Davis",
    created: "2024-01-19",
    lastUpdate: "4 hours ago"
  },
  {
    id: "TKT-003",
    subject: "Feature Request - Export Functionality",
    customer: "Lisa Chen",
    company: "RetailCorp",
    priority: "low",
    status: "in-progress",
    category: "Feature Request",
    assignee: "Alex Thompson",
    created: "2024-01-18",
    lastUpdate: "1 day ago"
  },
  {
    id: "TKT-004",
    subject: "Integration Help Needed",
    customer: "David Kim",
    company: "Design Studio",
    priority: "medium",
    status: "resolved",
    category: "Integration",
    assignee: "Maria Garcia",
    created: "2024-01-17",
    lastUpdate: "2 days ago"
  }
];

const categoryBreakdown = [
  { category: "Technical", count: 18, percentage: 38.3, color: "bg-red-500" },
  { category: "Billing", count: 12, percentage: 25.5, color: "bg-blue-500" },
  { category: "Feature Request", count: 8, percentage: 17.0, color: "bg-green-500" },
  { category: "Integration", count: 6, percentage: 12.8, color: "bg-purple-500" },
  { category: "General", count: 3, percentage: 6.4, color: "bg-gray-500" },
];

const teamPerformance = [
  { name: "Sarah Johnson", tickets: 23, resolved: 21, satisfaction: 4.9, responseTime: "1.8h" },
  { name: "Emily Davis", tickets: 19, resolved: 18, satisfaction: 4.7, responseTime: "2.1h" },
  { name: "Alex Thompson", tickets: 15, resolved: 14, satisfaction: 4.8, responseTime: "2.5h" },
  { name: "Maria Garcia", tickets: 12, resolved: 12, satisfaction: 4.9, responseTime: "1.9h" },
];

const knowledgeBaseStats = [
  { article: "Getting Started Guide", views: 342, helpful: 89, category: "Onboarding" },
  { article: "API Documentation", views: 278, helpful: 92, category: "Development" },
  { article: "Billing FAQ", views: 156, helpful: 87, category: "Billing" },
  { article: "Troubleshooting Common Issues", views: 234, helpful: 85, category: "Technical" },
];

export default function SupportDashboard() {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-red-100 text-red-800";
      case "medium": return "bg-yellow-100 text-yellow-800";
      case "low": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open": return "bg-blue-100 text-blue-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "in-progress": return "bg-orange-100 text-orange-800";
      case "resolved": return "bg-green-100 text-green-800";
      case "closed": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getTrendIcon = (trend: string) => {
    return trend === "up" ? <ArrowUp className="w-3 h-3 mr-1" /> : <ArrowDown className="w-3 h-3 mr-1" />;
  };

  const getTrendColor = (trend: string) => {
    return trend === "up" ? "text-green-600" : "text-red-600";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Customer Support Dashboard</h1>
          <p className="text-muted-foreground">Monitor support performance and manage customer interactions</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <MessageSquare className="w-4 h-4 mr-2" />
            New Ticket
          </Button>
          <Button>
            <Inbox className="w-4 h-4 mr-2" />
            Check Mailbox
          </Button>
        </div>
      </div>

      {/* Support KPIs */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {supportKPIs.map((kpi, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{kpi.label}</CardTitle>
              <kpi.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpi.value}</div>
              <div className={`text-xs flex items-center ${getTrendColor(kpi.trend)}`}>
                {getTrendIcon(kpi.trend)}
                {kpi.change} from last week
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Tickets */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Support Tickets</CardTitle>
            <CardDescription>Latest customer support requests and their status</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentTickets.map((ticket) => (
              <div key={ticket.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-sm">{ticket.subject}</p>
                    <Badge className={getPriorityColor(ticket.priority)} variant="outline">
                      {ticket.priority}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={getStatusColor(ticket.status)}>
                      {ticket.status.replace('-', ' ')}
                    </Badge>
                    <span className="text-sm text-muted-foreground">{ticket.category}</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>{ticket.customer} ({ticket.company})</span>
                    <span>•</span>
                    <span>Assigned to: {ticket.assignee}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-muted-foreground">{ticket.id}</div>
                  <div className="text-xs text-muted-foreground">{ticket.lastUpdate}</div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Category Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Tickets by Category</CardTitle>
            <CardDescription>Distribution of support requests by type</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {categoryBreakdown.map((category, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${category.color}`}></div>
                    <span className="font-medium">{category.category}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>{category.count} tickets</span>
                    <span className="text-muted-foreground">({category.percentage}%)</span>
                  </div>
                </div>
                <Progress value={category.percentage} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Team Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Team Performance</CardTitle>
            <CardDescription>Support team metrics and individual performance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {teamPerformance.map((member, index) => (
                <div key={index} className="grid grid-cols-5 gap-4 items-center p-3 border rounded-lg">
                  <div className="font-medium">{member.name}</div>
                  <div className="space-y-1">
                    <div className="text-sm text-muted-foreground">Tickets</div>
                    <div className="font-medium">{member.tickets}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm text-muted-foreground">Resolved</div>
                    <div className="font-medium text-green-600">{member.resolved}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm text-muted-foreground">Satisfaction</div>
                    <div className="font-medium flex items-center">
                      <Star className="w-3 h-3 mr-1 text-yellow-500" />
                      {member.satisfaction}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm text-muted-foreground">Response</div>
                    <div className="font-medium">{member.responseTime}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Knowledge Base Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Knowledge Base Analytics</CardTitle>
            <CardDescription>Popular articles and user engagement metrics</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {knowledgeBaseStats.map((article, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="space-y-1">
                  <p className="font-medium text-sm">{article.article}</p>
                  <Badge variant="outline" className="text-xs">{article.category}</Badge>
                </div>
                <div className="text-right space-y-1">
                  <div className="text-sm font-medium">{article.views} views</div>
                  <div className="text-xs text-muted-foreground flex items-center">
                    <CheckCircle className="w-3 h-3 mr-1 text-green-500" />
                    {article.helpful}% helpful
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
              <LifeBuoy className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-medium">Support Tickets</h3>
              <p className="text-sm text-muted-foreground">Manage customer issues</p>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-medium">Live Chat</h3>
              <p className="text-sm text-muted-foreground">Real-time conversations</p>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
              <Inbox className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-medium">Email Support</h3>
              <p className="text-sm text-muted-foreground">Email management</p>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h3 className="font-medium">Analytics</h3>
              <p className="text-sm text-muted-foreground">Performance insights</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

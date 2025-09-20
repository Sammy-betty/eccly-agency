import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { UsersRound, HandCoins, Share2, PercentCircle, TrendingUp, DollarSign, ArrowUp, ArrowDown, Users, Calendar, Target } from "lucide-react";

const affiliateKPIs = [
  { label: "Total Affiliates", value: "127", change: "+18", trend: "up", icon: UsersRound },
  { label: "Active Affiliates", value: "89", change: "+12", trend: "up", icon: Users },
  { label: "Total Referrals", value: "2,847", change: "+285", trend: "up", icon: Share2 },
  { label: "Conversion Rate", value: "12.4%", change: "+2.3%", trend: "up", icon: PercentCircle },
  { label: "Total Commissions", value: "$45,750", change: "+$8,250", trend: "up", icon: HandCoins },
  { label: "Pending Payouts", value: "$12,380", change: "-$2,100", trend: "down", icon: DollarSign },
];

const topPerformers = [
  {
    id: "AFF001",
    name: "Sarah Digital",
    email: "sarah@digitalmarketing.com",
    referrals: 145,
    conversions: 32,
    revenue: 48000,
    commission: 7200,
    conversionRate: 22.1,
    tier: "Platinum",
    joinDate: "2023-03-15"
  },
  {
    id: "AFF002",
    name: "Tech Solutions Pro",
    email: "contact@techsolutions.com",
    referrals: 98,
    conversions: 28,
    revenue: 42000,
    commission: 6300,
    conversionRate: 28.6,
    tier: "Gold",
    joinDate: "2023-06-20"
  },
  {
    id: "AFF003",
    name: "Marketing Maven",
    email: "hello@marketingmaven.com",
    referrals: 76,
    conversions: 18,
    revenue: 27000,
    commission: 4050,
    conversionRate: 23.7,
    tier: "Gold",
    joinDate: "2023-09-10"
  },
  {
    id: "AFF004",
    name: "Growth Hacker",
    email: "info@growthhacker.net",
    referrals: 52,
    conversions: 12,
    revenue: 18000,
    commission: 2700,
    conversionRate: 23.1,
    tier: "Silver",
    joinDate: "2023-11-05"
  }
];

const recentActivity = [
  { type: "New Referral", affiliate: "Sarah Digital", details: "TechCorp Inc. - $15,000 deal", time: "2 hours ago", status: "pending" },
  { type: "Commission Earned", affiliate: "Tech Solutions Pro", details: "$950 commission on StartupXYZ", time: "4 hours ago", status: "approved" },
  { type: "Payout Processed", affiliate: "Marketing Maven", details: "$2,400 payout sent", time: "1 day ago", status: "completed" },
  { type: "New Affiliate", affiliate: "Digital Expert", details: "Joined Silver tier program", time: "2 days ago", status: "active" },
];

const tierBreakdown = [
  { tier: "Platinum", affiliates: 8, commission: 15, color: "bg-purple-500", revenue: 180000 },
  { tier: "Gold", affiliates: 24, commission: 12, color: "bg-yellow-500", revenue: 320000 },
  { tier: "Silver", affiliates: 57, commission: 8, color: "bg-gray-400", revenue: 245000 },
  { tier: "Bronze", affiliates: 38, commission: 5, color: "bg-orange-600", revenue: 125000 },
];

const monthlyPerformance = [
  { month: "Sep", referrals: 156, conversions: 28, revenue: 42000 },
  { month: "Oct", referrals: 189, conversions: 35, revenue: 52500 },
  { month: "Nov", referrals: 234, conversions: 41, revenue: 61500 },
  { month: "Dec", referrals: 198, conversions: 38, revenue: 57000 },
  { month: "Jan", referrals: 285, conversions: 52, revenue: 78000 },
];

export default function AffiliatesDashboard() {
  const getTierColor = (tier: string) => {
    switch (tier) {
      case "Platinum": return "bg-purple-100 text-purple-800";
      case "Gold": return "bg-yellow-100 text-yellow-800";
      case "Silver": return "bg-gray-100 text-gray-800";
      case "Bronze": return "bg-orange-100 text-orange-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-800";
      case "approved": return "bg-blue-100 text-blue-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "active": return "bg-green-100 text-green-800";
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
          <h1 className="text-3xl font-bold tracking-tight">Affiliate Management Dashboard</h1>
          <p className="text-muted-foreground">Monitor affiliate performance and manage partner relationships</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <UsersRound className="w-4 h-4 mr-2" />
            Invite Affiliate
          </Button>
          <Button>
            <HandCoins className="w-4 h-4 mr-2" />
            Process Payouts
          </Button>
        </div>
      </div>

      {/* Affiliate KPIs */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {affiliateKPIs.map((kpi, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{kpi.label}</CardTitle>
              <kpi.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpi.value}</div>
              <div className={`text-xs flex items-center ${getTrendColor(kpi.trend)}`}>
                {getTrendIcon(kpi.trend)}
                {kpi.change} from last month
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Top Performers */}
        <Card>
          <CardHeader>
            <CardTitle>Top Performing Affiliates</CardTitle>
            <CardDescription>Highest revenue generating partners this month</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {topPerformers.map((affiliate, index) => (
              <div key={affiliate.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-sm">{affiliate.name}</p>
                    <Badge className={getTierColor(affiliate.tier)}>
                      {affiliate.tier}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{affiliate.email}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>{affiliate.referrals} referrals</span>
                    <span>•</span>
                    <span>{affiliate.conversions} conversions</span>
                    <span>•</span>
                    <span>{affiliate.conversionRate}% rate</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium">${affiliate.commission.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground">Commission</div>
                  <div className="text-xs text-muted-foreground">${affiliate.revenue.toLocaleString()} revenue</div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest affiliate program events and updates</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-sm">{activity.type}</p>
                    <Badge className={getStatusColor(activity.status)} variant="outline">
                      {activity.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{activity.affiliate}</p>
                  <p className="text-xs text-muted-foreground">{activity.details}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3" />
                    {activity.time}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Tier Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Tier Performance</CardTitle>
            <CardDescription>Revenue and commission breakdown by affiliate tier</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {tierBreakdown.map((tier, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${tier.color}`}></div>
                    <span className="font-medium">{tier.tier}</span>
                    <span className="text-muted-foreground">({tier.affiliates} affiliates)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>${tier.revenue.toLocaleString()}</span>
                    <span className="text-muted-foreground">•</span>
                    <span className="text-muted-foreground">{tier.commission}% commission</span>
                  </div>
                </div>
                <Progress value={(tier.revenue / 320000) * 100} className="h-2" />
              </div>
            ))}
            <div className="pt-2 border-t">
              <div className="flex items-center justify-between font-medium">
                <span>Total Revenue</span>
                <span>${tierBreakdown.reduce((sum, tier) => sum + tier.revenue, 0).toLocaleString()}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Monthly Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Performance Trend</CardTitle>
            <CardDescription>Referrals, conversions, and revenue over time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {monthlyPerformance.map((month, index) => (
                <div key={index} className="grid grid-cols-4 gap-4 items-center p-3 border rounded-lg">
                  <div className="font-medium">{month.month}</div>
                  <div className="space-y-1">
                    <div className="text-sm text-muted-foreground">Referrals</div>
                    <div className="font-medium text-blue-600">{month.referrals}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm text-muted-foreground">Conversions</div>
                    <div className="font-medium text-green-600">{month.conversions}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm text-muted-foreground">Revenue</div>
                    <div className="font-medium">${month.revenue.toLocaleString()}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
              <UsersRound className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-medium">Manage Affiliates</h3>
              <p className="text-sm text-muted-foreground">View affiliate directory</p>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
              <Share2 className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-medium">Track Referrals</h3>
              <p className="text-sm text-muted-foreground">Monitor referral activity</p>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
              <HandCoins className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-medium">Commission Center</h3>
              <p className="text-sm text-muted-foreground">Calculate and track earnings</p>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center">
              <Target className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h3 className="font-medium">Performance Analytics</h3>
              <p className="text-sm text-muted-foreground">Detailed insights and reports</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

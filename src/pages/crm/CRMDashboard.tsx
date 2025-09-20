import { BarChart3, Target, Users, TrendingUp, DollarSign } from "lucide-react";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function CRMDashboard() {
  const crmStats = [
    {
      title: "Sales Pipeline",
      value: "$890,500",
      change: "+18.2%",
      changeType: "positive" as const,
      icon: DollarSign,
      trend: "up" as const
    },
    {
      title: "Active Deals",
      value: "47",
      change: "+5.7%",
      changeType: "positive" as const,
      icon: Target,
      trend: "up" as const
    },
    {
      title: "Total Contacts",
      value: "1,847",
      change: "+12.3%",
      changeType: "positive" as const,
      icon: Users,
      trend: "up" as const
    },
    {
      title: "Win Rate",
      value: "64%",
      change: "+3.2%",
      changeType: "positive" as const,
      icon: TrendingUp,
      trend: "up" as const
    }
  ];

  const pipelineStages = [
    { stage: "Prospecting", count: 23, value: "$234,500" },
    { stage: "Qualified", count: 15, value: "$189,300" },
    { stage: "Proposal", count: 8, value: "$278,600" },
    { stage: "Negotiation", count: 5, value: "$188,100" },
  ];

  const topDeals = [
    { company: "Enterprise Corp", amount: "$125,000", stage: "Negotiation", owner: "Sarah Johnson", probability: 90 },
    { company: "Tech Innovations", amount: "$89,500", stage: "Proposal", owner: "Mike Chen", probability: 75 },
    { company: "Global Industries", amount: "$67,800", stage: "Qualified", owner: "Alex Rivera", probability: 60 },
    { company: "Future Systems", amount: "$54,200", stage: "Prospecting", owner: "Emma Davis", probability: 30 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-hero bg-clip-text text-transparent">
            CRM Dashboard
          </h1>
          <p className="text-muted-foreground mt-2">
            Monitor your sales pipeline and customer relationships.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <BarChart3 className="w-4 h-4 mr-2" />
            Export Report
          </Button>
          <Button size="sm" className="bg-gradient-primary">
            <Target className="w-4 h-4 mr-2" />
            New Deal
          </Button>
        </div>
      </div>

      {/* CRM Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {crmStats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      {/* Pipeline and Deals */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pipeline Overview */}
        <Card className="border-card-border">
          <CardHeader>
            <CardTitle className="text-xl font-semibold">Sales Pipeline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pipelineStages.map((stage, index) => (
                <div key={stage.stage} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-foreground">{stage.stage}</span>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">
                        {stage.count} deals
                      </Badge>
                      <span className="font-semibold text-primary">{stage.value}</span>
                    </div>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="h-2 rounded-full bg-gradient-primary transition-all duration-300"
                      style={{ width: `${(stage.count / 51) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Deals */}
        <Card className="border-card-border">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-xl font-semibold">Top Deals</CardTitle>
            <Button variant="ghost" size="sm">View All Deals</Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topDeals.map((deal, index) => (
                <div key={index} className="p-4 rounded-lg bg-accent/50 border border-card-border">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <h4 className="font-medium text-foreground">{deal.company}</h4>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">
                          {deal.stage}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          {deal.probability}%
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">Owner: {deal.owner}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-lg text-primary">{deal.amount}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="border-card-border">
        <CardHeader>
          <CardTitle className="text-xl font-semibold">Recent CRM Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg bg-gradient-subtle border border-card-border">
              <h4 className="font-medium text-foreground mb-2">Deals Closed This Week</h4>
              <p className="text-2xl font-bold text-success">8</p>
              <p className="text-sm text-muted-foreground">+25% vs last week</p>
            </div>
            <div className="p-4 rounded-lg bg-gradient-subtle border border-card-border">
              <h4 className="font-medium text-foreground mb-2">New Contacts Added</h4>
              <p className="text-2xl font-bold text-primary">34</p>
              <p className="text-sm text-muted-foreground">+12% vs last week</p>
            </div>
            <div className="p-4 rounded-lg bg-gradient-subtle border border-card-border">
              <h4 className="font-medium text-foreground mb-2">Follow-ups Due</h4>
              <p className="text-2xl font-bold text-warning">12</p>
              <p className="text-sm text-muted-foreground">Action required</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
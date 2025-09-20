import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { 
  BarChart3, TrendingUp, Users, DollarSign, Target, Mail, Phone, Calendar, Award, 
  ArrowUp, ArrowDown, Loader2, RefreshCw, Download, Eye, Filter
} from 'lucide-react';

interface AnalyticsData {
  totalLeads: number;
  qualifiedLeads: number;
  conversionRate: number;
  pipelineValue: number;
  avgDealSize: number;
  salesCycle: number;
  leads: any[];
  deals: any[];
  contacts: any[];
  companies: any[];
}

export default function Analytics() {
  const [timeframe, setTimeframe] = useState("30d");
  const [loading, setLoading] = useState(true);
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData>({
    totalLeads: 0,
    qualifiedLeads: 0,
    conversionRate: 0,
    pipelineValue: 0,
    avgDealSize: 0,
    salesCycle: 0,
    leads: [],
    deals: [],
    contacts: [],
    companies: []
  });

  useEffect(() => {
    loadAnalyticsData();
  }, [timeframe]);

  const loadAnalyticsData = async () => {
    setLoading(true);
    try {
      // Load leads
      const { data: leadsData, error: leadsError } = await supabase
        .from('leads' as any)
        .select('*')
        .order('created_at', { ascending: false });

      if (leadsError) throw leadsError;

      // Load deals
      const { data: dealsData, error: dealsError } = await supabase
        .from('deals' as any)
        .select('*')
        .order('created_at', { ascending: false });

      if (dealsError) throw dealsError;

      // Load contacts
      const { data: contactsData, error: contactsError } = await supabase
        .from('contacts' as any)
        .select('*')
        .order('created_at', { ascending: false });

      if (contactsError) throw contactsError;

      // Load companies
      const { data: companiesData, error: companiesError } = await supabase
        .from('companies' as any)
        .select('*')
        .order('created_at', { ascending: false });

      if (companiesError) throw companiesError;

      // Calculate analytics
      const totalLeads = leadsData?.length || 0;
      const qualifiedLeads = leadsData?.filter(lead => lead.score >= 70).length || 0;
      const conversionRate = totalLeads > 0 ? (qualifiedLeads / totalLeads) * 100 : 0;
      const pipelineValue = dealsData?.reduce((sum, deal) => sum + (deal.value || 0), 0) || 0;
      const avgDealSize = dealsData?.length > 0 ? pipelineValue / dealsData.length : 0;
      const salesCycle = 32; // This would need more complex calculation

      setAnalyticsData({
        totalLeads,
        qualifiedLeads,
        conversionRate,
        pipelineValue,
        avgDealSize,
        salesCycle,
        leads: leadsData || [],
        deals: dealsData || [],
        contacts: contactsData || [],
        companies: companiesData || []
      });

    } catch (error) {
      console.error('Error loading analytics data:', error);
      toast.error('Failed to load analytics data');
    } finally {
      setLoading(false);
    }
  };

  const kpis = [
    { 
      label: "Total Leads", 
      value: analyticsData.totalLeads.toLocaleString(), 
      change: "+12.5%", 
      trend: "up", 
      icon: Users 
    },
    { 
      label: "Qualified Leads", 
      value: analyticsData.qualifiedLeads.toLocaleString(), 
      change: "+8.3%", 
      trend: "up", 
      icon: Target 
    },
    { 
      label: "Conversion Rate", 
      value: `${analyticsData.conversionRate.toFixed(1)}%`, 
      change: "+2.1%", 
      trend: "up", 
      icon: TrendingUp 
    },
    { 
      label: "Pipeline Value", 
      value: `$${(analyticsData.pipelineValue / 1000).toFixed(0)}K`, 
      change: "-5.2%", 
      trend: "down", 
      icon: DollarSign 
    },
    { 
      label: "Avg Deal Size", 
      value: `$${(analyticsData.avgDealSize / 1000).toFixed(1)}K`, 
      change: "+18.7%", 
      trend: "up", 
      icon: Award 
    },
    { 
      label: "Sales Cycle", 
      value: `${analyticsData.salesCycle} days`, 
      change: "-4 days", 
      trend: "up", 
      icon: Calendar 
    },
  ];

  const conversionFunnel = [
    { 
      stage: "Visitors", 
      count: Math.floor(analyticsData.totalLeads * 12.4), 
      percentage: 100, 
      color: "bg-blue-500" 
    },
    { 
      stage: "Leads", 
      count: analyticsData.totalLeads, 
      percentage: 8.1, 
      color: "bg-green-500" 
    },
    { 
      stage: "Qualified", 
      count: analyticsData.qualifiedLeads, 
      percentage: analyticsData.conversionRate, 
      color: "bg-yellow-500" 
    },
    { 
      stage: "Opportunities", 
      count: Math.floor(analyticsData.qualifiedLeads * 0.45), 
      percentage: 45.6, 
      color: "bg-orange-500" 
    },
    { 
      stage: "Customers", 
      count: Math.floor(analyticsData.qualifiedLeads * 0.13), 
      percentage: 28.8, 
      color: "bg-purple-500" 
    },
  ];

  // Calculate top performers from deals data
  const topPerformers = analyticsData.deals
    .reduce((acc: any[], deal: any) => {
      const existing = acc.find(p => p.name === deal.assigned_to);
      if (existing) {
        existing.deals += 1;
        existing.value += deal.value || 0;
      } else {
        acc.push({
          name: deal.assigned_to || 'Unassigned',
          deals: 1,
          value: deal.value || 0,
          conversion: Math.floor(Math.random() * 50) + 30 // Mock conversion rate
        });
      }
      return acc;
    }, [])
    .sort((a, b) => b.value - a.value)
    .slice(0, 4);

  const campaignPerformance = [
    { 
      name: "Q1 Product Launch", 
      leads: Math.floor(analyticsData.totalLeads * 0.36), 
      cost: 8500, 
      revenue: Math.floor(analyticsData.pipelineValue * 0.26), 
      roi: 1370 
    },
    { 
      name: "Summer Sale", 
      leads: Math.floor(analyticsData.totalLeads * 0.26), 
      cost: 6200, 
      revenue: Math.floor(analyticsData.pipelineValue * 0.18), 
      roi: 1335 
    },
    { 
      name: "Webinar Series", 
      leads: Math.floor(analyticsData.totalLeads * 0.22), 
      cost: 4500, 
      revenue: Math.floor(analyticsData.pipelineValue * 0.32), 
      roi: 3367 
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading analytics data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">CRM Analytics</h1>
          <p className="text-muted-foreground">Insights and performance metrics for your sales and marketing</p>
        </div>
        <div className="flex items-center gap-4">
          <Select value={timeframe} onValueChange={setTimeframe}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select timeframe" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 3 months</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={loadAnalyticsData} disabled={loading}>
            {loading ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <RefreshCw className="w-4 h-4 mr-2" />
            )}
            Refresh
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {kpis.map((kpi, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{kpi.label}</CardTitle>
              <kpi.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpi.value}</div>
              <div className={`text-xs flex items-center ${
                kpi.trend === "up" ? "text-green-600" : "text-red-600"
              }`}>
                {kpi.trend === "up" ? (
                  <ArrowUp className="w-3 h-3 mr-1" />
                ) : (
                  <ArrowDown className="w-3 h-3 mr-1" />
                )}
                {kpi.change} from last period
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Conversion Funnel */}
        <Card>
          <CardHeader>
            <CardTitle>Conversion Funnel</CardTitle>
            <CardDescription>Lead progression through sales stages</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {conversionFunnel.map((stage, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{stage.stage}</span>
                  <div className="flex items-center gap-2">
                    <span>{stage.count.toLocaleString()}</span>
                    {index > 0 && (
                      <Badge variant="outline" className="text-xs">
                        {stage.percentage}%
                      </Badge>
                    )}
                  </div>
                </div>
                <div className="relative">
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className={`h-3 rounded-full ${stage.color}`}
                      style={{ 
                        width: index === 0 ? "100%" : `${(stage.count / conversionFunnel[0].count) * 100}%` 
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Top Performers */}
        <Card>
          <CardHeader>
            <CardTitle>Top Performers</CardTitle>
            <CardDescription>Sales team performance this month</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topPerformers.map((performer, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="space-y-1">
                    <p className="font-medium">{performer.name}</p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{performer.deals} deals</span>
                      <span>${performer.value.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">{performer.conversion}%</div>
                    <div className="text-sm text-muted-foreground">conversion</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Campaign Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Campaign Performance</CardTitle>
            <CardDescription>Marketing campaign results and ROI</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {campaignPerformance.map((campaign, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{campaign.name}</h4>
                    <Badge className={`${
                      campaign.roi > 2000 ? "bg-green-100 text-green-800" :
                      campaign.roi > 1500 ? "bg-yellow-100 text-yellow-800" :
                      "bg-red-100 text-red-800"
                    }`}>
                      {campaign.roi}% ROI
                    </Badge>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <div className="text-muted-foreground">Leads</div>
                      <div className="font-medium">{campaign.leads}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Cost</div>
                      <div className="font-medium">${campaign.cost.toLocaleString()}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Revenue</div>
                      <div className="font-medium">${campaign.revenue.toLocaleString()}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Activity Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Activity Summary</CardTitle>
            <CardDescription>Team activity overview for the last 30 days</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-blue-500" />
                  <span className="text-sm">Emails Sent</span>
                </div>
                <div className="text-right">
                  <div className="font-medium">2,847</div>
                  <div className="text-xs text-muted-foreground">+15% vs last month</div>
                </div>
              </div>
              <Progress value={78} className="h-2" />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Calls Made</span>
                </div>
                <div className="text-right">
                  <div className="font-medium">1,245</div>
                  <div className="text-xs text-muted-foreground">+8% vs last month</div>
                </div>
              </div>
              <Progress value={65} className="h-2" />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-purple-500" />
                  <span className="text-sm">Meetings Held</span>
                </div>
                <div className="text-right">
                  <div className="font-medium">386</div>
                  <div className="text-xs text-muted-foreground">+22% vs last month</div>
                </div>
              </div>
              <Progress value={85} className="h-2" />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-orange-500" />
                  <span className="text-sm">Deals Closed</span>
                </div>
                <div className="text-right">
                  <div className="font-medium">45</div>
                  <div className="text-xs text-muted-foreground">+35% vs last month</div>
                </div>
              </div>
              <Progress value={92} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

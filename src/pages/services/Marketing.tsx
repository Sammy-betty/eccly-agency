import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  Megaphone, TrendingUp, Target, Users, Eye, Click,
  DollarSign, BarChart3, Globe, Share2, Search, Mail
} from "lucide-react";

const mockCampaigns = [
  {
    id: "CAMP-001",
    name: "Summer Product Launch",
    client: "TechCorp",
    status: "active",
    type: "product-launch",
    budget: 50000,
    spent: 32000,
    startDate: "2024-01-01",
    endDate: "2024-03-31",
    manager: "Sarah Johnson",
    description: "Multi-channel campaign for new product introduction",
    channels: ["Social Media", "Google Ads", "Email", "Content Marketing"],
    metrics: {
      impressions: 2500000,
      clicks: 45000,
      conversions: 1250,
      ctr: 1.8,
      cpc: 0.71,
      roas: 4.2
    }
  },
  {
    id: "CAMP-002",
    name: "Brand Awareness Drive",
    client: "StartupCo",
    status: "planning",
    type: "brand-awareness",
    budget: 25000,
    spent: 0,
    startDate: "2024-02-15",
    endDate: "2024-05-15",
    manager: "Alex Rodriguez",
    description: "Building brand recognition in target markets",
    channels: ["Social Media", "Influencer", "PR", "Content"],
    metrics: {
      impressions: 0,
      clicks: 0,
      conversions: 0,
      ctr: 0,
      cpc: 0,
      roas: 0
    }
  },
  {
    id: "CAMP-003",
    name: "Holiday Sales Campaign",
    client: "E-commerce Store",
    status: "completed",
    type: "sales",
    budget: 75000,
    spent: 72000,
    startDate: "2023-11-01",
    endDate: "2024-01-15",
    manager: "Emily Chen",
    description: "Holiday season promotional campaign",
    channels: ["Google Ads", "Facebook", "Email", "Retargeting"],
    metrics: {
      impressions: 5200000,
      clicks: 125000,
      conversions: 3800,
      ctr: 2.4,
      cpc: 0.58,
      roas: 6.8
    }
  }
];

const socialMediaAccounts = [
  {
    platform: "Facebook",
    client: "TechCorp",
    followers: 15000,
    engagement: 4.2,
    posts: 24,
    reach: 125000
  },
  {
    platform: "Instagram",
    client: "StartupCo",
    followers: 8500,
    engagement: 6.8,
    posts: 18,
    reach: 85000
  },
  {
    platform: "LinkedIn",
    client: "B2B Corp",
    followers: 5200,
    engagement: 3.1,
    posts: 12,
    reach: 45000
  },
  {
    platform: "Twitter",
    client: "TechCorp",
    followers: 12000,
    engagement: 2.9,
    posts: 36,
    reach: 95000
  }
];

const contentCalendar = [
  {
    id: "CONTENT-001",
    title: "Product Feature Blog Post",
    type: "Blog",
    client: "TechCorp",
    status: "published",
    publishDate: "2024-01-25",
    author: "Content Team",
    views: 2500,
    shares: 45
  },
  {
    id: "CONTENT-002",
    title: "Industry Insights Video",
    type: "Video",
    client: "StartupCo",
    status: "in-production",
    publishDate: "2024-01-30",
    author: "Video Team",
    views: 0,
    shares: 0
  },
  {
    id: "CONTENT-003",
    title: "Customer Success Story",
    type: "Case Study",
    client: "E-commerce Store",
    status: "draft",
    publishDate: "2024-02-05",
    author: "Marketing Team",
    views: 0,
    shares: 0
  }
];

export default function Marketing() {
  const [view, setView] = useState("campaigns");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const filteredCampaigns = mockCampaigns.filter(campaign => {
    const matchesSearch = campaign.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         campaign.client.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || campaign.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "planning": return "bg-blue-100 text-blue-800";
      case "active": return "bg-green-100 text-green-800";
      case "paused": return "bg-yellow-100 text-yellow-800";
      case "completed": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "product-launch": return "bg-purple-100 text-purple-800";
      case "brand-awareness": return "bg-blue-100 text-blue-800";
      case "sales": return "bg-green-100 text-green-800";
      case "lead-generation": return "bg-orange-100 text-orange-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const marketingStats = {
    activeCampaigns: mockCampaigns.filter(c => c.status === "active").length,
    totalCampaigns: mockCampaigns.length,
    monthlySpend: mockCampaigns.reduce((sum, c) => sum + c.spent, 0),
    avgROAS: (mockCampaigns.reduce((sum, c) => sum + c.metrics.roas, 0) / mockCampaigns.length).toFixed(1),
    totalImpressions: mockCampaigns.reduce((sum, c) => sum + c.metrics.impressions, 0)
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Marketing Services</h1>
          <p className="text-muted-foreground">Comprehensive digital marketing and promotional services</p>
        </div>
        <Button>Create Campaign</Button>
      </div>

      {/* Marketing Stats */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Campaigns</CardTitle>
            <Megaphone className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{marketingStats.activeCampaigns}</div>
            <p className="text-xs text-muted-foreground">Running now</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Campaigns</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{marketingStats.totalCampaigns}</div>
            <p className="text-xs text-muted-foreground">All campaigns</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Spend</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${marketingStats.monthlySpend.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Ad spend</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg ROAS</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{marketingStats.avgROAS}x</div>
            <p className="text-xs text-muted-foreground">Return on ad spend</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Impressions</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{(marketingStats.totalImpressions / 1000000).toFixed(1)}M</div>
            <p className="text-xs text-muted-foreground">Views generated</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <Input
              placeholder="Search campaigns..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1"
            />
            <Button variant="outline" onClick={() => setFilterStatus("active")}>Active</Button>
            <Button variant="outline" onClick={() => setFilterStatus("planning")}>Planning</Button>
            <Button variant="outline" onClick={() => setFilterStatus("completed")}>Completed</Button>
            <Button variant="outline" onClick={() => setFilterStatus("all")}>All Status</Button>
          </div>
        </CardContent>
      </Card>

      {/* Main Content Tabs */}
      <Tabs value={view} onValueChange={setView}>
        <TabsList>
          <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
          <TabsTrigger value="social">Social Media</TabsTrigger>
          <TabsTrigger value="content">Content Calendar</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="campaigns" className="space-y-4">
          <div className="grid gap-6">
            {filteredCampaigns.map(campaign => (
              <Card key={campaign.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Target className="w-5 h-5" />
                        {campaign.name}
                      </CardTitle>
                      <CardDescription>{campaign.client} • {campaign.manager}</CardDescription>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Badge className={getStatusColor(campaign.status)}>
                        {campaign.status}
                      </Badge>
                      <Badge className={getTypeColor(campaign.type)} variant="outline">
                        {campaign.type.replace('-', ' ')}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{campaign.description}</p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Budget Usage</span>
                      <span>${campaign.spent.toLocaleString()} / ${campaign.budget.toLocaleString()}</span>
                    </div>
                    <Progress value={(campaign.spent / campaign.budget) * 100} className="h-2" />
                  </div>

                  <div className="grid grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Impressions:</span>
                      <p className="font-medium">{campaign.metrics.impressions.toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Clicks:</span>
                      <p className="font-medium">{campaign.metrics.clicks.toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">CTR:</span>
                      <p className="font-medium">{campaign.metrics.ctr}%</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">ROAS:</span>
                      <p className="font-medium text-green-600">{campaign.metrics.roas}x</p>
                    </div>
                  </div>

                  <div>
                    <span className="text-sm text-muted-foreground">Channels:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {campaign.channels.map(channel => (
                        <Badge key={channel} variant="outline" className="text-xs">
                          {channel}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">View Details</Button>
                    <Button variant="outline" size="sm">Edit Campaign</Button>
                    <Button variant="outline" size="sm">View Report</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="social" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Social Media Management</CardTitle>
              <CardDescription>Platform performance and engagement metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                {socialMediaAccounts.map(account => (
                  <div key={`${account.platform}-${account.client}`} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h4 className="font-medium flex items-center gap-2">
                          <Share2 className="w-4 h-4" />
                          {account.platform}
                        </h4>
                        <p className="text-sm text-muted-foreground">{account.client}</p>
                      </div>
                      <Badge variant="outline">{account.followers.toLocaleString()} followers</Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Engagement:</span>
                        <p className="font-medium">{account.engagement}%</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Posts:</span>
                        <p className="font-medium">{account.posts}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Reach:</span>
                        <p className="font-medium">{account.reach.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="content" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Content Calendar</CardTitle>
              <CardDescription>Scheduled and published content</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {contentCalendar.map(content => (
                  <div key={content.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                        <Globe className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-medium">{content.title}</h4>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{content.type}</span>
                          <span>•</span>
                          <span>{content.client}</span>
                          <span>•</span>
                          <span>{content.publishDate}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right text-sm">
                        <p className="font-medium">{content.views} views</p>
                        <p className="text-muted-foreground">{content.shares} shares</p>
                      </div>
                      <Badge className={content.status === "published" ? "bg-green-100 text-green-800" : 
                                      content.status === "in-production" ? "bg-yellow-100 text-yellow-800" : 
                                      "bg-blue-100 text-blue-800"}>
                        {content.status.replace('-', ' ')}
                      </Badge>
                      <Button variant="outline" size="sm">Edit</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Marketing Performance Analytics</CardTitle>
              <CardDescription>Campaign performance and ROI analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {mockCampaigns.map(campaign => (
                  <div key={campaign.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-medium">{campaign.name}</h4>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-green-600" />
                        <span className="font-bold text-green-600">{campaign.metrics.roas}x ROAS</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Impressions:</span>
                        <p className="font-medium">{campaign.metrics.impressions.toLocaleString()}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Click Rate:</span>
                        <p className="font-medium">{campaign.metrics.ctr}%</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Cost per Click:</span>
                        <p className="font-medium">${campaign.metrics.cpc}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Conversions:</span>
                        <p className="font-medium">{campaign.metrics.conversions.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

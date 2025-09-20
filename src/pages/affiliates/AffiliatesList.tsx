import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Plus, Search, Filter, MoreHorizontal, Eye, Edit, Trash2, UsersRound, Mail, Phone, Calendar, DollarSign, Share2, PercentCircle, TrendingUp } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const mockAffiliates = [
  {
    id: "AFF001",
    affiliateId: "SARAHDIG001",
    name: "Sarah Digital",
    email: "sarah@digitalmarketing.com",
    phone: "+1 (555) 123-4567",
    company: "Digital Marketing Pro",
    tier: "Platinum",
    status: "active",
    joinDate: "2023-03-15",
    lastActivity: "2024-01-20",
    referrals: 145,
    conversions: 32,
    conversionRate: 22.1,
    totalRevenue: 48000,
    totalCommission: 7200,
    pendingCommission: 450,
    avatar: null
  },
  {
    id: "AFF002",
    affiliateId: "TECHSOL002",
    name: "Mike Chen",
    email: "contact@techsolutions.com",
    phone: "+1 (555) 987-6543",
    company: "Tech Solutions Pro",
    tier: "Gold",
    status: "active",
    joinDate: "2023-06-20",
    lastActivity: "2024-01-19",
    referrals: 98,
    conversions: 28,
    conversionRate: 28.6,
    totalRevenue: 42000,
    totalCommission: 6300,
    pendingCommission: 680,
    avatar: null
  },
  {
    id: "AFF003",
    affiliateId: "MKTMAVEN003",
    name: "Emily Rodriguez",
    email: "hello@marketingmaven.com",
    phone: "+1 (555) 456-7890",
    company: "Marketing Maven",
    tier: "Gold",
    status: "active",
    joinDate: "2023-09-10",
    lastActivity: "2024-01-18",
    referrals: 76,
    conversions: 18,
    conversionRate: 23.7,
    totalRevenue: 27000,
    totalCommission: 4050,
    pendingCommission: 320,
    avatar: null
  },
  {
    id: "AFF004",
    affiliateId: "GROWHACK004",
    name: "Alex Thompson",
    email: "info@growthhacker.net",
    phone: "+1 (555) 234-5678",
    company: "Growth Hacker",
    tier: "Silver",
    status: "active",
    joinDate: "2023-11-05",
    lastActivity: "2024-01-15",
    referrals: 52,
    conversions: 12,
    conversionRate: 23.1,
    totalRevenue: 18000,
    totalCommission: 2700,
    pendingCommission: 180,
    avatar: null
  },
  {
    id: "AFF005",
    affiliateId: "DIGEXP005",
    name: "Jessica Wang",
    email: "jessica@digitalexpert.io",
    phone: "+1 (555) 345-6789",
    company: "Digital Expert",
    tier: "Silver",
    status: "pending",
    joinDate: "2024-01-10",
    lastActivity: "2024-01-10",
    referrals: 8,
    conversions: 2,
    conversionRate: 25.0,
    totalRevenue: 3000,
    totalCommission: 450,
    pendingCommission: 450,
    avatar: null
  },
  {
    id: "AFF006",
    affiliateId: "WEBWIZ006",
    name: "David Kim",
    email: "david@webwizards.com",
    phone: "+1 (555) 567-8901",
    company: "Web Wizards",
    tier: "Bronze",
    status: "inactive",
    joinDate: "2023-08-15",
    lastActivity: "2023-12-20",
    referrals: 24,
    conversions: 3,
    conversionRate: 12.5,
    totalRevenue: 4500,
    totalCommission: 675,
    pendingCommission: 0,
    avatar: null
  }
];

const tiers = ["Platinum", "Gold", "Silver", "Bronze"];
const statuses = ["active", "pending", "inactive", "suspended"];

export default function AffiliatesList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [tierFilter, setTierFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredAffiliates = mockAffiliates.filter(affiliate => {
    const matchesSearch = affiliate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         affiliate.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         affiliate.affiliateId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         affiliate.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTier = tierFilter === "all" || affiliate.tier === tierFilter;
    const matchesStatus = statusFilter === "all" || affiliate.status === statusFilter;
    return matchesSearch && matchesTier && matchesStatus;
  });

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
      case "active": return "bg-green-100 text-green-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "inactive": return "bg-gray-100 text-gray-800";
      case "suspended": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const totalAffiliates = filteredAffiliates.length;
  const activeAffiliates = filteredAffiliates.filter(a => a.status === "active").length;
  const totalCommissions = filteredAffiliates.reduce((sum, a) => sum + a.totalCommission, 0);
  const pendingCommissions = filteredAffiliates.reduce((sum, a) => sum + a.pendingCommission, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Affiliate Directory</h1>
          <p className="text-muted-foreground">Manage your affiliate partners and track their performance</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Invite Affiliate
        </Button>
      </div>

      {/* Affiliate Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Affiliates</CardTitle>
            <UsersRound className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalAffiliates}</div>
            <p className="text-xs text-muted-foreground">+18 from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Affiliates</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{activeAffiliates}</div>
            <p className="text-xs text-muted-foreground">{Math.round((activeAffiliates/totalAffiliates)*100)}% active rate</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Commissions</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalCommissions.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">All time earnings</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Payouts</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">${pendingCommissions.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Awaiting payout</p>
          </CardContent>
        </Card>
      </div>

      {/* Affiliates Management */}
      <Card>
        <CardHeader>
          <CardTitle>Affiliate Partners</CardTitle>
          <CardDescription>Manage your affiliate network and track performance metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search affiliates..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={tierFilter} onValueChange={setTierFilter}>
              <SelectTrigger className="w-[150px]">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Filter by tier" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Tiers</SelectItem>
                {tiers.map(tier => (
                  <SelectItem key={tier} value={tier}>{tier}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                {statuses.map(status => (
                  <SelectItem key={status} value={status}>
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Affiliates Table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Affiliate</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead>Tier</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Referrals</TableHead>
                  <TableHead>Conversion Rate</TableHead>
                  <TableHead>Total Commission</TableHead>
                  <TableHead>Pending</TableHead>
                  <TableHead>Last Activity</TableHead>
                  <TableHead className="w-[70px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAffiliates.map((affiliate) => (
                  <TableRow key={affiliate.id}>
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={affiliate.avatar || ""} />
                          <AvatarFallback>{getInitials(affiliate.name)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">{affiliate.name}</div>
                          <div className="text-sm text-muted-foreground">{affiliate.affiliateId}</div>
                          <div className="text-xs text-muted-foreground">{affiliate.email}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{affiliate.company}</div>
                        <div className="text-sm text-muted-foreground">
                          Joined: {affiliate.joinDate}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getTierColor(affiliate.tier)}>
                        {affiliate.tier}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(affiliate.status)}>
                        {affiliate.status.charAt(0).toUpperCase() + affiliate.status.slice(1)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="text-center">
                        <div className="font-medium">{affiliate.referrals}</div>
                        <div className="text-sm text-muted-foreground">{affiliate.conversions} conversions</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="font-medium">{affiliate.conversionRate}%</div>
                        <PercentCircle className="w-3 h-3 text-muted-foreground" />
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">${affiliate.totalCommission.toLocaleString()}</div>
                        <div className="text-sm text-muted-foreground">
                          ${affiliate.totalRevenue.toLocaleString()} revenue
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium text-orange-600">
                        ${affiliate.pendingCommission.toLocaleString()}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2 text-muted-foreground" />
                        <span className="text-sm">{affiliate.lastActivity}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Eye className="w-4 h-4 mr-2" />
                            View Profile
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit Affiliate
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Share2 className="w-4 h-4 mr-2" />
                            View Referrals
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <DollarSign className="w-4 h-4 mr-2" />
                            Commission Details
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Mail className="w-4 h-4 mr-2" />
                            Send Message
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">
                            <Trash2 className="w-4 h-4 mr-2" />
                            Suspend Affiliate
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  Server, Globe, Shield, HardDrive, Cloud, Database,
  CheckCircle, AlertCircle, Activity, DollarSign, Users
} from "lucide-react";

const mockHostingAccounts = [
  {
    id: "HOST-001",
    domain: "techcorp.com",
    client: "TechCorp Inc.",
    plan: "Business Pro",
    status: "active",
    storage: { used: 15.2, total: 50 },
    bandwidth: { used: 245, total: 1000 },
    ssl: "active",
    backup: "daily",
    monthlyFee: 89,
    renewalDate: "2024-12-15"
  },
  {
    id: "HOST-002",
    domain: "startup.io",
    client: "StartupCo",
    plan: "Standard",
    status: "active",
    storage: { used: 8.7, total: 25 },
    bandwidth: { used: 120, total: 500 },
    ssl: "active",
    backup: "weekly",
    monthlyFee: 45,
    renewalDate: "2024-08-22"
  },
  {
    id: "HOST-003",
    domain: "localstore.net",
    client: "Local Store",
    plan: "Basic",
    status: "warning",
    storage: { used: 18.5, total: 20 },
    bandwidth: { used: 180, total: 200 },
    ssl: "expiring",
    backup: "manual",
    monthlyFee: 25,
    renewalDate: "2024-03-10"
  }
];

const mockDomains = [
  { domain: "techcorp.com", registrar: "GoDaddy", expiry: "2025-12-15", status: "active", autoRenew: true },
  { domain: "startup.io", registrar: "Namecheap", expiry: "2024-08-22", status: "active", autoRenew: true },
  { domain: "localstore.net", registrar: "Google Domains", expiry: "2024-03-10", status: "expiring", autoRenew: false },
  { domain: "newproject.dev", registrar: "Cloudflare", expiry: "2024-11-30", status: "active", autoRenew: true }
];

export default function HostingDomains() {
  const [view, setView] = useState("hosting");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800";
      case "warning": return "bg-yellow-100 text-yellow-800";
      case "expiring": return "bg-orange-100 text-orange-800";
      case "suspended": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const hostingStats = {
    totalAccounts: mockHostingAccounts.length,
    activeAccounts: mockHostingAccounts.filter(a => a.status === "active").length,
    totalDomains: mockDomains.length,
    monthlyRevenue: mockHostingAccounts.reduce((sum, a) => sum + a.monthlyFee, 0),
    avgUptime: 99.9
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Hosting & Domains</h1>
          <p className="text-muted-foreground">Web hosting and domain management services</p>
        </div>
        <Button>Add New Account</Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Accounts</CardTitle>
            <Server className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{hostingStats.totalAccounts}</div>
            <p className="text-xs text-muted-foreground">Hosting accounts</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Accounts</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{hostingStats.activeAccounts}</div>
            <p className="text-xs text-muted-foreground">Running smoothly</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Domains</CardTitle>
            <Globe className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{hostingStats.totalDomains}</div>
            <p className="text-xs text-muted-foreground">Managed domains</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${hostingStats.monthlyRevenue}</div>
            <p className="text-xs text-muted-foreground">Recurring revenue</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Uptime</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{hostingStats.avgUptime}%</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs value={view} onValueChange={setView}>
        <TabsList>
          <TabsTrigger value="hosting">Hosting Accounts</TabsTrigger>
          <TabsTrigger value="domains">Domain Management</TabsTrigger>
          <TabsTrigger value="ssl">SSL Certificates</TabsTrigger>
          <TabsTrigger value="backups">Backups</TabsTrigger>
        </TabsList>

        <TabsContent value="hosting" className="space-y-4">
          <div className="grid gap-6">
            {mockHostingAccounts.map(account => (
              <Card key={account.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Globe className="w-5 h-5" />
                        {account.domain}
                      </CardTitle>
                      <CardDescription>{account.client} • {account.plan}</CardDescription>
                    </div>
                    <Badge className={getStatusColor(account.status)}>
                      {account.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span>Storage Usage</span>
                          <span>{account.storage.used}GB / {account.storage.total}GB</span>
                        </div>
                        <Progress value={(account.storage.used / account.storage.total) * 100} className="h-2" />
                      </div>
                      <div>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span>Bandwidth Usage</span>
                          <span>{account.bandwidth.used}GB / {account.bandwidth.total}GB</span>
                        </div>
                        <Progress value={(account.bandwidth.used / account.bandwidth.total) * 100} className="h-2" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">SSL Status:</span>
                        <p className="font-medium flex items-center gap-1">
                          <Shield className="w-4 h-4" />
                          {account.ssl}
                        </p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Backup:</span>
                        <p className="font-medium">{account.backup}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Monthly Fee:</span>
                        <p className="font-medium">${account.monthlyFee}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Renewal:</span>
                        <p className="font-medium">{account.renewalDate}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">Manage</Button>
                    <Button variant="outline" size="sm">Monitor</Button>
                    <Button variant="outline" size="sm">Backup</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="domains" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Domain Portfolio</CardTitle>
              <CardDescription>Registered domains and renewal status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockDomains.map(domain => (
                  <div key={domain.domain} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium">{domain.domain}</h4>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>{domain.registrar}</span>
                        <span>•</span>
                        <span>Expires: {domain.expiry}</span>
                        <span>•</span>
                        <span>Auto-renew: {domain.autoRenew ? 'Yes' : 'No'}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(domain.status)}>
                        {domain.status}
                      </Badge>
                      <Button variant="outline" size="sm">Manage</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ssl" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>SSL Certificates</CardTitle>
              <CardDescription>Security certificate management</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockHostingAccounts.map(account => (
                  <div key={account.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <Shield className="w-8 h-8 text-green-600" />
                      <div>
                        <h4 className="font-medium">{account.domain}</h4>
                        <p className="text-sm text-muted-foreground">SSL Status: {account.ssl}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Badge className={account.ssl === "active" ? "bg-green-100 text-green-800" : "bg-orange-100 text-orange-800"}>
                        {account.ssl}
                      </Badge>
                      <Button variant="outline" size="sm">Renew</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="backups" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Backup Management</CardTitle>
              <CardDescription>Data backup and recovery</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockHostingAccounts.map(account => (
                  <div key={account.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <HardDrive className="w-8 h-8 text-blue-600" />
                      <div>
                        <h4 className="font-medium">{account.domain}</h4>
                        <p className="text-sm text-muted-foreground">Backup Schedule: {account.backup}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">Backup Now</Button>
                      <Button variant="outline" size="sm">Restore</Button>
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

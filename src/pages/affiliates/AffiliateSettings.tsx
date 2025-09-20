import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  Settings,
  Save,
  Plus,
  Edit,
  Trash2,
  DollarSign,
  Clock,
  Calendar,
  FileText,
  Target,
  Bell,
  Mail,
  Phone,
  Shield,
  Users,
  PercentCircle,
  Timer,
  Award,
  AlertTriangle,
  CheckCircle,
  Info,
  Eye,
  EyeOff,
  Download,
  Upload,
  RefreshCw,
  Zap,
  Crown,
  Trophy,
  Star,
  Building,
  CreditCard,
  Banknote,
  Receipt,
  TrendingUp,
  BarChart3,
  PieChart,
  Activity,
  Globe,
  Lock,
  Unlock,
  Copy,
  ExternalLink,
  Archive,
  ArchiveRestore,
  History,
  CalendarDays,
  Clock3,
  AlertCircle,
  HelpCircle,
  MessageSquare,
  Send,
  UserCheck,
  UserX,
  Key,
  Database,
  Server,
  Network,
  Wifi,
  WifiOff,
  Monitor,
  Smartphone,
  Tablet
} from "lucide-react";

// Mock data for commission rates
const mockCommissionRates = [
  {
    id: "RATE001",
    tier: "Bronze",
    minRevenue: 0,
    maxRevenue: 9999,
    commissionRate: 5,
    bonusAmount: 0,
    requirements: {
      minReferrals: 0,
      minConversionRate: 0,
      timeInProgram: 0
    },
    isActive: true
  },
  {
    id: "RATE002",
    tier: "Silver",
    minRevenue: 10000,
    maxRevenue: 24999,
    commissionRate: 8,
    bonusAmount: 100,
    requirements: {
      minReferrals: 25,
      minConversionRate: 10,
      timeInProgram: 30
    },
    isActive: true
  },
  {
    id: "RATE003",
    tier: "Gold",
    minRevenue: 25000,
    maxRevenue: 49999,
    commissionRate: 12,
    bonusAmount: 250,
    requirements: {
      minReferrals: 50,
      minConversionRate: 15,
      timeInProgram: 60
    },
    isActive: true
  },
  {
    id: "RATE004",
    tier: "Platinum",
    minRevenue: 50000,
    maxRevenue: null,
    commissionRate: 15,
    bonusAmount: 500,
    requirements: {
      minReferrals: 100,
      minConversionRate: 20,
      timeInProgram: 90
    },
    isActive: true
  }
];

// Mock data for payout schedules
const mockPayoutSchedules = [
  {
    id: "SCHEDULE001",
    name: "Monthly Payouts",
    frequency: "monthly",
    dayOfMonth: 15,
    minimumAmount: 50,
    processingTime: "2-3 business days",
    isActive: true
  },
  {
    id: "SCHEDULE002",
    name: "Bi-Weekly Payouts",
    frequency: "bi-weekly",
    dayOfMonth: null,
    minimumAmount: 25,
    processingTime: "1-2 business days",
    isActive: true
  },
  {
    id: "SCHEDULE003",
    name: "Weekly Payouts",
    frequency: "weekly",
    dayOfMonth: null,
    minimumAmount: 10,
    processingTime: "Same day",
    isActive: false
  }
];

// Mock data for terms and conditions
const mockTermsAndConditions = {
  version: "2.1",
  lastUpdated: "2024-01-15",
  sections: [
    {
      id: "eligibility",
      title: "Eligibility Requirements",
      content: "Affiliates must be at least 18 years old and have a valid business or personal website, social media presence, or email list with at least 100 followers or subscribers."
    },
    {
      id: "commission",
      title: "Commission Structure",
      content: "Commissions are calculated based on the tier system. Rates range from 5% to 15% depending on performance. Bonuses are awarded for achieving tier requirements."
    },
    {
      id: "payouts",
      title: "Payout Terms",
      content: "Payouts are processed monthly on the 15th for amounts over $50. Bi-weekly payouts are available for amounts over $25. All payments are subject to verification and approval."
    },
    {
      id: "prohibited",
      title: "Prohibited Activities",
      content: "Spam, false advertising, trademark infringement, and any illegal activities are strictly prohibited. Violations may result in immediate termination and forfeiture of earnings."
    }
  ]
};

// Mock data for notification settings
const mockNotificationSettings = {
  email: {
    commissionUpdates: true,
    payoutNotifications: true,
    tierChanges: true,
    programUpdates: true,
    marketingEmails: false
  },
  sms: {
    payoutAlerts: true,
    urgentUpdates: true,
    marketingSms: false
  },
  inApp: {
    commissionAlerts: true,
    tierProgress: true,
    bonusNotifications: true,
    systemMaintenance: true
  }
};

export default function AffiliateSettings() {
  const [isEditRatesOpen, setIsEditRatesOpen] = useState(false);
  const [isEditScheduleOpen, setIsEditScheduleOpen] = useState(false);
  const [isEditTermsOpen, setIsEditTermsOpen] = useState(false);
  const [notificationSettings, setNotificationSettings] = useState(mockNotificationSettings);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case "Platinum": return "bg-purple-100 text-purple-800";
      case "Gold": return "bg-yellow-100 text-yellow-800";
      case "Silver": return "bg-gray-100 text-gray-800";
      case "Bronze": return "bg-orange-100 text-orange-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Affiliate Settings</h1>
          <p className="text-muted-foreground">Configure affiliate program policies and settings</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export Settings
          </Button>
          <Button>
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="commission" className="space-y-4">
        <TabsList>
          <TabsTrigger value="commission">Commission Rates</TabsTrigger>
          <TabsTrigger value="payouts">Payout Schedules</TabsTrigger>
          <TabsTrigger value="terms">Terms & Conditions</TabsTrigger>
          <TabsTrigger value="tiers">Tier Requirements</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>

        {/* Commission Rates Tab */}
        <TabsContent value="commission">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Commission Rate Configuration</CardTitle>
                  <CardDescription>Set commission rates and bonus amounts for each tier</CardDescription>
                </div>
                <Dialog open={isEditRatesOpen} onOpenChange={setIsEditRatesOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Edit className="w-4 h-4 mr-2" />
                      Edit Rates
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Edit Commission Rates</DialogTitle>
                      <DialogDescription>Update commission rates and bonus amounts</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      {mockCommissionRates.map((rate) => (
                        <div key={rate.id} className="p-4 border rounded-lg">
                          <div className="flex items-center justify-between mb-4">
                            <Badge className={getTierColor(rate.tier)}>
                              {rate.tier} Tier
                            </Badge>
                            <Switch checked={rate.isActive} />
                          </div>
                          <div className="grid grid-cols-3 gap-4">
                            <div>
                              <Label className="text-sm">Commission Rate (%)</Label>
                              <Input type="number" defaultValue={rate.commissionRate} />
                            </div>
                            <div>
                              <Label className="text-sm">Bonus Amount ($)</Label>
                              <Input type="number" defaultValue={rate.bonusAmount} />
                            </div>
                            <div>
                              <Label className="text-sm">Min Revenue ($)</Label>
                              <Input type="number" defaultValue={rate.minRevenue} />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsEditRatesOpen(false)}>Cancel</Button>
                      <Button onClick={() => setIsEditRatesOpen(false)}>Save Changes</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {mockCommissionRates.map((rate) => (
                  <div key={rate.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <PercentCircle className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{rate.tier} Tier</h3>
                        <p className="text-sm text-muted-foreground">
                          Revenue: {formatCurrency(rate.minRevenue)} - {rate.maxRevenue ? formatCurrency(rate.maxRevenue) : 'Unlimited'}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-4">
                        <div className="text-center">
                          <div className="font-medium text-lg">{rate.commissionRate}%</div>
                          <div className="text-sm text-muted-foreground">Commission</div>
                        </div>
                        <div className="text-center">
                          <div className="font-medium text-lg">{formatCurrency(rate.bonusAmount)}</div>
                          <div className="text-sm text-muted-foreground">Bonus</div>
                        </div>
                        <Badge className={rate.isActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                          {rate.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Payout Schedules Tab */}
        <TabsContent value="payouts">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Payout Schedule Settings</CardTitle>
                  <CardDescription>Configure payout frequencies and minimum amounts</CardDescription>
                </div>
                <Dialog open={isEditScheduleOpen} onOpenChange={setIsEditScheduleOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Edit className="w-4 h-4 mr-2" />
                      Edit Schedules
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Edit Payout Schedules</DialogTitle>
                      <DialogDescription>Update payout frequencies and settings</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      {mockPayoutSchedules.map((schedule) => (
                        <div key={schedule.id} className="p-4 border rounded-lg">
                          <div className="flex items-center justify-between mb-4">
                            <h4 className="font-medium">{schedule.name}</h4>
                            <Switch checked={schedule.isActive} />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label className="text-sm">Minimum Amount ($)</Label>
                              <Input type="number" defaultValue={schedule.minimumAmount} />
                            </div>
                            <div>
                              <Label className="text-sm">Processing Time</Label>
                              <Input defaultValue={schedule.processingTime} />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsEditScheduleOpen(false)}>Cancel</Button>
                      <Button onClick={() => setIsEditScheduleOpen(false)}>Save Changes</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {mockPayoutSchedules.map((schedule) => (
                  <div key={schedule.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                        <Timer className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{schedule.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {schedule.frequency} • Min: {formatCurrency(schedule.minimumAmount)}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-4">
                        <div className="text-center">
                          <div className="font-medium">{schedule.processingTime}</div>
                          <div className="text-sm text-muted-foreground">Processing</div>
                        </div>
                        <Badge className={schedule.isActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                          {schedule.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Terms & Conditions Tab */}
        <TabsContent value="terms">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Terms and Conditions</CardTitle>
                  <CardDescription>Manage affiliate program terms and legal requirements</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Download PDF
                  </Button>
                  <Dialog open={isEditTermsOpen} onOpenChange={setIsEditTermsOpen}>
                    <DialogTrigger asChild>
                      <Button>
                        <Edit className="w-4 h-4 mr-2" />
                        Edit Terms
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Edit Terms and Conditions</DialogTitle>
                        <DialogDescription>Update program terms and legal requirements</DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="version">Version</Label>
                            <Input id="version" defaultValue={mockTermsAndConditions.version} />
                          </div>
                          <div>
                            <Label htmlFor="lastUpdated">Last Updated</Label>
                            <Input id="lastUpdated" type="date" defaultValue={mockTermsAndConditions.lastUpdated} />
                          </div>
                        </div>
                        {mockTermsAndConditions.sections.map((section) => (
                          <div key={section.id} className="space-y-2">
                            <Label htmlFor={section.id}>{section.title}</Label>
                            <Textarea 
                              id={section.id} 
                              defaultValue={section.content}
                              rows={4}
                            />
                          </div>
                        ))}
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setIsEditTermsOpen(false)}>Cancel</Button>
                        <Button onClick={() => setIsEditTermsOpen(false)}>Save Changes</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold">Current Version: {mockTermsAndConditions.version}</h3>
                    <p className="text-sm text-muted-foreground">
                      Last updated: {new Date(mockTermsAndConditions.lastUpdated).toLocaleDateString()}
                    </p>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Active</Badge>
                </div>
                <Separator />
                {mockTermsAndConditions.sections.map((section) => (
                  <div key={section.id} className="space-y-2">
                    <h4 className="font-medium text-lg">{section.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {section.content}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tier Requirements Tab */}
        <TabsContent value="tiers">
          <Card>
            <CardHeader>
              <CardTitle>Performance Tier Requirements</CardTitle>
              <CardDescription>Set requirements for tier progression and bonuses</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {mockCommissionRates.map((rate) => (
                  <div key={rate.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <Badge className={getTierColor(rate.tier)}>
                        {rate.tier} Tier Requirements
                      </Badge>
                    </div>
                    <div className="grid gap-4 md:grid-cols-3">
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <Target className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                        <div className="font-medium">{rate.requirements.minReferrals}</div>
                        <div className="text-sm text-muted-foreground">Min Referrals</div>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <TrendingUp className="w-8 h-8 mx-auto mb-2 text-green-600" />
                        <div className="font-medium">{rate.requirements.minConversionRate}%</div>
                        <div className="text-sm text-muted-foreground">Min Conversion Rate</div>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <Clock className="w-8 h-8 mx-auto mb-2 text-orange-600" />
                        <div className="font-medium">{rate.requirements.timeInProgram} days</div>
                        <div className="text-sm text-muted-foreground">Time in Program</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Configure how affiliates receive notifications and updates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Email Notifications */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Mail className="w-5 h-5" />
                    Email Notifications
                  </h3>
                  <div className="space-y-4">
                    {Object.entries(notificationSettings.email).map(([key, value]) => (
                      <div key={key} className="flex items-center justify-between">
                        <div>
                          <Label className="font-medium">
                            {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                          </Label>
                          <p className="text-sm text-muted-foreground">
                            Receive email notifications for {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                          </p>
                        </div>
                        <Switch 
                          checked={value} 
                          onCheckedChange={(checked) => 
                            setNotificationSettings(prev => ({
                              ...prev,
                              email: { ...prev.email, [key]: checked }
                            }))
                          }
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* SMS Notifications */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Phone className="w-5 h-5" />
                    SMS Notifications
                  </h3>
                  <div className="space-y-4">
                    {Object.entries(notificationSettings.sms).map(([key, value]) => (
                      <div key={key} className="flex items-center justify-between">
                        <div>
                          <Label className="font-medium">
                            {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                          </Label>
                          <p className="text-sm text-muted-foreground">
                            Receive SMS notifications for {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                          </p>
                        </div>
                        <Switch 
                          checked={value} 
                          onCheckedChange={(checked) => 
                            setNotificationSettings(prev => ({
                              ...prev,
                              sms: { ...prev.sms, [key]: checked }
                            }))
                          }
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* In-App Notifications */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Bell className="w-5 h-5" />
                    In-App Notifications
                  </h3>
                  <div className="space-y-4">
                    {Object.entries(notificationSettings.inApp).map(([key, value]) => (
                      <div key={key} className="flex items-center justify-between">
                        <div>
                          <Label className="font-medium">
                            {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                          </Label>
                          <p className="text-sm text-muted-foreground">
                            Show in-app notifications for {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                          </p>
                        </div>
                        <Switch 
                          checked={value} 
                          onCheckedChange={(checked) => 
                            setNotificationSettings(prev => ({
                              ...prev,
                              inApp: { ...prev.inApp, [key]: checked }
                            }))
                          }
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle>Security Settings</CardTitle>
              <CardDescription>Configure security and access control settings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Shield className="w-5 h-5 text-green-600" />
                        <h4 className="font-medium">Two-Factor Authentication</h4>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Require 2FA for all affiliate account access
                    </p>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Lock className="w-5 h-5 text-blue-600" />
                        <h4 className="font-medium">Session Timeout</h4>
                      </div>
                      <Select defaultValue="30">
                        <SelectTrigger className="w-24">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="15">15 min</SelectItem>
                          <SelectItem value="30">30 min</SelectItem>
                          <SelectItem value="60">1 hour</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Automatically log out inactive sessions
                    </p>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Eye className="w-5 h-5 text-purple-600" />
                        <h4 className="font-medium">Audit Logging</h4>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Log all affiliate account activities
                    </p>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5 text-orange-600" />
                        <h4 className="font-medium">Fraud Detection</h4>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Enable automated fraud detection
                    </p>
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

import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  BarChart3, Users, Building2, FolderOpen, Palette, DollarSign,
  UserCheck, Handshake, MessageSquare, Code, FileText, Settings,
  Search, ChevronDown, ChevronRight, Home, Calendar, Briefcase,
  Mail, Phone, Target, Zap, TrendingUp, Package, CreditCard,
  Receipt, Wallet, Clock, Shield, Gift, Headphones, Book,
  Smartphone, Megaphone, Database, Download, Activity, PieChart,
  FileBarChart, PlusCircle, CheckSquare, Calculator, Globe,
  GraduationCap, MapPin, KeyRound, FileAudio, Server, Lightbulb,
  Inbox, LifeBuoy, BookOpen, MessageCircle, Speaker, Cloud,
  HardDrive, CalendarDays, Bot, BarChart2, Timer, Monitor,
  UserCog, Building, Archive, FileCheck, ScrollText, Copy,
  Lock, Eye, Cog, HelpCircle, Scale, UsersRound, PercentCircle,
  HandCoins, CircleDollarSign, MousePointerClick, Network,
  Layers, Bell, Tv, Mic2, Image, Terminal, History, Upload,
  Share2, Banknote, TrendingDown, Clock3, BookMarked, Award,
  PlayCircle, ShieldCheck, RefreshCw, AlertCircle, Workflow,
  Gauge, Fingerprint, CheckCircle, FileX, Calendar1, CalendarCheck,
  UserPlus, Binary, Table, LogIn, LogOut, BarChart4, ShoppingCart,
  CopyCheck, Award as Trophy, Calendar as CalendarIcon, Edit, Radio, Ticket, Play
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const moduleStructure = [
  {
    title: "Dashboard",
    items: [
      { title: "Overview", url: "/", icon: Home, badge: "Live" },
    ]
  },
  {
    title: "Core CRM",
    items: [
      { title: "Dashboard", url: "/crm", icon: BarChart3 },
      { title: "Deals", url: "/crm/deals", icon: Target, badge: "12" },
      { title: "Contacts", url: "/crm/contacts", icon: Users },
      { title: "Companies", url: "/crm/companies", icon: Building2 },
      { title: "Lead Management", url: "/crm/leads", icon: TrendingUp },
      { title: "Campaigns", url: "/crm/campaigns", icon: Megaphone },
      { title: "Automations", url: "/crm/automations", icon: Zap },
      { title: "Analytics", url: "/crm/analytics", icon: PieChart },
      { title: "Search & Quick Add", url: "/crm/search", icon: Search },
    ]
  },
  {
    title: "Project & Workspace Management",
    items: [
      { title: "Projects", url: "/projects", icon: FolderOpen },
      { title: "Tasks", url: "/projects/tasks", icon: CheckSquare },
      { title: "Calendar", url: "/calendar", icon: Calendar },
      { title: "Workspace Booking", url: "/workspace/bookings", icon: Clock },
      { title: "Desk Memberships", url: "/workspace/memberships", icon: MapPin },
      { title: "Event Spaces", url: "/workspace/events", icon: CalendarDays },
      { title: "Access Control", url: "/workspace/access", icon: KeyRound },
    ]
  },
  {
    title: "Services & Creative Studio",
    items: [
      { title: "Podcast Studio", url: "/services/podcast", icon: Headphones },
      { title: "Web Development", url: "/services/web", icon: Code },
      { title: "Graphic Design", url: "/services/design", icon: Palette },
      { title: "Hosting & Domains", url: "/services/hosting", icon: Server },
      { title: "Digital Advisory", url: "/services/advisory", icon: Lightbulb },
      { title: "Training & Courses", url: "/services/training", icon: GraduationCap },
      { title: "Marketing", url: "/services/marketing", icon: Megaphone },
    ]
  },
  {
    title: "Sales & Finance",
    items: [
      { title: "Proposals", url: "/sales/proposals", icon: FileText },
      { title: "Estimates", url: "/sales/estimates", icon: Calculator },
      { title: "Invoices", url: "/sales/invoices", icon: Receipt },
      { title: "Payments", url: "/sales/payments", icon: CreditCard },
      { title: "Credit Notes", url: "/sales/credit-notes", icon: FileX },
      { title: "Items", url: "/sales/items", icon: Package },
      { title: "Subscriptions", url: "/sales/subscriptions", icon: RefreshCw },
      { title: "Expenses", url: "/sales/expenses", icon: Wallet },
      { title: "Contracts", url: "/sales/contracts", icon: FileCheck },
    ]
  },
  {
    title: "HR Management",
    items: [
      { title: "Dashboard", url: "/hr", icon: BarChart3 },
      { title: "Staff", url: "/hr/staff", icon: Users },
      { title: "Contracts", url: "/hr/contracts", icon: FileText },
      { title: "Insurance", url: "/hr/insurance", icon: Shield },
      { title: "Shifts", url: "/hr/shifts", icon: Clock3 },
      { title: "Salary", url: "/hr/salary", icon: DollarSign },
      { title: "HR Settings", url: "/hr/settings", icon: Settings },
    ]
  },
  {
    title: "Affiliate Management",
    items: [
      { title: "Dashboard", url: "/affiliates", icon: BarChart3 },
      { title: "Affiliates", url: "/affiliates/list", icon: UsersRound },
      { title: "Affiliate Groups", url: "/affiliates/groups", icon: Building },
      { title: "Referrals", url: "/affiliates/referrals", icon: Share2 },
      { title: "Commissions", url: "/affiliates/commissions", icon: PercentCircle },
      { title: "Payouts", url: "/affiliates/payouts", icon: HandCoins },
      { title: "Affiliate Settings", url: "/affiliates/settings", icon: Settings },
    ]
  },
  {
    title: "Customer Engagement & Support",
    items: [
      { title: "Mailbox", url: "/support/mailbox", icon: Inbox },
      { title: "Support", url: "/support", icon: LifeBuoy },
      { title: "Knowledge Base", url: "/support/kb", icon: BookOpen },
      { title: "Custom Email/SMS", url: "/support/templates", icon: Mail },
      { title: "Templates", url: "/support/email-templates", icon: Copy },
      { title: "WhatsApp Chat", url: "/support/whatsapp", icon: MessageCircle },
      { title: "Announcements", url: "/support/announcements", icon: Speaker },
    ]
  },
  {
    title: "API & Developer Tools",
    items: [
      { title: "API Management", url: "/api", icon: Terminal },
      { title: "API Manual", url: "/api/manual", icon: Book },
      { title: "API Testing", url: "/api/testing", icon: Play },
      { title: "API Analytics", url: "/api/analytics", icon: BarChart3 },
      { title: "API Security", url: "/api/security", icon: Shield },
      { title: "API Documentation", url: "/api/documentation", icon: FileText },
    ]
  },

  {
    title: "Reporting & Insights",
    items: [
      { title: "Sales Report", url: "/reports/sales", icon: BarChart2 },
      { title: "Expenses Report", url: "/reports/expenses", icon: TrendingDown },
      { title: "Expenses vs Income", url: "/reports/expenses-vs-income", icon: BarChart4 },
      { title: "Leads Report", url: "/reports/leads", icon: UserPlus },
      { title: "Timesheets Overview", url: "/reports/timesheets", icon: Timer },
      { title: "KB Articles Performance", url: "/reports/kb-performance", icon: BookMarked },
    ]
  },
  {
    title: "Time Management & Workforce Tracking",
    items: [
      { title: "Clock-In/Out System", url: "/time/clock", icon: LogIn },
      { title: "Activity Monitoring", url: "/time/activity", icon: Monitor },
      { title: "Work Session Analytics", url: "/time/analytics", icon: Gauge },
      { title: "Shift Scheduling", url: "/time/shifts", icon: CalendarCheck },
      { title: "Compliance & Security", url: "/time/compliance", icon: ShieldCheck },
    ]
  },
  {
    title: "Real-Time Data Management",
    items: [
      { title: "Overview", url: "/rt/overview", icon: Activity },
      { title: "Live Updates", url: "/rt/live", icon: Radio },
      { title: "Collaboration", url: "/rt/collab", icon: Users },
      { title: "Event Architecture", url: "/rt/events", icon: Zap },
      { title: "Storage & Compliance", url: "/rt/storage", icon: Shield },
    ]
  },
  {
    title: "System Setup & Configuration",
            items: [
              { title: "Staff", url: "/setup/staff", icon: UserCog },
              { title: "Customers", url: "/setup/customers", icon: Users },
              { title: "Support", url: "/setup/support", icon: LifeBuoy },
              { title: "Leads", url: "/setup/leads", icon: Target },
              { title: "Finance", url: "/setup/finance", icon: DollarSign },
              { title: "Contracts", url: "/setup/contracts", icon: ScrollText },
              { title: "Estimate Request", url: "/setup/estimates", icon: Calculator },
              { title: "Modules", url: "/setup/modules", icon: Layers },
              { title: "Perfex Email Builder", url: "/setup/email-builder", icon: Mail },
              { title: "Email Templates", url: "/setup/email-templates", icon: Copy },
              { title: "Custom Fields", url: "/setup/custom-fields", icon: Edit },
              { title: "GDPR Compliance", url: "/setup/gdpr", icon: Scale },
              { title: "Roles & Permissions", url: "/setup/roles", icon: Lock },
              { title: "General Settings", url: "/setup/settings", icon: Settings },
              { title: "Help & Documentation", url: "/setup/help", icon: HelpCircle },
            ]
          },
          {
            title: "Utilities & System Tools",
            items: [
              { title: "Media Library", url: "/utils/media", icon: Image },
              { title: "Bulk PDF Export", url: "/utils/pdf", icon: Download },
              { title: "Calendar (Global)", url: "/utils/calendar", icon: Calendar },
              { title: "Activity Log", url: "/utils/activity", icon: History },
              { title: "Automation", url: "/utils/automation", icon: Bot },
              { title: "Ticket Pipe Log", url: "/utils/ticket-pipe", icon: Archive },
            ]
          }
];

export function AppSidebar() {
  const sidebar = useSidebar();
  const collapsed = sidebar?.state === "collapsed";
  const location = useLocation();
  const [expandedGroups, setExpandedGroups] = useState<string[]>(["Dashboard", "Core CRM", "System Setup & Configuration"]);

  const toggleGroup = (groupTitle: string) => {
    setExpandedGroups(prev => 
      prev.includes(groupTitle) 
        ? prev.filter(g => g !== groupTitle)
        : [...prev, groupTitle]
    );
  };

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <Sidebar className={`${collapsed ? "w-16" : "w-72"} transition-all duration-300 border-r border-card-border bg-gradient-subtle`}>
      <div className="p-4 border-b border-card-border">
        {!collapsed && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
              <span className="text-sm font-bold text-primary-foreground">AE</span>
            </div>
            <div>
              <h1 className="font-semibold text-foreground">AgencyEccly</h1>
              <p className="text-xs text-muted-foreground">Professional SaaS</p>
            </div>
          </div>
        )}
        {collapsed && (
          <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center mx-auto">
            <span className="text-sm font-bold text-primary-foreground">AE</span>
          </div>
        )}
      </div>

      <SidebarContent className="px-2 py-4">
        {moduleStructure.map((module) => {
          const isExpanded = expandedGroups.includes(module.title);
          
          return (
            <SidebarGroup key={module.title} className="mb-2">
              {!collapsed && (
                <SidebarGroupLabel 
                  className="flex items-center justify-between px-3 py-2 text-xs font-medium text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
                  onClick={() => toggleGroup(module.title)}
                >
                  <span>{module.title}</span>
                  {isExpanded ? (
                    <ChevronDown className="w-3 h-3" />
                  ) : (
                    <ChevronRight className="w-3 h-3" />
                  )}
                </SidebarGroupLabel>
              )}

              {(isExpanded || collapsed) && (
                <SidebarGroupContent>
                  <SidebarMenu>
                    {module.items.map((item) => (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton asChild>
                          <NavLink 
                            to={item.url} 
                            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 ${
                              isActive(item.url)
                                ? "bg-primary text-primary-foreground shadow-glow"
                                : "hover:bg-accent text-foreground hover:text-accent-foreground"
                            }`}
                            title={collapsed ? item.title : undefined}
                          >
                            <item.icon className={`${collapsed ? "w-5 h-5" : "w-4 h-4"} flex-shrink-0`} />
                            {!collapsed && (
                              <>
                                <span className="flex-1 text-sm font-medium">{item.title}</span>
                                {item.badge && (
                                  <Badge 
                                    variant={isActive(item.url) ? "secondary" : "outline"} 
                                    className="text-xs px-1.5 py-0.5"
                                  >
                                    {item.badge}
                                  </Badge>
                                )}
                              </>
                            )}
                          </NavLink>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              )}
            </SidebarGroup>
          );
        })}
      </SidebarContent>

      <div className="p-4 border-t border-card-border mt-auto">
        <SidebarTrigger className="w-full" />
        {!collapsed && (
          <Button variant="outline" size="sm" className="w-full mt-2">
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </Button>
        )}
      </div>
    </Sidebar>
  );
}
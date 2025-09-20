import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle, Clock, Settings, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

interface SystemStatus {
  name: string;
  route: string;
  status: "completed" | "in-development" | "planned";
  features: number;
  description: string;
}

const systemStatuses: SystemStatus[] = [
  {
    name: "Core CRM",
    route: "/crm",
    status: "completed",
    features: 9,
    description: "Complete sales and marketing management with deals, contacts, companies, leads, campaigns, and analytics"
  },
  {
    name: "Sales & Finance",
    route: "/sales",
    status: "completed",
    features: 10,
    description: "Full financial management with invoices, payments, multi-gateway processing, and expense tracking"
  },
  {
    name: "Project Management",
    route: "/projects",
    status: "completed",
    features: 7,
    description: "Project tracking, workspace management, bookings, and team collaboration tools"
  },
  {
    name: "HR Management",
    route: "/hr",
    status: "completed",
    features: 7,
    description: "Workforce management with staff directory, payroll, contracts, and attendance tracking"
  },
  {
    name: "Affiliate Management",
    route: "/affiliates",
    status: "planned",
    features: 7,
    description: "Partner tracking, referrals, commissions, and payout management"
  },
  {
    name: "Customer Support",
    route: "/support",
    status: "planned",
    features: 7,
    description: "Helpdesk, knowledge base, ticketing, and customer communication tools"
  },
  {
    name: "Services Studio",
    route: "/services",
    status: "planned",
    features: 7,
    description: "Creative services management including podcast, web development, and design"
  },
  {
    name: "Reporting & Analytics",
    route: "/reports",
    status: "planned",
    features: 6,
    description: "Advanced reporting, insights, and business intelligence dashboards"
  }
];

export default function TestingStatusCard() {
  const completedSystems = systemStatuses.filter(s => s.status === "completed").length;
  const totalSystems = systemStatuses.length;
  const completionPercentage = Math.round((completedSystems / totalSystems) * 100);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-800";
      case "in-development": return "bg-blue-100 text-blue-800";
      case "planned": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed": return <CheckCircle className="w-4 h-4" />;
      case "in-development": return <Settings className="w-4 h-4 animate-spin" />;
      case "planned": return <Clock className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>System Development Status</span>
          <Badge className="bg-green-100 text-green-800">
            {completedSystems}/{totalSystems} Complete ({completionPercentage}%)
          </Badge>
        </CardTitle>
        <CardDescription>
          Track the development progress of all CRM modules and systems
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {systemStatuses.map((system, index) => (
            <div key={index} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
              <div className="flex items-center space-x-3">
                <div className="flex items-center">
                  {getStatusIcon(system.status)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium">{system.name}</h4>
                    <Badge className={getStatusColor(system.status)} variant="outline">
                      {system.status === "completed" ? "✅ Ready" : 
                       system.status === "in-development" ? "🔧 Building" : "📋 Planned"}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{system.description}</p>
                  <div className="text-xs text-muted-foreground mt-1">
                    {system.features} features • Route: {system.route}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {system.status === "completed" && (
                  <Link to={system.route}>
                    <Button size="sm" variant="outline">
                      <ExternalLink className="w-3 h-3 mr-1" />
                      Test
                    </Button>
                  </Link>
                )}
                {system.status !== "completed" && (
                  <Button size="sm" variant="ghost" disabled>
                    Coming Soon
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <h3 className="font-medium text-blue-900 mb-2">🧪 Ready for Testing!</h3>
          <p className="text-sm text-blue-800 mb-3">
            Four major systems are now fully functional and ready for testing. Each system includes comprehensive features, professional UI, and realistic sample data.
          </p>
          <div className="flex gap-2">
            <Link to="/crm">
              <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                Start with CRM
              </Button>
            </Link>
            <Link to="/sales">
              <Button size="sm" variant="outline">
                Try Finance
              </Button>
            </Link>
            <Link to="/projects">
              <Button size="sm" variant="outline">
                View Projects
              </Button>
            </Link>
            <Link to="/hr">
              <Button size="sm" variant="outline">
                Check HR
              </Button>
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LifeBuoy } from "lucide-react";

export default function Support() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Support Tickets</h1>
        <p className="text-muted-foreground">Manage customer support tickets and track resolution progress</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <LifeBuoy className="w-5 h-5" />
            Ticket Management
          </CardTitle>
          <CardDescription>
            This page is under development. Full ticket management functionality will be implemented here.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Features to be implemented:
          </p>
          <ul className="list-disc list-inside mt-2 space-y-1 text-sm text-muted-foreground">
            <li>Comprehensive ticket tracking system</li>
            <li>Priority and severity management</li>
            <li>Assignment and escalation workflows</li>
            <li>Customer communication history</li>
            <li>SLA monitoring and reporting</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}

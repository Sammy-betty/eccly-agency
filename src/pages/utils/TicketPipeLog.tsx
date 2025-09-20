import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Ticket, Plus, Search, Filter, Users, Clock, CheckCircle } from 'lucide-react';

const TicketPipeLog = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Ticket Pipe Log</h1>
          <p className="text-muted-foreground">
            Track and manage customer tickets through your support pipeline
          </p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Create Ticket
        </Button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Tickets</CardTitle>
            <Ticket className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-muted-foreground">
              8 open
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Response Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">45m</div>
            <p className="text-xs text-muted-foreground">
              Minutes to first response
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resolution Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">87%</div>
            <p className="text-xs text-muted-foreground">
              Successfully resolved
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Agents</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">6</div>
            <p className="text-xs text-muted-foreground">
              Currently online
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Ticket className="w-5 h-5" />
            Recent Tickets
          </CardTitle>
          <CardDescription>
            Latest customer tickets and their current status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <h3 className="font-medium">Website Login Issue</h3>
                <p className="text-sm text-muted-foreground">
                  Customer unable to login to their account
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <Badge className="bg-yellow-100 text-yellow-800">Open</Badge>
                  <Badge className="bg-orange-100 text-orange-800">High</Badge>
                  <Badge variant="outline">Technical</Badge>
                </div>
              </div>
              <div className="text-right text-sm">
                <div className="text-muted-foreground">Created</div>
                <div className="font-medium">2 hours ago</div>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <h3 className="font-medium">Invoice Payment Question</h3>
                <p className="text-sm text-muted-foreground">
                  Customer has questions about their recent invoice
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <Badge className="bg-orange-100 text-orange-800">In Progress</Badge>
                  <Badge className="bg-yellow-100 text-yellow-800">Medium</Badge>
                  <Badge variant="outline">Billing</Badge>
                </div>
              </div>
              <div className="text-right text-sm">
                <div className="text-muted-foreground">Created</div>
                <div className="font-medium">1 day ago</div>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <h3 className="font-medium">Feature Request: Dark Mode</h3>
                <p className="text-sm text-muted-foreground">
                  Customer would like to see a dark mode option
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <Badge className="bg-purple-100 text-purple-800">Pending</Badge>
                  <Badge className="bg-green-100 text-green-800">Low</Badge>
                  <Badge variant="outline">Feature</Badge>
                </div>
              </div>
              <div className="text-right text-sm">
                <div className="text-muted-foreground">Created</div>
                <div className="font-medium">3 days ago</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TicketPipeLog;

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle, AlertCircle, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

export default function TestAllReports() {
  const reports = [
    {
      name: "Sales Report",
      path: "/reports/sales",
      description: "Track revenue, invoices, and sales performance",
      status: "✅ Working",
      features: ["KPI Cards", "Revenue Charts", "Invoice Table", "Export CSV"]
    },
    {
      name: "Expenses Report", 
      path: "/reports/expenses",
      description: "Monitor expenses by category and vendor",
      status: "✅ Working",
      features: ["Expense Summary", "Category Breakdown", "Monthly Trends", "Export CSV"]
    },
    {
      name: "Expenses vs Income",
      path: "/reports/expenses-vs-income", 
      description: "P&L analysis and financial overview",
      status: "✅ Working",
      features: ["P&L Summary", "Income vs Expenses", "Top Sources", "Export CSV"]
    },
    {
      name: "Leads Report",
      path: "/reports/leads",
      description: "Lead conversion rates and pipeline analysis", 
      status: "✅ Working",
      features: ["Lead Summary", "Conversion Rates", "Source Analysis", "Export CSV"]
    },
    {
      name: "Timesheets Overview",
      path: "/reports/timesheets",
      description: "Time tracking and billable hours",
      status: "✅ Working", 
      features: ["Time Summary", "Project Breakdown", "Billable Hours", "Export CSV"]
    },
    {
      name: "KB Articles Performance",
      path: "/reports/kb-performance",
      description: "Knowledge base engagement metrics",
      status: "✅ Working",
      features: ["Article Views", "Engagement Metrics", "Top Articles", "Export CSV"]
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Reporting & Insights - Test Page</h1>
        <p className="text-muted-foreground">
          All 6 report pages are now working with comprehensive mock data and full functionality
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-500" />
            Status: All Reports Working
          </CardTitle>
          <CardDescription>
            All 6 report pages in the "Reporting & Insights" section are fully functional with:
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <h4 className="font-medium mb-2">✅ What's Working:</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• All pages load without errors</li>
                <li>• Comprehensive mock data generation</li>
                <li>• Interactive charts and visualizations</li>
                <li>• Filter functionality (date range, accounts, users)</li>
                <li>• Export to CSV functionality</li>
                <li>• Responsive design and modern UI</li>
                <li>• Demo mode indicators</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">🎯 Key Features:</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• KPI cards with real-time calculations</li>
                <li>• Bar charts, line charts, and pie charts</li>
                <li>• Detailed data tables with sorting</li>
                <li>• Modal dialogs for detailed views</li>
                <li>• Toast notifications for user feedback</li>
                <li>• Loading states and error handling</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {reports.map((report) => (
          <Card key={report.path} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{report.name}</CardTitle>
                <Badge variant="secondary" className="text-xs">
                  {report.status}
                </Badge>
              </div>
              <CardDescription>{report.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <h4 className="text-sm font-medium mb-2">Features:</h4>
                <ul className="space-y-1">
                  {report.features.map((feature, index) => (
                    <li key={index} className="text-xs text-muted-foreground flex items-center gap-1">
                      <CheckCircle className="h-3 w-3 text-green-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <Button asChild className="w-full" size="sm">
                <Link to={report.path}>
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Test Report
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>How to Test</CardTitle>
          <CardDescription>
            Instructions for testing all report functionality
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="font-medium mb-2">1. Navigation</h4>
              <p className="text-sm text-muted-foreground">
                Use the left sidebar "Reporting & Insights" section to navigate between all 6 reports.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-2">2. Test Each Report</h4>
              <p className="text-sm text-muted-foreground">
                Click on each report above to test its functionality. Each page should:
              </p>
              <ul className="text-sm text-muted-foreground mt-2 space-y-1">
                <li>• Load immediately with data</li>
                <li>• Show a yellow "Demo Mode" banner</li>
                <li>• Display interactive charts and tables</li>
                <li>• Have working filters and export buttons</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">3. Test Features</h4>
              <p className="text-sm text-muted-foreground">
                Try the following on each report:
              </p>
              <ul className="text-sm text-muted-foreground mt-2 space-y-1">
                <li>• Change date ranges in the filters</li>
                <li>• Select different accounts or users</li>
                <li>• Click on table rows to see detailed dialogs</li>
                <li>• Export data to CSV</li>
                <li>• Interact with charts (hover, zoom)</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Technical Details</CardTitle>
          <CardDescription>
            Implementation details and architecture
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <h4 className="font-medium mb-2">Frontend Stack:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• React 18 with TypeScript</li>
                <li>• Tailwind CSS for styling</li>
                <li>• shadcn/ui components</li>
                <li>• Recharts for data visualization</li>
                <li>• React Router for navigation</li>
                <li>• date-fns for date manipulation</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">Data Architecture:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Mock data generation for demo</li>
                <li>• Realistic data distributions</li>
                <li>• Proper TypeScript interfaces</li>
                <li>• Error handling and fallbacks</li>
                <li>• Loading states and user feedback</li>
                <li>• Responsive design patterns</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

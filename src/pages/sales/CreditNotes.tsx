import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { 
  CreditCard, Plus, Search, RefreshCw, DollarSign, AlertTriangle,
  CheckCircle, FileText, History, Download, Eye, Edit
} from "lucide-react";

const mockCreditNotes = [
  {
    id: "CN-001",
    creditNoteNumber: "CN-2024-001",
    client: "TechCorp Inc.",
    originalInvoice: "INV-2024-056",
    amount: 2500,
    reason: "Partial refund for cancelled services",
    status: "issued",
    issueDate: "2024-01-20",
    appliedDate: "2024-01-21",
    refundMethod: "bank_transfer",
    taxAmount: 375,
    netAmount: 2125,
    processedBy: "Sarah Johnson",
    notes: "Client requested refund for unused hours"
  },
  {
    id: "CN-002",
    creditNoteNumber: "CN-2024-002",
    client: "StartupCo",
    originalInvoice: "INV-2024-042",
    amount: 1200,
    reason: "Billing error correction",
    status: "pending",
    issueDate: "2024-01-22",
    appliedDate: null,
    refundMethod: "credit_balance",
    taxAmount: 180,
    netAmount: 1020,
    processedBy: "Alex Rodriguez",
    notes: "Duplicate charge on invoice"
  },
  {
    id: "CN-003",
    creditNoteNumber: "CN-2024-003",
    client: "Design Studio",
    originalInvoice: "INV-2024-038",
    amount: 800,
    reason: "Service quality issue",
    status: "processed",
    issueDate: "2024-01-18",
    appliedDate: "2024-01-19",
    refundMethod: "original_payment",
    taxAmount: 120,
    netAmount: 680,
    processedBy: "Emily Chen",
    notes: "Goodwill credit for delayed delivery"
  }
];

const refundMethods = [
  { value: "bank_transfer", label: "Bank Transfer", processingTime: "3-5 business days" },
  { value: "credit_balance", label: "Account Credit", processingTime: "Immediate" },
  { value: "original_payment", label: "Original Payment Method", processingTime: "5-10 business days" },
  { value: "check", label: "Check Payment", processingTime: "7-14 business days" }
];

const auditLog = [
  {
    id: "LOG-001",
    creditNote: "CN-2024-001",
    action: "Created",
    user: "Sarah Johnson",
    timestamp: "2024-01-20T10:30:00",
    details: "Credit note created for partial refund"
  },
  {
    id: "LOG-002",
    creditNote: "CN-2024-001",
    action: "Approved",
    user: "Manager",
    timestamp: "2024-01-20T14:15:00",
    details: "Credit note approved for processing"
  },
  {
    id: "LOG-003",
    creditNote: "CN-2024-001",
    action: "Processed",
    user: "Finance Team",
    timestamp: "2024-01-21T09:00:00",
    details: "Refund processed via bank transfer"
  }
];

export default function CreditNotes() {
  const [view, setView] = useState("credit-notes");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const filteredCreditNotes = mockCreditNotes.filter(note => {
    const matchesSearch = note.creditNoteNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         note.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         note.originalInvoice.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || note.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "draft": return "bg-gray-100 text-gray-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "issued": return "bg-blue-100 text-blue-800";
      case "processed": return "bg-green-100 text-green-800";
      case "cancelled": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getRefundMethodLabel = (method: string) => {
    const refundMethod = refundMethods.find(m => m.value === method);
    return refundMethod?.label || method;
  };

  const creditStats = {
    totalCreditNotes: mockCreditNotes.length,
    pendingCreditNotes: mockCreditNotes.filter(n => n.status === "pending").length,
    processedCreditNotes: mockCreditNotes.filter(n => n.status === "processed").length,
    totalAmount: mockCreditNotes.reduce((sum, n) => sum + n.amount, 0),
    avgAmount: Math.round(mockCreditNotes.reduce((sum, n) => sum + n.amount, 0) / mockCreditNotes.length)
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Credit Notes</h1>
          <p className="text-muted-foreground">Manage refunds and credit adjustments</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              New Credit Note
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create Credit Note</DialogTitle>
              <DialogDescription>Issue a credit note for refund or adjustment</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Client</label>
                  <Input placeholder="Select client" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Original Invoice</label>
                  <Input placeholder="Invoice number" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Credit Amount</label>
                  <Input type="number" placeholder="Amount to credit" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Refund Method</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select method" />
                    </SelectTrigger>
                    <SelectContent>
                      {refundMethods.map(method => (
                        <SelectItem key={method.value} value={method.value}>
                          {method.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Reason for Credit</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select reason" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="billing_error">Billing Error</SelectItem>
                    <SelectItem value="service_issue">Service Quality Issue</SelectItem>
                    <SelectItem value="cancellation">Service Cancellation</SelectItem>
                    <SelectItem value="goodwill">Goodwill Credit</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Notes</label>
                <Textarea placeholder="Additional notes or explanation..." />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>Cancel</Button>
              <Button onClick={() => setIsCreateDialogOpen(false)}>Create Credit Note</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Credit Stats */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Credit Notes</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{creditStats.totalCreditNotes}</div>
            <p className="text-xs text-muted-foreground">All credit notes</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{creditStats.pendingCreditNotes}</div>
            <p className="text-xs text-muted-foreground">Awaiting processing</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Processed</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{creditStats.processedCreditNotes}</div>
            <p className="text-xs text-muted-foreground">Completed refunds</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Amount</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${creditStats.totalAmount.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Total credited</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Amount</CardTitle>
            <RefreshCw className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${creditStats.avgAmount.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Per credit note</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search credit notes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="issued">Issued</SelectItem>
                <SelectItem value="processed">Processed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Main Content Tabs */}
      <Tabs value={view} onValueChange={setView}>
        <TabsList>
          <TabsTrigger value="credit-notes">Credit Notes</TabsTrigger>
          <TabsTrigger value="refund-methods">Refund Methods</TabsTrigger>
          <TabsTrigger value="audit-log">Audit Log</TabsTrigger>
        </TabsList>

        <TabsContent value="credit-notes" className="space-y-4">
          <div className="grid gap-6">
            {filteredCreditNotes.map(note => (
              <Card key={note.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <CreditCard className="w-5 h-5" />
                        {note.creditNoteNumber}
                      </CardTitle>
                      <CardDescription>{note.client} • {note.originalInvoice}</CardDescription>
                    </div>
                    <Badge className={getStatusColor(note.status)}>
                      {note.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Credit Amount:</span>
                      <p className="font-medium text-lg">${note.amount.toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Net Amount:</span>
                      <p className="font-medium">${note.netAmount.toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Tax Amount:</span>
                      <p className="font-medium">${note.taxAmount.toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Issue Date:</span>
                      <p className="font-medium">{note.issueDate}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Reason:</span>
                      <p className="font-medium">{note.reason}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Refund Method:</span>
                      <p className="font-medium">{getRefundMethodLabel(note.refundMethod)}</p>
                    </div>
                  </div>

                  {note.notes && (
                    <div className="p-3 bg-muted rounded-lg">
                      <p className="text-sm">{note.notes}</p>
                    </div>
                  )}

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4 mr-2" />
                      View
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Download PDF
                    </Button>
                    {note.status === "pending" && (
                      <Button size="sm">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Process Refund
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="refund-methods" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            {refundMethods.map(method => (
              <Card key={method.value}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5" />
                    {method.label}
                  </CardTitle>
                  <CardDescription>Processing time: {method.processingTime}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="text-sm text-muted-foreground">
                      {method.value === "bank_transfer" && "Direct bank transfer to client's account"}
                      {method.value === "credit_balance" && "Credit applied to client's account balance"}
                      {method.value === "original_payment" && "Refund to original payment method"}
                      {method.value === "check" && "Physical check mailed to client"}
                    </div>
                    <Button variant="outline" size="sm">
                      Configure Settings
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="audit-log" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Audit Trail</CardTitle>
              <CardDescription>Complete history of credit note activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {auditLog.map(log => (
                  <div key={log.id} className="flex items-start gap-4 p-4 border rounded-lg">
                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                      <History className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-medium">{log.action}</h4>
                        <span className="text-xs text-muted-foreground">
                          {new Date(log.timestamp).toLocaleString()}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">{log.details}</p>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-muted-foreground">Credit Note:</span>
                        <Badge variant="outline">{log.creditNote}</Badge>
                        <span className="text-muted-foreground">User:</span>
                        <span>{log.user}</span>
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
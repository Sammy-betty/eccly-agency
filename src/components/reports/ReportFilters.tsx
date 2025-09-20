import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DatePickerWithRange } from "@/components/ui/date-range-picker";
import { DateRange } from 'react-day-picker';
import { Download, FileText, Calendar, RefreshCw } from "lucide-react";

interface ReportFiltersProps {
  dateRange: DateRange | undefined;
  onDateRangeChange: (range: DateRange | undefined) => void;
  selectedAccount?: string;
  onAccountChange: (account: string) => void;
  selectedOwner?: string;
  onOwnerChange: (owner: string) => void;
  selectedCurrency?: string;
  onCurrencyChange: (currency: string) => void;
  accounts: Array<{ id: string; name: string }>;
  owners: Array<{ id: string; name: string }>;
  currencies?: Array<{ code: string; name: string }>;
  onApply: () => void;
  onReset: () => void;
  onExportCSV: () => void;
  onExportPDF: () => void;
  onSchedule: () => void;
  loading?: boolean;
  canExport?: boolean;
  canSchedule?: boolean;
}

export default function ReportFilters({
  dateRange,
  onDateRangeChange,
  selectedAccount,
  onAccountChange,
  selectedOwner,
  onOwnerChange,
  selectedCurrency,
  onCurrencyChange,
  accounts,
  owners,
  currencies = [
    { code: 'CAD', name: 'Canadian Dollar' },
    { code: 'USD', name: 'US Dollar' },
    { code: 'EUR', name: 'Euro' },
    { code: 'GBP', name: 'British Pound' }
  ],
  onApply,
  onReset,
  onExportCSV,
  onExportPDF,
  onSchedule,
  loading = false,
  canExport = true,
  canSchedule = true
}: ReportFiltersProps) {
  return (
    <Card className="mb-6">
      <CardContent className="pt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Date Range</label>
            <DatePickerWithRange
              date={dateRange}
              setDate={onDateRangeChange}
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium">Account</label>
            <Select value={selectedAccount} onValueChange={onAccountChange}>
              <SelectTrigger>
                <SelectValue placeholder="All Accounts" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Accounts</SelectItem>
                {accounts.map((account) => (
                  <SelectItem key={account.id} value={account.id}>
                    {account.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium">Owner/User</label>
            <Select value={selectedOwner} onValueChange={onOwnerChange}>
              <SelectTrigger>
                <SelectValue placeholder="All Users" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Users</SelectItem>
                {owners.map((owner) => (
                  <SelectItem key={owner.id} value={owner.id}>
                    {owner.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium">Currency</label>
            <Select value={selectedCurrency} onValueChange={onCurrencyChange}>
              <SelectTrigger>
                <SelectValue placeholder="CAD" />
              </SelectTrigger>
              <SelectContent>
                {currencies.map((currency) => (
                  <SelectItem key={currency.code} value={currency.code}>
                    {currency.code} - {currency.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2">
          <Button onClick={onApply} disabled={loading}>
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Apply Filters
          </Button>
          
          <Button variant="outline" onClick={onReset} disabled={loading}>
            Reset
          </Button>
          
          {canExport && (
            <>
              <Button variant="outline" onClick={onExportCSV} disabled={loading}>
                <Download className="h-4 w-4 mr-2" />
                Export CSV
              </Button>
              
              <Button variant="outline" onClick={onExportPDF} disabled={loading}>
                <FileText className="h-4 w-4 mr-2" />
                Export PDF
              </Button>
            </>
          )}
          
          {canSchedule && (
            <Button variant="outline" onClick={onSchedule} disabled={loading}>
              <Calendar className="h-4 w-4 mr-2" />
              Schedule Report
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

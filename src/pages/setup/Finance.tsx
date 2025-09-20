import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { Save, DollarSign, Calculator, Receipt } from 'lucide-react';

const Finance: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    currency: 'CAD',
    tax_name: 'GST',
    tax_rate: 5.00,
    invoice_prefix: 'INV-',
    estimate_prefix: 'EST-',
    terms_default: 'Net 30 days'
  });

  useEffect(() => {
    loadFinanceConfig();
  }, []);

  const loadFinanceConfig = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('finance_config')
        .select('*')
        .single();

      if (error && error.code !== 'PGRST116') throw error; // PGRST116 = no rows returned
      
      if (data) {
        setFormData({
          currency: data.currency || 'CAD',
          tax_name: data.tax_name || 'GST',
          tax_rate: data.tax_rate || 5.00,
          invoice_prefix: data.invoice_prefix || 'INV-',
          estimate_prefix: data.estimate_prefix || 'EST-',
          terms_default: data.terms_default || 'Net 30 days'
        });
      }
    } catch (error) {
      console.error('Error loading finance config:', error);
      toast.error('Failed to load finance configuration');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      
      const { error } = await supabase
        .from('finance_config')
        .upsert([formData], { onConflict: 'id' });

      if (error) throw error;
      
      toast.success('Finance configuration saved successfully');
    } catch (error) {
      console.error('Error saving finance config:', error);
      toast.error('Failed to save finance configuration');
    } finally {
      setSaving(false);
    }
  };

  const calculateTax = (amount: number) => {
    return (amount * formData.tax_rate) / 100;
  };

  const calculateTotal = (amount: number) => {
    return amount + calculateTax(amount);
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Finance Configuration</h1>
          <p className="text-muted-foreground">Configure tax rates, currencies, and invoice settings</p>
        </div>
        <div className="text-center py-8">Loading configuration...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Finance Configuration</h1>
          <p className="text-muted-foreground">Configure tax rates, currencies, and invoice settings</p>
        </div>
        <Button onClick={handleSave} disabled={saving}>
          <Save className="w-4 h-4 mr-2" />
          {saving ? 'Saving...' : 'Save Configuration'}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="w-5 h-5" />
              Currency & Tax Settings
            </CardTitle>
            <CardDescription>
              Configure your default currency and tax settings
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="currency">Default Currency</Label>
                <Input
                  id="currency"
                  value={formData.currency}
                  onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                  placeholder="CAD"
                />
              </div>
              <div>
                <Label htmlFor="tax_name">Tax Name</Label>
                <Input
                  id="tax_name"
                  value={formData.tax_name}
                  onChange={(e) => setFormData({ ...formData, tax_name: e.target.value })}
                  placeholder="GST"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="tax_rate">Tax Rate (%)</Label>
              <Input
                id="tax_rate"
                type="number"
                step="0.01"
                value={formData.tax_rate}
                onChange={(e) => setFormData({ ...formData, tax_rate: parseFloat(e.target.value) || 0 })}
                placeholder="5.00"
              />
            </div>
            <div>
              <Label htmlFor="terms_default">Default Payment Terms</Label>
              <Input
                id="terms_default"
                value={formData.terms_default}
                onChange={(e) => setFormData({ ...formData, terms_default: e.target.value })}
                placeholder="Net 30 days"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Receipt className="w-5 h-5" />
              Invoice & Estimate Settings
            </CardTitle>
            <CardDescription>
              Configure prefixes for invoices and estimates
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="invoice_prefix">Invoice Prefix</Label>
              <Input
                id="invoice_prefix"
                value={formData.invoice_prefix}
                onChange={(e) => setFormData({ ...formData, invoice_prefix: e.target.value })}
                placeholder="INV-"
              />
            </div>
            <div>
              <Label htmlFor="estimate_prefix">Estimate Prefix</Label>
              <Input
                id="estimate_prefix"
                value={formData.estimate_prefix}
                onChange={(e) => setFormData({ ...formData, estimate_prefix: e.target.value })}
                placeholder="EST-"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="w-5 h-5" />
            Tax Calculation Preview
          </CardTitle>
          <CardDescription>
            Preview how tax calculations will work with your current settings
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-lg">
              <div className="text-sm text-muted-foreground">Subtotal</div>
              <div className="text-2xl font-bold">{formData.currency} 1,000.00</div>
            </div>
            <div className="p-4 border rounded-lg">
              <div className="text-sm text-muted-foreground">{formData.tax_name} ({formData.tax_rate}%)</div>
              <div className="text-2xl font-bold">{formData.currency} {calculateTax(1000).toFixed(2)}</div>
            </div>
            <div className="p-4 border rounded-lg bg-primary/5">
              <div className="text-sm text-muted-foreground">Total</div>
              <div className="text-2xl font-bold">{formData.currency} {calculateTotal(1000).toFixed(2)}</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Finance;

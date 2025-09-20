import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

export default function DatabaseTest() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any>({});

  const testDatabaseConnection = async () => {
    setLoading(true);
    const testResults: any = {};

    try {
      // Test 1: Check if we can connect to Supabase
      console.log('Testing Supabase connection...');
      const { data: testData, error: testError } = await supabase
        .from('user_profiles')
        .select('count')
        .limit(1);

      testResults.connection = {
        success: !testError,
        error: testError?.message || null,
        data: testData
      };

      // Test 2: Check user_profiles table
      console.log('Testing user_profiles table...');
      const { data: users, error: usersError } = await supabase
        .from('user_profiles')
        .select('*')
        .limit(5);

      testResults.userProfiles = {
        success: !usersError,
        error: usersError?.message || null,
        count: users?.length || 0,
        data: users
      };

      // Test 3: Check accounts table
      console.log('Testing accounts table...');
      const { data: accounts, error: accountsError } = await supabase
        .from('accounts')
        .select('*')
        .limit(5);

      testResults.accounts = {
        success: !accountsError,
        error: accountsError?.message || null,
        count: accounts?.length || 0,
        data: accounts
      };

      // Test 4: Check invoices table
      console.log('Testing invoices table...');
      const { data: invoices, error: invoicesError } = await supabase
        .from('invoices')
        .select('*')
        .limit(5);

      testResults.invoices = {
        success: !invoicesError,
        error: invoicesError?.message || null,
        count: invoices?.length || 0,
        data: invoices
      };

      // Test 5: Check expenses table
      console.log('Testing expenses table...');
      const { data: expenses, error: expensesError } = await supabase
        .from('expenses')
        .select('*')
        .limit(5);

      testResults.expenses = {
        success: !expensesError,
        error: expensesError?.message || null,
        count: expenses?.length || 0,
        data: expenses
      };

      // Test 6: Check leads table
      console.log('Testing leads table...');
      const { data: leads, error: leadsError } = await supabase
        .from('leads')
        .select('*')
        .limit(5);

      testResults.leads = {
        success: !leadsError,
        error: leadsError?.message || null,
        count: leads?.length || 0,
        data: leads
      };

      // Test 7: Check timesheet_entries table
      console.log('Testing timesheet_entries table...');
      const { data: timesheets, error: timesheetsError } = await supabase
        .from('timesheet_entries')
        .select('*')
        .limit(5);

      testResults.timesheetEntries = {
        success: !timesheetsError,
        error: timesheetsError?.message || null,
        count: timesheets?.length || 0,
        data: timesheets
      };

      // Test 8: Check kb_articles table
      console.log('Testing kb_articles table...');
      const { data: kbArticles, error: kbArticlesError } = await supabase
        .from('kb_articles')
        .select('*')
        .limit(5);

      testResults.kbArticles = {
        success: !kbArticlesError,
        error: kbArticlesError?.message || null,
        count: kbArticles?.length || 0,
        data: kbArticles
      };

      setResults(testResults);
      toast.success('Database test completed!');

    } catch (error) {
      console.error('Database test error:', error);
      toast.error('Database test failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Database Connection Test</h1>
        <p className="text-muted-foreground">
          Test the connection to Supabase and check if tables exist with data
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Database Test</CardTitle>
          <CardDescription>
            Click the button below to test the database connection and check table availability
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={testDatabaseConnection} disabled={loading}>
            {loading ? 'Testing...' : 'Run Database Test'}
          </Button>
        </CardContent>
      </Card>

      {Object.keys(results).length > 0 && (
        <div className="space-y-4">
          {Object.entries(results).map(([tableName, result]: [string, any]) => (
            <Card key={tableName}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="capitalize">{tableName.replace(/([A-Z])/g, ' $1').trim()}</span>
                  {result.success ? (
                    <span className="text-green-600">✅</span>
                  ) : (
                    <span className="text-red-600">❌</span>
                  )}
                </CardTitle>
                <CardDescription>
                  {result.success ? `Found ${result.count} records` : `Error: ${result.error}`}
                </CardDescription>
              </CardHeader>
              {result.data && result.data.length > 0 && (
                <CardContent>
                  <div className="text-sm">
                    <strong>Sample Data:</strong>
                    <pre className="mt-2 p-2 bg-gray-100 rounded text-xs overflow-auto">
                      {JSON.stringify(result.data, null, 2)}
                    </pre>
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Instructions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p><strong>Server URL:</strong> <a href="http://localhost:8080" target="_blank" className="text-blue-600 hover:underline">http://localhost:8080</a></p>
          <p><strong>If tables don't exist:</strong> The database migrations need to be applied</p>
          <p><strong>If tables exist but are empty:</strong> The seed data needs to be loaded</p>
          <p><strong>If connection fails:</strong> Check Supabase credentials in the client configuration</p>
        </CardContent>
      </Card>
    </div>
  );
}

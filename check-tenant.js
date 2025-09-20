// Check existing tenant ID
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  'http://127.0.0.1:54321',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0'
);

async function checkTenant() {
  try {
    const { data: tenants, error } = await supabase
      .from('tenants')
      .select('id, name')
      .limit(1);
    
    if (error) {
      console.error('Error:', error);
      return;
    }
    
    if (tenants && tenants.length > 0) {
      console.log('Found tenant:', tenants[0]);
      console.log('Tenant ID:', tenants[0].id);
    } else {
      console.log('No tenants found');
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

checkTenant();

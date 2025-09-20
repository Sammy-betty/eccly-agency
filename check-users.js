// Check existing user profiles
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  'http://127.0.0.1:54321',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0'
);

async function checkUsers() {
  try {
    const { data: users, error } = await supabase
      .from('user_profiles')
      .select('*')
      .limit(5);
    
    if (error) {
      console.error('Error:', error);
      return;
    }
    
    if (users && users.length > 0) {
      console.log('Found users:');
      users.forEach((user, index) => {
        console.log(`${index + 1}. ${JSON.stringify(user, null, 2)}`);
      });
    } else {
      console.log('No users found');
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

checkUsers();
import { createClient } from '@supabase/supabase-js';

export const supabaseUrl = 'https://bvfrktoamodfyrroqgrg.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ2ZnJrdG9hbW9kZnlycm9xZ3JnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTM1NDk0OTQsImV4cCI6MjA2OTEyNTQ5NH0.DaEAJmFiRVKeBU1H7L9HNoO2vABur4nVGuQeHcBmUS0';
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
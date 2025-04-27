//client.js
import { createClient } from '@supabase/supabase-js';

const URL = 'https://wfltylqzvxmtcurqspuz.supabase.co'; // Make sure this is wrapped in quotes
const API_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndmbHR5bHF6dnhtdGN1cnFzcHV6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDU3MjEwODUsImV4cCI6MjA2MTI5NzA4NX0.bP8crchp5qSMHfS40KufqDh4PoTdAvlu5d-51OizkjI'; // Make sure this is wrapped in quotes

export const supabase = createClient(URL, API_KEY);

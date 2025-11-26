
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://dmuynakdajabxhqiqbbd.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRtdXluYWtkYWphYnhocWlxYmJkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTA3ODU4MzIsImV4cCI6MjA2NjM2MTgzMn0.CeRsw5oWZ1hw3Ai70nLnkzaeBxEyjADIX2K_zFivBl8'
export const supabase = createClient(supabaseUrl, supabaseKey)


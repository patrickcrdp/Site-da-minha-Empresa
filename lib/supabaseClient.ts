import { createClient } from '@supabase/supabase-js';

// Substitua pelas suas credenciais do Supabase
// Se estiver usando Vite/Create React App, prefira usar variáveis de ambiente (ex: import.meta.env.VITE_SUPABASE_URL)
const SUPABASE_URL = process.env.REACT_APP_SUPABASE_URL || 'https://qcbihcjgscjxeqvlbpdz.supabase.co';
const SUPABASE_ANON_KEY = process.env.REACT_APP_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFjYmloY2pnc2NqeGVxdmxicGR6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjkyMTE4NDEsImV4cCI6MjA4NDc4Nzg0MX0.Qo-LZPEFUQyPhkYBZx03dJBD1nq5MhEmUkLLtJRnCp0';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
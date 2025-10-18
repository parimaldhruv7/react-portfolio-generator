import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Portfolio {
  id: string;
  template_id: number;
  name: string;
  title: string;
  tagline?: string;
  profile_image?: string;
  bio?: string;
  email: string;
  phone?: string;
  location?: string;
  socials?: Array<{ platform: string; url: string }>;
  skills?: string[];
  services?: Array<{ title: string; description: string; icon?: string }>;
  projects?: Array<{ title: string; image?: string; description: string }>;
  testimonials?: Array<{ name: string; quote: string; role?: string }>;
  blog_title?: string;
  blog_summary?: string;
  contact_message?: string;
  age?: number;
  experience_years?: number;
  project_count?: number;
  rating?: number;
  created_at?: string;
  updated_at?: string;
}

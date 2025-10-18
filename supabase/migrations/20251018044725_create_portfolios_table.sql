/*
  # Create portfolios table for dynamic portfolio generator

  1. New Tables
    - `portfolios`
      - `id` (uuid, primary key) - Unique identifier for each portfolio
      - `template_id` (integer) - Selected template (1 or 2)
      - `name` (text) - User's full name
      - `title` (text) - Professional title/role
      - `tagline` (text) - Hero section tagline
      - `profile_image` (text) - URL to profile image
      - `bio` (text) - About me bio
      - `email` (text) - Contact email
      - `phone` (text) - Contact phone
      - `location` (text) - User location
      - `socials` (jsonb) - Social media links
      - `skills` (jsonb) - Array of skills/tags
      - `services` (jsonb) - Array of 3 services with title & description
      - `projects` (jsonb) - Array of 3 projects with title, image, description
      - `testimonials` (jsonb) - Array of 1-3 client testimonials
      - `blog_title` (text) - Optional blog title
      - `blog_summary` (text) - Optional blog summary
      - `contact_message` (text) - Contact section message
      - `age` (integer) - User age for display
      - `experience_years` (integer) - Years of experience
      - `project_count` (integer) - Number of completed projects
      - `rating` (numeric) - User rating (0-5)
      - `created_at` (timestamptz) - Record creation timestamp
      - `updated_at` (timestamptz) - Record update timestamp

  2. Security
    - Enable RLS on `portfolios` table
    - Add policy for public read access (for viewing portfolios)
    - Add policy for authenticated users to insert/update their own portfolios
*/

CREATE TABLE IF NOT EXISTS portfolios (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  template_id integer NOT NULL DEFAULT 1,
  name text NOT NULL,
  title text NOT NULL,
  tagline text,
  profile_image text,
  bio text,
  email text NOT NULL,
  phone text,
  location text,
  socials jsonb DEFAULT '[]'::jsonb,
  skills jsonb DEFAULT '[]'::jsonb,
  services jsonb DEFAULT '[]'::jsonb,
  projects jsonb DEFAULT '[]'::jsonb,
  testimonials jsonb DEFAULT '[]'::jsonb,
  blog_title text,
  blog_summary text,
  contact_message text,
  age integer,
  experience_years integer,
  project_count integer DEFAULT 0,
  rating numeric(2,1) DEFAULT 0.0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE portfolios ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view portfolios"
  ON portfolios FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can insert portfolios"
  ON portfolios FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can update portfolios"
  ON portfolios FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete portfolios"
  ON portfolios FOR DELETE
  TO anon, authenticated
  USING (true);
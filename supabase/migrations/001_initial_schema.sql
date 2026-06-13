-- ═══════════════════════════════════════════════════════════════
-- DHAMAKA — Complete Supabase Database Schema
-- Run this in your Supabase SQL Editor
-- ═══════════════════════════════════════════════════════════════

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- ─────────────────────────────────────────────
-- ENUMS
-- ─────────────────────────────────────────────

CREATE TYPE user_role AS ENUM ('talent', 'casting', 'admin');
CREATE TYPE experience_level AS ENUM ('beginner', 'intermediate', 'professional', 'star');
CREATE TYPE audition_status AS ENUM ('open', 'closed', 'upcoming');
CREATE TYPE audition_category AS ENUM (
  'movies', 'web_series', 'tv_commercials', 'reality_shows',
  'music_videos', 'regional_cinema', 'international', 'ott',
  'tv', 'influencer', 'theatre', 'modelling'
);
CREATE TYPE submission_status AS ENUM (
  'applied', 'under_review', 'viewed', 'shortlisted',
  'final_round', 'selected', 'rejected'
);
CREATE TYPE payment_status AS ENUM ('pending', 'success', 'failed', 'refunded');
CREATE TYPE membership_tier AS ENUM ('free', 'silver', 'gold', 'platinum');
CREATE TYPE notification_type AS ENUM ('application', 'shortlist', 'selection', 'payment', 'general');
CREATE TYPE event_type AS ENUM ('workshop', 'meetup', 'networking', 'masterclass');

-- ─────────────────────────────────────────────
-- CASTING COMPANIES
-- ─────────────────────────────────────────────

CREATE TABLE casting_companies (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  logo TEXT,
  website TEXT,
  is_verified BOOLEAN DEFAULT FALSE,
  owner_user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────
-- USERS (extends auth.users)
-- ─────────────────────────────────────────────

CREATE TABLE users (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  mobile TEXT,
  city TEXT,
  bio TEXT,
  profile_photo TEXT,
  instagram_link TEXT,
  youtube_link TEXT,
  skills TEXT[] DEFAULT '{}',
  experience_level experience_level DEFAULT 'beginner',
  role user_role DEFAULT 'talent',
  is_verified BOOLEAN DEFAULT FALSE,
  membership_tier membership_tier DEFAULT 'free',
  talent_score INTEGER DEFAULT 0,
  casting_company_id UUID REFERENCES casting_companies(id) ON DELETE SET NULL,
  -- AI-ready columns
  ai_profile_embedding VECTOR(1536),
  ai_reel_score NUMERIC(4,2),
  ai_headshot_score NUMERIC(4,2),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Auto-create user profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  INSERT INTO users (id, full_name, email)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', 'New User'),
    NEW.email
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- ─────────────────────────────────────────────
-- TALENT PROFILES
-- ─────────────────────────────────────────────

CREATE TABLE talent_profiles (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE UNIQUE NOT NULL,
  height INTEGER, -- in cm
  weight INTEGER, -- in kg
  languages TEXT[] DEFAULT '{}',
  special_skills TEXT[] DEFAULT '{}',
  acting_experience TEXT,
  portfolio_url TEXT,
  hair_color TEXT,
  eye_color TEXT,
  skin_tone TEXT,
  bust_size INTEGER,
  waist_size INTEGER,
  hip_size INTEGER,
  shoe_size INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────
-- AUDITIONS
-- ─────────────────────────────────────────────

CREATE TABLE auditions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  production_house TEXT NOT NULL,
  director_name TEXT,
  category audition_category NOT NULL,
  description TEXT NOT NULL,
  requirements TEXT,
  location TEXT,
  submission_fee NUMERIC(10,2) DEFAULT 0,
  banner_image TEXT,
  deadline TIMESTAMPTZ NOT NULL,
  status audition_status DEFAULT 'open',
  casting_company_id UUID REFERENCES casting_companies(id) ON DELETE SET NULL,
  is_remote BOOLEAN DEFAULT FALSE,
  language TEXT,
  gender_preference TEXT,
  age_min INTEGER,
  age_max INTEGER,
  total_applications INTEGER DEFAULT 0,
  is_featured BOOLEAN DEFAULT FALSE,
  -- AI-ready
  ai_description_embedding VECTOR(1536),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Full-text search index
CREATE INDEX auditions_search_idx ON auditions USING GIN (
  to_tsvector('english', title || ' ' || COALESCE(description, '') || ' ' || production_house)
);
CREATE INDEX auditions_category_idx ON auditions (category);
CREATE INDEX auditions_status_idx ON auditions (status);
CREATE INDEX auditions_deadline_idx ON auditions (deadline);

-- ─────────────────────────────────────────────
-- SUBMISSIONS
-- ─────────────────────────────────────────────

CREATE TABLE submissions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  audition_id UUID REFERENCES auditions(id) ON DELETE CASCADE NOT NULL,
  intro_video_url TEXT,
  acting_reel_url TEXT,
  headshot_url TEXT,
  resume_url TEXT,
  cover_note TEXT,
  status submission_status DEFAULT 'applied',
  review_notes TEXT,
  -- AI-ready
  ai_score NUMERIC(4,2),
  ai_notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, audition_id)
);

-- Auto-increment audition application count
CREATE OR REPLACE FUNCTION increment_application_count()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  UPDATE auditions SET total_applications = total_applications + 1
  WHERE id = NEW.audition_id;
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_submission_created
  AFTER INSERT ON submissions
  FOR EACH ROW EXECUTE FUNCTION increment_application_count();

-- ─────────────────────────────────────────────
-- PAYMENTS
-- ─────────────────────────────────────────────

CREATE TABLE payments (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  audition_id UUID REFERENCES auditions(id) ON DELETE CASCADE NOT NULL,
  amount NUMERIC(10,2) NOT NULL,
  transaction_id TEXT,
  razorpay_order_id TEXT,
  razorpay_payment_id TEXT,
  razorpay_signature TEXT,
  status payment_status DEFAULT 'pending',
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX payments_user_idx ON payments (user_id);
CREATE INDEX payments_status_idx ON payments (status);

-- ─────────────────────────────────────────────
-- NOTIFICATIONS
-- ─────────────────────────────────────────────

CREATE TABLE notifications (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type notification_type DEFAULT 'general',
  read BOOLEAN DEFAULT FALSE,
  action_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX notifications_user_idx ON notifications (user_id, read);

-- ─────────────────────────────────────────────
-- SAVED AUDITIONS
-- ─────────────────────────────────────────────

CREATE TABLE saved_auditions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  audition_id UUID REFERENCES auditions(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, audition_id)
);

-- ─────────────────────────────────────────────
-- EVENTS
-- ─────────────────────────────────────────────

CREATE TABLE events (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  date TIMESTAMPTZ NOT NULL,
  location TEXT,
  type event_type DEFAULT 'meetup',
  image TEXT,
  price NUMERIC(10,2) DEFAULT 0,
  seats_available INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────
-- HELPFUL VIEWS
-- ─────────────────────────────────────────────

-- Leaderboard view
CREATE VIEW talent_leaderboard AS
SELECT
  u.id,
  u.full_name,
  u.profile_photo,
  u.city,
  u.is_verified,
  u.membership_tier,
  COUNT(s.id) AS total_applications,
  COUNT(CASE WHEN s.status = 'shortlisted' THEN 1 END) AS shortlisted_count,
  COUNT(CASE WHEN s.status = 'selected' THEN 1 END) AS selected_count,
  u.talent_score
FROM users u
LEFT JOIN submissions s ON s.user_id = u.id
WHERE u.role = 'talent'
GROUP BY u.id
ORDER BY u.talent_score DESC, selected_count DESC;

-- Analytics view (admin)
CREATE VIEW admin_analytics AS
SELECT
  (SELECT COUNT(*) FROM users WHERE role = 'talent') AS total_talent,
  (SELECT COUNT(*) FROM auditions WHERE status = 'open') AS active_auditions,
  (SELECT COUNT(*) FROM submissions WHERE DATE(created_at) = CURRENT_DATE) AS applications_today,
  (SELECT COALESCE(SUM(amount), 0) FROM payments WHERE status = 'success') AS total_revenue,
  (SELECT COUNT(*) FROM submissions WHERE status = 'shortlisted') AS total_shortlisted;

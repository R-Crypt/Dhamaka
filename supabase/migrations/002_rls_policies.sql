-- ═══════════════════════════════════════════════════════════════
-- DHAMAKA — Row Level Security Policies
-- Run AFTER 001_initial_schema.sql
-- ═══════════════════════════════════════════════════════════════

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE talent_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE casting_companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE auditions ENABLE ROW LEVEL SECURITY;
ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_auditions ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;

-- ─── USERS ────────────────────────────────────────────────────
-- Public can read basic user info
CREATE POLICY "users_public_read" ON users
  FOR SELECT USING (true);

-- Users can only update their own profile
CREATE POLICY "users_self_update" ON users
  FOR UPDATE USING (auth.uid() = id);

-- Users can insert their own profile (handled by trigger)
CREATE POLICY "users_self_insert" ON users
  FOR INSERT WITH CHECK (auth.uid() = id);

-- ─── TALENT PROFILES ──────────────────────────────────────────
CREATE POLICY "talent_profiles_public_read" ON talent_profiles
  FOR SELECT USING (true);

CREATE POLICY "talent_profiles_self_insert" ON talent_profiles
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "talent_profiles_self_update" ON talent_profiles
  FOR UPDATE USING (auth.uid() = user_id);

-- ─── CASTING COMPANIES ────────────────────────────────────────
CREATE POLICY "companies_public_read" ON casting_companies
  FOR SELECT USING (true);

CREATE POLICY "companies_owner_update" ON casting_companies
  FOR UPDATE USING (auth.uid() = owner_user_id);

-- Admin can insert/delete companies
CREATE POLICY "companies_admin_all" ON casting_companies
  FOR ALL USING (
    EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
  );

-- ─── AUDITIONS ────────────────────────────────────────────────
-- Everyone can read open auditions
CREATE POLICY "auditions_public_read" ON auditions
  FOR SELECT USING (status != 'closed' OR (
    EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('admin', 'casting'))
  ));

-- Casting companies can create auditions
CREATE POLICY "auditions_casting_insert" ON auditions
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('casting', 'admin'))
  );

-- Casting companies can update their own auditions
CREATE POLICY "auditions_casting_update" ON auditions
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid()
      AND (u.role = 'admin' OR (u.role = 'casting' AND u.casting_company_id = auditions.casting_company_id))
    )
  );

-- Admin can delete auditions
CREATE POLICY "auditions_admin_delete" ON auditions
  FOR DELETE USING (
    EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
  );

-- ─── SUBMISSIONS ──────────────────────────────────────────────
-- Users can view their own submissions
CREATE POLICY "submissions_self_read" ON submissions
  FOR SELECT USING (
    auth.uid() = user_id OR
    EXISTS (
      SELECT 1 FROM users u
      JOIN auditions a ON a.id = submissions.audition_id
      WHERE u.id = auth.uid()
      AND (u.role = 'admin' OR (u.role = 'casting' AND u.casting_company_id = a.casting_company_id))
    )
  );

CREATE POLICY "submissions_self_insert" ON submissions
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "submissions_self_update" ON submissions
  FOR UPDATE USING (
    auth.uid() = user_id OR
    EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('admin', 'casting'))
  );

-- ─── PAYMENTS ─────────────────────────────────────────────────
CREATE POLICY "payments_self_read" ON payments
  FOR SELECT USING (
    auth.uid() = user_id OR
    EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "payments_self_insert" ON payments
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- ─── NOTIFICATIONS ────────────────────────────────────────────
CREATE POLICY "notifications_self_read" ON notifications
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "notifications_self_update" ON notifications
  FOR UPDATE USING (auth.uid() = user_id);

-- Admin/system can insert notifications
CREATE POLICY "notifications_system_insert" ON notifications
  FOR INSERT WITH CHECK (
    auth.uid() = user_id OR
    EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
  );

-- ─── SAVED AUDITIONS ──────────────────────────────────────────
CREATE POLICY "saved_self_all" ON saved_auditions
  FOR ALL USING (auth.uid() = user_id);

-- ─── EVENTS ───────────────────────────────────────────────────
CREATE POLICY "events_public_read" ON events
  FOR SELECT USING (true);

CREATE POLICY "events_admin_all" ON events
  FOR ALL USING (
    EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
  );

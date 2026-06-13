-- ═══════════════════════════════════════════════════════════════
-- DHAMAKA — Supabase Storage Bucket Policies
-- Run AFTER 002_rls_policies.sql
-- ═══════════════════════════════════════════════════════════════

-- Create storage buckets
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  ('avatars', 'avatars', TRUE, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp']),
  ('audition-posters', 'audition-posters', TRUE, 10485760, ARRAY['image/jpeg', 'image/png', 'image/webp']),
  ('headshots', 'headshots', FALSE, 10485760, ARRAY['image/jpeg', 'image/png', 'image/webp']),
  ('resumes', 'resumes', FALSE, 5242880, ARRAY['application/pdf']),
  ('intro-videos', 'intro-videos', FALSE, 524288000, ARRAY['video/mp4', 'video/quicktime', 'video/webm']),
  ('acting-reels', 'acting-reels', FALSE, 524288000, ARRAY['video/mp4', 'video/quicktime', 'video/webm'])
ON CONFLICT (id) DO NOTHING;

-- ─── AVATARS (public) ────────────────────────────────────────
CREATE POLICY "avatars_public_read" ON storage.objects
  FOR SELECT USING (bucket_id = 'avatars');

CREATE POLICY "avatars_auth_upload" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'avatars' AND auth.uid()::TEXT = (storage.foldername(name))[1]
  );

CREATE POLICY "avatars_self_update" ON storage.objects
  FOR UPDATE USING (
    bucket_id = 'avatars' AND auth.uid()::TEXT = (storage.foldername(name))[1]
  );

CREATE POLICY "avatars_self_delete" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'avatars' AND auth.uid()::TEXT = (storage.foldername(name))[1]
  );

-- ─── AUDITION POSTERS (public, admin/casting upload) ─────────
CREATE POLICY "posters_public_read" ON storage.objects
  FOR SELECT USING (bucket_id = 'audition-posters');

CREATE POLICY "posters_admin_casting_upload" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'audition-posters' AND
    EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('admin', 'casting'))
  );

CREATE POLICY "posters_admin_casting_delete" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'audition-posters' AND
    EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('admin', 'casting'))
  );

-- ─── HEADSHOTS (restricted: user + casting + admin) ───────────
CREATE POLICY "headshots_auth_read" ON storage.objects
  FOR SELECT USING (
    bucket_id = 'headshots' AND (
      auth.uid()::TEXT = (storage.foldername(name))[1] OR
      EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('admin', 'casting'))
    )
  );

CREATE POLICY "headshots_self_upload" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'headshots' AND auth.uid()::TEXT = (storage.foldername(name))[1]
  );

CREATE POLICY "headshots_self_delete" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'headshots' AND auth.uid()::TEXT = (storage.foldername(name))[1]
  );

-- ─── RESUMES (restricted: user + casting + admin) ─────────────
CREATE POLICY "resumes_auth_read" ON storage.objects
  FOR SELECT USING (
    bucket_id = 'resumes' AND (
      auth.uid()::TEXT = (storage.foldername(name))[1] OR
      EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('admin', 'casting'))
    )
  );

CREATE POLICY "resumes_self_upload" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'resumes' AND auth.uid()::TEXT = (storage.foldername(name))[1]
  );

-- ─── INTRO VIDEOS & ACTING REELS ──────────────────────────────
CREATE POLICY "intro_videos_auth_read" ON storage.objects
  FOR SELECT USING (
    bucket_id = 'intro-videos' AND (
      auth.uid()::TEXT = (storage.foldername(name))[1] OR
      EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('admin', 'casting'))
    )
  );

CREATE POLICY "intro_videos_self_upload" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'intro-videos' AND auth.uid()::TEXT = (storage.foldername(name))[1]
  );

CREATE POLICY "reels_auth_read" ON storage.objects
  FOR SELECT USING (
    bucket_id = 'acting-reels' AND (
      auth.uid()::TEXT = (storage.foldername(name))[1] OR
      EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('admin', 'casting'))
    )
  );

CREATE POLICY "reels_self_upload" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'acting-reels' AND auth.uid()::TEXT = (storage.foldername(name))[1]
  );

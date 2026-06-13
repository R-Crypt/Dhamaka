-- ═══════════════════════════════════════════════════════════════
-- DHAMAKA — Seed Data
-- Run AFTER all migrations. Creates demo companies, auditions, users.
-- ═══════════════════════════════════════════════════════════════

-- ─── Casting Companies ──────────────────────────────────────
INSERT INTO casting_companies (id, name, description, logo, website, is_verified) VALUES
  ('c1000000-0000-0000-0000-000000000001', 'Dharma Productions', 'India''s leading film production house, home to blockbuster romantic films', 'https://picsum.photos/seed/dharma/100/100', 'https://dharmaproductions.com', true),
  ('c1000000-0000-0000-0000-000000000002', 'Excel Entertainment', 'Producing bold, risk-taking cinematic stories for modern India', 'https://picsum.photos/seed/excel/100/100', 'https://excelent.in', true),
  ('c1000000-0000-0000-0000-000000000003', 'Red Chillies Entertainment', 'SRK''s production house bringing visual spectacles to the big screen', 'https://picsum.photos/seed/redchillies/100/100', 'https://redchillies.com', true),
  ('c1000000-0000-0000-0000-000000000004', 'Netflix India Originals', 'Premium OTT content crafted for global Indian audiences', 'https://picsum.photos/seed/netflix/100/100', 'https://netflix.com', true),
  ('c1000000-0000-0000-0000-000000000005', 'Amazon Prime Video India', 'Streaming stories that define a generation', 'https://picsum.photos/seed/amazon/100/100', 'https://primevideo.com', true)
ON CONFLICT (id) DO NOTHING;

-- ─── Auditions ──────────────────────────────────────────────
INSERT INTO auditions (id, title, production_house, director_name, category, description, requirements, location, submission_fee, banner_image, deadline, status, casting_company_id, is_remote, language, gender_preference, age_min, age_max, total_applications, is_featured) VALUES
  ('a1000000-0000-0000-0000-000000000001', 'Lead Role — Blockbuster Romantic Drama', 'Dharma Productions', 'Karan Johar', 'movies',
   'Seeking a charismatic lead actor for a pan-India romantic drama releasing Eid 2026. This is a career-defining opportunity.',
   'Age 22-30, fluent in Hindi and English, strong dancing skills, camera-ready look',
   'Mumbai', 0, 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&q=80',
   NOW() + INTERVAL '45 days', 'open', 'c1000000-0000-0000-0000-000000000001', false, 'Hindi', 'Male', 22, 30, 2847, true),

  ('a1000000-0000-0000-0000-000000000002', 'Supporting Actress — Crime Thriller Series', 'Netflix India', 'Zoya Akhtar', 'web_series',
   'Netflix''s most ambitious crime thriller needs a powerful supporting actress. Dark, intense, and critically celebrated.',
   'Age 25-35, any gender, strong dramatic skills, comfort with intense scenes',
   'Mumbai', 500, 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&q=80',
   NOW() + INTERVAL '28 days', 'open', 'c1000000-0000-0000-0000-000000000004', false, 'Hindi', null, 25, 35, 1923, true),

  ('a1000000-0000-0000-0000-000000000003', 'Brand Ambassador — Luxury Fashion Campaign', 'Reliance Brands', 'Prasad Bidapa', 'tv_commercials',
   'Seeking a fresh face for a luxury fashion brand''s national TV and digital campaign.',
   'Height 5''8"+ for female, 5''11"+ for male. Age 18-28. Excellent grooming.',
   'Delhi', 299, 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80',
   NOW() + INTERVAL '29 days', 'open', 'c1000000-0000-0000-0000-000000000002', false, 'Hindi', null, 18, 28, 4512, false),

  ('a1000000-0000-0000-0000-000000000004', 'Reality Show Contestant — Dance Battle S2', 'Colors TV', 'Remo D''Souza', 'reality_shows',
   'India''s biggest dance reality show is back! Season 2 looking for extraordinary dancers.',
   'Age 16-35, any dance style, passionate performer, strong screen presence',
   'Mumbai', 0, 'https://images.unsplash.com/photo-1547153760-18fc86324498?w=800&q=80',
   NOW() + INTERVAL '18 days', 'open', 'c1000000-0000-0000-0000-000000000003', false, 'Hindi', null, 16, 35, 8934, true),

  ('a1000000-0000-0000-0000-000000000005', 'Music Video Lead — Chart-Topping Track', 'T-Series', 'Mudassar Aziz', 'music_videos',
   'T-Series casting for a high-production music video with a major recording artist.',
   'Age 18-30, excellent dance moves, photogenic, vibrant energy',
   'Mumbai', 199, 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
   NOW() + INTERVAL '23 days', 'open', 'c1000000-0000-0000-0000-000000000003', false, 'Hindi', null, 18, 30, 3201, false),

  ('a1000000-0000-0000-0000-000000000006', 'Influencer Campaign — Global Tech Brand', 'DDB Mudra', 'Agnello Dias', 'influencer',
   'A global tech brand looking for authentic, high-energy content creators for a pan-India digital campaign.',
   '10K+ Instagram followers, tech-savvy, age 20-30, strong on-camera personality',
   'Remote', 0, 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80',
   NOW() + INTERVAL '38 days', 'open', 'c1000000-0000-0000-0000-000000000002', true, 'English', null, 20, 30, 6789, false),

  ('a1000000-0000-0000-0000-000000000007', 'International Short Film — Lead Role', 'A24 India', 'Payal Kapadia', 'international',
   'An internationally acclaimed director casting for a short film entering Cannes 2027.',
   'Fluent in English or French, age 25-40, strong dramatic range',
   'Goa', 999, 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=800&q=80',
   NOW() + INTERVAL '60 days', 'open', 'c1000000-0000-0000-0000-000000000004', false, 'English', null, 25, 40, 892, false),

  ('a1000000-0000-0000-0000-000000000008', 'Tamil Blockbuster — Female Lead', 'Sun Pictures', 'Lokesh Kanagaraj', 'regional_cinema',
   'Lokesh Cinematic Universe expands! Seeking a powerful female lead for the next mega-budget Tamil action film.',
   'Tamil-speaking preferred, age 22-32, combat training a plus',
   'Chennai', 0, 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=800&q=80',
   NOW() + INTERVAL '33 days', 'open', 'c1000000-0000-0000-0000-000000000005', false, 'Tamil', 'Female', 22, 32, 5621, true),

  ('a1000000-0000-0000-0000-000000000009', 'Amazon Prime Original — Web Series Ensemble', 'Amazon Prime Video', 'Vikramaditya Motwane', 'ott',
   'Amazon prestige drama series needs an ensemble cast. Multiple roles available.',
   'Open to all genders, age 18-60, strong acting chops, any language',
   'Mumbai', 499, 'https://images.unsplash.com/photo-1464746133101-a2c3f88e0dd9?w=800&q=80',
   NOW() + INTERVAL '48 days', 'open', 'c1000000-0000-0000-0000-000000000005', false, 'Hindi', null, 18, 60, 7234, true),

  ('a1000000-0000-0000-0000-000000000010', 'Theatre Production — Classical Drama', 'National School of Drama', 'Neelam Mansingh', 'theatre',
   'NSD casting for a landmark classical production touring 15 cities.',
   'Theatre training required, any gender, age 20-45, vocal training preferred',
   'Delhi', 0, 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=800&q=80',
   NOW() + INTERVAL '13 days', 'open', 'c1000000-0000-0000-0000-000000000001', false, 'Hindi', null, 20, 45, 423, false)

ON CONFLICT (id) DO NOTHING;

-- ─── Events ─────────────────────────────────────────────────
INSERT INTO events (id, title, description, date, location, type, price, seats_available) VALUES
  ('e1000000-0000-0000-0000-000000000001', 'Mumbai Casting Masterclass', 'Learn from top casting directors how to nail your audition. 3-hour intensive session with live feedback.', NOW() + INTERVAL '15 days', 'Andheri West, Mumbai', 'masterclass', 499, 50),
  ('e1000000-0000-0000-0000-000000000002', 'Talent Networking Night', 'Connect with fellow actors, directors, and production house reps in a curated networking event.', NOW() + INTERVAL '22 days', 'Bandra, Mumbai', 'networking', 0, 200),
  ('e1000000-0000-0000-0000-000000000003', 'On-Camera Acting Workshop', 'Two-day intensive workshop on acting for film and OTT. Includes reel creation opportunity.', NOW() + INTERVAL '30 days', 'Connaught Place, Delhi', 'workshop', 1999, 30)
ON CONFLICT (id) DO NOTHING;

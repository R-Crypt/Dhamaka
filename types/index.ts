// ─────────────────────────────────────────────
// DHAMAKA — Core TypeScript Types
// ─────────────────────────────────────────────

export type UserRole = "talent" | "casting" | "admin";
export type ExperienceLevel = "beginner" | "intermediate" | "professional" | "star";
export type AuditionStatus = "open" | "closed" | "upcoming";
export type AuditionCategory =
  | "movies"
  | "web_series"
  | "tv_commercials"
  | "reality_shows"
  | "music_videos"
  | "regional_cinema"
  | "international"
  | "ott"
  | "tv"
  | "influencer"
  | "theatre"
  | "modelling";

export type SubmissionStatus =
  | "applied"
  | "under_review"
  | "viewed"
  | "shortlisted"
  | "final_round"
  | "selected"
  | "rejected";

export type PaymentStatus = "pending" | "success" | "failed" | "refunded";
export type MembershipTier = "free" | "silver" | "gold" | "platinum";

// ─────────────────────────────────────────────
// DATABASE MODELS
// ─────────────────────────────────────────────

export interface User {
  id: string;
  full_name: string;
  email: string;
  mobile?: string;
  city?: string;
  bio?: string;
  profile_photo?: string;
  instagram_link?: string;
  youtube_link?: string;
  skills?: string[];
  experience_level?: ExperienceLevel;
  role: UserRole;
  is_verified: boolean;
  membership_tier: MembershipTier;
  talent_score?: number;
  created_at: string;
  updated_at?: string;
}

export interface CastingCompany {
  id: string;
  name: string;
  description?: string;
  logo?: string;
  website?: string;
  is_verified: boolean;
  created_at: string;
}

export interface Audition {
  id: string;
  title: string;
  production_house: string;
  director_name?: string;
  category: AuditionCategory;
  description: string;
  requirements?: string;
  location?: string;
  submission_fee: number;
  banner_image?: string;
  deadline: string;
  status: AuditionStatus;
  casting_company_id?: string;
  casting_company?: CastingCompany;
  total_applications?: number;
  is_remote?: boolean;
  language?: string;
  gender_preference?: string;
  age_min?: number;
  age_max?: number;
  created_at: string;
}

export interface TalentProfile {
  id: string;
  user_id: string;
  height?: number;
  weight?: number;
  languages?: string[];
  special_skills?: string[];
  acting_experience?: string;
  portfolio_url?: string;
  user?: User;
  created_at: string;
}

export interface Submission {
  id: string;
  user_id: string;
  audition_id: string;
  intro_video_url?: string;
  acting_reel_url?: string;
  headshot_url?: string;
  resume_url?: string;
  cover_note?: string;
  status: SubmissionStatus;
  review_notes?: string;
  user?: User;
  audition?: Audition;
  created_at: string;
  updated_at?: string;
}

export interface Payment {
  id: string;
  user_id: string;
  audition_id: string;
  amount: number;
  transaction_id?: string;
  razorpay_order_id?: string;
  razorpay_payment_id?: string;
  status: PaymentStatus;
  user?: User;
  audition?: Audition;
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type?: "application" | "shortlist" | "selection" | "payment" | "general";
  read: boolean;
  action_url?: string;
  created_at: string;
}

export interface SavedAudition {
  id: string;
  user_id: string;
  audition_id: string;
  audition?: Audition;
  created_at: string;
}

// ─────────────────────────────────────────────
// UI TYPES
// ─────────────────────────────────────────────

export interface AuditionSection {
  id: string;
  title: string;
  emoji?: string;
  category?: AuditionCategory;
  filter?: Partial<Audition>;
}

export interface FilterState {
  category?: AuditionCategory;
  location?: string;
  language?: string;
  isPaid?: boolean;
  isRemote?: boolean;
  sortBy?: "deadline" | "newest" | "fee_low" | "fee_high";
}

export interface ApplicationStep {
  id: number;
  label: string;
  description: string;
}

export interface KanbanColumn {
  id: SubmissionStatus;
  label: string;
  color: string;
  submissions: Submission[];
}

export interface AnalyticsStat {
  label: string;
  value: number | string;
  change?: number;
  changeLabel?: string;
  icon?: string;
}

export interface LeaderboardEntry {
  rank: number;
  user: User;
  applications: number;
  shortlisted: number;
  selected: number;
  score: number;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  type: "workshop" | "meetup" | "networking" | "masterclass";
  image?: string;
  price?: number;
  seats_available?: number;
}

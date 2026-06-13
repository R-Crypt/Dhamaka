import { AuditionCategory, AuditionSection } from "@/types";

export const AUDITION_SECTIONS: AuditionSection[] = [
  { id: "trending", title: "🔥 Trending Auditions" },
  { id: "movies", title: "🎬 Movies", category: "movies" },
  { id: "web_series", title: "📺 Web Series", category: "web_series" },
  { id: "ott", title: "🎭 OTT Platforms", category: "ott" },
  { id: "tv_commercials", title: "📢 TV Commercials", category: "tv_commercials" },
  { id: "reality_shows", title: "⭐ Reality Shows", category: "reality_shows" },
  { id: "music_videos", title: "🎵 Music Videos", category: "music_videos" },
  { id: "regional_cinema", title: "🌏 Regional Cinema", category: "regional_cinema" },
  { id: "international", title: "✈️ International Projects", category: "international" },
  { id: "influencer", title: "📱 Influencer Campaigns", category: "influencer" },
];

export const CATEGORIES: { id: AuditionCategory; label: string; emoji: string }[] = [
  { id: "movies", label: "Movies", emoji: "🎬" },
  { id: "web_series", label: "Web Series", emoji: "📺" },
  { id: "ott", label: "OTT", emoji: "🎭" },
  { id: "tv_commercials", label: "TV Ads", emoji: "📢" },
  { id: "reality_shows", label: "Reality", emoji: "⭐" },
  { id: "music_videos", label: "Music", emoji: "🎵" },
  { id: "regional_cinema", label: "Regional", emoji: "🌏" },
  { id: "international", label: "International", emoji: "✈️" },
  { id: "influencer", label: "Influencer", emoji: "📱" },
  { id: "theatre", label: "Theatre", emoji: "🎪" },
  { id: "modelling", label: "Modelling", emoji: "💎" },
];

export const SUBMISSION_STEPS = [
  { id: 1, label: "Upload", description: "Add your materials" },
  { id: 2, label: "Preview", description: "Review submission" },
  { id: 3, label: "Payment", description: "Complete payment" },
  { id: 4, label: "Done", description: "Application sent!" },
];

export const MEMBERSHIP_TIERS = [
  {
    id: "silver",
    name: "Silver",
    price: 299,
    color: "from-slate-400 to-slate-600",
    features: [
      "Apply to 10 paid auditions/month",
      "Profile badge",
      "Priority support",
      "Application tracking",
    ],
  },
  {
    id: "gold",
    name: "Gold",
    price: 599,
    color: "from-yellow-400 to-amber-600",
    popular: true,
    features: [
      "Unlimited applications",
      "Verified profile badge",
      "AI talent scoring",
      "Portfolio website",
      "Direct casting house connect",
    ],
  },
  {
    id: "platinum",
    name: "Platinum",
    price: 999,
    color: "from-purple-400 to-purple-700",
    features: [
      "Everything in Gold",
      "AI headshot review",
      "AI reel analysis",
      "Personal manager",
      "VIP event access",
      "Featured on leaderboard",
    ],
  },
];

export const APP_NAME = "DHAMAKA";
export const APP_TAGLINE = "Talent Discovery Redefined";

export const LOCATIONS = [
  "Mumbai", "Delhi", "Bangalore", "Chennai", "Hyderabad",
  "Kolkata", "Pune", "Ahmedabad", "Jaipur", "Remote",
];

export const LANGUAGES = [
  "Hindi", "English", "Tamil", "Telugu", "Malayalam",
  "Kannada", "Bengali", "Marathi", "Gujarati", "Punjabi",
];

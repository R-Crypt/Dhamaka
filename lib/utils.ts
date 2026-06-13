import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, formatDistanceToNow, isPast } from "date-fns";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency = "INR"): string {
  if (amount === 0) return "Free";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDeadline(dateStr: string): string {
  const date = new Date(dateStr);
  if (isPast(date)) return "Closed";
  return format(date, "dd MMM yyyy");
}

export function formatDeadlineRelative(dateStr: string): string {
  const date = new Date(dateStr);
  if (isPast(date)) return "Expired";
  return formatDistanceToNow(date, { addSuffix: true });
}

export function formatDate(dateStr: string): string {
  return format(new Date(dateStr), "dd MMM yyyy");
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .trim();
}

export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trimEnd() + "…";
}

export function getCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    movies: "Movies",
    web_series: "Web Series",
    tv_commercials: "TV Commercials",
    reality_shows: "Reality Shows",
    music_videos: "Music Videos",
    regional_cinema: "Regional Cinema",
    international: "International",
    ott: "OTT",
    tv: "TV",
    influencer: "Influencer",
    theatre: "Theatre",
    modelling: "Modelling",
  };
  return labels[category] || category;
}

export function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    applied: "Applied",
    under_review: "Under Review",
    viewed: "Viewed",
    shortlisted: "Shortlisted",
    final_round: "Final Round",
    selected: "Selected",
    rejected: "Rejected",
  };
  return labels[status] || status;
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    applied: "text-blue-400 bg-blue-400/10 border-blue-400/20",
    under_review: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
    viewed: "text-purple-400 bg-purple-400/10 border-purple-400/20",
    shortlisted: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    final_round: "text-orange-400 bg-orange-400/10 border-orange-400/20",
    selected: "text-green-400 bg-green-400/10 border-green-400/20",
    rejected: "text-red-400 bg-red-400/10 border-red-400/20",
  };
  return colors[status] || "text-gray-400 bg-gray-400/10 border-gray-400/20";
}

export function generateAvatarUrl(name: string): string {
  const seed = encodeURIComponent(name);
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

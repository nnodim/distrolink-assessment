export interface Artisan {
  id: string;
  name: string;
  trade: string;
  location: string;
  rating: number;
  reviewCount: number;
  bio: string;
  hourlyRate: number;
  availability: "available" | "busy" | "unavailable";
  portfolio: Portfolio[];
}

export interface Portfolio {
  id: string;
  imageUrl: string;
  title: string;
}

export interface ServiceRequest {
  artisanId: string;
  name: string;
  email: string;
  phone: string;
  serviceDescription: string;
  preferredDate: string;
}

export interface AnalyticsData {
  requestsByDay: { date: string; count: number }[];
  totalArtisans: number;
  activeRequests: number;
}

export interface Filters {
  search: string;
  trade: string;
  location: string;
  minRating: number;
}

export type ValidationErrors = Partial<Record<keyof ServiceRequest, string>>;

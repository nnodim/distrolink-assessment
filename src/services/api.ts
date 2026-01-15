import type { Artisan, ServiceRequest, AnalyticsData, Filters } from "../types";

const BASE_URL = import.meta.env.VITE_API_URL;

export const api = {
  getArtisans: async (filters?: Partial<Filters>): Promise<Artisan[]> => {
    const params = new URLSearchParams();

    if (filters?.search) {
      params.append("q", filters.search);
    }

    if (filters?.trade) {
      params.append("trade", filters.trade);
    }

    if (filters?.location) {
      params.append("location", filters.location);
    }

    const res = await fetch(`${BASE_URL}/artisans?${params.toString()}`);

    if (!res.ok) {
      throw new Error("Failed to fetch artisans");
    }

    let data: Artisan[] = await res.json();

    if (filters?.minRating !== undefined) {
      data = data.filter((a) => a.rating >= filters.minRating!);
    }

    return data;
  },

  getArtisan: async (id: string): Promise<Artisan | null> => {
    const res = await fetch(`${BASE_URL}/artisans/${id}`);

    if (res.status === 404) return null;
    if (!res.ok) throw new Error("Failed to fetch artisan");

    return res.json();
  },

  submitRequest: async (request: ServiceRequest): Promise<void> => {
    const res = await fetch(`${BASE_URL}/serviceRequests`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...request,
        createdAt: new Date().toISOString(),
        status: "pending",
      }),
    });

    if (!res.ok) {
      throw new Error("Failed to submit request");
    }
  },

  getAnalytics: async (): Promise<AnalyticsData> => {
    const res = await fetch(`${BASE_URL}/analytics`);

    if (!res.ok) {
      throw new Error("Failed to fetch analytics");
    }

    return res.json();
  },
};

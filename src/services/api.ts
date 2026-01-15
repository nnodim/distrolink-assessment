import type { Artisan, ServiceRequest, AnalyticsData, Filters } from "../types";
import { MOCK_ARTISANS, MOCK_ANALYTICS } from "./mockData";

const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const api = {
  getArtisans: async (filters?: Partial<Filters>): Promise<Artisan[]> => {
    await delay(600);

    let filtered = [...MOCK_ARTISANS];

    if (filters?.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter(
        (a) =>
          a.name.toLowerCase().includes(search) ||
          a.trade.toLowerCase().includes(search)
      );
    }

    if (filters?.trade) {
      filtered = filtered.filter((a) => a.trade === filters.trade);
    }

    if (filters?.location) {
      filtered = filtered.filter((a) => a.location === filters.location);
    }

    if (filters?.minRating) {
      filtered = filtered.filter((a) =>
        filters.minRating !== undefined ? a.rating >= filters.minRating : true
      );
    }

    return filtered;
  },

  getArtisan: async (id: string): Promise<Artisan | null> => {
    await delay(400);
    return MOCK_ARTISANS.find((a) => a.id === id) || null;
  },

  submitRequest: async (request: ServiceRequest): Promise<void> => {
    await delay(800);
    console.log(request);

    if (Math.random() < 0.1) {
      throw new Error("Failed to submit request. Please try again.");
    }
  },

  getAnalytics: async (): Promise<AnalyticsData> => {
    await delay(500);
    return MOCK_ANALYTICS;
  },
};

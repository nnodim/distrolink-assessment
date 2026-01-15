import { useState, useEffect, useCallback } from "react";
import type { Artisan, Filters } from "../types";
import { api } from "../services/api";

interface UseArtisansReturn {
  artisans: Artisan[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

/**
 * Custom hook for fetching and managing artisan data
 * Encapsulates loading, error, and refetch logic
 */
export const useArtisans = (filters: Partial<Filters>): UseArtisansReturn => {
  const [artisans, setArtisans] = useState<Artisan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchArtisans = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await api.getArtisans(filters);
      setArtisans(data);
    } catch (err) {
      setError("Failed to load artisans. Please try again.");
      console.error("Error fetching artisans:", err);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchArtisans();
  }, [fetchArtisans]);

  return {
    artisans,
    loading,
    error,
    refetch: fetchArtisans,
  };
};

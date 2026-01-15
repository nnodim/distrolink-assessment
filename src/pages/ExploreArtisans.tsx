import React, { useMemo } from "react";
import { ArtisanFilters } from "../components/ArtisanFilters";
import { ArtisanList } from "../components/ArtisanList";
import { EmptyState } from "../components/EmptyState";
import { ErrorMessage } from "../components/ErrorMessage";
import { LoadingSpinner } from "../components/Spinner";
import { useArtisans } from "../hooks/useArtisans";
import { useDebounce } from "../hooks/useDebounce";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { Filters } from "../types";

export const ExploreArtisans: React.FC = () => {
  const [filters, setFilters] = useLocalStorage<Filters>("artisan-filters", {
    search: "",
    trade: "",
    location: "",
    minRating: 0,
  });

  const debouncedSearch = useDebounce(filters.search, 300);

  const activeFilters = useMemo(
    () => ({ ...filters, search: debouncedSearch }),
    [filters, debouncedSearch]
  );

  const { artisans, loading, error, refetch } = useArtisans(activeFilters);

 const trades = useMemo(
   () => Array.from(new Set(artisans.map((a) => a.trade))),
   [artisans]
 );

 const locations = useMemo(
   () => Array.from(new Set(artisans.map((a) => a.location))),
   [artisans]
 );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        Explore Artisans
      </h1>

      <div className="mb-6">
        <ArtisanFilters
          filters={filters}
          onChange={setFilters}
          trades={trades}
          locations={locations}
        />
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : error ? (
        <ErrorMessage message={error} onRetry={refetch} />
      ) : artisans.length === 0 ? (
        <EmptyState message="No artisans found matching your criteria. Try adjusting your filters." />
      ) : (
        <ArtisanList artisans={artisans} />
      )}
    </div>
  );
};

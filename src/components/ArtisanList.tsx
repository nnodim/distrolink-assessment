import React from "react";
import type { Artisan } from "../types";
import { ArtisanCard } from "./ArtisanCard";

interface ArtisanListProps {
  artisans: Artisan[];
}

export const ArtisanList: React.FC<ArtisanListProps> = ({
  artisans,
}) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {artisans.map((artisan) => (
      <ArtisanCard
        key={artisan.id}
        artisan={artisan}
      />
    ))}
  </div>
);

import React from "react";
import { MapPin } from "lucide-react";
import type { Artisan } from "../types";
import { Rating } from "./Rating";
import { Badge } from "./Badge";
import { Link } from "react-router";

interface ArtisanCardProps {
  artisan: Artisan;
}

export const ArtisanCard: React.FC<ArtisanCardProps> = ({ artisan }) => (
  <Link to={`/profile/${artisan.id}`}>
    <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              {artisan.name}
            </h3>
            <p className="text-sm text-gray-600">{artisan.trade}</p>
          </div>
          <Badge status={artisan.availability} />
        </div>

        <div className="flex items-center gap-2 mb-3 text-sm text-gray-600">
          <MapPin className="w-4 h-4" />
          {artisan.location}
        </div>

        <div className="flex items-center justify-between">
          <Rating value={artisan.rating} count={artisan.reviewCount} />
          <span className="text-lg font-semibold text-gray-900">
            ₦{artisan.hourlyRate.toLocaleString()}/hr
          </span>
        </div>
      </div>
    </div>
  </Link>
);

import React from "react";
import { Star } from "lucide-react";

interface RatingProps {
  value: number;
  count?: number;
}

export const Rating: React.FC<RatingProps> = ({ value, count }) => (
  <div className="flex items-center gap-1">
    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
    <span className="font-medium">{value.toFixed(1)}</span>
    {count !== undefined && (
      <span className="text-gray-500 text-sm">({count})</span>
    )}
  </div>
);

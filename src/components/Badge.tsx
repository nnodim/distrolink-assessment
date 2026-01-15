import React from "react";
import type { Artisan } from "../types";

interface BadgeProps {
  status: Artisan["availability"];
}

const STATUS_CONFIG = {
  available: {
    bg: "bg-green-100",
    text: "text-green-800",
    label: "Available",
  },
  busy: {
    bg: "bg-yellow-100",
    text: "text-yellow-800",
    label: "Busy",
  },
  unavailable: {
    bg: "bg-gray-100",
    text: "text-gray-800",
    label: "Unavailable",
  },
} as const;

export const Badge: React.FC<BadgeProps> = ({ status }) => {
  const { bg, text, label } = STATUS_CONFIG[status];

  return (
    <span
      className={`px-2 py-1 rounded-full text-xs font-medium ${bg} ${text}`}
    >
      {label}
    </span>
  );
};

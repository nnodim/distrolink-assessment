import React from "react";
import { Search } from "lucide-react";

interface EmptyStateProps {
  message: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ message }) => (
  <div className="flex flex-col items-center justify-center py-12 px-4">
    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
      <Search className="w-8 h-8 text-gray-400" />
    </div>
    <p className="text-gray-600 text-center">{message}</p>
  </div>
);

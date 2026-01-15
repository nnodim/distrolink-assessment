import { Loader2 } from "lucide-react";
import React from "react";

export const LoadingSpinner: React.FC = () => (
  <div className="flex justify-center items-center py-12">
    <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
  </div>
);

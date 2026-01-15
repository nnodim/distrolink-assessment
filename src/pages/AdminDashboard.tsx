import React, { useState, useEffect } from "react";
import { Users, TrendingUp } from "lucide-react";
import type { AnalyticsData } from "../types";
import { api } from "../services/api";
import { StatsCard } from "../components/StatsCard";
import { RequestsChart } from "../components/RequestsChart";
import { LoadingSpinner } from "../components/Spinner";
import { ErrorMessage } from "../components/ErrorMessage";

export const AdminDashboard: React.FC = () => {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAnalytics = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await api.getAnalytics();
      setAnalytics(data);
    } catch (err) {
      setError("Failed to load analytics data.");
      console.error("Error fetching analytics:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error || !analytics)
    return (
      <ErrorMessage
        message={error || "Failed to load analytics"}
        onRetry={fetchAnalytics}
      />
    );

  const avgRequestsPerDay = (
    analytics.requestsByDay.reduce((sum, d) => sum + d.count, 0) /
    analytics.requestsByDay.length
  ).toFixed(1);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatsCard
          title="Total Artisans"
          value={analytics.totalArtisans}
          icon={Users}
          bgColor="bg-blue-100"
          iconColor="text-blue-600"
        />
        <StatsCard
          title="Active Requests"
          value={analytics.activeRequests}
          icon={TrendingUp}
          bgColor="bg-green-100"
          iconColor="text-green-600"
        />
        <StatsCard
          title="Avg Requests/Day"
          value={parseFloat(avgRequestsPerDay)}
          icon={TrendingUp}
          bgColor="bg-purple-100"
          iconColor="text-purple-600"
        />
      </div>

      <RequestsChart data={analytics.requestsByDay} />
    </div>
  );
};

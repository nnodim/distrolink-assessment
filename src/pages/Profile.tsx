import React, { useState, useEffect } from "react";
import { MapPin } from "lucide-react";
import type { Artisan } from "../types";
import { api } from "../services/api";
import { Rating } from "../components/Rating";
import { Badge } from "../components/Badge";
import { LoadingSpinner } from "../components/Spinner";
import { ErrorMessage } from "../components/ErrorMessage";
import { ServiceRequestForm } from "../components/ServiceRequestForm";
import { useNavigate, useParams } from "react-router";

export const ArtisanProfile: React.FC = () => {
  const { artisanId } = useParams<{ artisanId: string }>();
  const [artisan, setArtisan] = useState<Artisan | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchArtisan = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await api.getArtisan(artisanId!);
        if (data) {
          setArtisan(data);
        } else {
          setError("Artisan not found.");
        }
      } catch (err) {
        setError("Failed to load artisan profile.");
        console.error("Error fetching artisan:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchArtisan();
  }, [artisanId]);

  if (loading) return <LoadingSpinner />;
  if (error || !artisan)
    return (
      <ErrorMessage
        message={error || "Artisan not found"}
        onRetry={() => {
          setError(null);
          navigate("/");
        }}
      />
    );

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <button
        onClick={() => navigate("/")}
        className="mb-6 text-blue-600 hover:text-blue-700 font-medium"
      >
        ← Back to Explore
      </button>

      <div className="bg-white rounded-lg shadow-sm p-8 mb-6">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {artisan.name}
            </h1>
            <p className="text-xl text-gray-600 mb-4">{artisan.trade}</p>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin className="w-5 h-5" />
                {artisan.location}
              </div>
              <Rating value={artisan.rating} count={artisan.reviewCount} />
            </div>
          </div>
          <div className="text-right">
            <Badge status={artisan.availability} />
            <p className="text-2xl font-bold text-gray-900 mt-4">
              ₦{artisan.hourlyRate.toLocaleString()}/hr
            </p>
          </div>
        </div>

        <p className="text-gray-700 mb-6">{artisan.bio}</p>

        {artisan.portfolio.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Portfolio
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {artisan.portfolio.map((item) => (
                <div
                  key={item.id}
                  className="bg-gray-100 rounded-lg p-6 text-center"
                >
                  <div className="w-full bg-gray-200 rounded-lg mb-3 flex items-center justify-center">
                    <img
                      src={"/image.avif"}
                      alt={item.title}
                      className="max-w-full max-h-full"
                    />
                  </div>
                  <p className="font-medium text-gray-900">{item.title}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {!showForm && artisan.availability !== "unavailable" && (
          <button
            onClick={() => setShowForm(true)}
            className="mt-6 w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Request Service
          </button>
        )}
      </div>

      {showForm && (
        <ServiceRequestForm
          artisanId={artisan.id}
          artisanName={artisan.name}
          onCancel={() => setShowForm(false)}
        />
      )}
    </div>
  );
};

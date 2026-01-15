import React, { useState } from "react";
import { Loader2, CheckCircle, XCircle } from "lucide-react";
import type { ServiceRequest, ValidationErrors } from "../types";
import { validateServiceRequest } from "../utils/validation";
import { api } from "../services/api";

interface ServiceRequestFormProps {
  artisanId: string;
  artisanName: string;
  onCancel: () => void;
}

export const ServiceRequestForm: React.FC<ServiceRequestFormProps> = ({
  artisanId,
  artisanName,
  onCancel,
}) => {
  const [formData, setFormData] = useState<ServiceRequest>({
    artisanId,
    name: "",
    email: "",
    phone: "",
    serviceDescription: "",
    preferredDate: "",
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"success" | "error" | null>(
    null
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validation = validateServiceRequest(formData);
    setErrors(validation.errors);

    if (!validation.isValid) return;

    setSubmitting(true);
    setSubmitStatus(null);

    try {
      await api.submitRequest(formData);
      setSubmitStatus("success");

      // Reset form
      setFormData({
        artisanId,
        name: "",
        email: "",
        phone: "",
        serviceDescription: "",
        preferredDate: "",
      });
      setErrors({});
    } catch (error) {
      setSubmitStatus("error");
      console.error("Error submitting request:", error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (field: keyof ServiceRequest, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Request Service</h2>

      {submitStatus === "success" && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
          <CheckCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-green-900">
              Request submitted successfully!
            </p>
            <p className="text-sm text-green-700 mt-1">
              {artisanName} will contact you soon.
            </p>
          </div>
        </div>
      )}

      {submitStatus === "error" && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
          <XCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-red-900">Failed to submit request</p>
            <p className="text-sm text-red-700 mt-1">Please try again later.</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Your Name *
          </label>
          <input
            id="name"
            type="text"
            value={formData.name}
            onChange={(e) => handleChange("name", e.target.value)}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.name ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600">{errors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Email *
          </label>
          <input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.email ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Phone *
          </label>
          <input
            id="phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.phone ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="serviceDescription"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Service Description *
          </label>
          <textarea
            id="serviceDescription"
            rows={4}
            value={formData.serviceDescription}
            onChange={(e) => handleChange("serviceDescription", e.target.value)}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.serviceDescription ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="Describe the service you need..."
          />
          {errors.serviceDescription && (
            <p className="mt-1 text-sm text-red-600">
              {errors.serviceDescription}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="preferredDate"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Preferred Date *
          </label>
          <input
            id="preferredDate"
            type="date"
            value={formData.preferredDate}
            onChange={(e) => handleChange("preferredDate", e.target.value)}
            min={new Date().toISOString().split("T")[0]}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.preferredDate ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.preferredDate && (
            <p className="mt-1 text-sm text-red-600">{errors.preferredDate}</p>
          )}
        </div>

        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            disabled={submitting}
            className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {submitting && <Loader2 className="w-5 h-5 animate-spin" />}
            {submitting ? "Submitting..." : "Submit Request"}
          </button>
          <button
            type="button"
            onClick={onCancel}
            disabled={submitting}
            className="px-6 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

import type { ServiceRequest, ValidationErrors } from "../types";

export const validateEmail = (email: string): boolean => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const validateServiceRequest = (
  request: ServiceRequest
): { isValid: boolean; errors: ValidationErrors } => {
  const errors: ValidationErrors = {};

  if (!request.name.trim()) {
    errors.name = "Name is required";
  }

  if (!request.email.trim()) {
    errors.email = "Email is required";
  } else if (!validateEmail(request.email)) {
    errors.email = "Invalid email format";
  }

  if (!request.phone.trim()) {
    errors.phone = "Phone is required";
  }

  if (!request.serviceDescription.trim()) {
    errors.serviceDescription = "Service description is required";
  }

  if (!request.preferredDate) {
    errors.preferredDate = "Preferred date is required";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

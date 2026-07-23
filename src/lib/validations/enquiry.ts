// Zod-compatible Validation Schemas for Suprath Gowda Real Estate Platform

export interface EnquiryInput {
  name: string;
  email: string;
  phone: string;
  project: string;
  plotSize?: string;
  message?: string;
  visitDate?: string;
}

export interface PlotHoldInput {
  plotId: string;
  plotNumber: string;
  buyerName: string;
  buyerPhone: string;
  buyerEmail: string;
}

export function validateEnquiry(data: Record<string, any>): { success: true; data: EnquiryInput } | { success: false; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  if (!data.name || typeof data.name !== "string" || data.name.trim().length < 2) {
    errors.name = "Full name must be at least 2 characters.";
  }

  if (!data.email || typeof data.email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Please provide a valid email address.";
  }

  if (!data.phone || typeof data.phone !== "string" || !/^[+\d\s-]{8,15}$/.test(data.phone.trim())) {
    errors.phone = "Please enter a valid phone number (minimum 8 digits).";
  }

  if (!data.project || typeof data.project !== "string") {
    errors.project = "Please select a project of interest.";
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  return {
    success: true,
    data: {
      name: String(data.name).trim(),
      email: String(data.email).trim().toLowerCase(),
      phone: String(data.phone).trim(),
      project: String(data.project).trim(),
      plotSize: data.plotSize ? String(data.plotSize).trim() : undefined,
      message: data.message ? String(data.message).trim() : undefined,
      visitDate: data.visitDate ? String(data.visitDate).trim() : undefined,
    },
  };
}

export function validatePlotHold(data: Record<string, any>): { success: true; data: PlotHoldInput } | { success: false; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  if (!data.plotId || typeof data.plotId !== "string") {
    errors.plotId = "Invalid plot identifier.";
  }

  if (!data.buyerName || typeof data.buyerName !== "string" || data.buyerName.trim().length < 2) {
    errors.buyerName = "Full name is required to hold plot reservation.";
  }

  if (!data.buyerPhone || typeof data.buyerPhone !== "string" || !/^[+\d\s-]{8,15}$/.test(data.buyerPhone.trim())) {
    errors.buyerPhone = "Valid phone number required for plot hold confirmation.";
  }

  if (!data.buyerEmail || typeof data.buyerEmail !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.buyerEmail)) {
    errors.buyerEmail = "Valid email address required.";
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  return {
    success: true,
    data: {
      plotId: String(data.plotId).trim(),
      plotNumber: String(data.plotNumber || data.plotId).trim(),
      buyerName: String(data.buyerName).trim(),
      buyerPhone: String(data.buyerPhone).trim(),
      buyerEmail: String(data.buyerEmail).trim().toLowerCase(),
    },
  };
}

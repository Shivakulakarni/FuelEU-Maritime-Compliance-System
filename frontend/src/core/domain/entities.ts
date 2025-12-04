// Frontend Domain Models

export interface Route {
  id: string;
  routeId: string;
  vesselType: string;
  fuelType: string;
  year: number;
  ghgIntensity: number;
  fuelConsumption: number;
  distance: number;
  totalEmissions: number;
  isBaseline: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ComplianceData {
  shipId: string;
  year: number;
  cb: number;
  status: "SURPLUS" | "DEFICIT";
  target: number;
  baseline: number;
  actual: number;
}

export interface BankingRecord {
  id: string;
  shipId: string;
  year: number;
  amountGco2eq: number;
  bankedYear: number;
}

export interface PoolMember {
  id: string;
  shipId: string;
  cbBefore: number;
  cbAfter: number;
}

export interface Pool {
  id: string;
  year: number;
  totalCb: number;
  members: PoolMember[];
}

export interface RouteComparison {
  baseline: {
    routeId: string;
    ghgIntensity: number;
    vesselType: string;
    fuelType: string;
  };
  comparison: {
    id: string;
    routeId: string;
    vesselType: string;
    fuelType: string;
    ghgIntensity: number;
  };
  analysis: {
    target: number;
    percentDiff: number;
    compliant: boolean;
    complianceGap: number;
  };
}

export const TARGET_INTENSITY_2025 = 89.3368;
export const TARGET_INTENSITY_2024 = 91.16;

// External API Integration Types
export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl?: string;
  status: string;
  year: number;
  technologies?: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon?: string;
  features?: string[];
  category: string;
}

export interface Innovation {
  id: string;
  title: string;
  description: string;
  impact: string;
  imageUrl?: string;
  technologies?: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  role: string;
  content: string;
  rating?: number;
  imageUrl?: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  address: string;
  socialMedia?: {
    linkedin?: string;
    twitter?: string;
    facebook?: string;
  };
}

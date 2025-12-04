import axios, { AxiosInstance } from "axios";
import {
  Route,
  ComplianceData,
  BankingRecord,
  Pool,
  RouteComparison,
  PoolMember,
} from "../../core/domain/entities";

// ❗ FIX: Vite uses import.meta.env — NOT process.env
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3001";

const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Error handler
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const apiService = {
  // Routes
  async getRoutes(filters?: {
    vesselType?: string;
    fuelType?: string;
    year?: number;
  }): Promise<Route[]> {
    const { data } = await apiClient.get<{ success: boolean; data: Route[] }>("/routes", {
      params: filters,
    });
    return data.data;
  },

  async setBaseline(id: string): Promise<Route> {
    const { data } = await apiClient.post<{ success: boolean; data: { route: Route } }>(`/routes/${id}/baseline`);
    return data.data.route;
  },

  async getComparison(year: number = 2024): Promise<RouteComparison[]> {
    const { data } = await apiClient.get<{ success: boolean; data: { comparisons: RouteComparison[] } }>("/routes/comparison", {
      params: { year },
    });
    return data.data.comparisons;
  },

  // Compliance
  async getComplianceBalance(
    shipId: string,
    year: number = 2024
  ): Promise<ComplianceData> {
    const { data } = await apiClient.get<{ success: boolean; data: ComplianceData }>("/compliance/cb", {
      params: { shipId, year },
    });
    return data.data;
  },

  async getAdjustedCB(
    shipId: string,
    year: number = 2024
  ): Promise<{
    shipId: string;
    adjustedCB: number;
    summary: string;
  }> {
    const { data } = await apiClient.get<{
      success: boolean;
      data: {
        shipId: string;
        adjustedCB: number;
        summary: string;
      };
    }>("/compliance/adjusted-cb", {
      params: { shipId, year },
    });
    return data.data;
  },

  // Banking
  async getBankingRecords(
    shipId: string,
    year?: number
  ): Promise<BankingRecord[]> {
    const { data } = await apiClient.get<{ success: boolean; data: { records: BankingRecord[] } }>("/banking/records", {
      params: { shipId, year },
    });
    return data.data.records;
  },

  async bankSurplus(
    shipId: string,
    year: number,
    amount: number
  ): Promise<{ success: boolean; newBalance: number }> {
    const { data } = await apiClient.post<{
      success: boolean;
      data: { cbAfter: number };
    }>("/banking/bank", {
      shipId,
      year,
      amount,
    });
    return { success: data.success, newBalance: data.data.cbAfter };
  },

  async applySurplus(
    shipId: string,
    year: number,
    amount: number
  ): Promise<{ success: boolean; newBalance: number }> {
    const { data } = await apiClient.post<{
      success: boolean;
      data: { cbAfter: number };
    }>("/banking/apply", {
      shipId,
      year,
      amount,
    });
    return { success: data.success, newBalance: data.data.cbAfter };
  },

  // Pooling
  async getPools(year: number = 2024): Promise<Pool[]> {
    const { data } = await apiClient.get<{ success: boolean; data: { pools: Pool[] } }>("/pools", {
      params: { year },
    });
    return data.data.pools;
  },

  async createPool(year: number, shipIds: string[]): Promise<Pool> {
    const { data } = await apiClient.post<{ success: boolean; data: { pool: Pool } }>("/pools", {
      year,
      shipIds,
    });
    return data.data.pool;
  },

  // External Data Integration - Ready for API connection
  async getProjects(): Promise<any[]> {
    // TODO: Replace with actual API endpoint when available
    // Example: const { data } = await axios.get('https://api.varunamarine.eu/projects');
    return [];
  },

  async getServices(): Promise<any[]> {
    // TODO: Replace with actual API endpoint when available
    // Example: const { data } = await axios.get('https://api.varunamarine.eu/services');
    return [];
  },

  async getInnovations(): Promise<any[]> {
    // TODO: Replace with actual API endpoint when available
    // Example: const { data } = await axios.get('https://api.varunamarine.eu/innovations');
    return [];
  },

  async getTestimonials(): Promise<any[]> {
    // TODO: Replace with actual API endpoint when available
    // Example: const { data } = await axios.get('https://api.varunamarine.eu/testimonials');
    return [];
  },

  async getContactInfo(): Promise<any> {
    // TODO: Replace with actual API endpoint when available
    // Example: const { data } = await axios.get('https://api.varunamarine.eu/contact');
    return {};
  },
};

export default apiService;

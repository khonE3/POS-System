import type { Product, Staff, Transaction, SalesDataPoint, StatCard } from "../types";

/**
 * Typed API client for the POS system.
 * Currently returns in-memory mock data — swap the method bodies
 * with real fetch() calls when a backend is available.
 */
export class ApiClient {
  constructor(private baseUrl: string = "/api") {}

  // ── Products ──────────────────────────
  async getProducts(): Promise<Product[]> {
    // TODO: return (await fetch(`${this.baseUrl}/products`)).json();
    throw new Error("Not implemented — use mock data for now");
  }

  async createProduct(data: Omit<Product, "id">): Promise<Product> {
    throw new Error("Not implemented — use mock data for now");
  }

  async updateProduct(id: number, data: Partial<Product>): Promise<Product> {
    throw new Error("Not implemented — use mock data for now");
  }

  async deleteProduct(id: number): Promise<void> {
    throw new Error("Not implemented — use mock data for now");
  }

  // ── Staff ─────────────────────────────
  async getStaff(): Promise<Staff[]> {
    throw new Error("Not implemented — use mock data for now");
  }

  async createStaff(data: Omit<Staff, "id">): Promise<Staff> {
    throw new Error("Not implemented — use mock data for now");
  }

  async updateStaff(id: number, data: Partial<Staff>): Promise<Staff> {
    throw new Error("Not implemented — use mock data for now");
  }

  async deleteStaff(id: number): Promise<void> {
    throw new Error("Not implemented — use mock data for now");
  }

  // ── Dashboard ─────────────────────────
  async getSalesData(): Promise<SalesDataPoint[]> {
    throw new Error("Not implemented — use mock data for now");
  }

  async getStats(): Promise<StatCard[]> {
    throw new Error("Not implemented — use mock data for now");
  }

  async getTransactions(): Promise<Transaction[]> {
    throw new Error("Not implemented — use mock data for now");
  }
}

/** Singleton instance with default config */
export const apiClient = new ApiClient();

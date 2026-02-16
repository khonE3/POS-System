// ──────────────────────────────────────
// Product
// ──────────────────────────────────────
export type ProductCategory = "Coffee" | "Tea" | "Bakery" | "Food" | "Other";

export interface Product {
  id: number;
  name: string;
  sku: string;
  price: number;
  stock: number;
  category: ProductCategory;
}

export interface CartItem extends Product {
  quantity: number;
}

// ──────────────────────────────────────
// Staff
// ──────────────────────────────────────
export type StaffRole = "Staff" | "Manager" | "Admin";
export type StaffStatus = "Active" | "Inactive";

export interface Staff {
  id: number;
  name: string;
  email: string;
  role: StaffRole;
  status: StaffStatus;
}

// ──────────────────────────────────────
// Transactions
// ──────────────────────────────────────
export type TransactionStatus = "Completed" | "Refunded" | "Pending";

export interface Transaction {
  id: string;
  time: string;
  total: string;
  status: TransactionStatus;
}

// ──────────────────────────────────────
// Dashboard
// ──────────────────────────────────────
export interface SalesDataPoint {
  name: string;
  sales: number;
}

export interface StatCard {
  label: string;
  value: string;
  change: string;
}

// ──────────────────────────────────────
// Settings
// ──────────────────────────────────────
export interface StoreProfile {
  name: string;
  address: string;
  phone: string;
  email: string;
}

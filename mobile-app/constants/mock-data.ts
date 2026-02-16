import type {
  Product,
  CartItem,
  Staff,
  Transaction,
  SalesDataPoint,
  StatCard,
} from "@pos/shared";

// Re-export shared types for convenience
export type { Product, CartItem, Staff, Transaction, SalesDataPoint, StatCard };

export const mockSalesData: SalesDataPoint[] = [
  { name: "Mon", sales: 4000 },
  { name: "Tue", sales: 3000 },
  { name: "Wed", sales: 2000 },
  { name: "Thu", sales: 2780 },
  { name: "Fri", sales: 1890 },
  { name: "Sat", sales: 2390 },
  { name: "Sun", sales: 3490 },
];

export const mockStats: StatCard[] = [
  { label: "Total Revenue", value: "฿124,500", change: "+12.5%" },
  { label: "Orders", value: "1,234", change: "+5.2%" },
  { label: "Products Sold", value: "3,567", change: "+18.1%" },
  { label: "Low Stock Items", value: "12", change: "-2" },
];

export const recentTransactions: Transaction[] = [
  { id: "#TRX-001", time: "10:24 AM", total: "฿450", status: "Completed" },
  { id: "#TRX-002", time: "10:28 AM", total: "฿1,200", status: "Completed" },
  { id: "#TRX-003", time: "10:35 AM", total: "฿850", status: "Refunded" },
  { id: "#TRX-004", time: "10:42 AM", total: "฿320", status: "Completed" },
];

export const mockInventory: Product[] = [
  { id: 1, name: "Espresso", sku: "CF-001", price: 55, stock: 120, category: "Coffee" },
  { id: 2, name: "Iced Latte", sku: "CF-002", price: 65, stock: 85, category: "Coffee" },
  { id: 3, name: "Green Tea", sku: "TE-001", price: 50, stock: 50, category: "Tea" },
  { id: 4, name: "Croissant", sku: "BK-001", price: 45, stock: 20, category: "Bakery" },
  { id: 5, name: "Cheesecake", sku: "BK-002", price: 85, stock: 12, category: "Bakery" },
  { id: 6, name: "Water Bottle", sku: "OT-001", price: 15, stock: 200, category: "Other" },
];

export const mockStaff: Staff[] = [
  { id: 1, name: "John Doe", email: "john@example.com", role: "Manager", status: "Active" },
  { id: 2, name: "Jane Smith", email: "jane@example.com", role: "Staff", status: "Active" },
  { id: 3, name: "Bob Johnson", email: "bob@example.com", role: "Staff", status: "Inactive" },
];

"use client";

import { useState } from "react";
import { Plus, Search, Edit, Trash2 } from "lucide-react";
import { mockInventory } from "@/lib/mock-data";
import { Modal } from "@/components/Modal";
import { ProductForm } from "@/components/ProductForm";
import type { Product } from "@pos/shared";
import { generateId } from "@pos/shared";

export default function InventoryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [inventory, setInventory] = useState<Product[]>(mockInventory);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const filteredInventory = inventory.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddProduct = (data: Omit<Product, "id">) => {
    if (editingProduct) {
      setInventory(inventory.map((item) => 
        item.id === editingProduct.id 
          ? { ...item, ...data }
          : item
      ));
    } else {
      const newProduct: Product = {
        id: generateId(inventory),
        ...data,
      };
      setInventory([...inventory, newProduct]);
    }
    closeModal();
  };

  const handleEditClick = (product: Product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (id: number) => {
    if (confirm("Are you sure you want to delete this product?")) {
      setInventory(inventory.filter((item) => item.id !== id));
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">Inventory</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
        >
          <Plus size={16} />
          Add Product
        </button>
      </div>

      {/* Search and Filter */}
      <div className="flex items-center gap-4 rounded-xl border bg-white p-4 shadow-sm dark:bg-zinc-900 dark:border-zinc-800">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            placeholder="Search products..."
            className="w-full rounded-lg border border-zinc-200 py-2 pl-10 pr-4 text-sm outline-none focus:border-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Product Table */}
      <div className="rounded-xl border bg-white shadow-sm overflow-hidden dark:bg-zinc-900 dark:border-zinc-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-50 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
              <tr>
                <th className="whitespace-nowrap px-6 py-4 font-medium">SKU</th>
                <th className="whitespace-nowrap px-6 py-4 font-medium">Product Name</th>
                <th className="whitespace-nowrap px-6 py-4 font-medium">Category</th>
                <th className="whitespace-nowrap px-6 py-4 font-medium">Price</th>
                <th className="whitespace-nowrap px-6 py-4 font-medium">Stock</th>
                <th className="whitespace-nowrap px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {filteredInventory.map((item) => (
                <tr key={item.id} className="group hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
                  <td className="whitespace-nowrap px-6 py-4 font-mono text-zinc-500">{item.sku}</td>
                  <td className="whitespace-nowrap px-6 py-4 font-medium text-zinc-900 dark:text-white">
                    {item.name}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <span className="inline-flex items-center rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
                      {item.category}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-zinc-600 dark:text-zinc-300">฿{item.price}</td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <span
                      className={`font-medium ${
                        item.stock < 20 ? "text-red-600" : "text-emerald-600"
                      }`}
                    >
                      {item.stock} units
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => handleEditClick(item)}
                        className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-100 hover:text-blue-600 dark:hover:bg-zinc-700"
                      >
                        <Edit size={16} />
                      </button>
                      <button 
                        onClick={() => handleDeleteClick(item.id)}
                        className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-100 hover:text-red-600 dark:hover:bg-zinc-700"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredInventory.length === 0 && (
            <div className="p-8 text-center text-zinc-500">
                No products found.
            </div>
        )}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingProduct ? "Edit Product" : "Add New Product"}
      >
        <ProductForm
          key={editingProduct ? editingProduct.id : 'new'}
          initialData={editingProduct}
          onSubmit={handleAddProduct}
          onCancel={closeModal}
        />
      </Modal>
    </div>
  );
}

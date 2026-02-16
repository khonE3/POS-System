"use client";

import { useState } from "react";
import { Plus, Search, Edit, Trash2, UserCog } from "lucide-react";
import { mockStaff } from "@/lib/mock-data";
import { Modal } from "@/components/Modal";
import { StaffForm } from "@/components/StaffForm";
import type { Staff } from "@pos/shared";
import { generateId } from "@pos/shared";

export default function StaffPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [staffList, setStaffList] = useState<Staff[]>(mockStaff);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState<Staff | null>(null);

  const filteredStaff = staffList.filter((staff) =>
    staff.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    staff.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddStaff = (data: Omit<Staff, "id">) => {
    if (editingStaff) {
      setStaffList(staffList.map((item) => 
        item.id === editingStaff.id ? { ...item, ...data } : item
      ));
    } else {
      const newStaff: Staff = {
        id: generateId(staffList),
        ...data,
      };
      setStaffList([...staffList, newStaff]);
    }
    closeModal();
  };

  const handleEditClick = (staff: Staff) => {
    setEditingStaff(staff);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (id: number) => {
    if (confirm("Are you sure you want to remove this staff member?")) {
      setStaffList(staffList.filter((item) => item.id !== id));
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingStaff(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">Staff Management</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
        >
          <Plus size={16} />
          Add Staff
        </button>
      </div>

      {/* Search and Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border bg-white p-4 shadow-sm dark:bg-zinc-900 dark:border-zinc-800">
           <div className="flex items-center gap-4">
               <div className="rounded-lg bg-blue-50 p-2 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
                   <UserCog size={24} />
               </div>
               <div>
                   <p className="text-sm font-medium text-zinc-500">Total Staff</p>
                   <p className="text-2xl font-bold text-zinc-900 dark:text-white">{staffList.length}</p>
               </div>
           </div>
        </div>

        <div className="col-span-1 md:col-span-2 lg:col-span-3 flex items-center rounded-xl border bg-white p-4 shadow-sm dark:bg-zinc-900 dark:border-zinc-800">
             <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                <input
                    type="text"
                    placeholder="Search staff by name or email..."
                    className="w-full rounded-lg border border-zinc-200 py-2 pl-10 pr-4 text-sm outline-none focus:border-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
        </div>
      </div>

      {/* Staff Table */}
      <div className="rounded-xl border bg-white shadow-sm overflow-hidden dark:bg-zinc-900 dark:border-zinc-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-50 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
              <tr>
                <th className="whitespace-nowrap px-6 py-4 font-medium">Name</th>
                <th className="whitespace-nowrap px-6 py-4 font-medium">Email</th>
                <th className="whitespace-nowrap px-6 py-4 font-medium">Role</th>
                <th className="whitespace-nowrap px-6 py-4 font-medium">Status</th>
                <th className="whitespace-nowrap px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {filteredStaff.map((item) => (
                <tr key={item.id} className="group hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
                  <td className="whitespace-nowrap px-6 py-4 font-medium text-zinc-900 dark:text-white">
                    {item.name}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-zinc-600 dark:text-zinc-300">
                    {item.email}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <span 
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                            item.role === 'Manager' || item.role === 'Admin' 
                            ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300'
                            : 'bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200'
                        }`}
                    >
                      {item.role}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        item.status === 'Active'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300'
                          : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                      }`}
                    >
                      {item.status}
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

        {filteredStaff.length === 0 && (
            <div className="p-8 text-center text-zinc-500">
                No staff members found.
            </div>
        )}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingStaff ? "Edit Staff Member" : "Add New Staff"}
      >
        <StaffForm
          key={editingStaff ? editingStaff.id : 'new'}
          initialData={editingStaff}
          onSubmit={handleAddStaff}
          onCancel={closeModal}
        />
      </Modal>
    </div>
  );
}

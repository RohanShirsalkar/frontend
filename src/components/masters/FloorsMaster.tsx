import { useState } from "react";
import { Plus, Edit2, Trash2, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { MasterFormModal } from "./MasterFormModal";
import {
  useFloors,
  useCreateFloor,
  useDeleteFloor,
} from "../../hooks/useFloors";
import type { FloorData } from "../../hooks/useFloors";
import { apiClient } from "../../api/axios";
import { useQueryClient } from "@tanstack/react-query";

export const FloorsMaster = () => {
  const queryClient = useQueryClient();

  // UI States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form States
  const [formData, setFormData] = useState({
    name: "",
    floorNumber: "",
    totalTables: "",
  });

  // React Query Hooks
  const { data: floors = [], isLoading } = useFloors();
  const createFloorMutation = useCreateFloor();
  const deleteFloorMutation = useDeleteFloor();

  // --- Handlers ---

  const handleAddNew = () => {
    setEditingId(null);
    setFormData({ name: "", floorNumber: "", totalTables: "" });
    setIsModalOpen(true);
  };

  const handleEditClick = (floor: FloorData) => {
    setEditingId(floor._id);
    setFormData({
      name: floor.name,
      floorNumber: floor.floorNumber.toString(),
      totalTables: floor.totalTables.toString(),
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setFormData({ name: "", floorNumber: "", totalTables: "" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      name: formData.name,
      floorNumber: Number(formData.floorNumber),
      totalTables: Number(formData.totalTables),
    };

    try {
      if (editingId) {
        // Edit Mode: Hits the PATCH endpoint
        await apiClient.patch(`/floors/${editingId}`, payload);
        queryClient.invalidateQueries({ queryKey: ["floors"] });
        toast.success("Floor updated successfully");
      } else {
        // Create Mode: Hits the POST endpoint (triggers auto-gen tables in backend)
        await createFloorMutation.mutateAsync(payload);
        toast.success("Floor and tables generated successfully");
      }
      closeModal();
    } catch (error: any) {
      const errorMsg = error.response?.data?.message || "Failed to save floor";
      toast.error(errorMsg);
    }
  };

  const handleDelete = async (id: string) => {
    if (
      window.confirm(
        "Warning: Deleting a floor will permanently remove all associated tables. Continue?",
      )
    ) {
      try {
        await deleteFloorMutation.mutateAsync(id);
        toast.success("Floor and tables deleted");
      } catch (error) {
        toast.error("Could not delete floor");
      }
    }
  };

  // --- Render Logic ---

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center p-20 bg-white rounded-2xl border border-gray-100">
        <Loader2 className="animate-spin text-amber-500 mb-4" size={40} />
        <p className="text-gray-500 font-medium">
          Fetching restaurant layout...
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-xl font-bold text-gray-800">Floors & Tables</h3>
          <p className="text-sm text-gray-500">
            Manage restaurant sections and table capacity
          </p>
        </div>
        <button
          onClick={handleAddNew}
          className="bg-gray-900 hover:bg-gray-800 text-white px-5 py-2.5 rounded-xl flex items-center gap-2 text-sm font-semibold transition-all active:scale-95 shadow-lg shadow-gray-200"
        >
          <Plus size={18} /> Add New Floor
        </button>
      </div>

      {/* Tables List */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-500 font-bold border-b border-gray-100 uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4">Floor Name</th>
              <th className="px-6 py-4 text-center">Number</th>
              <th className="px-6 py-4 text-center">Total Tables</th>
              <th className="px-6 py-4 text-center">Available (Open)</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {floors.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-6 py-10 text-center text-gray-400 italic"
                >
                  No floors configured. Click "Add New Floor" to start.
                </td>
              </tr>
            ) : (
              floors.map((floor) => (
                <tr
                  key={floor._id}
                  className="hover:bg-gray-50/80 transition-colors group"
                >
                  <td className="px-6 py-4 font-bold text-gray-900">
                    {floor.name}
                  </td>
                  <td className="px-6 py-4 text-center text-gray-600 font-medium">
                    {floor.floorNumber}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg font-bold">
                      {floor.totalTables}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="bg-green-50 text-green-700 px-3 py-1 rounded-lg font-bold">
                      {floor.activeTables}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => handleEditClick(floor)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-xl transition-colors"
                        title="Edit Floor"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(floor._id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                        title="Delete Floor"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Combined Add/Edit Modal (Inlined) */}
      <MasterFormModal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingId ? "Edit Floor Details" : "Configure New Floor"}
        onSubmit={handleSubmit}
        isLoading={createFloorMutation.isPending}
      >
        <div className="space-y-5">
          {/* Floor Name Input */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1.5">
              Floor Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full border border-gray-200 bg-gray-50/50 rounded-xl px-4 py-3 focus:ring-2 focus:ring-amber-500 focus:bg-white outline-none transition-all"
              placeholder="e.g. Terrace Garden"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-5">
            {/* Floor Number Input */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1.5">
                Floor Level
              </label>
              <input
                type="number"
                value={formData.floorNumber}
                onChange={(e) =>
                  setFormData({ ...formData, floorNumber: e.target.value })
                }
                className="w-full border border-gray-200 bg-gray-50/50 rounded-xl px-4 py-3 focus:ring-2 focus:ring-amber-500 focus:bg-white outline-none transition-all"
                placeholder="e.g. 1"
                required
              />
            </div>

            {/* Table Count Input (Disabled on Edit) */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1.5">
                Total Tables
              </label>
              <input
                type="number"
                value={formData.totalTables}
                onChange={(e) =>
                  setFormData({ ...formData, totalTables: e.target.value })
                }
                disabled={!!editingId}
                className="w-full border border-gray-200 bg-gray-50/50 rounded-xl px-4 py-3 focus:ring-2 focus:ring-amber-500 outline-none transition-all disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed"
                placeholder="Number of tables"
                required
              />
              {editingId && (
                <p className="text-[10px] text-amber-600 mt-1.5 font-medium leading-tight">
                  Note: Table quantity cannot be modified once generated.
                </p>
              )}
            </div>
          </div>

          {!editingId && (
            <div className="bg-amber-50 p-4 rounded-xl border border-amber-100">
              <p className="text-xs text-amber-800 leading-relaxed">
                <strong>Pro-tip:</strong> Adding a floor will automatically
                create numbered tables (T1, T2, etc.) based on the total count
                provided.
              </p>
            </div>
          )}
        </div>
      </MasterFormModal>
    </div>
  );
};

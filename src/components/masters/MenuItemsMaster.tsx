import { useState } from "react";
import {
  Plus,
  Edit2,
  Ban,
  Loader2,
  CheckCircle,
  Trash2,
} from "lucide-react";
import toast from "react-hot-toast";
import { MasterFormModal } from "./MasterFormModal";
import {
  useMenuItems,
  useCreateMenuItem,
  useUpdateMenuItem,
  useDeleteMenuItem,
} from "../../hooks/useMenu";
import type { MenuItemData } from "../../hooks/useMenu";
import { useCategories } from "../../hooks/useCategories";

export const MenuItemsMaster = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Track if we are editing an existing item
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    categoryId: "",
    price: "",
    type: "veg",
  });

  // React Query Hooks
  const { data: menuItems = [], isLoading: itemsLoading } = useMenuItems();

  const { data: categories = [], isLoading: categoriesLoading } =
    useCategories();

  const createItemMutation = useCreateMenuItem();
  const updateItemMutation = useUpdateMenuItem();

  // NEW: Delete Mutation
  const deleteItemMutation = useDeleteMenuItem();

  // Handle opening modal for a NEW item
  const handleAddNew = () => {
    setEditingId(null);
    setFormData({
      name: "",
      categoryId: "",
      price: "",
      type: "veg",
    });
    setIsModalOpen(true);
  };

  // Handle opening modal for EDITING an existing item
  const handleEditClick = (item: MenuItemData) => {
    setEditingId(item._id);

    setFormData({
      name: item.name,
      categoryId: item.categoryId?._id || "",
      price: item.price.toString(),
      type: item.type,
    });

    setIsModalOpen(true);
  };

  // Close modal and reset state
  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);

    setFormData({
      name: "",
      categoryId: "",
      price: "",
      type: "veg",
    });
  };

  // Handle Form Submit (Handles both Create and Update)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.categoryId || !formData.price) {
      return toast.error("Please fill all required fields");
    }

    try {
      if (editingId) {
        // UPDATE MODE
        await updateItemMutation.mutateAsync({
          id: editingId,
          updates: {
            name: formData.name,
            categoryId: formData.categoryId as any,
            price: Number(formData.price),
            type: formData.type as "veg" | "non-veg",
          },
        });

        toast.success("Menu item updated successfully");
      } else {
        // CREATE MODE
        await createItemMutation.mutateAsync({
          name: formData.name,
          categoryId: formData.categoryId,
          price: Number(formData.price),
          type: formData.type,
        });

        toast.success("Menu item added successfully");
      }

      closeModal();
    } catch (error: any) {
      toast.error(error.message || "Failed to save item");
    }
  };

  // Handle Quick Status Toggle
  const handleToggleStatus = async (
    id: string,
    currentStatus: boolean,
  ) => {
    try {
      await updateItemMutation.mutateAsync({
        id,
        updates: { isAvailable: !currentStatus },
      });

      toast.success(
        `Item marked as ${!currentStatus ? "Available" : "Unavailable"}`,
      );
    } catch (error: any) {
      toast.error("Failed to update status");
    }
  };

  // NEW: Delete Handler
  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this item? This action cannot be undone.",
    );

    if (!confirmed) return;

    try {
      await deleteItemMutation.mutateAsync(id);
      toast.success("Item deleted successfully");
    } catch (error: any) {
      toast.error("Failed to delete item");
    }
  };

  if (itemsLoading || categoriesLoading) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 flex flex-col items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-amber-500 mb-4" />
        <p className="text-gray-500 font-medium">
          Loading menu data...
        </p>
      </div>
    );
  }

  const activeCategories = categories.filter((c) => c.isActive);

  const isSaving =
    createItemMutation.isPending || updateItemMutation.isPending;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-gray-800">
          Menu Items
        </h3>

        <button
          onClick={handleAddNew}
          className="bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-medium transition-colors"
        >
          <Plus size={16} />
          Add Item
        </button>
      </div>

      {menuItems.length === 0 ? (
        <div className="text-center py-8 text-gray-500 border-2 border-dashed border-gray-100 rounded-xl">
          No menu items found. Create one to get started.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-100">
              <tr>
                <th className="px-4 py-3">Item Name</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-50">
              {menuItems.map((item) => (
                <tr
                  key={item._id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-4 py-3 font-medium text-gray-900">
                    {item.name}
                  </td>

                  <td className="px-4 py-3 text-gray-600">
                    {item.categoryId?.name || "Unknown"}
                  </td>

                  <td className="px-4 py-3 font-semibold text-gray-900">
                    ₹{item.price}
                  </td>

                  <td className="px-4 py-3">
                    <span
                      className={`w-3 h-3 rounded-full inline-block ${
                        item.type === "veg"
                          ? "bg-green-500"
                          : "bg-red-500"
                      }`}
                    />
                  </td>

                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-bold uppercase ${
                        item.isAvailable
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {item.isAvailable ? "Active" : "Disabled"}
                    </span>
                  </td>

                  <td className="px-4 py-3 text-right">
                    {/* EDIT BUTTON */}
                    <button
                      onClick={() => handleEditClick(item)}
                      className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg mr-2 transition-colors"
                      title="Edit Item"
                    >
                      <Edit2 size={16} />
                    </button>

                    {/* TOGGLE STATUS BUTTON */}
                    <button
                      onClick={() =>
                        handleToggleStatus(
                          item._id,
                          item.isAvailable,
                        )
                      }
                      className={`p-1.5 rounded-lg mr-2 transition-colors ${
                        item.isAvailable
                          ? "text-amber-500 hover:bg-amber-50"
                          : "text-green-500 hover:bg-green-50"
                      }`}
                      title={
                        item.isAvailable
                          ? "Disable Item"
                          : "Enable Item"
                      }
                    >
                      {item.isAvailable ? (
                        <Ban size={16} />
                      ) : (
                        <CheckCircle size={16} />
                      )}
                    </button>

                    {/* DELETE BUTTON */}
                    <button
                      onClick={() => handleDelete(item._id)}
                      className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete Item permanently"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <MasterFormModal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingId ? "Edit Menu Item" : "Add Menu Item"}
        onSubmit={handleSubmit}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Item Name
            </label>

            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  name: e.target.value,
                })
              }
              className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-amber-500 outline-none"
              required
              disabled={isSaving}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>

            <select
              value={formData.categoryId}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  categoryId: e.target.value,
                })
              }
              className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-amber-500 outline-none"
              required
              disabled={isSaving}
            >
              <option value="" disabled>
                Select a Category
              </option>

              {activeCategories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Price (₹)
              </label>

              <input
                type="number"
                min="0"
                value={formData.price}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    price: e.target.value,
                  })
                }
                className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-amber-500 outline-none"
                required
                disabled={isSaving}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Type
              </label>

              <select
                value={formData.type}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    type: e.target.value,
                  })
                }
                className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-amber-500 outline-none"
                disabled={isSaving}
              >
                <option value="veg">Veg</option>
                <option value="non-veg">Non-Veg</option>
              </select>
            </div>
          </div>
        </div>
      </MasterFormModal>
    </div>
  );
};
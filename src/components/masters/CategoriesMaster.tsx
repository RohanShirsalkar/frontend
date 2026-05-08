import { useState } from 'react';
import { Plus, Edit2, Ban, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { MasterFormModal } from './MasterFormModal';
import { useCategories, useCreateCategory } from '../../hooks/useCategories';

export const CategoriesMaster = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', type: 'Both' });

  // Real React Query Hooks
  const { data: categories = [], isLoading, isError } = useCategories();
  const createCategoryMutation = useCreateCategory();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return toast.error('Name is required');

    try {
      await createCategoryMutation.mutateAsync({
        name: formData.name,
        type: formData.type.toLowerCase() as any,
      });
      toast.success('Category created successfully');
      setIsModalOpen(false);
      setFormData({ name: '', type: 'Both' });
    } catch (error: any) {
      toast.error(error.message || 'Failed to create category');
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 flex flex-col items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-amber-500 mb-4" />
        <p className="text-gray-500 font-medium">Loading categories...</p>
      </div>
    );
  }

  if (isError) {
    return <div className="p-5 text-red-500 bg-red-50 rounded-xl">Error loading categories.</div>;
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-gray-800">Categories</h3>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-medium transition-colors"
        >
          <Plus size={16} /> Add Category
        </button>
      </div>

      {categories.length === 0 ? (
        <div className="text-center py-8 text-gray-500 border-2 border-dashed border-gray-100 rounded-xl">
          No categories found. Create one to get started.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-100">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Food Type</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {categories.map((cat) => (
                <tr key={cat._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 font-medium text-gray-900">{cat.name}</td>
                  <td className="px-4 py-3 capitalize">
                    <span className={`px-2 py-1 rounded-md text-xs font-medium ${
                      cat.type === 'veg' ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {cat.type}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold uppercase ${
                      cat.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                    }`}>
                      {cat.isActive ? 'Active' : 'Disabled'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg mr-2 transition-colors"><Edit2 size={16} /></button>
                    <button className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Ban size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Reusable Modal Form */}
      <MasterFormModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Add New Category"
        onSubmit={handleSubmit}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category Name</label>
            <input 
              type="text" 
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
              className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all" 
              placeholder="e.g. Starters" 
              required 
              disabled={createCategoryMutation.isPending}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Food Type</label>
            <select 
              value={formData.type}
              onChange={e => setFormData({...formData, type: e.target.value})}
              className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
              disabled={createCategoryMutation.isPending}
            >
              <option>Both</option>
              <option>Veg</option>
              <option>Non-veg</option>
            </select>
          </div>
        </div>
      </MasterFormModal>
    </div>
  );
};
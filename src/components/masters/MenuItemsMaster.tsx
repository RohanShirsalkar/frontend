import { useState } from 'react';
import { Plus, Edit2, Ban } from 'lucide-react';
import { MasterFormModal } from './MasterFormModal';

const mockMenuItems = [
  { id: 1, name: 'Paneer Butter Masala', category: 'Main Course', price: 280, type: 'veg', status: 'active' },
  { id: 2, name: 'Chicken Tikka', category: 'Starters', price: 320, type: 'non-veg', status: 'active' },
];

export const MenuItemsMaster = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsModalOpen(false);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-gray-800">Menu Items</h3>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-medium"
        >
          <Plus size={16} /> Add Item
        </button>
      </div>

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
            {mockMenuItems.map((item) => (
              <tr key={item.id}>
                <td className="px-4 py-3 font-medium text-gray-900">{item.name}</td>
                <td className="px-4 py-3 text-gray-600">{item.category}</td>
                <td className="px-4 py-3 font-semibold text-gray-900">₹{item.price}</td>
                <td className="px-4 py-3">
                  <span className={`w-3 h-3 rounded-full inline-block ${
                    item.type === 'veg' ? 'bg-green-500' : 'bg-red-500'
                  }`} />
                </td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-bold uppercase ${
                    item.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                  }`}>
                    {item.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <button className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg mr-2"><Edit2 size={16} /></button>
                  <button className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"><Ban size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <MasterFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Menu Item" onSubmit={handleSubmit}>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Item Name</label>
            <input type="text" className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none">
              <option>Starters</option>
              <option>Main Course</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹)</label>
              <input type="number" className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
              <select className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none">
                <option>Veg</option>
                <option>Non-Veg</option>
              </select>
            </div>
          </div>
        </div>
      </MasterFormModal>
    </div>
  );
};
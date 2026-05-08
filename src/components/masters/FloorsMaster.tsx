import { useState } from 'react';
import { Plus, Edit2 } from 'lucide-react';
import { MasterFormModal } from './MasterFormModal';

const mockFloors = [
  { id: 1, name: 'Main Floor', number: 1, totalTables: 12, activeTables: 12 },
  { id: 2, name: 'Terrace', number: 2, totalTables: 8, activeTables: 8 },
];

export const FloorsMaster = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsModalOpen(false);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-gray-800">Floors & Tables</h3>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-medium"
        >
          <Plus size={16} /> Add Floor
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-100">
            <tr>
              <th className="px-4 py-3">Floor Name</th>
              <th className="px-4 py-3">Floor Number</th>
              <th className="px-4 py-3">Total Tables</th>
              <th className="px-4 py-3">Active Tables</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {mockFloors.map((floor) => (
              <tr key={floor.id}>
                <td className="px-4 py-3 font-medium text-gray-900">{floor.name}</td>
                <td className="px-4 py-3 text-gray-600">{floor.number}</td>
                <td className="px-4 py-3 text-gray-900 font-medium">{floor.totalTables}</td>
                <td className="px-4 py-3 text-green-600 font-medium">{floor.activeTables}</td>
                <td className="px-4 py-3 text-right">
                  <button className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg"><Edit2 size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <MasterFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Floor" onSubmit={handleSubmit}>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Floor Name</label>
            <input type="text" className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-amber-500 outline-none" placeholder="e.g. Balcony" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Floor Number</label>
              <input type="number" className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-amber-500 outline-none" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Total Tables</label>
              <input type="number" className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-amber-500 outline-none" placeholder="Auto-generates tables" required />
            </div>
          </div>
        </div>
      </MasterFormModal>
    </div>
  );
};
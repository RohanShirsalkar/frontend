import { Plus } from 'lucide-react';

export interface MenuItemData {
  id: number;
  name: string;
  category: string;
  price: number;
  type: 'veg' | 'non-veg';
}

interface MenuItemCardProps {
  item: MenuItemData;
  onAdd: (item: MenuItemData) => void;
}

export const MenuItemCard = ({ item, onAdd }: MenuItemCardProps) => {
  const isVeg = item.type === 'veg';

  return (
    <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between h-full">
      <div>
        <div className="flex justify-between items-start mb-2">
          {/* Veg/Non-Veg Indicator */}
          <div className={`w-4 h-4 border-2 flex items-center justify-center p-0.5 rounded-sm ${
            isVeg ? 'border-green-600' : 'border-red-600'
          }`}>
            <div className={`w-full h-full rounded-full ${
              isVeg ? 'bg-green-600' : 'bg-red-600'
            }`} />
          </div>
          <span className="font-bold text-gray-900 text-lg">₹{item.price}</span>
        </div>
        <h4 className="font-semibold text-gray-800 leading-tight mb-4">{item.name}</h4>
      </div>
      
      <button
        onClick={() => onAdd(item)}
        className="w-full py-2 bg-amber-50 hover:bg-amber-100 text-amber-700 font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-colors text-sm"
      >
        <Plus size={16} /> Add
      </button>
    </div>
  );
};
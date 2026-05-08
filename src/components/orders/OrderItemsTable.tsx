import { Trash2 } from 'lucide-react';

export interface OrderItemData {
  id: number;
  menuItemId: number;
  name: string;
  quantity: number;
  price: number;
  total: number;
  status: 'active' | 'cancelled';
}

interface OrderItemsTableProps {
  items: OrderItemData[];
  onCancelItem: (itemId: number) => void;
}

export const OrderItemsTable = ({ items, onCancelItem }: OrderItemsTableProps) => {
  if (items.length === 0) {
    return (
      <div className="p-8 text-center text-gray-500 text-sm bg-gray-50 rounded-xl border border-dashed border-gray-200">
        No items in this order yet.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-100">
            <tr>
              <th className="px-4 py-3">Item</th>
              <th className="px-4 py-3 text-center">Qty</th>
              <th className="px-4 py-3 text-right">Price</th>
              <th className="px-4 py-3 text-right">Total</th>
              <th className="px-4 py-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {items.map((item) => (
              <tr key={item.id} className={item.status === 'cancelled' ? 'opacity-50 bg-gray-50' : ''}>
                <td className="px-4 py-3">
                  <span className={`block font-medium ${item.status === 'cancelled' ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                    {item.name}
                  </span>
                  {item.status === 'cancelled' && <span className="text-xs text-red-500 font-medium">Cancelled</span>}
                </td>
                <td className="px-4 py-3 text-center font-medium">{item.quantity}</td>
                <td className="px-4 py-3 text-right text-gray-500">₹{item.price}</td>
                <td className="px-4 py-3 text-right font-semibold text-gray-900">₹{item.total}</td>
                <td className="px-4 py-3 text-center">
                  {item.status === 'active' && (
                    <button 
                      onClick={() => onCancelItem(item.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors p-1"
                      title="Cancel Item"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
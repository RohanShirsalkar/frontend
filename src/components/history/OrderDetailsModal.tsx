import { X, Printer } from 'lucide-react';

interface OrderItem {
  id: number;
  name: string;
  qty: number;
  rate: number;
  total: number;
  status: 'active' | 'cancelled';
}

interface OrderDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: any; // Type defined in parent
  items: OrderItem[];
}

export const OrderDetailsModal = ({ isOpen, onClose, order, items }: OrderDetailsModalProps) => {
  if (!isOpen || !order) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-white rounded-2xl w-full max-w-2xl shadow-xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Order Details</h3>
            <p className="text-sm text-gray-500">{order.orderNumber}</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors" title="Reprint Bill">
              <Printer size={20} />
            </button>
            <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
              <X size={20} />
            </button>
          </div>
        </div>
        
        {/* Content */}
        <div className="p-5 overflow-y-auto flex-1">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            <div className="bg-gray-50 p-3 rounded-xl">
              <p className="text-xs text-gray-500 mb-1">Type</p>
              <p className="text-sm font-semibold text-gray-900 capitalize">{order.type}</p>
            </div>
            {order.type === 'dine-in' && (
              <div className="bg-gray-50 p-3 rounded-xl">
                <p className="text-xs text-gray-500 mb-1">Location</p>
                <p className="text-sm font-semibold text-gray-900">{order.floor} - {order.table}</p>
              </div>
            )}
            <div className="bg-gray-50 p-3 rounded-xl">
              <p className="text-xs text-gray-500 mb-1">Status</p>
              <p className="text-sm font-semibold text-gray-900 capitalize">{order.status}</p>
            </div>
            <div className="bg-gray-50 p-3 rounded-xl">
              <p className="text-xs text-gray-500 mb-1">Time</p>
              <p className="text-sm font-semibold text-gray-900">{order.createdAt}</p>
            </div>
          </div>

          <h4 className="font-bold text-gray-800 mb-3">Order Items</h4>
          <div className="border border-gray-100 rounded-xl overflow-hidden">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-100">
                <tr>
                  <th className="px-4 py-3">Item</th>
                  <th className="px-4 py-3 text-center">Qty</th>
                  <th className="px-4 py-3 text-right">Rate</th>
                  <th className="px-4 py-3 text-right">Total</th>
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
                    <td className="px-4 py-3 text-center font-medium">{item.qty}</td>
                    <td className="px-4 py-3 text-right text-gray-500">₹{item.rate}</td>
                    <td className="px-4 py-3 text-right font-semibold text-gray-900">₹{item.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer Summary */}
        <div className="p-5 border-t border-gray-100 bg-gray-50 flex justify-between items-center rounded-b-2xl">
          <span className="text-gray-600 font-medium">Grand Total</span>
          <span className="text-2xl font-bold text-amber-600">₹{order.totalAmount}</span>
        </div>
      </div>
    </div>
  );
};
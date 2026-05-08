// src/components/parcel/ParcelOrderCard.tsx
import { Clock, Receipt, ChevronRight, Package } from 'lucide-react';

export interface ParcelOrderData {
  id: number;
  orderNumber: string;
  status: 'active' | 'closed';
  totalItems: number;
  totalAmount: number;
  createdAt: string;
}

interface ParcelOrderCardProps {
  order: ParcelOrderData;
  isSelected: boolean;
  onClick: (id: number) => void;
}

export const ParcelOrderCard = ({ order, isSelected, onClick }: ParcelOrderCardProps) => {
  const isActive = order.status === 'active';

  return (
    <div
      onClick={() => onClick(order.id)}
      className={`cursor-pointer rounded-2xl p-4 border-2 transition-all duration-200 ${
        isSelected
          ? 'border-blue-500 bg-blue-50 shadow-md'
          : 'border-gray-100 bg-white hover:border-blue-200 hover:shadow-sm'
      }`}
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-2">
          <div className={`p-2 rounded-lg ${isActive ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500'}`}>
            <Package size={18} />
          </div>
          <div>
            <p className="font-bold text-gray-900">{order.orderNumber}</p>
            <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-0.5">
              <Clock size={12} />
              <span>{order.createdAt}</span>
            </div>
          </div>
        </div>
        <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
          isActive ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-700'
        }`}>
          {order.status}
        </span>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-gray-100/60">
        <div className="flex items-center gap-4">
          <div className="text-sm">
            <span className="text-gray-500">Items: </span>
            <span className="font-semibold text-gray-900">{order.totalItems}</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm font-bold text-gray-900">
            <Receipt size={16} className="text-gray-400" />
            ₹{order.totalAmount}
          </div>
        </div>
        <ChevronRight size={18} className={isSelected ? 'text-blue-500' : 'text-gray-400'} />
      </div>
    </div>
  );
};
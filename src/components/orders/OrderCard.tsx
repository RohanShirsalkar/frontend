import { Clock, Receipt, ChevronRight } from 'lucide-react';

export interface OrderData {
  id: number;
  orderNumber: string;
  status: 'active' | 'closed';
  totalItems: number;
  totalAmount: number;
  createdAt: string;
}

interface OrderCardProps {
  order: OrderData;
  isSelected: boolean;
  onClick: (id: number) => void;
}

export const OrderCard = ({ order, isSelected, onClick }: OrderCardProps) => {
  const isActive = order.status === 'active';

  return (
    <div
      onClick={() => onClick(order.id)}
      className={`cursor-pointer rounded-2xl p-4 border-2 transition-all duration-200 ${
        isSelected
          ? 'border-amber-500 bg-amber-50 shadow-md'
          : 'border-gray-100 bg-white hover:border-amber-200 hover:shadow-sm'
      }`}
    >
      <div className="flex justify-between items-start mb-3">
        <div>
          <p className="font-bold text-gray-900">{order.orderNumber}</p>
          <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-1">
            <Clock size={12} />
            <span>{order.createdAt}</span>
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
        <ChevronRight size={18} className={isSelected ? 'text-amber-500' : 'text-gray-400'} />
      </div>
    </div>
  );
};
import { Users, Clock, Receipt, ChefHat } from 'lucide-react';

export type TableStatus = 'open' | 'occupied' | 'reserved';
export type OrderState = 'active' | 'preparing' | 'ready' | 'served';

export interface AdvancedTableData {
  id: number;
  tableNumber: string;
  floorId: number;
  status: TableStatus;
  activeOrders: number;
  currentAmount: number;
  orderState?: OrderState;
  lastActivity: string; // e.g., "10 mins ago"
}

interface TableCardProps {
  table: AdvancedTableData;
  floorName: string;
  onClick: (id: number) => void;
}

export const TableCard = ({ table, floorName, onClick }: TableCardProps) => {
  const isOpen = table.status === 'open';

  // State Color Mapping
  const stateColors = {
    active: 'bg-amber-100 text-amber-700',
    preparing: 'bg-blue-100 text-blue-700',
    ready: 'bg-green-100 text-green-700',
    served: 'bg-purple-100 text-purple-700',
  };

  return (
    <button
      onClick={() => onClick(table.id)}
      className={`relative w-full text-left rounded-2xl p-5 border-2 transition-all duration-200 shadow-sm hover:-translate-y-1 hover:shadow-md flex flex-col h-44 ${
        isOpen ? 'bg-white border-green-100 hover:border-green-300' : 'bg-white border-red-100 hover:border-red-300'
      }`}
    >
      <div className={`absolute top-0 left-0 w-full h-1.5 rounded-t-xl ${isOpen ? 'bg-green-500' : 'bg-red-500'}`} />
      
      <div className="flex justify-between items-start mt-2 mb-4">
        <div>
          <h3 className="text-2xl font-bold text-gray-900 leading-none mb-1">{table.tableNumber}</h3>
          <p className="text-xs text-gray-400 font-medium">{floorName}</p>
        </div>
        
        <div className="flex flex-col items-end gap-1.5">
          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
            isOpen ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            {table.status}
          </span>
          {!isOpen && table.orderState && (
             <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase ${stateColors[table.orderState]}`}>
               {table.orderState}
             </span>
          )}
        </div>
      </div>

      <div className="mt-auto pt-3 border-t border-gray-50/80 flex flex-col gap-2">
        {isOpen ? (
          <span className="text-gray-400 text-sm font-medium flex items-center gap-1.5">
            <Users size={16} /> Available to seat
          </span>
        ) : (
          <>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-600 font-medium flex items-center gap-1.5">
                <ChefHat size={16} className="text-amber-500" />
                {table.activeOrders} Orders
              </span>
              <span className="font-bold text-gray-900 flex items-center gap-1">
                <Receipt size={14} className="text-gray-400"/>
                ₹{table.currentAmount}
              </span>
            </div>
            <div className="text-[10px] text-gray-400 flex items-center gap-1 mt-1">
              <Clock size={12} /> Last updated: {table.lastActivity}
            </div>
          </>
        )}
      </div>
    </button>
  );
};
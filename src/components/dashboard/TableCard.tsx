import { Users, Clock } from 'lucide-react';

export interface TableData {
  id: number;
  tableNumber: string;
  floorId: number;
  status: 'open' | 'occupied';
  activeOrders: number;
}

interface TableCardProps {
  table: TableData;
  floorName: string;
  onClick: (id: number) => void;
}

export const TableCard = ({ table, floorName, onClick }: TableCardProps) => {
  const isOpen = table.status === 'open';

  return (
    <button
      onClick={() => onClick(table.id)}
      className={`relative w-full text-left rounded-2xl p-5 border-2 transition-all duration-200 shadow-sm hover:shadow-md flex flex-col h-40 ${
        isOpen 
          ? 'bg-white border-green-100 hover:border-green-300' 
          : 'bg-white border-red-100 hover:border-red-300'
      }`}
    >
      {/* Top Status Indicator */}
      <div className={`absolute top-0 left-0 w-full h-2 rounded-t-xl ${isOpen ? 'bg-green-500' : 'bg-red-500'}`} />
      
      <div className="flex justify-between items-start mt-2">
        <div>
          <h3 className="text-2xl font-bold text-gray-900">{table.tableNumber}</h3>
          <p className="text-xs text-gray-400 font-medium">{floorName}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
          isOpen ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
        }`}>
          {table.status}
        </span>
      </div>

      <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between text-sm">
        {isOpen ? (
          <span className="text-gray-400 font-medium flex items-center gap-1.5">
            <Users size={16} /> Available
          </span>
        ) : (
          <span className="text-gray-700 font-semibold flex items-center gap-1.5">
            <Clock size={16} className="text-amber-500" />
            {table.activeOrders} Active Order{table.activeOrders !== 1 ? 's' : ''}
          </span>
        )}
      </div>
    </button>
  );
};
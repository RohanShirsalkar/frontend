import { useState } from 'react';
import { Download, Eye, Receipt, Utensils, Package, ChevronLeft, ChevronRight } from 'lucide-react';
import { PageContainer } from '../components/PageContainer';
import { SummaryCard } from '../components/history/SummaryCard';
import { HistoryFilters } from '../components/history/HistoryFilters';
import { OrderDetailsModal } from '../components/history/OrderDetailsModal';

// --- MOCK DATA ---
export interface HistoryOrder {
  id: number;
  orderNumber: string;
  type: 'dine-in' | 'parcel';
  floor?: string;
  table?: string;
  totalItems: number;
  totalAmount: number;
  status: 'closed' | 'active' | 'cancelled';
  createdAt: string;
  closedAt?: string;
}

const mockOrders: HistoryOrder[] = [
  { id: 1, orderNumber: "FLR01/TBL02/ORD01", type: "dine-in", floor: "Main Floor", table: "T2", totalItems: 3, totalAmount: 660, status: "closed", createdAt: "14:30", closedAt: "15:15" },
  { id: 2, orderNumber: "PAR/ORD05", type: "parcel", totalItems: 2, totalAmount: 450, status: "closed", createdAt: "15:00", closedAt: "15:10" },
  { id: 3, orderNumber: "FLR02/TBL01/ORD02", type: "dine-in", floor: "Terrace", table: "TR-1", totalItems: 5, totalAmount: 1250, status: "active", createdAt: "16:20" },
  { id: 4, orderNumber: "PAR/ORD06", type: "parcel", totalItems: 1, totalAmount: 280, status: "cancelled", createdAt: "16:45", closedAt: "16:50" },
];

const mockOrderItems = [
  { id: 101, name: "Paneer Butter Masala", qty: 1, rate: 280, total: 280, status: 'active' as const },
  { id: 102, name: "Garlic Naan", qty: 2, rate: 60, total: 120, status: 'active' as const },
  { id: 103, name: "Fresh Lime Soda", qty: 1, rate: 90, total: 90, status: 'cancelled' as const }
];

export const HistoryPage = () => {
  const [selectedOrder, setSelectedOrder] = useState<HistoryOrder | null>(null);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'closed': return <span className="bg-green-100 text-green-700 px-2.5 py-1 rounded-full text-xs font-bold uppercase">Closed</span>;
      case 'cancelled': return <span className="bg-red-100 text-red-700 px-2.5 py-1 rounded-full text-xs font-bold uppercase">Cancelled</span>;
      case 'active': return <span className="bg-yellow-100 text-yellow-700 px-2.5 py-1 rounded-full text-xs font-bold uppercase">Active</span>;
      default: return null;
    }
  };

  const getTypeBadge = (type: string) => {
    return type === 'dine-in' 
      ? <span className="text-amber-600 bg-amber-50 px-2 py-1 rounded-md text-xs font-semibold flex items-center gap-1 w-max"><Utensils size={12}/> Dine-In</span>
      : <span className="text-blue-600 bg-blue-50 px-2 py-1 rounded-md text-xs font-semibold flex items-center gap-1 w-max"><Package size={12}/> Parcel</span>;
  };

  const exportAction = (
    <button className="bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-medium transition-colors shadow-sm">
      <Download size={16} /> Export CSV
    </button>
  );

  return (
    <PageContainer title="Order History & Reports" action={exportAction}>
      
      {/* Summary Analytics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <SummaryCard title="Total Revenue" value="₹24,500" subtitle="Today" icon={<Receipt size={24} />} colorClass="bg-green-100 text-green-600" />
        <SummaryCard title="Total Orders" value="86" subtitle="Today" icon={<Receipt size={24} />} colorClass="bg-amber-100 text-amber-600" />
        <SummaryCard title="Dine-In Orders" value="62" icon={<Utensils size={24} />} colorClass="bg-orange-100 text-orange-600" />
        <SummaryCard title="Parcel Orders" value="24" icon={<Package size={24} />} colorClass="bg-blue-100 text-blue-600" />
      </div>

      <HistoryFilters />

      {/* Desktop Table View */}
      <div className="hidden md:block bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mt-6">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-100">
              <tr>
                <th className="px-5 py-4">Order Info</th>
                <th className="px-5 py-4">Type & Location</th>
                <th className="px-5 py-4 text-center">Items</th>
                <th className="px-5 py-4 text-right">Amount</th>
                <th className="px-5 py-4 text-center">Status</th>
                <th className="px-5 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {mockOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-4">
                    <p className="font-bold text-gray-900">{order.orderNumber}</p>
                    <p className="text-xs text-gray-500 mt-1">{order.createdAt} {order.closedAt ? `- ${order.closedAt}` : ''}</p>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-col gap-1">
                      {getTypeBadge(order.type)}
                      {order.type === 'dine-in' && <span className="text-xs text-gray-500">{order.floor} • {order.table}</span>}
                    </div>
                  </td>
                  <td className="px-5 py-4 text-center font-medium text-gray-700">{order.totalItems}</td>
                  <td className="px-5 py-4 text-right font-bold text-gray-900">₹{order.totalAmount}</td>
                  <td className="px-5 py-4 text-center">{getStatusBadge(order.status)}</td>
                  <td className="px-5 py-4 text-center">
                    <button 
                      onClick={() => setSelectedOrder(order)}
                      className="p-2 text-gray-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
                      title="View Details"
                    >
                      <Eye size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Pagination Placeholder */}
        <div className="px-5 py-4 border-t border-gray-100 flex items-center justify-between bg-white text-sm">
          <span className="text-gray-500">Showing 1 to 4 of 86 entries</span>
          <div className="flex items-center gap-2">
            <button className="p-1 rounded border border-gray-200 text-gray-400 hover:bg-gray-50"><ChevronLeft size={16}/></button>
            <button className="px-2.5 py-1 rounded bg-amber-50 text-amber-600 font-medium">1</button>
            <button className="px-2.5 py-1 rounded text-gray-600 hover:bg-gray-50">2</button>
            <button className="p-1 rounded border border-gray-200 text-gray-600 hover:bg-gray-50"><ChevronRight size={16}/></button>
          </div>
        </div>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden grid grid-cols-1 gap-4 mt-6">
        {mockOrders.map((order) => (
          <div key={order.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-3">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-bold text-gray-900">{order.orderNumber}</p>
                <p className="text-xs text-gray-500">{order.createdAt}</p>
              </div>
              {getStatusBadge(order.status)}
            </div>
            <div className="flex justify-between items-center">
              <div className="flex flex-col gap-1">
                {getTypeBadge(order.type)}
                {order.type === 'dine-in' && <span className="text-xs text-gray-500">{order.floor} • {order.table}</span>}
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500">{order.totalItems} Items</p>
                <p className="font-bold text-gray-900">₹{order.totalAmount}</p>
              </div>
            </div>
            <button 
              onClick={() => setSelectedOrder(order)}
              className="w-full mt-2 py-2 bg-gray-50 hover:bg-gray-100 text-gray-700 font-medium rounded-xl text-sm flex justify-center items-center gap-2"
            >
              <Eye size={16} /> View Details
            </button>
          </div>
        ))}
      </div>

      {/* Details Modal */}
      <OrderDetailsModal 
        isOpen={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
        order={selectedOrder}
        items={mockOrderItems}
      />
    </PageContainer>
  );
};
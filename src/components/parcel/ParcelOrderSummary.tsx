// src/components/parcel/ParcelOrderSummary.tsx
import { Receipt, CheckSquare } from 'lucide-react';

interface ParcelOrderSummaryProps {
  totalItems: number;
  subtotal: number;
  tax: number;
  grandTotal: number;
  onGenerateBill: () => void;
  onCloseOrder: () => void;
  isClosed: boolean;
}

export const ParcelOrderSummary = ({ 
  totalItems, 
  subtotal, 
  tax, 
  grandTotal, 
  onGenerateBill, 
  onCloseOrder, 
  isClosed 
}: ParcelOrderSummaryProps) => {
  return (
    <div className="bg-gray-900 text-white rounded-2xl p-5 shadow-lg mt-auto">
      <div className="space-y-2 mb-4 text-sm">
        <div className="flex justify-between text-gray-400">
          <span>Total Items</span>
          <span>{totalItems}</span>
        </div>
        <div className="flex justify-between text-gray-400">
          <span>Subtotal</span>
          <span>₹{subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-gray-400">
          <span>Taxes (5%)</span>
          <span>₹{tax.toFixed(2)}</span>
        </div>
        <div className="h-px bg-gray-700 my-2" />
        <div className="flex justify-between items-center">
          <span className="text-base font-medium">Grand Total</span>
          <span className="text-2xl font-bold text-blue-400">₹{grandTotal.toFixed(2)}</span>
        </div>
      </div>

      {!isClosed && (
        <div className="grid grid-cols-2 gap-3 mt-5">
          <button 
            onClick={onGenerateBill}
            className="flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 text-white py-2.5 rounded-xl font-medium transition-colors"
          >
            <Receipt size={18} /> Bill
          </button>
          <button 
            onClick={onCloseOrder}
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl font-semibold transition-colors shadow-sm shadow-blue-900/50"
          >
            <CheckSquare size={18} /> Close
          </button>
        </div>
      )}
    </div>
  );
};
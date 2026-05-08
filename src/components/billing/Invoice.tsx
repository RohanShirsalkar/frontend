import { forwardRef } from 'react';

export interface InvoiceData {
  orderNumber: string;
  type: string;
  location: string;
  date: string;
  items: { name: string; qty: number; rate: number; total: number }[];
  subtotal: number;
  cgst: number; // 2.5%
  sgst: number; // 2.5%
  grandTotal: number;
}

interface InvoiceProps {
  data: InvoiceData;
}

export const Invoice = forwardRef<HTMLDivElement, InvoiceProps>(({ data }, ref) => {
  return (
    <div ref={ref} className="bg-white p-8 rounded-2xl border border-gray-200 max-w-md mx-auto text-gray-900 invoice-print">
      {/* Header */}
      <div className="text-center mb-6 pb-6 border-b border-gray-200 border-dashed">
        <h2 className="text-2xl font-bold uppercase tracking-wider mb-1">RestoPOS</h2>
        <p className="text-sm text-gray-500">123 Culinary Street, Food District</p>
        <p className="text-sm text-gray-500">GSTIN: 22AAAAA0000A1Z5</p>
        <p className="text-sm text-gray-500">Ph: +91 98765 43210</p>
      </div>

      {/* Meta Info */}
      <div className="flex justify-between text-sm mb-6 pb-6 border-b border-gray-200 border-dashed">
        <div>
          <p><span className="text-gray-500">Bill No:</span> <span className="font-semibold">{data.orderNumber}</span></p>
          <p><span className="text-gray-500">Date:</span> {data.date}</p>
        </div>
        <div className="text-right">
          <p><span className="text-gray-500">Type:</span> <span className="capitalize">{data.type}</span></p>
          <p><span className="text-gray-500">Location:</span> {data.location}</p>
        </div>
      </div>

      {/* Items Table */}
      <table className="w-full text-sm mb-6">
        <thead>
          <tr className="border-b border-gray-200 border-dashed text-gray-500">
            <th className="py-2 text-left font-medium">Item</th>
            <th className="py-2 text-center font-medium">Qty</th>
            <th className="py-2 text-right font-medium">Rate</th>
            <th className="py-2 text-right font-medium">Amount</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 border-b border-gray-200 border-dashed">
          {data.items.map((item, index) => (
            <tr key={index}>
              <td className="py-3 font-medium">{item.name}</td>
              <td className="py-3 text-center">{item.qty}</td>
              <td className="py-3 text-right">₹{item.rate}</td>
              <td className="py-3 text-right font-semibold">₹{item.total}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Totals */}
      <div className="space-y-2 text-sm mb-8">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal</span>
          <span>₹{data.subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-gray-500 text-xs">
          <span>CGST (2.5%)</span>
          <span>₹{data.cgst.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-gray-500 text-xs">
          <span>SGST (2.5%)</span>
          <span>₹{data.sgst.toFixed(2)}</span>
        </div>
        <div className="border-t border-gray-200 border-dashed pt-3 mt-3 flex justify-between items-center">
          <span className="text-lg font-bold">Grand Total</span>
          <span className="text-xl font-bold">₹{data.grandTotal.toFixed(2)}</span>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-sm text-gray-500">
        <p className="font-medium text-gray-800 mb-1">Thank you for dining with us!</p>
        <p>Please visit again.</p>
      </div>

      {/* CSS for actual printing */}
      <style>{`
        @media print {
          body * { visibility: hidden; }
          .invoice-print, .invoice-print * { visibility: visible; }
          .invoice-print { position: absolute; left: 0; top: 0; width: 100%; border: none; padding: 0; }
        }
      `}</style>
    </div>
  );
});
import { useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Printer, CheckCircle, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import { PageContainer } from '../components/PageContainer';
import { Invoice } from '../components/billing/Invoice';
import type { InvoiceData } from '../components/billing/Invoice';

export const BillingPage = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const invoiceRef = useRef<HTMLDivElement>(null);

  // Mock data - In production, fetch using useQuery with orderId
  const invoiceData: InvoiceData = {
    orderNumber: `ORD-${orderId}`,
    type: 'dine-in',
    location: 'Main Floor - T2',
    date: new Date().toLocaleString(),
    items: [
      { name: 'Paneer Butter Masala', qty: 1, rate: 280, total: 280 },
      { name: 'Garlic Naan', qty: 3, rate: 60, total: 180 },
    ],
    subtotal: 460,
    cgst: 11.5,
    sgst: 11.5,
    grandTotal: 483,
  };

  const handlePrint = () => {
    window.print();
    toast.success('Bill sent to printer');
  };

  const handleCloseOrder = () => {
    // API Call to close order goes here
    toast.success('Order closed successfully');
    navigate('/dashboard');
  };

  return (
    <PageContainer title="Billing & Invoice">
      <button 
        onClick={() => navigate(-1)}
        className="mb-4 flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft size={16} /> Back to Order
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Invoice Preview */}
        <div className="lg:col-span-8 bg-gray-50 p-8 rounded-3xl border border-gray-200 flex justify-center items-center overflow-x-auto">
          <Invoice ref={invoiceRef} data={invoiceData} />
        </div>

        {/* Action Panel */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Billing Actions</h3>
            
            <button 
              onClick={handlePrint}
              className="w-full py-3.5 bg-gray-900 hover:bg-gray-800 text-white rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors mb-3"
            >
              <Printer size={20} /> Print Invoice
            </button>
            
            <div className="h-px w-full bg-gray-100 my-4" />
            
            <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 mb-4 text-sm text-amber-800">
              Ensure the payment is collected before closing the order.
            </div>

            <button 
              onClick={handleCloseOrder}
              className="w-full py-3.5 bg-green-500 hover:bg-green-600 text-white shadow-sm shadow-green-200 rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <CheckCircle size={20} /> Collect Payment & Close Order
            </button>
          </div>
        </div>

      </div>
    </PageContainer>
  );
};
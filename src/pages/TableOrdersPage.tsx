import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { PageContainer } from '../components/PageContainer';
import { CreateOrderButton } from '../components/orders/CreateOrderButton';
import { OrderCard } from '../components/orders/OrderCard';
import type { OrderData } from '../components/orders/OrderCard';
import { MenuCategoryTabs } from '../components/orders/MenuCategoryTabs';
import { MenuItemCard } from '../components/orders/MenuItemCard';
import type { MenuItemData } from '../components/orders/MenuItemCard';
import { OrderItemsTable } from '../components/orders/OrderItemsTable';
import type { OrderItemData } from '../components/orders/OrderItemsTable';
import { OrderSummary } from '../components/orders/OrderSummary';

// --- MOCK DATA ---
const mockMenuItems: MenuItemData[] = [
  { id: 1, name: "Paneer Butter Masala", category: "Main Course", price: 280, type: "veg" },
  { id: 2, name: "Chicken Tikka", category: "Starters", price: 320, type: "non-veg" },
  { id: 3, name: "Garlic Naan", category: "Breads", price: 60, type: "veg" },
  { id: 4, name: "Fresh Lime Soda", category: "Beverages", price: 90, type: "veg" },
  { id: 5, name: "Dal Makhani", category: "Main Course", price: 240, type: "veg" },
  { id: 6, name: "Mutton Biryani", category: "Main Course", price: 450, type: "non-veg" },
];

const mockCategories = ["Starters", "Main Course", "Breads", "Beverages", "Desserts"];

const initialOrders: OrderData[] = [
  { id: 1, orderNumber: "FLR01/TBL02/ORD01", status: "active", totalItems: 3, totalAmount: 660, createdAt: "14:30" }
];

const initialOrderItems: Record<number, OrderItemData[]> = {
  1: [
    { id: 101, menuItemId: 1, name: "Paneer Butter Masala", quantity: 1, price: 280, total: 280, status: "active" },
    { id: 102, menuItemId: 3, name: "Garlic Naan", quantity: 2, price: 60, total: 120, status: "active" }
  ]
};

export const TableOrdersPage = () => {
  const { tableId } = useParams(); // E.g., '2'
  const navigate = useNavigate();

  // State
  const [orders, setOrders] = useState<OrderData[]>(initialOrders);
  const [orderItems, setOrderItems] = useState<Record<number, OrderItemData[]>>(initialOrderItems);
  const [selectedOrderId, setSelectedOrderId] = useState<number | null>(orders[0]?.id || null);
  const [activeCategory, setActiveCategory] = useState<string>(mockCategories[0]);

  // Derived Values
  const selectedOrder = orders.find(o => o.id === selectedOrderId);
  const currentItems = selectedOrderId ? (orderItems[selectedOrderId] || []) : [];
  const filteredMenu = mockMenuItems.filter(item => item.category === activeCategory);
  
  const activeItemsCount = currentItems.filter(i => i.status === 'active').reduce((acc, curr) => acc + curr.quantity, 0);
  const subtotal = currentItems.filter(i => i.status === 'active').reduce((acc, curr) => acc + curr.total, 0);
  const tax = subtotal * 0.05;
  const grandTotal = subtotal + tax;

  // Handlers
  const handleCreateOrder = () => {
    const newId = orders.length + 1;
    const newOrder: OrderData = {
      id: newId,
      orderNumber: `FLR01/TBL02/ORD0${newId}`,
      status: 'active',
      totalItems: 0,
      totalAmount: 0,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setOrders([newOrder, ...orders]);
    setOrderItems({ ...orderItems, [newId]: [] });
    setSelectedOrderId(newId);
  };

  const handleAddItem = (menuItem: MenuItemData) => {
    if (!selectedOrderId || selectedOrder?.status === 'closed') return;

    const items = [...(orderItems[selectedOrderId] || [])];
    const existingItemIndex = items.findIndex(i => i.menuItemId === menuItem.id && i.status === 'active');

    if (existingItemIndex >= 0) {
      items[existingItemIndex].quantity += 1;
      items[existingItemIndex].total = items[existingItemIndex].quantity * items[existingItemIndex].price;
    } else {
      items.push({
        id: Date.now(),
        menuItemId: menuItem.id,
        name: menuItem.name,
        quantity: 1,
        price: menuItem.price,
        total: menuItem.price,
        status: 'active'
      });
    }

    setOrderItems({ ...orderItems, [selectedOrderId]: items });
    updateOrderTotals(selectedOrderId, items);
  };

  const handleCancelItem = (itemId: number) => {
    if (!selectedOrderId) return;
    const items = [...(orderItems[selectedOrderId] || [])];
    const itemIndex = items.findIndex(i => i.id === itemId);
    if (itemIndex >= 0) {
      items[itemIndex].status = 'cancelled';
      setOrderItems({ ...orderItems, [selectedOrderId]: items });
      updateOrderTotals(selectedOrderId, items);
    }
  };

  const updateOrderTotals = (orderId: number, items: OrderItemData[]) => {
    const activeItems = items.filter(i => i.status === 'active');
    const newTotal = activeItems.reduce((acc, curr) => acc + curr.total, 0);
    const newCount = activeItems.reduce((acc, curr) => acc + curr.quantity, 0);
    
    setOrders(orders.map(o => o.id === orderId ? { 
      ...o, 
      totalAmount: newTotal + (newTotal * 0.05), // including tax placeholder
      totalItems: newCount 
    } : o));
  };

  const handleCloseOrder = () => {
    if (!selectedOrderId) return;
    setOrders(orders.map(o => o.id === selectedOrderId ? { ...o, status: 'closed' } : o));
  };

  // Header Actions
  const headerAction = (
    <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100">
      <div className="w-3 h-3 rounded-full bg-red-500" />
      <span className="font-semibold text-gray-800">Occupied</span>
      <span className="text-gray-400">|</span>
      <span className="text-sm text-gray-600 font-medium">{orders.filter(o => o.status === 'active').length} Active Orders</span>
    </div>
  );

  return (
    <PageContainer 
      title={`Table ${tableId || 'T2'} • Main Floor`} 
      action={headerAction}
    >
      <div className="flex items-center gap-4 mb-2">
        <button 
          onClick={() => navigate('/dashboard')}
          className="p-2 bg-white text-gray-600 hover:text-gray-900 rounded-lg shadow-sm border border-gray-100 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-gray-500 font-medium">Back to Floor Map</h2>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 h-[calc(100vh-14rem)] min-h-[600px]">
        
        {/* LEFT COLUMN: Orders List */}
        <div className="xl:col-span-3 flex flex-col gap-4">
          <CreateOrderButton onClick={handleCreateOrder} />
          
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex-1 overflow-y-auto">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Orders for this Table</h3>
            <div className="space-y-3">
              {orders.map(order => (
                <OrderCard 
                  key={order.id}
                  order={order}
                  isSelected={selectedOrderId === order.id}
                  onClick={setSelectedOrderId}
                />
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Active Order Details & Menu */}
        <div className="xl:col-span-9 flex flex-col lg:flex-row gap-6">
          
          {selectedOrder ? (
            <>
              {/* Menu Section (Left side of right column) */}
              <div className="flex-1 flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 p-5 overflow-hidden">
                <div className="mb-4">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Menu Selection</h3>
                  <MenuCategoryTabs 
                    categories={mockCategories} 
                    activeCategory={activeCategory} 
                    onSelect={setActiveCategory} 
                  />
                </div>
                
                <div className="flex-1 overflow-y-auto pr-2 scrollbar-hide">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-4">
                    {filteredMenu.map(item => (
                      <MenuItemCard 
                        key={item.id} 
                        item={item} 
                        onAdd={handleAddItem} 
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Cart Section (Right side of right column) */}
              <div className="w-full lg:w-[400px] flex flex-col gap-4">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex-1 flex flex-col overflow-hidden">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold text-gray-900">Current Order</h3>
                    <span className="text-sm font-medium text-amber-600 bg-amber-50 px-3 py-1 rounded-full">
                      {selectedOrder.orderNumber}
                    </span>
                  </div>
                  
                  <div className="flex-1 overflow-y-auto min-h-[200px] mb-4">
                    <OrderItemsTable 
                      items={currentItems} 
                      onCancelItem={handleCancelItem} 
                    />
                  </div>

                  <OrderSummary 
                    totalItems={activeItemsCount}
                    subtotal={subtotal}
                    tax={tax}
                    grandTotal={grandTotal}
                    isClosed={selectedOrder.status === 'closed'}
                    onGenerateBill={() => console.log("Generating bill...")}
                    onCloseOrder={handleCloseOrder}
                  />
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center text-gray-400 p-12">
              <CheckCircle2 size={48} className="mb-4 opacity-20" />
              <p className="text-lg font-medium text-gray-500">Select an order or create a new one.</p>
            </div>
          )}

        </div>
      </div>
    </PageContainer>
  );
};
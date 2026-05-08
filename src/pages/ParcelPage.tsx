// src/pages/ParcelPage.tsx
import { useState } from "react";
import { PackageOpen } from "lucide-react";
import { PageContainer } from "../components/PageContainer";
import { CreateParcelOrderButton } from "../components/parcel/CreateParcelOrderButton";
import { ParcelOrderCard } from "../components/parcel/ParcelOrderCard";
import type { ParcelOrderData } from "../components/parcel/ParcelOrderCard";
import { ParcelItemsTable } from "../components/parcel/ParcelItemsTable";
import type { ParcelItemData } from "../components/parcel/ParcelItemsTable";
import { ParcelOrderSummary } from "../components/parcel/ParcelOrderSummary";
import { MenuCategoryTabs } from "../components/orders/MenuCategoryTabs";
import { MenuItemCard } from "../components/orders/MenuItemCard";
import type { MenuItemData } from "../components/orders/MenuItemCard";

const mockMenuItems: MenuItemData[] = [
  {
    id: 1,
    name: "Paneer Butter Masala",
    category: "Main Course",
    price: 280,
    type: "veg",
  },
  {
    id: 2,
    name: "Chicken Tikka",
    category: "Starters",
    price: 320,
    type: "non-veg",
  },
  { id: 3, name: "Garlic Naan", category: "Breads", price: 60, type: "veg" },
  {
    id: 4,
    name: "Fresh Lime Soda",
    category: "Beverages",
    price: 90,
    type: "veg",
  },
  {
    id: 5,
    name: "Dal Makhani",
    category: "Main Course",
    price: 240,
    type: "veg",
  },
  {
    id: 6,
    name: "Mutton Biryani",
    category: "Main Course",
    price: 450,
    type: "non-veg",
  },
  { id: 7, name: "Gulab Jamun", category: "Desserts", price: 120, type: "veg" },
];

const mockCategories = [
  "Starters",
  "Main Course",
  "Breads",
  "Beverages",
  "Desserts",
];

const initialParcelOrders: ParcelOrderData[] = [
  {
    id: 1,
    orderNumber: "PAR/ORD01",
    status: "active",
    totalItems: 2,
    totalAmount: 400,
    createdAt: "15:45",
  },
  {
    id: 2,
    orderNumber: "PAR/ORD02",
    status: "closed",
    totalItems: 4,
    totalAmount: 850,
    createdAt: "14:20",
  },
];

const initialParcelItems: Record<number, ParcelItemData[]> = {
  1: [
    {
      id: 201,
      menuItemId: 1,
      name: "Paneer Butter Masala",
      quantity: 1,
      price: 280,
      total: 280,
      status: "active",
    },
    {
      id: 202,
      menuItemId: 7,
      name: "Gulab Jamun",
      quantity: 1,
      price: 120,
      total: 120,
      status: "active",
    },
  ],
  2: [],
};

export const ParcelPage = () => {
  const [orders, setOrders] = useState<ParcelOrderData[]>(initialParcelOrders);
  const [orderItems, setOrderItems] =
    useState<Record<number, ParcelItemData[]>>(initialParcelItems);
  const [selectedOrderId, setSelectedOrderId] = useState<number | null>(
    orders[0]?.id || null,
  );
  const [activeCategory, setActiveCategory] = useState<string>(
    mockCategories[0],
  );

  const selectedOrder = orders.find((o) => o.id === selectedOrderId);
  const currentItems = selectedOrderId ? orderItems[selectedOrderId] || [] : [];
  const filteredMenu = mockMenuItems.filter(
    (item) => item.category === activeCategory,
  );

  const activeItemsCount = currentItems
    .filter((i) => i.status === "active")
    .reduce((acc, curr) => acc + curr.quantity, 0);
  const subtotal = currentItems
    .filter((i) => i.status === "active")
    .reduce((acc, curr) => acc + curr.total, 0);
  const tax = subtotal * 0.05;
  const grandTotal = subtotal + tax;
  const activeOrdersCount = orders.filter((o) => o.status === "active").length;

  const handleCreateOrder = () => {
    const newId = Date.now();
    const newOrderNumber = `PAR/ORD${String(orders.length + 1).padStart(2, "0")}`;
    const newOrder: ParcelOrderData = {
      id: newId,
      orderNumber: newOrderNumber,
      status: "active",
      totalItems: 0,
      totalAmount: 0,
      createdAt: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setOrders([newOrder, ...orders]);
    setOrderItems({ ...orderItems, [newId]: [] });
    setSelectedOrderId(newId);
  };

  const handleAddItem = (menuItem: MenuItemData) => {
    if (!selectedOrderId || selectedOrder?.status === "closed") return;

    const items = [...(orderItems[selectedOrderId] || [])];
    const existingItemIndex = items.findIndex(
      (i) => i.menuItemId === menuItem.id && i.status === "active",
    );

    if (existingItemIndex >= 0) {
      items[existingItemIndex].quantity += 1;
      items[existingItemIndex].total =
        items[existingItemIndex].quantity * items[existingItemIndex].price;
    } else {
      items.push({
        id: Date.now(),
        menuItemId: menuItem.id,
        name: menuItem.name,
        quantity: 1,
        price: menuItem.price,
        total: menuItem.price,
        status: "active",
      });
    }

    setOrderItems({ ...orderItems, [selectedOrderId]: items });
    updateOrderTotals(selectedOrderId, items);
  };

  const handleCancelItem = (itemId: number) => {
    if (!selectedOrderId) return;
    const items = [...(orderItems[selectedOrderId] || [])];
    const itemIndex = items.findIndex((i) => i.id === itemId);
    if (itemIndex >= 0) {
      items[itemIndex].status = "cancelled";
      setOrderItems({ ...orderItems, [selectedOrderId]: items });
      updateOrderTotals(selectedOrderId, items);
    }
  };

  const updateOrderTotals = (orderId: number, items: ParcelItemData[]) => {
    const activeItems = items.filter((i) => i.status === "active");
    const newTotal = activeItems.reduce((acc, curr) => acc + curr.total, 0);
    const newCount = activeItems.reduce((acc, curr) => acc + curr.quantity, 0);

    setOrders(
      orders.map((o) =>
        o.id === orderId
          ? {
              ...o,
              totalAmount: newTotal + newTotal * 0.05,
              totalItems: newCount,
            }
          : o,
      ),
    );
  };

  const handleCloseOrder = () => {
    if (!selectedOrderId) return;
    setOrders(
      orders.map((o) =>
        o.id === selectedOrderId ? { ...o, status: "closed" } : o,
      ),
    );
  };

  const headerAction = (
    <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100">
      <div className="w-3 h-3 rounded-full bg-blue-500" />
      <span className="font-semibold text-gray-800">Parcel Queue</span>
      <span className="text-gray-400">|</span>
      <span className="text-sm text-gray-600 font-medium">
        {activeOrdersCount} Active
      </span>
    </div>
  );

  return (
    <PageContainer title="Parcel Orders" action={headerAction}>
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 h-[calc(100vh-10rem)] min-h-[600px]">
        <div className="xl:col-span-3 flex flex-col gap-4">
          <CreateParcelOrderButton onClick={handleCreateOrder} />

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex-1 overflow-y-auto">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">
              All Parcels
            </h3>
            <div className="space-y-3">
              {orders.map((order) => (
                <ParcelOrderCard
                  key={order.id}
                  order={order}
                  isSelected={selectedOrderId === order.id}
                  onClick={setSelectedOrderId}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="xl:col-span-9 flex flex-col lg:flex-row gap-6">
          {selectedOrder ? (
            <>
              <div className="flex-1 flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 p-5 overflow-hidden">
                <div className="mb-4">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    Menu Selection
                  </h3>
                  <MenuCategoryTabs
                    categories={mockCategories}
                    activeCategory={activeCategory}
                    onSelect={setActiveCategory}
                  />
                </div>

                <div className="flex-1 overflow-y-auto pr-2 scrollbar-hide">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-4">
                    {filteredMenu.map((item) => (
                      <MenuItemCard
                        key={item.id}
                        item={item}
                        onAdd={handleAddItem}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-[400px] flex flex-col gap-4">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex-1 flex flex-col overflow-hidden">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold text-gray-900">
                      Parcel Order
                    </h3>
                    <span className="text-sm font-medium text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                      {selectedOrder.orderNumber}
                    </span>
                  </div>

                  <div className="flex-1 overflow-y-auto min-h-[200px] mb-4">
                    <ParcelItemsTable
                      items={currentItems}
                      onCancelItem={handleCancelItem}
                    />
                  </div>

                  <ParcelOrderSummary
                    totalItems={activeItemsCount}
                    subtotal={subtotal}
                    tax={tax}
                    grandTotal={grandTotal}
                    isClosed={selectedOrder.status === "closed"}
                    onGenerateBill={() => {}}
                    onCloseOrder={handleCloseOrder}
                  />
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center text-gray-400 p-12">
              <PackageOpen size={48} className="mb-4 opacity-20" />
              <p className="text-lg font-medium text-gray-500">
                Select a parcel order or create a new one.
              </p>
            </div>
          )}
        </div>
      </div>
    </PageContainer>
  );
};

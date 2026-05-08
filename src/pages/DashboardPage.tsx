import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Layers, LayoutGrid, Users, ShoppingBag, Plus } from "lucide-react";
import { PageContainer } from "../components/PageContainer";
import { StatsCard } from "../components/dashboard/StatsCard";
import { FloorTabs } from "../components/dashboard/FloorTabs";
import type { Floor } from "../components/dashboard/FloorTabs";
import { TablesGrid } from "../components/dashboard/TablesGrid";
import type { TableData } from "../components/dashboard/TableCard";
// --- MOCK DATA ---
const mockFloors: Floor[] = [
  { id: 1, name: "Main Floor" },
  { id: 2, name: "Terrace" },
  { id: 3, name: "Private Dining" },
];

const mockTables: TableData[] = [
  { id: 1, tableNumber: "T1", floorId: 1, status: "occupied", activeOrders: 2 },
  { id: 2, tableNumber: "T2", floorId: 1, status: "open", activeOrders: 0 },
  { id: 3, tableNumber: "T3", floorId: 1, status: "open", activeOrders: 0 },
  { id: 4, tableNumber: "T4", floorId: 1, status: "occupied", activeOrders: 1 },
  { id: 5, tableNumber: "T5", floorId: 1, status: "open", activeOrders: 0 },
  {
    id: 6,
    tableNumber: "TR-1",
    floorId: 2,
    status: "occupied",
    activeOrders: 3,
  },
  { id: 7, tableNumber: "TR-2", floorId: 2, status: "open", activeOrders: 0 },
  {
    id: 8,
    tableNumber: "VIP-1",
    floorId: 3,
    status: "occupied",
    activeOrders: 5,
  },
];

export const DashboardPage = () => {
  const navigate = useNavigate();
  const [activeFloorId, setActiveFloorId] = useState<number>(mockFloors[0].id);

  // Derived stats
  const totalTables = mockTables.length;
  const occupiedTables = mockTables.filter(
    (t) => t.status === "occupied",
  ).length;
  const activeOrdersCount = mockTables.reduce(
    (acc, curr) => acc + curr.activeOrders,
    0,
  );

  // Filter tables by selected floor
  const visibleTables = mockTables.filter((t) => t.floorId === activeFloorId);

  const handleTableClick = (tableId: number) => {
    console.log(`Navigate to table: ${tableId}`);
    navigate(`/tables/${tableId}`);
  };

  const handleNewParcel = () => {
    console.log("Create new parcel order");
    // Future: navigate(`/parcel/new`)
  };

  const dashboardActions = (
    <button
      onClick={handleNewParcel}
      className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-semibold flex items-center gap-2 shadow-sm shadow-blue-200 transition-colors"
    >
      <Plus size={20} />
      <span>New Parcel Order</span>
    </button>
  );

  return (
    <PageContainer title="Floor Management" action={dashboardActions}>
      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Floors"
          value={mockFloors.length}
          icon={<Layers size={24} />}
          iconBgColor="bg-purple-100"
          iconColor="text-purple-600"
        />
        <StatsCard
          title="Total Tables"
          value={totalTables}
          icon={<LayoutGrid size={24} />}
          iconBgColor="bg-blue-100"
          iconColor="text-blue-600"
        />
        <StatsCard
          title="Occupied Tables"
          value={occupiedTables}
          icon={<Users size={24} />}
          iconBgColor="bg-red-100"
          iconColor="text-red-600"
        />
        <StatsCard
          title="Active Orders"
          value={activeOrdersCount}
          icon={<ShoppingBag size={24} />}
          iconBgColor="bg-amber-100"
          iconColor="text-amber-600"
        />
      </div>

      <div className="h-px bg-gray-200 w-full my-4" />

      {/* Floor Selection */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 className="text-lg font-bold text-gray-800">Select Floor</h3>
          <FloorTabs
            floors={mockFloors}
            activeFloorId={activeFloorId}
            onSelect={setActiveFloorId}
          />
        </div>

        {/* Tables Grid */}
        <TablesGrid
          tables={visibleTables}
          floors={mockFloors}
          onTableClick={handleTableClick}
        />
      </div>
    </PageContainer>
  );
};

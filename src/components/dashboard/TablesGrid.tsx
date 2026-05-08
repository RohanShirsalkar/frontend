import { TableCard } from "./TableCard";
import type { Floor } from "./FloorTabs";

interface TableData {
  id: number;
  floorId: number;
  tableNumber: any;
  status: any;
  activeOrders: any;
  currentAmount: any;
  lastActivity: any;
  [key: string]: any;
}

interface TablesGridProps {
  tables: TableData[];
  floors: Floor[];
  onTableClick: (tableId: number) => void;
}

export const TablesGrid = ({
  tables,
  floors,
  onTableClick,
}: TablesGridProps) => {
  if (tables.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 border-dashed p-12 text-center">
        <p className="text-gray-500 text-lg">No tables found for this floor.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {tables.map((table) => {
        const floorName =
          floors.find((f) => f.id === table.floorId)?.name || "Unknown Floor";
        return (
          <TableCard
            key={table.id}
            table={table}
            floorName={floorName}
            onClick={onTableClick}
          />
        );
      })}
    </div>
  );
};

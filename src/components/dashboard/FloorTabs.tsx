export interface Floor {
  id: number;
  name: string;
}

interface FloorTabsProps {
  floors: Floor[];
  activeFloorId: number;
  onSelect: (id: number) => void;
}

export const FloorTabs = ({ floors, activeFloorId, onSelect }: FloorTabsProps) => {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {floors.map((floor) => (
        <button
          key={floor.id}
          onClick={() => onSelect(floor.id)}
          className={`px-6 py-2.5 rounded-xl font-medium transition-all duration-200 shadow-sm ${
            activeFloorId === floor.id
              ? 'bg-amber-500 text-white border-transparent'
              : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 hover:text-gray-900'
          }`}
        >
          {floor.name}
        </button>
      ))}
    </div>
  );
};
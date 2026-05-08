interface MasterTabsProps {
  tabs: string[];
  activeTab: string;
  onSelect: (tab: string) => void;
}

export const MasterTabs = ({ tabs, activeTab, onSelect }: MasterTabsProps) => {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide border-b border-gray-200">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onSelect(tab)}
          className={`whitespace-nowrap px-6 py-3 font-medium text-sm transition-all border-b-2 ${
            activeTab === tab
              ? "border-amber-500 text-amber-600"
              : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

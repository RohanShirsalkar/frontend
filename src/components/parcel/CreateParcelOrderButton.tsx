// src/components/parcel/CreateParcelOrderButton.tsx
import { Plus, Package } from 'lucide-react';

interface CreateParcelOrderButtonProps {
  onClick: () => void;
}

export const CreateParcelOrderButton = ({ onClick }: CreateParcelOrderButtonProps) => {
  return (
    <button
      onClick={onClick}
      className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-3.5 px-4 font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm shadow-blue-200"
    >
      <Plus size={20} />
      <Package size={20} />
      <span>Create Parcel Order</span>
    </button>
  );
};
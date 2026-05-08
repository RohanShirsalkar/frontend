import { Plus } from 'lucide-react';

interface CreateOrderButtonProps {
  onClick: () => void;
}

export const CreateOrderButton = ({ onClick }: CreateOrderButtonProps) => {
  return (
    <button
      onClick={onClick}
      className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-3.5 px-4 font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm shadow-blue-200"
    >
      <Plus size={20} />
      <span>Create New Order</span>
    </button>
  );
};
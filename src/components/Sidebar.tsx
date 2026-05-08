import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  History,
  Database,
  Package,
  Settings,
  ChevronDown,
  X,
  ChefHat,
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export const Sidebar = ({ isOpen, setIsOpen }: SidebarProps) => {
  const [isMastersOpen, setIsMastersOpen] = useState(false);

  const location = useLocation();
  const { user } = useAuth();

  const navItemClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
      isActive
        ? 'bg-amber-500 text-gray-900 font-semibold shadow-sm'
        : 'text-gray-300 hover:bg-gray-800 hover:text-white'
    }`;

  const subNavItemClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-2 ml-9 rounded-lg transition-all duration-200 text-sm ${
      isActive
        ? 'text-amber-500 font-medium'
        : 'text-gray-400 hover:text-white'
    }`;

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen w-64 bg-gray-900 text-white z-40 transition-transform duration-300 ease-in-out lg:translate-x-0 flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6">
          <div className="flex items-center gap-3 text-amber-500">
            <ChefHat size={32} />
            <span className="text-xl font-bold tracking-wide text-white">
              RestoPOS
            </span>
          </div>

          <button
            onClick={() => setIsOpen(false)}
            className="lg:hidden text-gray-400 hover:text-white"
          >
            <X size={24} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
          
          {/* Dashboard */}
          <NavLink
            to="/dashboard"
            className={navItemClass}
            onClick={() => setIsOpen(false)}
          >
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </NavLink>

          {/* History */}
          <NavLink
            to="/history"
            className={navItemClass}
            onClick={() => setIsOpen(false)}
          >
            <History size={20} />
            <span>History</span>
          </NavLink>

          {/* Masters - Only Admin */}
          {user?.role === 'admin' && (
            <div className="space-y-1">
              <button
                onClick={() => setIsMastersOpen(!isMastersOpen)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 ${
                  location.pathname.includes('/masters')
                    ? 'text-amber-500'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Database size={20} />
                  <span>Masters</span>
                </div>

                <ChevronDown
                  size={16}
                  className={`transition-transform duration-200 ${
                    isMastersOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isMastersOpen && (
                <div className="space-y-1 mt-1">
                  <NavLink
                    to="/masters/menu"
                    className={subNavItemClass}
                    onClick={() => setIsOpen(false)}
                  >
                    Menu Items
                  </NavLink>

                  <NavLink
                    to="/masters/categories"
                    className={subNavItemClass}
                    onClick={() => setIsOpen(false)}
                  >
                    Categories
                  </NavLink>

                  <NavLink
                    to="/masters/floors"
                    className={subNavItemClass}
                    onClick={() => setIsOpen(false)}
                  >
                    Floors
                  </NavLink>

                  <NavLink
                    to="/masters/users"
                    className={subNavItemClass}
                    onClick={() => setIsOpen(false)}
                  >
                    Users
                  </NavLink>
                </div>
              )}
            </div>
          )}

          {/* Parcel Orders */}
          <NavLink
            to="/parcel"
            className={navItemClass}
            onClick={() => setIsOpen(false)}
          >
            <Package size={20} />
            <span>Parcel Orders</span>
          </NavLink>

          {/* Settings */}
          <NavLink
            to="/settings"
            className={navItemClass}
            onClick={() => setIsOpen(false)}
          >
            <Settings size={20} />
            <span>Settings</span>
          </NavLink>
        </nav>
      </aside>
    </>
  );
};
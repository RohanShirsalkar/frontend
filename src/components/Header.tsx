import { Menu, LogOut, User as UserIcon } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

interface HeaderProps {
  onMenuClick: () => void;
}

export const Header = ({ onMenuClick }: HeaderProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const getPageTitle = () => {
    const path = location.pathname.split('/')[1];
    if (!path) return 'Dashboard';
    return path.charAt(0).toUpperCase() + path.slice(1);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-20 bg-white shadow-sm border-b border-gray-100 h-16">
      <div className="flex items-center justify-between px-4 lg:px-8 h-full">
        
        {/* Left Section */}
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <Menu size={24} />
          </button>

          <h1 className="text-xl font-semibold text-gray-800">
            {getPageTitle()}
          </h1>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-3">
            <div className="text-right">
              {/* Dynamic User Data */}
              <p className="text-sm font-medium text-gray-900">
                {user?.name || 'Loading...'}
              </p>

              <span
                className={`inline-block px-2 py-0.5 mt-0.5 text-xs font-semibold rounded-md capitalize ${
                  user?.role === 'admin'
                    ? 'bg-purple-100 text-purple-800'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {user?.role || 'User'}
              </span>
            </div>

            <div className="h-10 w-10 rounded-full bg-gray-900 text-white flex items-center justify-center shadow-sm">
              <UserIcon size={20} />
            </div>
          </div>

          <div className="h-6 w-px bg-gray-200 hidden md:block"></div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-gray-500 hover:text-red-600 transition-colors"
          >
            <LogOut size={20} />
            <span className="hidden md:inline text-sm font-medium">
              Logout
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
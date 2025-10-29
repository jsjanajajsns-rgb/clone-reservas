import React from 'react';
import { User, LogOut, Settings, Calendar, Home, UserCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface HeaderProps {
  currentView: string;
  onViewChange: (view: string) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, onViewChange }) => {
  const { user, logout } = useAuth();

  if (!user) return null;

  const navigationItems = user.role === 'admin'
    ? [
        { id: 'dashboard', label: 'Inicio', icon: Home },
        { id: 'spaces', label: 'Espacios', icon: Calendar },
        { id: 'calendar', label: 'Calendario', icon: Calendar },
        { id: 'all-reservations', label: 'Todas las Reservas', icon: Calendar },
        { id: 'profile', label: 'Mi Perfil', icon: UserCircle },
        { id: 'admin-panel', label: 'Panel Admin', icon: Settings },
      ]
    : [
        { id: 'dashboard', label: 'Inicio', icon: Home },
        { id: 'spaces', label: 'Espacios', icon: Calendar },
        { id: 'calendar', label: 'Calendario', icon: Calendar },
        { id: 'my-reservations', label: 'Mis Reservas', icon: Calendar },
        { id: 'profile', label: 'Mi Perfil', icon: UserCircle },
      ];

  return (
    <header className="bg-white shadow-sm border-b border-neutral-200 sticky top-0 z-40">
      <div className="section-container">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <button
              onClick={() => onViewChange('dashboard')}
              className="flex items-center space-x-2 group"
            >
              <div className="bg-blue-600 p-1.5 rounded-lg group-hover:bg-blue-700 transition-colors">
                <Calendar className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-lg font-bold text-neutral-900 hidden sm:block">
                Espacios Comunitarios
              </h1>
            </button>

            <nav className="hidden lg:flex items-center space-x-1">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onViewChange(item.id)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'text-blue-600 bg-blue-50'
                        : 'text-neutral-700 hover:text-blue-600 hover:bg-neutral-50'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center space-x-3">
            <div className="hidden md:flex items-center space-x-3 px-3 py-1.5 bg-neutral-50 rounded-lg">
              <div className={`badge ${
                user.role === 'admin'
                  ? 'badge-primary'
                  : 'badge-success'
              }`}>
                {user.role === 'admin' ? 'Admin' : 'Usuario'}
              </div>
              <div className="flex items-center space-x-2">
                <User className="h-4 w-4 text-neutral-500" />
                <span className="text-sm font-medium text-neutral-700">
                  {user.fullName}
                </span>
              </div>
            </div>

            <button
              onClick={logout}
              className="btn-ghost px-3 py-2"
              aria-label="Cerrar sesión"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline ml-2">Salir</span>
            </button>
          </div>
        </div>
      </div>

      <div className="lg:hidden border-t border-neutral-200 bg-neutral-50">
        <div className="section-container py-2">
          <div className="grid grid-cols-2 gap-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onViewChange(item.id)}
                  className={`flex items-center justify-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'text-blue-600 bg-blue-50 shadow-sm'
                      : 'text-neutral-700 hover:bg-neutral-100'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
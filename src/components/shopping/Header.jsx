import React from 'react';
import { ShoppingCart, LogOut, History } from 'lucide-react';
import { useAuthContext } from '../../context/AuthContext';
import { Button } from '../common/Button';

export const Header = ({ cartCount, onCartClick, onOrdersClick, onLogout }) => {
  const { user } = useAuthContext();

  return (
    <header className="bg-white shadow-xl sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-purple-500 to-indigo-600 p-2 rounded-lg">
            <ShoppingCart size={24} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">ShopHub</h1>
            <p className="text-xs text-gray-500">Welcome, {user?.username}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <Button
            variant="success"
            onClick={onCartClick}
            className="relative flex items-center gap-2"
          >
            <ShoppingCart size={18} />
            Cart
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Button>

          <Button
            variant="secondary"
            onClick={onOrdersClick}
            className="flex items-center gap-2"
          >
            <History size={18} />
            Orders
          </Button>

          <Button
            variant="danger"
            onClick={onLogout}
            className="flex items-center gap-2"
          >
            <LogOut size={18} />
            Logout
          </Button>
        </div>
      </div>
    </header>
  );
};
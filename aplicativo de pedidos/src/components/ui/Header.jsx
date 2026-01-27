import React from 'react';
import { MapPin, ChevronDown, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const { cartCount } = useCart();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 bg-white z-40 px-4 py-3 shadow-sm pt-safe">
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-xs text-gray-500 font-medium">Entregar em</span>
          <div className="flex items-center space-x-1 text-gray-900 font-bold cursor-pointer">
            <span className="truncate max-w-[200px]">Rua do Porto, 123</span>
            <ChevronDown size={16} className="text-primary" />
          </div>
        </div>

        {cartCount > 0 && (
          <button
            onClick={() => navigate('/cart')}
            className="relative p-2 text-primary"
          >
            <ShoppingBag size={24} />
            <span className="absolute top-0 right-0 bg-primary text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
              {cartCount}
            </span>
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;

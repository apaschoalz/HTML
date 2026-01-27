import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Search, FileText, User, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const BottomNav = () => {
  const { cartCount } = useCart();

  const navItems = [
    { icon: Home, label: 'Início', path: '/' },
    { icon: Search, label: 'Busca', path: '/search' },
    { icon: FileText, label: 'Pedidos', path: '/orders' },
    { icon: User, label: 'Perfil', path: '/profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 pb-safe z-50">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center w-full h-full space-y-1 ${
                isActive ? 'text-gray-900' : 'text-gray-400'
              }`
            }
          >
            <item.icon size={24} strokeWidth={2.5} />
            <span className="text-[10px] font-medium">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;

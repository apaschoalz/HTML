import React from 'react';
import { Link } from 'react-router-dom';
import { Moon } from 'lucide-react';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100/50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between relative">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 z-10">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-sm">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-5 h-5">
                <path d="M7 7h10L7 17h10" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="font-bold text-xl tracking-tight text-gray-900">
            Zeve <span className="text-blue-600">Hub</span>
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center absolute left-1/2 -translate-x-1/2">
          <Link to="/" className="text-gray-600 font-medium hover:text-blue-600 transition-colors">
            Início
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4 z-10">
          <button className="p-2 text-gray-500 hover:text-gray-900 transition-colors">
            <Moon size={20} />
          </button>

          <Link to="/register" className="text-sm font-medium text-gray-600 hover:text-gray-900 hidden sm:block">
            Criar Conta
          </Link>

          <Link to="/login" className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition-colors shadow-lg shadow-blue-600/20">
            Entrar
          </Link>
        </div>
      </div>
    </header>
  );
}

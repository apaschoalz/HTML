import React from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, PieChart, Activity, Settings, LogOut, Bell } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-gray-200">
           <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-sm">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-5 h-5">
                    <path d="M7 7h10L7 17h10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </div>
            <span className="font-bold text-xl tracking-tight text-gray-900">
                Zeve <span className="text-blue-600">Hub</span>
            </span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-blue-600 bg-blue-50 rounded-lg font-medium">
            <BarChart3 size={20} />
            Visão Geral
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg font-medium transition-colors">
            <PieChart size={20} />
            Carteira
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg font-medium transition-colors">
            <Activity size={20} />
            Robôs
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg font-medium transition-colors">
            <Settings size={20} />
            Configurações
          </a>
        </nav>

        <div className="p-4 border-t border-gray-200">
          <Link to="/" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg font-medium transition-colors">
            <LogOut size={20} />
            Sair
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 md:px-8">
          <h1 className="text-xl font-bold text-gray-900">Visão Geral</h1>
          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
            <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold border border-blue-200">
              JD
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-gray-500">Saldo Total</h3>
                <span className="p-2 bg-green-100 text-green-600 rounded-lg">
                  <Activity size={16} />
                </span>
              </div>
              <p className="text-2xl font-bold text-gray-900">R$ 142.350,00</p>
              <div className="flex items-center gap-1 mt-2 text-sm text-green-600">
                <span>+12.5%</span>
                <span className="text-gray-400">este mês</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-gray-500">Lucro Líquido</h3>
                <span className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                  <BarChart3 size={16} />
                </span>
              </div>
              <p className="text-2xl font-bold text-gray-900">R$ 8.420,00</p>
              <div className="flex items-center gap-1 mt-2 text-sm text-green-600">
                <span>+5.2%</span>
                <span className="text-gray-400">este mês</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-gray-500">Robôs Ativos</h3>
                <span className="p-2 bg-purple-100 text-purple-600 rounded-lg">
                  <PieChart size={16} />
                </span>
              </div>
              <p className="text-2xl font-bold text-gray-900">8 / 12</p>
              <div className="flex items-center gap-1 mt-2 text-sm text-gray-400">
                <span>Todos operando normalmente</span>
              </div>
            </div>
          </div>

          {/* Chart Placeholder */}
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm mb-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-gray-900">Performance do Portfólio</h3>
              <select className="text-sm border-gray-200 rounded-lg text-gray-600 focus:ring-blue-500 focus:border-blue-500">
                <option>Últimos 30 dias</option>
                <option>Últimos 6 meses</option>
                <option>Este ano</option>
              </select>
            </div>
            <div className="h-64 flex items-end justify-between gap-2 px-2">
               {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 50, 95].map((height, i) => (
                   <div key={i} className="w-full bg-blue-50 rounded-t-sm relative group">
                        <div
                            style={{ height: `${height}%` }}
                            className="absolute bottom-0 w-full bg-blue-500 rounded-t-sm transition-all duration-500 hover:bg-blue-600"
                        ></div>
                   </div>
               ))}
            </div>
             <div className="flex justify-between mt-4 text-xs text-gray-400 uppercase font-medium">
                <span>Jan</span><span>Fev</span><span>Mar</span><span>Abr</span><span>Mai</span><span>Jun</span>
                <span>Jul</span><span>Ago</span><span>Set</span><span>Out</span><span>Nov</span><span>Dez</span>
             </div>
          </div>
        </main>
      </div>
    </div>
  );
}

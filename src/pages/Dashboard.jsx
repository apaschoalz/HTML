import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BarChart3, PieChart, Activity, Settings, LogOut, Bell, Users, Check, X, Wallet, Bot } from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [activeView, setActiveView] = useState('overview');
  const [pendingUsers, setPendingUsers] = useState([]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('zevehub_currentUser'));
    if (!user) {
        navigate('/login');
    } else {
        setCurrentUser(user);
    }

    // Load pending users if admin
    if (user && user.role === 'admin') {
        loadPendingUsers();
    }
  }, [navigate, activeView]);

  const loadPendingUsers = () => {
    const users = JSON.parse(localStorage.getItem('zevehub_users') || '[]');
    setPendingUsers(users.filter(u => u.status === 'pending'));
  };

  const handleApprove = (userId) => {
    const users = JSON.parse(localStorage.getItem('zevehub_users') || '[]');
    const updatedUsers = users.map(u => {
        if (u.id === userId) return { ...u, status: 'active' };
        return u;
    });
    localStorage.setItem('zevehub_users', JSON.stringify(updatedUsers));
    loadPendingUsers();
  };

  const handleReject = (userId) => {
    const users = JSON.parse(localStorage.getItem('zevehub_users') || '[]');
    const updatedUsers = users.map(u => {
        if (u.id === userId) return { ...u, status: 'rejected' };
        return u;
    });
    localStorage.setItem('zevehub_users', JSON.stringify(updatedUsers));
    loadPendingUsers();
  };

  const handleLogout = () => {
      localStorage.removeItem('zevehub_currentUser');
      navigate('/');
  };

  if (!currentUser) return null;

  const SidebarItem = ({ id, icon: Icon, label }) => (
      <button
        onClick={() => setActiveView(id)}
        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-colors ${activeView === id ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:bg-gray-50'}`}
      >
        <Icon size={20} />
        {label}
      </button>
  );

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
          <SidebarItem id="overview" icon={BarChart3} label="Visão Geral" />
          <SidebarItem id="wallet" icon={Wallet} label="Carteira" />
          <SidebarItem id="robots" icon={Bot} label="Robôs" />
          <SidebarItem id="settings" icon={Settings} label="Configurações" />

          {currentUser.role === 'admin' && (
             <div className="pt-4 mt-4 border-t border-gray-100">
                <p className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Admin</p>
                <SidebarItem id="admin" icon={Users} label="Aprovações" />
                {pendingUsers.length > 0 && (
                    <span className="absolute left-52 mt-[-38px] bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                        {pendingUsers.length}
                    </span>
                )}
             </div>
          )}
        </nav>

        <div className="p-4 border-t border-gray-200">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg font-medium transition-colors">
            <LogOut size={20} />
            Sair
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 md:px-8">
          <h1 className="text-xl font-bold text-gray-900">
            {activeView === 'overview' && 'Visão Geral'}
            {activeView === 'wallet' && 'Carteira'}
            {activeView === 'robots' && 'Robôs'}
            {activeView === 'settings' && 'Configurações'}
            {activeView === 'admin' && 'Aprovações Pendentes'}
          </h1>
          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
            <div className="flex items-center gap-3">
                <div className="text-right hidden md:block">
                    <p className="text-sm font-medium text-gray-900">{currentUser.name}</p>
                    <p className="text-xs text-gray-500">{currentUser.role === 'admin' ? 'Administrador' : 'Usuário'}</p>
                </div>
                <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold border border-blue-200">
                {currentUser.name.charAt(0).toUpperCase()}
                </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto">

          {/* OVERVIEW VIEW */}
          {activeView === 'overview' && (
            <>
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
            </>
          )}

          {/* ADMIN VIEW */}
          {activeView === 'admin' && currentUser.role === 'admin' && (
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-200">
                    <h2 className="text-lg font-bold text-gray-900">Solicitações de Cadastro</h2>
                    <p className="text-sm text-gray-500">Aprove ou rejeite novos usuários na plataforma.</p>
                </div>
                {pendingUsers.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">
                        <Users size={48} className="mx-auto mb-4 text-gray-300" />
                        <p>Nenhuma solicitação pendente.</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nome</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {pendingUsers.map((user) => (
                                    <tr key={user.id}>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold mr-3">
                                                    {user.name.charAt(0).toUpperCase()}
                                                </div>
                                                <div className="text-sm font-medium text-gray-900">{user.name}</div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {user.email}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                                                Pendente
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <button
                                                onClick={() => handleApprove(user.id)}
                                                className="text-green-600 hover:text-green-900 mr-4 font-bold inline-flex items-center gap-1"
                                            >
                                                <Check size={16} /> Aprovar
                                            </button>
                                            <button
                                                onClick={() => handleReject(user.id)}
                                                className="text-red-600 hover:text-red-900 font-bold inline-flex items-center gap-1"
                                            >
                                                <X size={16} /> Rejeitar
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
              </div>
          )}

          {/* PLACEHOLDER VIEWS */}
          {activeView === 'wallet' && (
              <div className="flex flex-col items-center justify-center h-96 bg-white rounded-xl border border-gray-200 shadow-sm text-gray-500">
                  <Wallet size={48} className="mb-4 text-gray-300" />
                  <h2 className="text-xl font-bold text-gray-900">Carteira</h2>
                  <p>Funcionalidade em desenvolvimento.</p>
              </div>
          )}
           {activeView === 'robots' && (
              <div className="flex flex-col items-center justify-center h-96 bg-white rounded-xl border border-gray-200 shadow-sm text-gray-500">
                  <Bot size={48} className="mb-4 text-gray-300" />
                  <h2 className="text-xl font-bold text-gray-900">Robôs</h2>
                  <p>Gerenciamento de robôs em desenvolvimento.</p>
              </div>
          )}
           {activeView === 'settings' && (
              <div className="flex flex-col items-center justify-center h-96 bg-white rounded-xl border border-gray-200 shadow-sm text-gray-500">
                  <Settings size={48} className="mb-4 text-gray-300" />
                  <h2 className="text-xl font-bold text-gray-900">Configurações</h2>
                  <p>Painel de configurações em desenvolvimento.</p>
              </div>
          )}

        </main>
      </div>
    </div>
  );
}

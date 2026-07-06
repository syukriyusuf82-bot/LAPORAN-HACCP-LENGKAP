import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { ShieldCheck, FileText, LayoutDashboard, Settings, LogOut } from 'lucide-react';
import { useAuth } from './AuthContext';

export function MainLayout() {
  const location = useLocation();
  const { profile, logout } = useAuth();
  
  const navItems = [
    { path: '/', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { path: '/report', label: 'Laporan HACCP Profesional', icon: <FileText size={18} /> },
  ];

  if (profile?.role === 'ADMIN') {
    navItems.push({ path: '/admin', label: 'Panel Admin', icon: <Settings size={18} /> });
  }

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="bg-white border-b border-gray-200 shadow-sm print:hidden sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <div className="flex-shrink-0 flex items-center">
                <ShieldCheck className="h-8 w-8 text-blue-600" />
                <span className="ml-2 text-xl font-bold text-gray-900">HACCP Pro</span>
              </div>
              <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                {navItems.map((item) => {
                  const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors ${
                        isActive 
                          ? 'border-blue-600 text-blue-600' 
                          : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-900'
                      }`}
                    >
                      <span className="mr-2">{item.icon}</span>
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-sm text-gray-600 hidden sm:block">
                {profile?.email}
              </div>
              <button 
                onClick={logout}
                className="text-gray-500 hover:bg-gray-100 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2 transition-colors"
              >
                <LogOut size={18} /> 
                <span className="hidden sm:inline">Keluar</span>
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      <main className="flex-1 w-full bg-slate-50">
        <Outlet />
      </main>
    </div>
  );
}

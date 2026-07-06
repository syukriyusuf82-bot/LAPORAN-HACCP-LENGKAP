import React from 'react';
import { useAuth } from './AuthContext';
import { Clock, LogOut } from 'lucide-react';

export function PendingApproval() {
  const { logout } = useAuth();
  
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md flex flex-col items-center">
        <Clock className="h-16 w-16 text-yellow-500 mb-4" />
        <h2 className="text-center text-3xl font-extrabold text-gray-900">
          Menunggu Persetujuan
        </h2>
        <p className="mt-4 text-center text-sm text-gray-600 bg-yellow-50 p-4 rounded-md border border-yellow-200">
          Akun Anda sedang ditinjau oleh Admin. Silakan hubungi administrator jika Anda memerlukan akses segera.
        </p>
        <button 
          onClick={logout}
          className="mt-8 flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          <LogOut size={16} /> Keluar
        </button>
      </div>
    </div>
  );
}

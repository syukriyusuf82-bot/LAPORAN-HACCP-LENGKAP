import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, ShieldCheck, ArrowRight } from 'lucide-react';

export function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 h-full">
      <div className="text-center py-10">
        <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl tracking-tight">
          Sistem Manajemen HACCP
        </h1>
        <p className="mt-5 max-w-xl mx-auto text-xl text-gray-500">
          Buat laporan HACCP Profesional dan kelola pengguna dalam satu platform terpadu.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 max-w-4xl mx-auto">
        <div className="bg-white overflow-hidden shadow-lg rounded-xl border border-gray-100 hover:shadow-xl transition-shadow flex flex-col">
          <div className="p-8 flex-1">
            <div className="flex items-center justify-center h-16 w-16 rounded-xl bg-blue-100 text-blue-600 mb-6">
              <FileText size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Laporan HACCP</h3>
            <p className="text-gray-500 leading-relaxed">
              Alat editor komprehensif untuk menyusun laporan Hazard Analysis Critical Control Point, dilengkapi dengan integrasi asisten AI untuk mempermudah identifikasi potensi bahaya dan CCP Plan.
            </p>
          </div>
          <div className="bg-gray-50 px-8 py-5 border-t border-gray-100">
            <Link to="/report" className="flex items-center text-blue-700 font-semibold hover:text-blue-800 transition-colors">
              Mulai Membuat Laporan <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow-lg rounded-xl border border-gray-100 hover:shadow-xl transition-shadow flex flex-col">
          <div className="p-8 flex-1">
            <div className="flex items-center justify-center h-16 w-16 rounded-xl bg-indigo-100 text-indigo-600 mb-6">
              <ShieldCheck size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Panel Admin</h3>
            <p className="text-gray-500 leading-relaxed">
              Dashboard khusus untuk mengelola akun pengguna, tenant, lisensi, serta memantau status kesehatan sistem secara menyeluruh. Hanya bisa diakses oleh admin utama.
            </p>
          </div>
          <div className="bg-gray-50 px-8 py-5 border-t border-gray-100">
            <Link to="/admin" className="flex items-center text-indigo-700 font-semibold hover:text-indigo-800 transition-colors">
              Masuk ke Panel Admin <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

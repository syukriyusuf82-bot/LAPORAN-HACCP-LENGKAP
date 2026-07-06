import React, { useEffect, useState } from 'react';
import { Users, Activity, Clock, ShieldCheck, Trash2, Search, RefreshCw, CheckCircle2, Settings } from 'lucide-react';
import { collection, onSnapshot, query, updateDoc, doc, deleteDoc } from 'firebase/firestore';
import { db } from './firebase';
import { UserProfile } from './AuthContext';

export function AdminPanel() {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [search, setSearch] = useState('');
  
  useEffect(() => {
    const q = query(collection(db, 'users'));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const usersData: UserProfile[] = [];
      querySnapshot.forEach((doc) => {
        usersData.push(doc.data() as UserProfile);
      });
      setUsers(usersData);
    });
    return unsubscribe;
  }, []);

  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.status === 'AKTIF').length;
  const recentLogins = users.filter(u => {
    if (!u.lastLogin) return false;
    const loginTime = new Date(u.lastLogin).getTime();
    const now = new Date().getTime();
    return (now - loginTime) < (24 * 60 * 60 * 1000);
  }).length;

  const filteredUsers = users.filter(u => 
    u.email.toLowerCase().includes(search.toLowerCase()) || 
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.sppg.toLowerCase().includes(search.toLowerCase())
  );

  const handleUpdateStatus = async (uid: string, currentStatus: string) => {
    const newStatus = currentStatus === 'AKTIF' ? 'PENDING' : 'AKTIF';
    await updateDoc(doc(db, 'users', uid), { status: newStatus });
  };

  const handleUpdateRole = async (uid: string, currentRole: string) => {
    const newRole = currentRole === 'ADMIN' ? 'USER' : 'ADMIN';
    if(confirm(`Yakin mengubah peran menjadi ${newRole}?`)) {
       await updateDoc(doc(db, 'users', uid), { role: newRole });
    }
  };

  const handleDelete = async (uid: string) => {
    if (confirm('Yakin ingin menghapus pengguna ini secara permanen?')) {
      await deleteDoc(doc(db, 'users', uid));
    }
  };

  return (
    <div className="h-full bg-slate-50 flex flex-col p-4 sm:p-6 lg:p-8 max-w-[1400px] mx-auto w-full">
      {/* Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-4 mb-8">
        <div className="bg-white overflow-hidden shadow-sm border border-gray-100 rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-blue-50 rounded-full text-blue-500">
            <Users size={24} />
          </div>
          <div>
            <div className="text-sm font-medium text-gray-500">Total Pengguna</div>
            <div className="text-2xl font-bold text-gray-900">{totalUsers}</div>
          </div>
        </div>
        <div className="bg-white overflow-hidden shadow-sm border border-gray-100 rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-full text-green-500">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <div className="text-sm font-medium text-gray-500">Pengguna Aktif</div>
            <div className="text-2xl font-bold text-gray-900">{activeUsers}</div>
          </div>
        </div>
        <div className="bg-white overflow-hidden shadow-sm border border-gray-100 rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-purple-50 rounded-full text-purple-500">
            <Clock size={24} />
          </div>
          <div>
            <div className="text-sm font-medium text-gray-500">Login 24 Jam Terakhir</div>
            <div className="text-2xl font-bold text-gray-900">{recentLogins}</div>
          </div>
        </div>
        <div className="bg-white overflow-hidden shadow-sm border border-gray-100 rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-teal-50 rounded-full text-teal-500">
            <Activity size={24} />
          </div>
          <div>
            <div className="text-sm font-medium text-gray-500">Status Sistem</div>
            <div className="text-2xl font-bold text-teal-600">Healthy</div>
          </div>
        </div>
      </div>

      {/* Tabs / Menu Actions */}
      <div className="flex gap-6 border-b border-gray-200 mb-6">
        <button className="text-blue-600 font-bold border-b-2 border-blue-600 pb-2 px-1 flex items-center gap-2">
          <Users size={18} /> Manajemen Pengguna
        </button>
        <button className="text-gray-500 font-medium pb-2 px-1 hover:text-gray-700 flex items-center gap-2">
          <Clock size={18} /> Riwayat Login
        </button>
        <button className="text-gray-500 font-medium pb-2 px-1 hover:text-gray-700 flex items-center gap-2">
          <Settings size={18} /> Sistem Diagnostik
        </button>
      </div>

      {/* User Management */}
      <div className="bg-white shadow-sm border border-gray-200 rounded-xl overflow-hidden flex-1 flex flex-col">
        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <div className="relative max-w-md w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Cari berdasarkan email, nama, atau instansi..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-md leading-5 bg-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-colors shadow-sm"
            />
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-rose-50 text-rose-600 hover:bg-rose-100 rounded-md text-sm font-medium flex items-center gap-2 transition-colors border border-rose-100">
              <Trash2 size={16} /> Bersihkan Data USER
            </button>
            <button className="px-4 py-2 bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 rounded-md text-sm font-medium flex items-center gap-2 transition-colors shadow-sm">
              <RefreshCw size={16} /> Segarkan Data
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 text-left">EMAIL / TENANT ID</th>
                <th className="px-6 py-4 text-left">DATA DIRI & SPPG</th>
                <th className="px-6 py-4 text-center">PERAN</th>
                <th className="px-6 py-4 text-center">STATUS PERSETUJUAN</th>
                <th className="px-6 py-4 text-center">BERAKHIR PADA</th>
                <th className="px-6 py-4 text-center">LOGIN TERAKHIR</th>
                <th className="px-6 py-4 text-center">AKSI</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredUsers.map((user) => (
                <tr key={user.uid} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2 text-sm font-medium text-gray-900">
                      <div className="w-6 h-6 rounded-md bg-gray-100 flex items-center justify-center">
                        <ShieldCheck size={14} className="text-gray-500" />
                      </div>
                      {user.email}
                    </div>
                    <div className="text-xs text-gray-400 mt-1 ml-8">admin_{user.email.split('@')[0]}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-bold text-gray-900 flex items-center gap-1">
                      <Users size={14} className="text-gray-400" /> {user.name}
                    </div>
                    <div className="text-xs text-gray-500 mt-1 flex flex-col gap-0.5">
                      <div>Profesi: <span className="font-semibold text-gray-700">{user.profesi}</span></div>
                      <div className="flex items-center gap-1 text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded w-fit mt-0.5">
                         <ShieldCheck size={10} /> {user.sppg}
                      </div>
                      <div className="text-gray-400 mt-0.5">WA: {user.wa}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <button 
                      onClick={() => handleUpdateRole(user.uid, user.role)}
                      className={`px-2.5 py-1 inline-flex text-xs leading-5 font-bold rounded ${
                      user.role === 'ADMIN' ? 'bg-purple-100 text-purple-700 hover:bg-purple-200' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}>
                      {user.role}
                    </button>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <button 
                      onClick={() => handleUpdateStatus(user.uid, user.status)}
                      className={`px-2.5 py-1 inline-flex items-center gap-1 text-xs leading-5 font-bold rounded-full ${
                      user.status === 'AKTIF' ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200 border border-emerald-200' : 
                      'bg-amber-100 text-amber-700 hover:bg-amber-200 border border-amber-200'
                    }`}>
                      {user.status === 'AKTIF' && <CheckCircle2 size={12} />}
                      {user.status}
                    </button>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                    <div className="flex items-center justify-center gap-2 border border-gray-200 rounded px-3 py-1.5 bg-white">
                      {user.expiresAt ? new Date(user.expiresAt).toLocaleDateString() : '12/31/2035'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                    {user.lastLogin ? new Date(user.lastLogin).toLocaleString() : '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                    <button 
                      onClick={() => handleDelete(user.uid)}
                      className="text-rose-500 hover:text-rose-700 hover:bg-rose-50 p-2 rounded-md transition-colors" title="Hapus pengguna">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredUsers.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              Tidak ada data pengguna yang cocok.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Reused simple Settings icon component

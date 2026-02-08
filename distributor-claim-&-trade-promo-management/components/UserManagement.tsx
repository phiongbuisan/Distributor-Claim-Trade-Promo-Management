
import React, { useState, useEffect } from 'react';
import { DataService } from '../api';
import { UserRole } from '../types';

const UserManagement: React.FC = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    Email: '', Nama_Lengkap: '', Role: 'Admin', Status: 'Active', Username: '', Password: ''
  });

  const fetchUsers = async () => {
    setLoading(true);
    const data = await DataService.getAllUsers();
    setUsers(data);
    setLoading(false);
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await DataService.saveUser(formData);
    if (success) {
      alert("User saved successfully!");
      setFormData({ Email: '', Nama_Lengkap: '', Role: 'Admin', Status: 'Active', Username: '', Password: '' });
      fetchUsers();
    }
  };

  const handleDelete = async (uname: string) => {
    if (confirm(`Delete user ${uname}?`)) {
      await DataService.deleteUser(uname);
      fetchUsers();
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-4">
        <div className="bg-white rounded-3xl shadow-xl p-8 border border-slate-200">
          <h2 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-2">
            <span className="w-2 h-6 bg-indigo-600 rounded-full"></span>
            Add/Edit User Login
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input placeholder="Username" required className="w-full bg-slate-50 border p-3 rounded-xl text-sm" value={formData.Username} onChange={e => setFormData({...formData, Username: e.target.value})} />
            <input placeholder="Password" required className="w-full bg-slate-50 border p-3 rounded-xl text-sm" value={formData.Password} onChange={e => setFormData({...formData, Password: e.target.value})} />
            <input placeholder="Nama Lengkap" required className="w-full bg-slate-50 border p-3 rounded-xl text-sm" value={formData.Nama_Lengkap} onChange={e => setFormData({...formData, Nama_Lengkap: e.target.value})} />
            <input placeholder="Email" type="email" required className="w-full bg-slate-50 border p-3 rounded-xl text-sm" value={formData.Email} onChange={e => setFormData({...formData, Email: e.target.value})} />
            <select className="w-full bg-slate-50 border p-3 rounded-xl text-sm font-bold" value={formData.Role} onChange={e => setFormData({...formData, Role: e.target.value})}>
              {Object.values(UserRole).map(r => <option key={r} value={r}>{r}</option>)}
            </select>
            <select className="w-full bg-slate-50 border p-3 rounded-xl text-sm font-bold" value={formData.Status} onChange={e => setFormData({...formData, Status: e.target.value})}>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
            <button className="w-full bg-slate-900 text-white font-black py-4 rounded-xl text-xs uppercase tracking-widest hover:bg-black transition-all">Save User Login</button>
          </form>
        </div>
      </div>

      <div className="lg:col-span-8">
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 font-black uppercase text-slate-400">
              <tr>
                <th className="p-4">Username/Pass</th>
                <th className="p-4">Nama/Email</th>
                <th className="p-4">Role/Status</th>
                <th className="p-4">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map(u => (
                <tr key={u.Username} className="hover:bg-slate-50">
                  <td className="p-4">
                    <p className="font-black text-indigo-600">{u.Username}</p>
                    <p className="text-slate-400">Pass: {u.Password}</p>
                  </td>
                  <td className="p-4">
                    <p className="font-bold">{u.Nama_Lengkap}</p>
                    <p className="text-slate-400">{u.Email}</p>
                  </td>
                  <td className="p-4">
                    <span className="bg-slate-100 px-2 py-1 rounded-md font-bold">{u.Role}</span>
                    <p className={`mt-1 font-black ${u.Status === 'Active' ? 'text-emerald-500' : 'text-rose-500'}`}>{u.Status}</p>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button onClick={() => setFormData(u)} className="p-2 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition-all">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M11 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                      </button>
                      <button onClick={() => handleDelete(u.Username)} className="p-2 bg-rose-50 text-rose-600 rounded-lg hover:bg-rose-100 transition-all">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UserManagement;

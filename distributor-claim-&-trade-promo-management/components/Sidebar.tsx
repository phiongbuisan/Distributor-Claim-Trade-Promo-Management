
import React from 'react';
import { UserInfo, UserRole } from '../types';

interface Props {
  user: UserInfo;
  onLogout: () => void;
  activePage: string;
  onNavigate: (page: string) => void;
}

const Sidebar: React.FC<Props> = ({ user, onLogout, activePage, onNavigate }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { id: 'history', label: 'Daftar Klaim', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
  ];

  if (user.role === UserRole.ADMIN) {
    menuItems.push({ id: 'settings', label: 'User Management', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z' });
  }

  return (
    <aside className="w-72 bg-slate-900 text-white flex flex-col p-8 hidden lg:flex border-r border-slate-800">
      <div className="flex items-center space-x-3 mb-12">
        <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <span className="font-black text-xl italic">B</span>
        </div>
        <div>
          <span className="font-black text-lg tracking-tighter block leading-none">BEVERAGE</span>
          <span className="text-[10px] font-black text-indigo-400 tracking-[0.3em] uppercase">Group Claims</span>
        </div>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <button 
            key={item.id} 
            onClick={() => onNavigate(item.id)}
            className={`w-full flex items-center space-x-4 px-5 py-4 rounded-2xl transition-all text-sm font-bold group ${activePage === item.id ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'}`}
          >
            <svg className={`w-5 h-5 ${activePage === item.id ? 'text-white' : 'group-hover:text-indigo-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
            </svg>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto">
        <div className="bg-slate-800/50 p-6 rounded-3xl border border-slate-700/50 mb-4">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center font-black text-xs">
              {user.nama.charAt(0)}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-black truncate">{user.nama}</p>
              <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">{user.role.replace('_', ' ')}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            <button 
              onClick={() => onNavigate('change-password')}
              className={`flex items-center justify-center bg-slate-700 hover:bg-indigo-600 text-slate-300 hover:text-white py-3 rounded-xl text-[8px] font-black uppercase tracking-widest transition-all active:scale-95 ${activePage === 'change-password' ? 'bg-indigo-600 text-white' : ''}`}
              title="Change Password"
            >
              Password
            </button>
            <button 
              onClick={onLogout}
              className="flex items-center justify-center bg-slate-700 hover:bg-rose-600 text-slate-300 hover:text-white py-3 rounded-xl text-[8px] font-black uppercase tracking-widest transition-all active:scale-95"
            >
              Log Out
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;


import React, { useState, useEffect } from 'react';
import { UserInfo, UserRole, Claim, ClaimStatus, STATUS_FLOW, NEXT_STATUS } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DistributorDashboard from './components/DistributorDashboard';
import ApproverDashboard from './components/ApproverDashboard';
import UserManagement from './components/UserManagement';
import LoginForm from './components/LoginForm';
import ChangePassword from './components/ChangePassword';
import { DataService } from './api';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<UserInfo | null>(null);
  const [claims, setClaims] = useState<Claim[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [activePage, setActivePage] = useState('dashboard');

  const refreshData = async () => {
    setSyncing(true);
    const data = await DataService.getClaims();
    if (data && Array.isArray(data)) {
      setClaims(data.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()));
    }
    setSyncing(false);
  };

  const handleAddClaim = async (claimData: Partial<Claim>) => {
    setSyncing(true);
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    const formattedId = `CLM-${year}${month}${day}${hours}${minutes}${seconds}`;
    
    const newClaim = {
      ...claimData,
      id: formattedId,
      timestamp: now.toISOString(),
    };
    
    const success = await DataService.submitClaim(newClaim);
    if (success) {
      alert(`Klaim ${formattedId} berhasil diajukan!`);
      await refreshData();
    } else {
      alert("Gagal mengirim klaim. Cek koneksi atau konfigurasi GAS.");
    }
    setSyncing(false);
  };

  const handleProcessClaim = async (id: string, action: 'APPROVE' | 'REJECT', reason: string) => {
    setSyncing(true);
    const claim = claims.find(c => c.id === id);
    if (!claim || !currentUser) return;

    let nextStatus: ClaimStatus;
    if (action === 'REJECT') {
      nextStatus = ClaimStatus.REJECTED;
    } else {
      nextStatus = NEXT_STATUS[claim.status] || claim.status;
    }

    const logEntry = `[${new Date().toLocaleString()}] ${currentUser.nama}: ${action}${reason ? ' - ' + reason : ''}`;
    
    const success = await DataService.updateClaim(id, nextStatus, logEntry, currentUser.role, reason);
    if (success) {
      alert(`Berhasil ${action === 'APPROVE' ? 'menyetujui' : 'menolak'} klaim ${id}`);
      await refreshData();
    } else {
      alert("Gagal memproses klaim.");
    }
    setSyncing(false);
  };

  useEffect(() => {
    const init = async () => {
      await refreshData();
      setLoading(false);
    };
    init();
    const interval = setInterval(refreshData, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900 text-white">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="font-black tracking-widest text-[10px] uppercase animate-pulse">Menghubungkan ke GAS Backend...</p>
      </div>
    );
  }

  if (!currentUser) {
    return <LoginForm onLogin={setCurrentUser} />;
  }

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      <Sidebar 
        user={currentUser} 
        onLogout={() => setCurrentUser(null)} 
        activePage={activePage} 
        onNavigate={setActivePage} 
      />
      
      <div className="flex-1 flex flex-col">
        <Header user={currentUser} syncing={syncing} />

        <main className="p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            {activePage === 'settings' && currentUser.role === UserRole.ADMIN ? (
              <UserManagement />
            ) : activePage === 'change-password' ? (
              <ChangePassword user={currentUser} />
            ) : currentUser.role === UserRole.SALES_ADMIN ? (
              <DistributorDashboard claims={claims} onSubmit={handleAddClaim} />
            ) : (
              <ApproverDashboard user={currentUser} claims={claims} onProcess={handleProcessClaim} />
            )}
          </div>
        </main>

        <footer className="p-6 text-center text-[10px] font-black uppercase tracking-[0.2em] text-slate-300 bg-white border-t border-slate-100">
          Beverage Group - Distributor Claim Management System v2.2
        </footer>
      </div>
    </div>
  );
};

export default App;

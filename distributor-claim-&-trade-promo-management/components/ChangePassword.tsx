
import React, { useState, useEffect } from 'react';
import { DataService } from '../api';
import { UserInfo } from '../types';

interface Props {
  user: UserInfo;
}

const ChangePassword: React.FC<Props> = ({ user }) => {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  // Password Requirement States
  const [checks, setChecks] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    special: false
  });

  useEffect(() => {
    const password = newPassword;
    setChecks({
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /[0-9]/.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    });
  }, [newPassword]);

  const isPasswordValid = Object.values(checks).every(Boolean);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage({ text: '', type: '' });

    const cleanPassword = newPassword.trim();
    const cleanConfirm = confirmPassword.trim();

    if (!user.username) {
      return setMessage({ text: 'Error: Data username tidak ditemukan.', type: 'error' });
    }

    if (!isPasswordValid) {
      return setMessage({ text: 'Password belum memenuhi standar keamanan!', type: 'error' });
    }

    if (cleanPassword !== cleanConfirm) {
      return setMessage({ text: 'Konfirmasi password tidak cocok!', type: 'error' });
    }

    setLoading(true);
    try {
      const success = await DataService.updatePassword(user.username, cleanPassword);
      if (success) {
        setMessage({ text: 'Password berhasil diperbarui!', type: 'success' });
        setNewPassword('');
        setConfirmPassword('');
      } else {
        setMessage({ text: 'Gagal memperbarui password di server.', type: 'error' });
      }
    } catch (err) {
      setMessage({ text: 'Koneksi ke server bermasalah.', type: 'error' });
    }
    setLoading(false);
  };

  const RequirementItem = ({ met, text }: { met: boolean; text: string }) => (
    <div className={`flex items-center gap-2 text-[9px] font-bold uppercase tracking-wider transition-colors ${met ? 'text-emerald-500' : 'text-slate-300'}`}>
      <div className={`w-3 h-3 rounded-full flex items-center justify-center border ${met ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-200'}`}>
        {met && (
          <svg className="w-2 h-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
          </svg>
        )}
      </div>
      {text}
    </div>
  );

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 p-10">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mx-auto mb-4 text-indigo-600 shadow-inner">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h2 className="text-xl font-black text-slate-800 tracking-tight uppercase">Ganti Password</h2>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Username: <span className="text-indigo-600 font-black">{user.username || 'N/A'}</span></p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {message.text && (
            <div className={`p-4 rounded-xl text-[10px] font-black uppercase tracking-widest text-center border animate-pulse ${message.type === 'success' ? 'bg-emerald-50 border-emerald-100 text-emerald-600' : 'bg-rose-50 border-rose-100 text-rose-600'}`}>
              {message.text}
            </div>
          )}

          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase text-slate-400 ml-4">Password Baru</label>
              <input 
                type="password" required
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm focus:ring-4 focus:ring-indigo-100 outline-none transition-all font-medium"
                placeholder="••••••••"
              />
            </div>

            {/* Checklist Requirements */}
            <div className="bg-slate-50/50 p-5 rounded-2xl border border-slate-100 space-y-2">
              <p className="text-[8px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 border-b border-slate-100 pb-2">Kriteria Password Aman:</p>
              <RequirementItem met={checks.length} text="Minimal 8 Karakter" />
              <RequirementItem met={checks.uppercase} text="Huruf Besar (A-Z)" />
              <RequirementItem met={checks.lowercase} text="Huruf Kecil (a-z)" />
              <RequirementItem met={checks.number} text="Angka (0-9)" />
              <RequirementItem met={checks.special} text="Karakter Spesial (!@#$%^&*)" />
              
              <p className="mt-4 text-[9px] leading-relaxed text-slate-400 italic">
                * Password yang kuat melindungi akun Anda dari akses yang tidak sah. Gunakan kombinasi yang unik dan sulit ditebak.
              </p>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase text-slate-400 ml-4">Konfirmasi Password</label>
              <input 
                type="password" required
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm focus:ring-4 focus:ring-indigo-100 outline-none transition-all font-medium"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button 
            disabled={loading || !isPasswordValid}
            className={`w-full font-black py-5 rounded-2xl text-[10px] uppercase tracking-widest shadow-xl transition-all active:scale-95 flex items-center justify-center gap-2 ${
              isPasswordValid && !loading 
                ? 'bg-slate-900 hover:bg-black text-white cursor-pointer' 
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
            }`}
          >
            {loading ? 'MENYIMPAN KE SERVER...' : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                PERBARUI PASSWORD
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChangePassword;

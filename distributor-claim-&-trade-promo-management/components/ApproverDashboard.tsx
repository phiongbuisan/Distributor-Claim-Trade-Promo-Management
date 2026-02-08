
import React, { useState } from 'react';
import { Claim, ClaimStatus, UserInfo, STATUS_FLOW } from '../types';
import StatusBadge from './StatusBadge';

interface Props {
  user: UserInfo;
  claims: Claim[];
  onProcess: (id: string, action: 'APPROVE' | 'REJECT', reason: string) => void;
}

const ApproverDashboard: React.FC<Props> = ({ user, claims, onProcess }) => {
  const [comment, setComment] = useState('');

  // Filter klaim yang status posisinya sesuai dengan role user sekarang
  const pendingClaims = claims.filter(c => STATUS_FLOW[c.status] === user.role);

  return (
    <div className="space-y-8">
      <div className="bg-indigo-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl">
        <div className="relative z-10">
          <h2 className="text-2xl font-black mb-2">Inbox Persetujuan</h2>
          <p className="text-indigo-200 text-sm max-w-md">
            Anda memiliki <strong>{pendingClaims.length} klaim</strong> yang menunggu tindakan Anda sebagai <strong>{user.role.replace('_', ' ')}</strong>.
          </p>
        </div>
        <div className="absolute -right-10 -bottom-10 opacity-10">
          <svg className="w-64 h-64" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {pendingClaims.map(claim => (
          <div key={claim.id} className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all overflow-hidden">
            <div className="flex flex-col md:flex-row">
              <div className="p-8 flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-slate-100 text-slate-500 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest">{claim.id}</span>
                  <StatusBadge status={claim.status} />
                </div>
                <h3 className="text-xl font-black text-slate-800 mb-2">{claim.emailDistributor}</h3>
                <div className="grid grid-cols-2 gap-4 text-sm mb-6">
                  <div className="bg-slate-50 p-4 rounded-2xl">
                    <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Nominal Klaim</p>
                    <p className="font-black text-lg text-slate-900">Rp {claim.nominal.toLocaleString('id-ID')}</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-2xl">
                    <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Jenis Program</p>
                    <p className="font-bold text-indigo-600">{claim.jenisKlaim}</p>
                  </div>
                </div>
                <div className="space-y-3">
                   <p className="text-sm text-slate-600 leading-relaxed italic border-l-4 border-slate-100 pl-4">"{claim.detailProgram}"</p>
                   <a href={claim.linkDokumen} target="_blank" className="inline-flex items-center gap-2 text-xs font-black text-blue-600 hover:underline">
                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                     LIHAT DOKUMEN BUKTI
                   </a>
                </div>
              </div>

              <div className="bg-slate-50 p-8 md:w-80 border-t md:border-t-0 md:border-l border-slate-200">
                <label className="text-[10px] font-black uppercase text-slate-400 mb-2 block tracking-widest">Catatan/Alasan</label>
                <textarea 
                  className="w-full bg-white border border-slate-200 rounded-2xl p-4 text-xs h-32 mb-4 outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                  placeholder="Opsional (Wajib jika Reject)..."
                  onChange={(e) => setComment(e.target.value)}
                />
                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={() => onProcess(claim.id, 'APPROVE', comment)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-black py-3 rounded-xl text-[10px] uppercase tracking-widest shadow-lg shadow-indigo-100 active:scale-95 transition-all"
                  >
                    APPROVE
                  </button>
                  <button 
                    onClick={() => {
                      if(!comment) return alert("Silakan masukkan alasan Reject!");
                      onProcess(claim.id, 'REJECT', comment);
                    }}
                    className="bg-white border border-rose-200 text-rose-600 hover:bg-rose-50 font-black py-3 rounded-xl text-[10px] uppercase tracking-widest active:scale-95 transition-all"
                  >
                    REJECT
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {pendingClaims.length === 0 && (
          <div className="p-20 text-center bg-white rounded-3xl border border-dashed border-slate-200">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" /></svg>
            </div>
            <h3 className="font-black text-slate-400 uppercase tracking-widest text-sm italic">Hore! Tidak ada tugas pending</h3>
          </div>
        )}
      </div>
    </div>
  );
};

export default ApproverDashboard;

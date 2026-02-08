
import React, { useState } from 'react';
import { Claim, ClaimStatus } from '../types';
import StatusBadge from './StatusBadge';

interface Props {
  claims: Claim[];
  onSubmit: (data: Partial<Claim>) => void;
}

const DistributorDashboard: React.FC<Props> = ({ claims, onSubmit }) => {
  const [formData, setFormData] = useState({
    emailDistributor: '',
    jenisKlaim: 'Trade Promo',
    detailProgram: '',
    nominal: '',
    linkDokumen: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      nominal: Number(formData.nominal),
      status: ClaimStatus.OPEN
    });
    setFormData({ emailDistributor: '', jenisKlaim: 'Trade Promo', detailProgram: '', nominal: '', linkDokumen: '' });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Form Section */}
      <div className="lg:col-span-4">
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-100 border border-slate-200 p-8 sticky top-28">
          <h2 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-2">
            <span className="w-2 h-6 bg-indigo-600 rounded-full"></span>
            Input Klaim Baru
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-[10px] font-black uppercase text-slate-400 mb-1 block">Email Distributor</label>
              <input 
                type="email" required
                value={formData.emailDistributor}
                onChange={e => setFormData({...formData, emailDistributor: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                placeholder="distributor@mail.com"
              />
            </div>
            <div>
              <label className="text-[10px] font-black uppercase text-slate-400 mb-1 block">Jenis Program</label>
              <select 
                value={formData.jenisKlaim}
                onChange={e => setFormData({...formData, jenisKlaim: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                <option>Trade Promo</option>
                <option>Marketing Budget</option>
                <option>Listing Fee</option>
                <option>Soju Activation</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] font-black uppercase text-slate-400 mb-1 block">Detail Program</label>
              <textarea 
                required
                value={formData.detailProgram}
                onChange={e => setFormData({...formData, detailProgram: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none h-24"
                placeholder="Contoh: Beli 2 Gratis 1 Periode Jan..."
              />
            </div>
            <div>
              <label className="text-[10px] font-black uppercase text-slate-400 mb-1 block">Nominal (IDR)</label>
              <input 
                type="number" required
                value={formData.nominal}
                onChange={e => setFormData({...formData, nominal: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none font-bold"
                placeholder="1500000"
              />
            </div>
            <div>
              <label className="text-[10px] font-black uppercase text-slate-400 mb-1 block">Link Bukti (G-Drive)</label>
              <input 
                type="url" required
                value={formData.linkDokumen}
                onChange={e => setFormData({...formData, linkDokumen: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="https://drive.google.com/..."
              />
            </div>
            <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-4 rounded-2xl shadow-lg shadow-indigo-100 transition-all active:scale-95 uppercase text-xs tracking-widest mt-4">
              Submit Klaim
            </button>
          </form>
        </div>
      </div>

      {/* Table Section */}
      <div className="lg:col-span-8">
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h2 className="font-black text-slate-800 uppercase tracking-tight text-sm italic">Riwayat Pengajuan Anda</h2>
            <span className="bg-white px-3 py-1 rounded-full border border-slate-200 text-[10px] font-bold text-slate-500">{claims.length} Records</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] font-black uppercase text-slate-400 tracking-widest bg-slate-50 border-b border-slate-100">
                  <th className="p-4">Claim ID</th>
                  <th className="p-4">Distributor</th>
                  <th className="p-4 text-right">Nominal</th>
                  <th className="p-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {claims.map(claim => (
                  <tr key={claim.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="p-4">
                      <p className="font-black text-indigo-600 text-sm">{claim.id}</p>
                      <p className="text-[10px] text-slate-400">{new Date(claim.timestamp).toLocaleDateString()}</p>
                    </td>
                    <td className="p-4">
                      <p className="text-xs font-bold text-slate-700">{claim.emailDistributor}</p>
                      <p className="text-[10px] text-slate-400 truncate max-w-[150px]">{claim.jenisKlaim}</p>
                    </td>
                    <td className="p-4 text-right font-black text-slate-800 text-sm">
                      Rp {claim.nominal.toLocaleString('id-ID')}
                    </td>
                    <td className="p-4 text-center">
                      <StatusBadge status={claim.status} />
                    </td>
                  </tr>
                ))}
                {claims.length === 0 && (
                  <tr>
                    <td colSpan={4} className="p-20 text-center text-slate-300 font-bold uppercase tracking-widest text-xs">Belum ada data klaim</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DistributorDashboard;

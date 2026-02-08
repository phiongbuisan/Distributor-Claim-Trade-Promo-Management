
import { Claim, UserInfo, ClaimStatus, UserRole } from './types';

const GAS_WEBAPP_URL = 'https://script.google.com/macros/s/AKfycbzZh1VZn4cF1lhAHjFvz5ojOPTaWkSDJJzj0iT22Xw5HJI-lznya5ookqde3puBiELCBA/exec'; 

export const DataService = {
  async login(username: string, password: string): Promise<UserInfo | null> {
    try {
      const resp = await fetch(GAS_WEBAPP_URL, {
        method: 'POST',
        mode: 'cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'loginAuth', data: { username, password } })
      });
      const res = await resp.json();
      return res.status === 'success' ? res.user : null;
    } catch (e) {
      console.error("Login Error:", e);
      return null;
    }
  },

  async updatePassword(username: string, newPassword: string): Promise<boolean> {
    try {
      const resp = await fetch(GAS_WEBAPP_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'updatePassword', data: { username, newPassword } })
      });
      const res = await resp.json();
      return res.status === 'success';
    } catch (e) {
      return false;
    }
  },

  async getAllUsers(): Promise<any[]> {
    try {
      const resp = await fetch(`${GAS_WEBAPP_URL}?action=getUsers`);
      return await resp.json();
    } catch (e) {
      return [];
    }
  },

  async saveUser(userData: any): Promise<boolean> {
    try {
      const resp = await fetch(GAS_WEBAPP_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'saveUser', data: userData })
      });
      const res = await resp.json();
      return res.status === 'success';
    } catch (e) {
      return false;
    }
  },

  async deleteUser(username: string): Promise<boolean> {
    try {
      const resp = await fetch(GAS_WEBAPP_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'deleteUser', data: { Username: username } })
      });
      const res = await resp.json();
      return res.status === 'success';
    } catch (e) {
      return false;
    }
  },

  async getClaims(): Promise<Claim[]> {
    try {
      const resp = await fetch(`${GAS_WEBAPP_URL}?action=getClaims`);
      const data = await resp.json();
      if (!Array.isArray(data)) return [];
      return data.map((c: any) => ({
        id: c.Claim_ID,
        timestamp: c.Timestamp_Input,
        emailDistributor: c.Email_Distributor,
        jenisKlaim: c.Jenis_Klaim,
        detailProgram: c.Detail_Program,
        nominal: Number(c.Nominal_Klaim),
        linkDokumen: c.Link_Bukti_Dokumen,
        status: c.Status_Posisi as ClaimStatus,
        logAdmin: c.Log_Admin,
        logTradeDeal: c.Log_TradeDeal,
        logSalesMgr: c.Log_SalesMgr,
        logFinanceMgr: c.Log_FinanceMgr,
        logDirektur: c.Log_Direktur,
        alasanReject: c.Alasan_Reject
      }));
    } catch (e) {
      return [];
    }
  },

  async submitClaim(claim: Partial<Claim>): Promise<boolean> {
    try {
      const resp = await fetch(GAS_WEBAPP_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'addClaim', data: claim })
      });
      const res = await resp.json();
      return res.status === 'success';
    } catch (e) {
      return false;
    }
  },

  async updateClaim(claimId: string, status: ClaimStatus, log: string, role: UserRole, reason?: string): Promise<boolean> {
    try {
      const resp = await fetch(GAS_WEBAPP_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ 
          action: 'processAction', 
          data: { id: claimId, status, log, role, reason } 
        })
      });
      const res = await resp.json();
      return res.status === 'success';
    } catch (e) {
      return false;
    }
  }
};

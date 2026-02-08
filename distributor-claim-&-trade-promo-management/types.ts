
export enum UserRole {
  ADMIN = 'Admin',
  TRADE_DEAL = 'Trade_Deal',
  SALES_MGR = 'Manager_Sales',
  FINANCE_MGR = 'Manager_Finance',
  DIREKTUR = 'Direktur',
  SALES_ADMIN = 'Sales_Admin' // Tetap ada untuk penginput distributor
}

export enum ClaimStatus {
  OPEN = 'OPEN',
  ADMIN_VERIFIED = 'ADMIN_VERIFIED',
  TRADE_CHECKED = 'TRADE_CHECKED',
  SALES_APPROVED = 'SALES_APPROVED',
  FINANCE_APPROVED = 'FINANCE_APPROVED',
  COMPLETED = 'PAID/COMPLETED',
  REJECTED = 'REJECTED'
}

export interface UserInfo {
  email: string;
  nama: string;
  role: UserRole;
  status: 'Active' | 'Inactive';
  username?: string;
  password?: string;
}

export interface Claim {
  id: string;
  timestamp: string;
  emailDistributor: string;
  jenisKlaim: string;
  detailProgram: string;
  nominal: number;
  linkDokumen: string;
  status: ClaimStatus;
  logAdmin?: string;
  logTradeDeal?: string;
  logSalesMgr?: string;
  logFinanceMgr?: string;
  logDirektur?: string;
  alasanReject?: string;
}

export const STATUS_FLOW: Record<string, UserRole | null> = {
  [ClaimStatus.OPEN]: UserRole.ADMIN,
  [ClaimStatus.ADMIN_VERIFIED]: UserRole.TRADE_DEAL,
  [ClaimStatus.TRADE_CHECKED]: UserRole.SALES_MGR,
  [ClaimStatus.SALES_APPROVED]: UserRole.FINANCE_MGR,
  [ClaimStatus.FINANCE_APPROVED]: UserRole.DIREKTUR,
  [ClaimStatus.COMPLETED]: null,
  [ClaimStatus.REJECTED]: null
};

export const NEXT_STATUS: Record<string, ClaimStatus> = {
  [ClaimStatus.OPEN]: ClaimStatus.ADMIN_VERIFIED,
  [ClaimStatus.ADMIN_VERIFIED]: ClaimStatus.TRADE_CHECKED,
  [ClaimStatus.TRADE_CHECKED]: ClaimStatus.SALES_APPROVED,
  [ClaimStatus.SALES_APPROVED]: ClaimStatus.FINANCE_APPROVED,
  [ClaimStatus.FINANCE_APPROVED]: ClaimStatus.COMPLETED
};

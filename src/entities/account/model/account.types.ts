export type Account = {
  id: string;
  issuer?: string;
  label: string;
  encryptedSecret: string;
  digits: number;
  period: number;
  algorithm: 'SHA1' | 'SHA256' | 'SHA512';
  createdAt: string;
};

export type NewAccountInput = {
  issuer?: string;
  label: string;
  secret: string;
  digits?: number;
  period?: number;
  algorithm?: 'SHA1' | 'SHA256' | 'SHA512';
};

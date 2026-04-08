import { generateSync } from 'otplib';

type GenerateTotpInput = {
  secret: string;
  nowMs: number;
  digits?: number;
  period?: number;
  algorithm?: 'SHA1' | 'SHA256' | 'SHA512';
};

export function generateTotp(input: GenerateTotpInput): string {
  return generateSync({
    secret: input.secret,
    strategy: 'totp',
    digits: input.digits ?? 6,
    period: input.period ?? 30,
    algorithm: (input.algorithm ?? 'SHA1').toLowerCase() as 'sha1' | 'sha256' | 'sha512',
    epoch: Math.floor(input.nowMs / 1000),
  });
}

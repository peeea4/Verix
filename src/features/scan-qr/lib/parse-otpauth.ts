import { getCurrentTexts } from '../../../shared/config/texts';

export type ParsedOtpAuth = {
  issuer?: string;
  label: string;
  secret: string;
  digits?: number;
  period?: number;
  algorithm?: 'SHA1' | 'SHA256' | 'SHA512';
};

function isValidBase32Secret(secret: string): boolean {
  const normalized = secret.trim().replace(/\s+/g, '').toUpperCase();
  return /^[A-Z2-7]+=*$/.test(normalized) && normalized.length >= 16;
}

function normalizeAlgorithm(value?: string): ParsedOtpAuth['algorithm'] {
  if (!value) {
    return undefined;
  }
  const upper = value.toUpperCase();
  if (upper === 'SHA1' || upper === 'SHA256' || upper === 'SHA512') {
    return upper;
  }
  return undefined;
}

export function parseOtpAuthUri(rawValue: string): ParsedOtpAuth {
  const parsed = new URL(rawValue);
  if (parsed.protocol !== 'otpauth:') {
    throw new Error(getCurrentTexts().scanner.errors.invalidProtocol);
  }
  if (parsed.hostname.toLowerCase() !== 'totp') {
    throw new Error(getCurrentTexts().scanner.errors.onlyTotp);
  }

  const pathLabel = decodeURIComponent(parsed.pathname.replace(/^\//, ''));
  const issuerFromPath = pathLabel.includes(':') ? pathLabel.split(':')[0] : undefined;
  const cleanLabel = pathLabel.includes(':') ? pathLabel.split(':').slice(1).join(':') : pathLabel;

  const secret = parsed.searchParams.get('secret');
  if (!secret) {
    throw new Error(getCurrentTexts().scanner.errors.missingSecret);
  }
  if (!isValidBase32Secret(secret)) {
    throw new Error(getCurrentTexts().scanner.errors.invalidSecret);
  }

  const issuer = parsed.searchParams.get('issuer') ?? issuerFromPath ?? undefined;
  const digits = parsed.searchParams.get('digits');
  const period = parsed.searchParams.get('period');
  const algorithm = normalizeAlgorithm(parsed.searchParams.get('algorithm') ?? undefined);

  return {
    issuer,
    label: cleanLabel || issuer || 'Unknown',
    secret,
    digits: digits ? Number(digits) : undefined,
    period: period ? Number(period) : undefined,
    algorithm,
  };
}

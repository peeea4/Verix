import { generateTotp } from './generate-totp';

jest.mock('otplib', () => ({
  generateSync: () => '123456',
}));

describe('generateTotp', () => {
  it('returns 6-digit code', () => {
    const code = generateTotp({
      secret: 'JBSWY3DPEHPK3PXP',
      nowMs: 1700000000000,
      digits: 6,
      period: 30,
      algorithm: 'SHA1',
    });
    expect(code).toHaveLength(6);
    expect(Number.isFinite(Number(code))).toBe(true);
  });
});

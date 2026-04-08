import { parseOtpAuthUri } from './parse-otpauth';
import { texts } from '../../../shared/config/texts';

describe('parseOtpAuthUri', () => {
  it('parses standard otpauth qr', () => {
    const parsed = parseOtpAuthUri(
      'otpauth://totp/Google:dev@example.com?secret=JBSWY3DPEHPK3PXP&issuer=Google&digits=6&period=30&algorithm=SHA1',
    );
    expect(parsed.label).toBe('dev@example.com');
    expect(parsed.issuer).toBe('Google');
    expect(parsed.secret).toBe('JBSWY3DPEHPK3PXP');
    expect(parsed.period).toBe(30);
  });

  it('throws on non-totp schema', () => {
    expect(() =>
      parseOtpAuthUri('otpauth://hotp/Google:dev@example.com?secret=JBSWY3DPEHPK3PXP'),
    ).toThrow(texts.scanner.errors.onlyTotp);
  });

  it('throws on invalid secret', () => {
    expect(() => parseOtpAuthUri('otpauth://totp/123?secret=123&issuer=Apple')).toThrow(texts.scanner.errors.invalidSecret);
  });
});

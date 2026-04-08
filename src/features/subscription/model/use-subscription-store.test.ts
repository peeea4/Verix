import { getPremiumStatus } from '../lib/get-premium-status';

describe('getPremiumStatus', () => {
  it('returns true when premium entitlement is active', () => {
    const result = getPremiumStatus({
      entitlements: {
        active: {
          premium: { identifier: 'premium' },
        },
      },
    }, 'premium');
    expect(result).toBe(true);
  });

  it('returns false when premium entitlement is missing', () => {
    const result = getPremiumStatus({
      entitlements: {
        active: {},
      },
    }, 'premium');
    expect(result).toBe(false);
  });
});

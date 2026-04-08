type EntitlementsShape = {
  entitlements?: {
    active?: Record<string, unknown>;
  };
};

export function getPremiumStatus(customerInfo: EntitlementsShape, entitlement: string): boolean {
  return Boolean(customerInfo.entitlements?.active?.[entitlement]);
}

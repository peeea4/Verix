import { create } from 'zustand';
import Purchases, { CustomerInfo, PurchasesOffering } from 'react-native-purchases';
import { REVENUECAT_API_KEY, REVENUECAT_ENTITLEMENT } from '../../../shared/config/constants';
import { getPremiumStatus as resolvePremiumStatus } from '../lib/get-premium-status';

type SubscriptionState = {
  isPremium: boolean;
  offerings: PurchasesOffering[];
  isInitialized: boolean;
  init: () => Promise<void>;
  refresh: () => Promise<void>;
  purchase: (offering: PurchasesOffering) => Promise<void>;
  restore: () => Promise<void>;
};

export function getPremiumStatus(customerInfo: CustomerInfo) {
  return resolvePremiumStatus(customerInfo, REVENUECAT_ENTITLEMENT);
}

export const useSubscriptionStore = create<SubscriptionState>((set) => ({
  isPremium: false,
  offerings: [],
  isInitialized: false,
  init: async () => {
    if (!REVENUECAT_API_KEY || REVENUECAT_API_KEY === 'REVENUECAT_PUBLIC_SDK_KEY') {
      set({ isInitialized: true });
      return;
    }
    try {
      await Purchases.configure({ apiKey: REVENUECAT_API_KEY });
      const offerings = await Purchases.getOfferings();
      const customer = await Purchases.getCustomerInfo();
      set({
        isInitialized: true,
        offerings: offerings.current ? [offerings.current] : [],
        isPremium: getPremiumStatus(customer),
      });
    } catch {
      set({ isInitialized: true, offerings: [], isPremium: false });
    }
  },
  refresh: async () => {
    if (!REVENUECAT_API_KEY || REVENUECAT_API_KEY === 'REVENUECAT_PUBLIC_SDK_KEY') {
      return;
    }
    try {
      const customer = await Purchases.getCustomerInfo();
      set({ isPremium: getPremiumStatus(customer) });
    } catch {
      set({ isPremium: false });
    }
  },
  purchase: async (offering) => {
    if (!offering.availablePackages[0]) {
      return;
    }
    try {
      const result = await Purchases.purchasePackage(offering.availablePackages[0]);
      set({ isPremium: getPremiumStatus(result.customerInfo) });
    } catch {
      set({ isPremium: false });
    }
  },
  restore: async () => {
    if (!REVENUECAT_API_KEY || REVENUECAT_API_KEY === 'REVENUECAT_PUBLIC_SDK_KEY') {
      return;
    }
    try {
      const result = await Purchases.restorePurchases();
      set({ isPremium: getPremiumStatus(result) });
    } catch {
      set({ isPremium: false });
    }
  },
}));

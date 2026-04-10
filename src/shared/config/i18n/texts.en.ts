import { AppTexts } from './types';

export const textsEn: AppTexts = {
  premium: {
    badge: 'Premium',
  },
  tabs: {
    codes: 'Codes',
    scanner: 'Scanner',
    settings: 'Settings',
  },
  home: {
    addAccount: '+ Add account',
  },
  accountList: {
    emptyTitle: 'No accounts yet',
    emptyDescription: 'Tap "Add account" to create your first TOTP profile.',
    remove: 'Remove',
    copied: 'Copied to clipboard',
  },
  scanner: {
    requestPermission: 'Requesting camera permission...',
    permissionRequired: 'Camera access is required for QR import.',
    grantPermission: 'Grant permission',
    hint: 'Point camera at otpauth QR code',
    unknownError: 'Unable to import this QR code.',
    errors: {
      invalidProtocol: 'Invalid QR protocol',
      onlyTotp: 'Only TOTP QR codes are supported',
      missingSecret: 'QR code is missing secret',
      invalidSecret: 'Invalid QR secret (expected Base32)',
    },
  },
  addAccount: {
    issuer: 'Issuer (optional)',
    issuerPlaceholder: 'Google',
    label: 'Account label',
    labelPlaceholder: 'name@email.com',
    secret: 'Secret (Base32)',
    secretPlaceholder: 'JBSWY3DPEHPK3PXP',
    save: 'Save account',
    saving: 'Saving...',
  },
  paywall: {
    title: 'Premium access',
    benefits: '- QR scanner import\n- Face ID / Touch ID app lock\n- Faster onboarding\n- Future sync features',
    purchase: 'Purchase Premium',
    restore: 'Restore purchases',
  },
  settings: {
    title: 'Theme',
    languageTitle: 'Language',
    faceIdTitle: 'Face ID / Touch ID',
    faceIdDescription: 'Extra protection when opening the app. Included in Premium.',
    onboardingTitle: 'Onboarding',
    replayOnboarding: 'Replay onboarding',
    light: 'Light',
    dark: 'Dark',
    system: 'Auto (system)',
    russian: 'Russian',
    english: 'English',
  },
  lock: {
    required: 'Unlock required',
    reasonPrefix: 'Reason',
  },
  onboarding: {
    title1: 'Welcome',
    desc1: 'Store your TOTP codes securely and offline.',
    title2: 'Fast setup',
    desc2: 'Add accounts manually or import via QR (Premium).',
    title3: 'Flexible settings',
    desc3: 'Choose your preferred theme and language.',
    next: 'Next',
    start: 'Get started',
    skip: 'Skip',
  },
  errors: {
    accountNotFound: 'Account not found',
    decryptFailed: 'Unable to decrypt secret',
    addAccountValidation: 'Label and secret are required',
  },
};

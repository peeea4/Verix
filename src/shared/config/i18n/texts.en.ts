import { AppTexts } from './types';

export const textsEn: AppTexts = {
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
    benefits: '- QR scanner import\n- Faster onboarding\n- Future sync features',
    purchase: 'Purchase Premium',
    restore: 'Restore purchases',
  },
  settings: {
    title: 'Theme',
    languageTitle: 'Language',
    light: 'Light',
    dark: 'Dark',
    system: 'Auto (system)',
    russian: 'Russian',
    english: 'English',
  },
  lock: {
    required: 'Unlock required',
  },
  errors: {
    accountNotFound: 'Account not found',
    decryptFailed: 'Unable to decrypt secret',
    addAccountValidation: 'Label and secret are required',
  },
};

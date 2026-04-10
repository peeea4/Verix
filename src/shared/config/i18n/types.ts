export type AppLocale = 'ru' | 'en';

export type AppTexts = {
  premium: {
    badge: string;
  };
  tabs: {
    codes: string;
    scanner: string;
    settings: string;
  };
  home: {
    addAccount: string;
  };
  accountList: {
    emptyTitle: string;
    emptyDescription: string;
    remove: string;
    copied: string;
  };
  scanner: {
    requestPermission: string;
    permissionRequired: string;
    grantPermission: string;
    hint: string;
    unknownError: string;
    errors: {
      invalidProtocol: string;
      onlyTotp: string;
      missingSecret: string;
      invalidSecret: string;
    };
  };
  addAccount: {
    issuer: string;
    issuerPlaceholder: string;
    label: string;
    labelPlaceholder: string;
    secret: string;
    secretPlaceholder: string;
    save: string;
    saving: string;
  };
  paywall: {
    title: string;
    benefits: string;
    purchase: string;
    restore: string;
  };
  settings: {
    title: string;
    languageTitle: string;
    faceIdTitle: string;
    faceIdDescription: string;
    onboardingTitle: string;
    replayOnboarding: string;
    light: string;
    dark: string;
    system: string;
    russian: string;
    english: string;
  };
  lock: {
    required: string;
    reasonPrefix: string;
  };
  onboarding: {
    title1: string;
    desc1: string;
    title2: string;
    desc2: string;
    title3: string;
    desc3: string;
    next: string;
    start: string;
    skip: string;
  };
  errors: {
    accountNotFound: string;
    decryptFailed: string;
    addAccountValidation: string;
  };
};

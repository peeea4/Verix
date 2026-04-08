export type AppLocale = 'ru' | 'en';

export type AppTexts = {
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
    light: string;
    dark: string;
    system: string;
    russian: string;
    english: string;
  };
  lock: {
    required: string;
  };
  errors: {
    accountNotFound: string;
    decryptFailed: string;
    addAccountValidation: string;
  };
};

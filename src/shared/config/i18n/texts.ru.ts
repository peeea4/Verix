import { AppTexts } from './types';

export const textsRu: AppTexts = {
  premium: {
    badge: 'Premium',
  },
  tabs: {
    codes: 'Коды',
    scanner: 'Сканер',
    settings: 'Настройки',
  },
  home: {
    addAccount: '+ Добавить аккаунт',
  },
  accountList: {
    emptyTitle: 'Нет аккаунтов',
    emptyDescription: 'Нажмите "Добавить аккаунт", чтобы создать первый TOTP-профиль.',
    remove: 'Удалить',
    copied: 'Скопировано в буфер',
  },
  scanner: {
    requestPermission: 'Запрашиваем доступ к камере...',
    permissionRequired: 'Для импорта QR нужен доступ к камере.',
    grantPermission: 'Разрешить доступ',
    hint: 'Наведите камеру на otpauth QR-код',
    unknownError: 'Не удалось импортировать этот QR-код.',
    errors: {
      invalidProtocol: 'Неверный протокол QR-кода',
      onlyTotp: 'Поддерживаются только TOTP QR-коды',
      missingSecret: 'В QR-коде отсутствует secret',
      invalidSecret: 'Невалидный secret в QR (ожидается Base32)',
    },
  },
  addAccount: {
    issuer: 'Сервис (необязательно)',
    issuerPlaceholder: 'Google',
    label: 'Метка аккаунта',
    labelPlaceholder: 'name@email.com',
    secret: 'Секрет (Base32)',
    secretPlaceholder: 'JBSWY3DPEHPK3PXP',
    save: 'Сохранить аккаунт',
    saving: 'Сохраняем...',
  },
  paywall: {
    title: 'Premium доступ',
    benefits:
      '- Импорт через QR\n- Разблокировка Face ID / Touch ID\n- Быстрое добавление аккаунтов\n- Будущие sync-возможности',
    purchase: 'Купить Premium',
    restore: 'Восстановить покупки',
  },
  settings: {
    title: 'Тема приложения',
    languageTitle: 'Язык',
    faceIdTitle: 'Face ID / Touch ID',
    faceIdDescription: 'Дополнительная защита при запуске приложения. Доступно в Premium.',
    onboardingTitle: 'Онбординг',
    replayOnboarding: 'Пройти онбординг заново',
    light: 'Светлая',
    dark: 'Темная',
    system: 'Авто (система)',
    russian: 'Русский',
    english: 'Английский',
  },
  lock: {
    required: 'Требуется разблокировка',
    reasonPrefix: 'Причина',
  },
  onboarding: {
    title1: 'Добро пожаловать',
    desc1: 'Храните TOTP-коды безопасно и офлайн.',
    title2: 'Быстрое добавление',
    desc2: 'Добавляйте аккаунты вручную или через QR-сканер (Premium).',
    title3: 'Гибкая настройка',
    desc3: 'Выбирайте тему и язык под себя.',
    next: 'Далее',
    start: 'Начать',
    skip: 'Пропустить',
  },
  errors: {
    accountNotFound: 'Аккаунт не найден',
    decryptFailed: 'Не удалось расшифровать secret',
    addAccountValidation: 'Label and secret are required',
  },
};

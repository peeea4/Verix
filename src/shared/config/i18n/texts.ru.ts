import { AppTexts } from './types';

export const textsRu: AppTexts = {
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
    benefits: '- Импорт через QR\n- Быстрое добавление аккаунтов\n- Будущие sync-возможности',
    purchase: 'Купить Premium',
    restore: 'Восстановить покупки',
  },
  settings: {
    title: 'Тема приложения',
    languageTitle: 'Язык',
    light: 'Светлая',
    dark: 'Темная',
    system: 'Авто (система)',
    russian: 'Русский',
    english: 'Английский',
  },
  lock: {
    required: 'Требуется разблокировка',
  },
  errors: {
    accountNotFound: 'Аккаунт не найден',
    decryptFailed: 'Не удалось расшифровать secret',
    addAccountValidation: 'Label and secret are required',
  },
};

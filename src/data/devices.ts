export type DeviceSlug = 'bambu-lab' | 'falcon-2-pro';

export interface DeviceInfo {
  slug: DeviceSlug;
  name: string;
  subtitle: string;
  shortLabel: string;
  description: string;
  software: string;
  accentClass: 'accent-bambu' | 'accent-falcon';
}

export const DEVICES: Record<DeviceSlug, DeviceInfo> = {
  'bambu-lab': {
    slug: 'bambu-lab',
    name: 'Bambu Lab',
    subtitle: '3D-принтеры',
    shortLabel: '3D-печать',
    description:
      'Установка филамента, работа в Bambu Studio и запуск своего проекта через ноутбук или флешку.',
    software: 'Bambu Studio',
    accentClass: 'accent-bambu',
  },
  'falcon-2-pro': {
    slug: 'falcon-2-pro',
    name: 'Falcon 2 Pro',
    subtitle: 'Лазерный станок',
    shortLabel: 'Лазер',
    description:
      'Работа в LightBurn с подключённым ПК, настройка и тест материала, фокусировка и запуск гравировки или резки.',
    software: 'LightBurn',
    accentClass: 'accent-falcon',
  },
};

export const DEVICE_LIST: DeviceInfo[] = [
  DEVICES['bambu-lab'],
  DEVICES['falcon-2-pro'],
];

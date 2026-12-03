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
      'Bambu Studio, подготовка и запуск печати, замена филамента, калибровка и обслуживание хотэнда.',
    software: 'Bambu Studio',
    accentClass: 'accent-bambu',
  },
  'falcon-2-pro': {
    slug: 'falcon-2-pro',
    name: 'Falcon 2 Pro',
    subtitle: 'Лазерный станок',
    shortLabel: 'Лазер',
    description:
      'LightBurn и Creality Falcon Design Space, фокусировка, тест материалов, гравировка, резка и смена модуля.',
    software: 'LightBurn / Falcon Design Space',
    accentClass: 'accent-falcon',
  },
};

export const DEVICE_LIST: DeviceInfo[] = [
  DEVICES['bambu-lab'],
  DEVICES['falcon-2-pro'],
];

export const company = {
  name: 'NORDHALL Estate',
  shortName: 'NORDHALL',
  tagline: 'Частные резиденции с архитектурой и характером',
  description:
    'Проектируем и строим частные дома, виллы и загородные резиденции под ключ в Москве и Подмосковье — от первой идеи до готового дома.',
  address: 'Москва, Пресненская набережная, 12',
  phone: '+7 495 188-72-40',
  phoneHref: 'tel:+74951887240',
  whatsapp: '+7 925 188-72-40',
  whatsappHref: 'https://wa.me/79251887240',
  telegram: '@nordhall_estate',
  telegramHref: 'https://t.me/nordhall_estate',
  email: 'hello@nordhall.estate',
  emailHref: 'mailto:hello@nordhall.estate',
  geography: [
    'Рублёво-Успенское шоссе',
    'Новорижское шоссе',
    'Барвиха',
    'Жуковка',
    'Павлово',
    'Истра',
  ],
  stats: [
    { value: 47, suffix: '', label: 'построенных резиденций' },
    { value: 14, suffix: '', label: 'лет практики' },
    { value: 96, suffix: '%', label: 'проектов сданы в срок' },
    { value: 320, suffix: '+', label: 'специалистов в командах' },
  ],
} as const

export const navigation = [
  { href: '/projects', label: 'Проекты' },
  { href: '/process', label: 'Процесс' },
  { href: '/about', label: 'О компании' },
  { href: '/contacts', label: 'Контакты' },
] as const

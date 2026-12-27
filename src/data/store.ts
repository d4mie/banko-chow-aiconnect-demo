export const STORE = {
  name: 'Banko Chow',
  tagline: 'No. 1 Street Burger in Lagos!',
  city: 'Lagos',
  area: 'Lagos Mainland',
  website: 'https://bankochow.com',
  appStore: 'https://apps.apple.com/ng/app/banko-chow/id6831699812',
  googlePlay: 'https://play.google.com/store/apps/details?id=com.bankochow.app',
  pickupNote: 'Order for pickup or delivery on bankochow.com or in the Banko Chow app.',
} as const;

export interface DayHours {
  day: string;
  hours: string;
}

export const HOURS: DayHours[] = [
  { day: 'Monday', hours: '10:00–19:00' },
  { day: 'Tuesday', hours: '10:00–19:00' },
  { day: 'Wednesday', hours: '10:00–19:00' },
  { day: 'Thursday', hours: '10:00–19:00' },
  { day: 'Friday', hours: '10:00–19:00' },
  { day: 'Saturday', hours: '10:00–19:00' },
  { day: 'Sunday', hours: 'Pre-orders only' },
];

export interface DeliveryZone {
  id: string;
  name: string;
  areas: string[];
  feeNaira: number;
  freeOverNaira: number | null;
}

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: 'shomolu-bariga',
    name: 'Shomolu & Bariga',
    areas: ['shomolu', 'somolu', 'bariga', 'akoka', 'pedro', 'onipanu', 'unilag', 'university of lagos'],
    feeNaira: 1900,
    freeOverNaira: null,
  },
  {
    id: 'yaba-gbagada',
    name: 'Yaba & Gbagada',
    areas: ['yaba', 'fadeyi', 'palmgrove', 'gbagada', 'anthony', 'ebute metta', 'makoko', 'sabo'],
    feeNaira: 2500,
    freeOverNaira: null,
  },
  {
    id: 'wider-mainland',
    name: 'Wider Mainland',
    areas: ['ikeja', 'maryland', 'ogudu', 'surulere', 'mushin', 'ojota', 'ketu', 'magodo', 'oshodi', 'festac', 'agege', 'apapa'],
    feeNaira: 4000,
    freeOverNaira: null,
  },
  {
    id: 'island-lekki',
    name: 'Island & Lekki',
    areas: [
      'victoria island',
      'ikoyi',
      'lekki',
      'ajah',
      'oniru',
      'chevron',
      'banana island',
      'lagos island',
      'vi',
    ],
    feeNaira: 6500,
    freeOverNaira: null,
  },
];

export const DELIVERY_AREA_TEXT = DELIVERY_ZONES.map((zone) => zone.name).join(', ');

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ: FaqItem[] = [
  {
    id: 'hours',
    question: 'When are you open?',
    answer: 'Banko Chow is open Monday to Saturday, 10:00 to 19:00. Sunday is for pre-orders only.',
  },
  {
    id: 'delivery',
    question: 'Where do you deliver?',
    answer:
      'Delivery covers Shomolu & Bariga (₦1,900), Yaba & Gbagada (₦2,500), the Wider Mainland including Ikeja and Surulere (₦4,000), and Island & Lekki including Victoria Island (₦6,500).',
  },
  {
    id: 'burgers',
    question: 'What is a Street Burger?',
    answer:
      'Every Street Burger starts with toasted Agege bread, crisp lettuce, tomatoes and Banko special sauce. Mainland has ram suya, Island has spiced chicken, and Linkbridge has both.',
  },
  {
    id: 'extras',
    question: 'Can I add sausage or cheese?',
    answer:
      'Yes. Sausage or cheese is ₦1,000 and goes on any Street Burger. This demo lists Mainland with Sausage and Island with Cheese as ready-made picks.',
  },
  {
    id: 'zobo',
    question: 'Is the zobo sweetened?',
    answer: 'Zobo is freshly made every day with zero added sugar, from hibiscus, ginger, pineapple and cloves.',
  },
  {
    id: 'ai',
    question: 'How does the AI helper work?',
    answer:
      'The chat and the search bar that answers run on your own AI account. Connect AI Wallet, or sign in with OpenRouter if you do not have the wallet yet. The shop never holds your provider key, and answers are billed to your account.',
  },
  {
    id: 'orders',
    question: 'Can I pay on this demo?',
    answer:
      'No. This demo keeps a cart so you can plan an order. To order and pay for real, use bankochow.com or the Banko Chow app on iPhone or Android.',
  },
  {
    id: 'apps',
    question: 'Is there a Banko Chow app?',
    answer: 'Yes. Banko Chow is on the Apple App Store for iPhone and on Google Play for Android.',
  },
];

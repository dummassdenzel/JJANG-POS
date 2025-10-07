// Mockup data for JJANG Korean Mart POS
export interface Product {
  id: string;
  name: string;
  nameKorean: string;
  price: number;
  category: string;
  image: string;
  description?: string;
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  total: number;
}

export interface Sale {
  id: string;
  items: CartItem[];
  total: number;
  paymentMethod: 'cash' | 'gcash' | 'qr';
  timestamp: Date;
  cashier: string;
}

export const PRODUCT_CATEGORIES = [
  '김치류',
  '라면/면류',
  '음료',
  '과자/스낵',
  '냉동식품',
  '생활용품',
  '쌀/곡물',
  '조미료/양념'
];

export const MOCKUP_PRODUCTS: Product[] = [
  // 김치류
  {
    id: '1',
    name: 'Baechu Kimchi',
    nameKorean: '배추김치',
    price: 15.99,
    category: '김치류',
    image: '🥬',
    description: 'Traditional napa cabbage kimchi',
    inStock: true
  },
  {
    id: '2',
    name: 'Kkakdugi',
    nameKorean: '깍두기',
    price: 12.99,
    category: '김치류',
    image: '🥕',
    description: 'Cubed radish kimchi',
    inStock: true
  },
  {
    id: '3',
    name: 'Oisobagi',
    nameKorean: '오이소박이',
    price: 11.99,
    category: '김치류',
    image: '🥒',
    description: 'Cucumber kimchi',
    inStock: true
  },

  // 라면/면류
  {
    id: '4',
    name: 'Shin Ramyun',
    nameKorean: '신라면',
    price: 2.99,
    category: '라면/면류',
    image: '🍜',
    description: 'Spicy instant ramen',
    inStock: true
  },
  {
    id: '5',
    name: 'Jin Ramyun',
    nameKorean: '진라면',
    price: 2.49,
    category: '라면/면류',
    image: '🍜',
    description: 'Mild instant ramen',
    inStock: true
  },
  {
    id: '6',
    name: 'Chapagetti',
    nameKorean: '짜파게티',
    price: 3.99,
    category: '라면/면류',
    image: '🍝',
    description: 'Black bean noodles',
    inStock: true
  },

  // 음료
  {
    id: '7',
    name: 'Coca Cola',
    nameKorean: '코카콜라',
    price: 1.99,
    category: '음료',
    image: '🥤',
    description: 'Classic cola drink',
    inStock: true
  },
  {
    id: '8',
    name: 'Sikhye',
    nameKorean: '식혜',
    price: 3.49,
    category: '음료',
    image: '🧊',
    description: 'Sweet rice drink',
    inStock: true
  },
  {
    id: '9',
    name: 'Makgeolli',
    nameKorean: '막걸리',
    price: 8.99,
    category: '음료',
    image: '🍶',
    description: 'Traditional rice wine',
    inStock: true
  },

  // 과자/스낵
  {
    id: '10',
    name: 'Honey Butter Chips',
    nameKorean: '허니버터칩',
    price: 4.99,
    category: '과자/스낵',
    image: '🍯',
    description: 'Sweet and salty chips',
    inStock: true
  },
  {
    id: '11',
    name: 'Choco Pie',
    nameKorean: '초코파이',
    price: 2.99,
    category: '과자/스낵',
    image: '🍰',
    description: 'Chocolate marshmallow cake',
    inStock: true
  },
  {
    id: '12',
    name: 'Seaweed Snacks',
    nameKorean: '김부각',
    price: 3.49,
    category: '과자/스낵',
    image: '🌊',
    description: 'Crispy seaweed snacks',
    inStock: true
  },

  // 냉동식품
  {
    id: '13',
    name: 'Mandu',
    nameKorean: '만두',
    price: 6.99,
    category: '냉동식품',
    image: '🥟',
    description: 'Korean dumplings',
    inStock: true
  },
  {
    id: '14',
    name: 'Tteokbokki',
    nameKorean: '떡볶이',
    price: 5.99,
    category: '냉동식품',
    image: '🍢',
    description: 'Spicy rice cakes',
    inStock: true
  },

  // 생활용품
  {
    id: '15',
    name: 'Korean Soap',
    nameKorean: '한국 비누',
    price: 4.99,
    category: '생활용품',
    image: '🧼',
    description: 'Traditional Korean soap',
    inStock: true
  },
  {
    id: '16',
    name: 'Toothpaste',
    nameKorean: '치약',
    price: 3.99,
    category: '생활용품',
    image: '🦷',
    description: 'Korean toothpaste',
    inStock: true
  },

  // 쌀/곡물
  {
    id: '17',
    name: 'Jasmine Rice',
    nameKorean: '쌀',
    price: 12.99,
    category: '쌀/곡물',
    image: '🍚',
    description: 'Premium jasmine rice',
    inStock: true
  },
  {
    id: '18',
    name: 'Black Rice',
    nameKorean: '흑미',
    price: 15.99,
    category: '쌀/곡물',
    image: '🍚',
    description: 'Nutritious black rice',
    inStock: true
  },

  // 조미료/양념
  {
    id: '19',
    name: 'Gochujang',
    nameKorean: '고추장',
    price: 7.99,
    category: '조미료/양념',
    image: '🌶️',
    description: 'Korean red pepper paste',
    inStock: true
  },
  {
    id: '20',
    name: 'Doenjang',
    nameKorean: '된장',
    price: 6.99,
    category: '조미료/양념',
    image: '🥄',
    description: 'Korean soybean paste',
    inStock: true
  }
];

export const MOCKUP_SALES: Sale[] = [
  {
    id: 'S001',
    items: [
      { product: MOCKUP_PRODUCTS[0], quantity: 2, total: 31.98 },
      { product: MOCKUP_PRODUCTS[3], quantity: 3, total: 8.97 }
    ],
    total: 40.95,
    paymentMethod: 'cash',
    timestamp: new Date('2024-01-15T10:30:00'),
    cashier: '김민수'
  },
  {
    id: 'S002',
    items: [
      { product: MOCKUP_PRODUCTS[6], quantity: 2, total: 3.98 },
      { product: MOCKUP_PRODUCTS[9], quantity: 1, total: 4.99 }
    ],
    total: 8.97,
    paymentMethod: 'gcash',
    timestamp: new Date('2024-01-15T11:15:00'),
    cashier: '이지은'
  },
  {
    id: 'S003',
    items: [
      { product: MOCKUP_PRODUCTS[12], quantity: 1, total: 6.99 },
      { product: MOCKUP_PRODUCTS[18], quantity: 1, total: 7.99 }
    ],
    total: 14.98,
    paymentMethod: 'qr',
    timestamp: new Date('2024-01-15T12:45:00'),
    cashier: '박서준'
  }
];

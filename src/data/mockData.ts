import { faker } from '@faker-js/faker';
import { Service, Provider, Order, User } from '../types';

// Mock Services Data
export const mockServices: Service[] = [
  {
    id: '1',
    name: 'متابعين إنستغرام - جودة عالية',
    platform: 'instagram',
    category: 'متابعين',
    price: 15.50,
    minQuantity: 100,
    maxQuantity: 10000,
    description: 'متابعين حقيقيين عالي الجودة مع ضمان عدم النقصان',
    status: 'active',
    providerId: '1',
    apiServiceId: '1'
  },
  {
    id: '2',
    name: 'لايكات إنستغرام سريعة',
    platform: 'instagram',
    category: 'لايكات',
    price: 5.20,
    minQuantity: 50,
    maxQuantity: 5000,
    description: 'لايكات سريعة وآمنة لمنشوراتك',
    status: 'active',
    providerId: '1',
    apiServiceId: '2'
  },
  {
    id: '3',
    name: 'مشاهدات يوتيوب عالية الجودة',
    platform: 'youtube',
    category: 'مشاهدات',
    price: 3.00,
    minQuantity: 1000,
    maxQuantity: 100000,
    description: 'مشاهدات حقيقية من مستخدمين فعليين',
    status: 'active',
    providerId: '2',
    apiServiceId: '3'
  },
  {
    id: '4',
    name: 'متابعين تيك توك',
    platform: 'tiktok',
    category: 'متابعين',
    price: 20.00,
    minQuantity: 100,
    maxQuantity: 20000,
    description: 'متابعين تيك توك عالي الجودة',
    status: 'active',
    providerId: '1',
    apiServiceId: '4'
  }
];

// Mock Providers Data
export const mockProviders: Provider[] = [
  {
    id: '1',
    name: 'Provider Elite',
    apiUrl: 'https://provider1.com/api/v2',
    apiKey: 'test_key_123',
    balance: 5000.00,
    status: 'active',
    rate: 1.2,
    currency: 'EGP'
  },
  {
    id: '2',
    name: 'Social Boost API',
    apiUrl: 'https://socialboost.com/api',
    apiKey: 'boost_key_456',
    balance: 3200.50,
    status: 'active',
    rate: 1.15,
    currency: 'EGP'
  }
];

// Generate Mock Orders
export const generateMockOrders = (count: number = 50): Order[] => {
  const orders: Order[] = [];
  const statuses: Order['status'][] = ['pending', 'inprogress', 'completed', 'partial', 'processing'];
  
  for (let i = 0; i < count; i++) {
    const quantity = faker.number.int({ min: 100, max: 5000 });
    const startCount = faker.number.int({ min: 0, max: 1000 });
    const status = faker.helpers.arrayElement(statuses);
    
    orders.push({
      id: (i + 1).toString(),
      userId: faker.helpers.arrayElement(['1', '2']),
      serviceId: faker.helpers.arrayElement(mockServices).id,
      link: `https://instagram.com/p/${faker.string.alphanumeric(11)}`,
      quantity,
      charge: parseFloat((quantity * 0.05).toFixed(2)),
      startCount,
      remains: status === 'completed' ? 0 : faker.number.int({ min: 0, max: quantity }),
      status,
      createdAt: faker.date.recent({ days: 30 }).toISOString(),
      completedAt: status === 'completed' ? faker.date.recent({ days: 7 }).toISOString() : undefined
    });
  }
  
  return orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};

// Generate Mock Users
export const generateMockUsers = (count: number = 20): User[] => {
  const users: User[] = [];
  
  for (let i = 0; i < count; i++) {
    users.push({
      id: (i + 3).toString(), // Start from 3 as 1,2 are reserved
      name: faker.person.fullName(),
      email: faker.internet.email(),
      balance: parseFloat(faker.finance.amount(0, 5000, 2)),
      role: 'user',
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(faker.person.firstName())}&background=${faker.color.rgb({format: 'hex', casing: 'lower'}).slice(1)}&color=fff&size=128`,
      createdAt: faker.date.recent({ days: 90 }).toISOString()
    });
  }
  
  return users;
};

export const mockOrders = generateMockOrders();
export const mockUsers = generateMockUsers();

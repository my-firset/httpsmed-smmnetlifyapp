import axios from 'axios';
import { Service } from '../types';
import { mockServices } from '../data/mockData';
import toast from 'react-hot-toast';

const API_URL = 'https://cors-anywhere.herokuapp.com/https://fastfoollws.com/api/v2';
const API_KEY = 'PJ9dKNQNNedMdmm2tBDAy3o0ZKSL3eJimDvS43ehyAnCU9NLiAadERBjlFeT';
const PROFIT_MARGIN = 1.30; // 30% profit
const USD_TO_EGP_RATE = 47.5; // سعر صرف الدولار مقابل الجنيه

interface ProviderService {
  service: string;
  name: string;
  type: string;
  category: string;
  rate: string;
  min: string;
  max: string;
  dripfeed: boolean;
  refill: boolean;
  cancel: boolean;
}

const getPlatformFromCategory = (category: string): Service['platform'] => {
    const lowerCategory = category.toLowerCase();
    if (lowerCategory.includes('instagram')) return 'instagram';
    if (lowerCategory.includes('youtube')) return 'youtube';
    if (lowerCategory.includes('facebook')) return 'facebook';
    if (lowerCategory.includes('tiktok')) return 'tiktok';
    if (lowerCategory.includes('telegram')) return 'telegram';
    return 'twitter'; // default
};

export const fetchProviderServices = async (): Promise<Service[]> => {
  try {
    const response = await axios.post<ProviderService[]>(API_URL, new URLSearchParams({
      key: API_KEY,
      action: 'services'
    }), {
      timeout: 15000 // 15 second timeout
    });

    if (response.data && Array.isArray(response.data)) {
      return response.data.map(item => {
        const providerPriceUSD = parseFloat(item.rate);
        const providerPriceEGP = providerPriceUSD * USD_TO_EGP_RATE;
        const sitePriceEGP = providerPriceEGP * PROFIT_MARGIN;

        return {
          id: item.service,
          name: item.name,
          platform: getPlatformFromCategory(item.category),
          category: item.category,
          price: parseFloat(sitePriceEGP.toFixed(2)),
          providerPrice: parseFloat(providerPriceEGP.toFixed(2)),
          minQuantity: parseInt(item.min, 10),
          maxQuantity: parseInt(item.max, 10),
          description: `الحد الأدنى: ${item.min} | الحد الأقصى: ${item.max}`,
          status: 'active',
          providerId: 'fastfollows',
          apiServiceId: item.service,
        };
      });
    }
    toast.error("استجابة غير متوقعة من المزود، سيتم عرض بيانات تجريبية.");
    return mockServices;
  } catch (error) {
    console.warn("API fetch failed, falling back to mock data.", error);
    toast.warn("فشل الاتصال بالمزود، سيتم عرض بيانات تجريبية.", { duration: 5000 });
    
    if (axios.isAxiosError(error) && error.response?.status === 403) {
        toast.error("CORS-Anywhere proxy access denied. Please request temporary access for the demo.", { duration: 8000 });
    }
    
    return mockServices;
  }
};

import { MenuItem, Review, ServiceFeature } from './types';

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'Services', href: '#services' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export const MENU_ITEMS: MenuItem[] = [
  // Rice
  { id: 1, nameBn: 'ভাত', nameEn: 'Rice', price: '20/-', category: 'Rice' },
  { id: 2, nameBn: 'খিচুড়ী', nameEn: 'Khichuri', price: '50/-', category: 'Rice' },
  
  // Curry
  { id: 3, nameBn: 'গরু ভুনা', nameEn: 'Beef Bhuna', price: '200/-', category: 'Curry' },
  { id: 4, nameBn: 'দেশী মুরগী', nameEn: 'Desi Chicken', price: '150/-', category: 'Curry' },
  { id: 5, nameBn: 'রুই মাছ', nameEn: 'Rui Fish', price: '120/-', category: 'Curry' },
  { id: 6, nameBn: 'মুরগী ভুনা', nameEn: 'Chicken Bhuna', price: '120/-', category: 'Curry' },
  { id: 7, nameBn: 'গরুর পিছু', nameEn: 'Beef Pichi (Bone marrow)', price: '220/-', category: 'Curry' },
  { id: 21, nameBn: 'শিং মাছ', nameEn: 'Shing Fish (Catfish)', price: '150/-', category: 'Curry' },
  { id: 22, nameBn: 'খাসি', nameEn: 'Mutton', price: '220/-', category: 'Curry' },
  { id: 23, nameBn: 'ইলিশ', nameEn: 'Hilsa Fish', price: '220/-', category: 'Curry' },
  { id: 24, nameBn: 'ছোট মাছ', nameEn: 'Small Fish', price: '80/-', category: 'Curry' },
  { id: 25, nameBn: 'সরপুটি মাছ', nameEn: 'Sarputi Fish', price: '120/-', category: 'Curry' },
  { id: 26, nameBn: 'ডিম ভুনা', nameEn: 'Egg Bhuna', price: '40/-', category: 'Curry' },

  // Bhorta & Veg
  { id: 8, nameBn: 'মাছ ভর্তা', nameEn: 'Fish Bharta', price: '40/-', category: 'Bhorta & Veg' },
  { id: 9, nameBn: 'আলু ভর্তা', nameEn: 'Potato Bharta', price: '20/-', category: 'Bhorta & Veg' },
  { id: 10, nameBn: 'চেপা শুটকি', nameEn: 'Chepa Shutki (Dried fish)', price: '50/-', category: 'Bhorta & Veg' },
  { id: 11, nameBn: 'করলা ভর্তা', nameEn: 'Bitter Gourd Bharta', price: '30/-', category: 'Bhorta & Veg' },
  { id: 12, nameBn: 'ঢেঁড়স ভর্তা', nameEn: 'Okra Bharta', price: '30/-', category: 'Bhorta & Veg' },
  { id: 13, nameBn: 'সবজি', nameEn: 'Vegetables', price: '30/-', category: 'Bhorta & Veg' },
  { id: 16, nameBn: 'ডাল ভর্তা', nameEn: 'Lentil Bharta', price: '30/-', category: 'Bhorta & Veg' },
  
  // Dal
  { id: 14, nameBn: 'পাতলা ডাল', nameEn: 'Thin Lentil Soup (Dal)', price: '10/-', category: 'Dal' },
  { id: 15, nameBn: 'মুগ ডাল', nameEn: 'Mung Dal', price: '20/-', category: 'Dal' },

  // Snacks
  { id: 17, nameBn: 'রুটি', nameEn: 'Roti', price: '10/-', category: 'Snacks' },
  { id: 18, nameBn: 'সিঙ্গারা', nameEn: 'Shingara', price: '10/-', category: 'Snacks' },
  { id: 19, nameBn: 'সমুচা', nameEn: 'Samosa', price: '10/-', category: 'Snacks' },
  { id: 20, nameBn: 'পুড়ি', nameEn: 'Puri', price: '10/-', category: 'Snacks' },
  { id: 27, nameBn: 'ডিম ভাজি', nameEn: 'Fried Egg', price: '20/-', category: 'Snacks' },
];

export const REVIEWS: Review[] = [
  {
    id: 1,
    name: 'Rahim Uddin',
    rating: 5,
    comment: 'Best stop on the highway! The beef bhuna was incredibly tender, and the staff were very polite even at 2 AM.',
    date: 'Oct 2023'
  },
  {
    id: 2,
    name: 'Sarah Khan',
    rating: 4,
    comment: 'Great atmosphere for families. The buffet option is a lifesaver when traveling with kids.',
    date: 'Nov 2023'
  },
  {
    id: 3,
    name: 'Tanvir Ahmed',
    rating: 5,
    comment: 'Authentic taste at a very reasonable price. Highly recommended for travelers.',
    date: 'Jan 2024'
  }
];

export const SERVICES: ServiceFeature[] = [
  {
    title: '24/7 Service',
    description: 'Hunger knows no time. We are 24/7 open and ready to serve you hot, fresh meals whenever you arrive.',
    icon: 'clock'
  },
  {
    title: 'Excellent Lake View',
    description: 'We offer an excellent lakeview and comfortable sitting arrangements for your dining pleasure.',
    icon: 'armchair'
  }
];

export const CONTACT_INFO = {
  address: 'Ukil Bari Mor, 2200 Trishal Upazila, Mymensingh District, Bangladesh',
  phone: '+880 1771-911131',
  email: 'info@moubite.com',
  mapsLink: 'https://maps.google.com/maps?q=24.6484921,90.4011677&hl=en&z=14&output=embed' 
};


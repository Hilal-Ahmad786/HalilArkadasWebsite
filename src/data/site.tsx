// src/data/site.tsx
import { SiteConfig } from './types';
import { FaTrophy, FaBolt, FaCheckCircle, FaSmile, FaMoneyBillWave, FaTruck, FaFileAlt, FaBuilding } from 'react-icons/fa';

export const siteConfig: SiteConfig = {
  name: 'Kazalı Araç Alım Satım',
  description: 'Türkiye genelinde hasarlı, kazalı, pert ve hurda araç alımı. 30 dakikada teklif, anında nakit ödeme.',
  tagline: 'Hasarlı, Kazalı, Pert ve Hurda Aracınızı Satın Alıyoruz',

  // Contact Information (Replace with real numbers)
  phone: '+905525677164',
  phoneDisplay: '0 552 567 71 64',
  whatsapp: '905525677164',
  email: 'info@kazaliaracalimsatim.com',
  address: 'İvedik OSB Mahallesi, 1468. Cadde No: 56, Yenimahalle/Ankara',

  // Social Media
  social: {
    facebook: 'https://facebook.com/otomotoalim',
    instagram: 'https://instagram.com/otomotoalim',
  },

  // Business Info
  businessHours: 'Pazartesi - Pazar: 08:00 - 22:00',
  logo: '/images/logo.jpeg',
};

// Stats for homepage
export const stats = [
  {
    value: '15+',
    label: 'Yıllık Tecrübe',
    icon: <FaTrophy />,
  },
  {
    value: '7/24',
    label: 'Hızlı Destek',
    icon: <FaBolt />,
  },
  {
    value: '30 dk',
    label: 'Ön Teklif',
    icon: <FaCheckCircle />,
  },
  {
    value: 'Ücretsiz',
    label: 'Ekspertiz',
    icon: <FaSmile />,
  },
];

// Homepage features
export const homeFeatures = [
  {
    icon: <FaBolt />,
    title: 'Anında Değerlendirme',
    description: '30 dakika içinde ücretsiz ekspertiz ve fiyat teklifi alın.',
  },
  {
    icon: <FaMoneyBillWave />,
    title: 'Şeffaf Teklif',
    description: 'Teklif aracın durumuna ve ekspertiz bulgularına dayanır.',
  },
  {
    icon: <FaTruck />,
    title: 'Ücretsiz Çekici',
    description: 'Aracınızı bulunduğu yerden ücretsiz alıyoruz.',
  },
  {
    icon: <FaFileAlt />,
    title: 'Tüm Evraklar Bizden',
    description: 'Noter, tapu ve tüm resmi işlemler tarafımızdan yapılır.',
  },
  {
    icon: <FaBuilding />,
    title: 'Kurumsal Hizmet',
    description: '15 yıllık tecrübe ile güvenli ve profesyonel hizmet.',
  },
  {
    icon: <FaCheckCircle />,
    title: 'Anında Nakit',
    description: 'Anlaştığımız fiyat anında nakit veya havale ile ödenir.',
  },
];

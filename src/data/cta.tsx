// src/data/cta.tsx
import { CTASection } from './types';
import { FaRocket, FaMoneyBillWave } from 'react-icons/fa';

export const ctaSections: CTASection[] = [
  {
    id: 'cta-1',
    badge: <span className="flex items-center gap-2"><FaRocket /> HEMEN BAŞLAYIN</span>,
    title: 'Aracınızı Satmak',
    titleHighlight: '30 Dakika Sürer',
    description: 'Hemen arayın, 30 dakika içinde ücretsiz ekspertiz ve fiyat teklifi alın. İşlemler tamamen ücretsiz!',
    primaryButton: {
      text: 'Hemen Ara',
      action: 'phone',
    },
    secondaryButton: {
      text: 'WhatsApp Mesaj',
      action: 'whatsapp',
    },
  },
  {
    id: 'cta-2',
    badge: <span className="flex items-center gap-2"><FaMoneyBillWave /> ŞEFFAF TEKLİF</span>,
    title: 'Aracınız İçin',
    titleHighlight: 'Net Teklifi Alın',
    description: 'Ücretsiz ekspertiz ve noter sonrası aynı gün ödeme.',
    primaryButton: {
      text: 'Teklif Alın',
      action: 'phone',
    },
    secondaryButton: {
      text: 'WhatsApp',
      action: 'whatsapp',
    },
  },
  {
    id: 'cta-3',
    title: 'Hala Bekliyor musunuz?',
    titleHighlight: 'Hemen Arayın!',
    description: 'Aracınız için teklif almak çok kolay. 7/24 hizmetinizdeyiz.',
    primaryButton: {
      text: '0 552 567 71 64',
      action: 'phone',
    },
    secondaryButton: {
      text: 'WhatsApp ile Yaz',
      action: 'whatsapp',
    },
    background: 'gradient',
  },
];

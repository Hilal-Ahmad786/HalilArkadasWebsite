'use client';

import React from 'react';
import { FaShieldAlt, FaMoneyBillWave, FaClock, FaFileAlt, FaTruck, FaCheckDouble } from 'react-icons/fa';

// Only commitments the business actually makes: free appraisal, towing and notary costs on a completed purchase,
// 30-minute photo-based pre-offer, same-day payment after the notary. No guarantees, bonuses or refunds.
export default function GuaranteePromises() {
  const items = [
    { icon: <FaCheckDouble />, title: 'Ücretsiz Ekspertiz', description: 'Aracınızı bulunduğu yerde ücretsiz inceleriz; teklif bu incelemeye dayanır.' },
    { icon: <FaClock />, title: '30 Dakikada Ön Teklif', description: 'Fotoğraf ve araç bilgisiyle ön değerlendirmeyi 30 dakika içinde paylaşırız.' },
    { icon: <FaTruck />, title: 'Çekici Masrafı Bize Ait', description: 'Alımı gerçekleşen aracın çekici masrafını biz karşılarız.' },
    { icon: <FaFileAlt />, title: 'Noter Masrafı Bize Ait', description: 'Noter satışı yapılan araçlarda noter masrafı bize aittir.' },
    { icon: <FaMoneyBillWave />, title: 'Noter Sonrası Aynı Gün Ödeme', description: 'Devir tamamlandıktan sonra ödeme aynı gün yapılır.' },
    { icon: <FaShieldAlt />, title: 'Belge Kontrolü', description: 'Aracın kayıt ve belge durumu işlemden önce birlikte teyit edilir.' },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-secondary-900 to-primary-900 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full font-bold text-sm mb-4 border border-white/30 flex items-center justify-center gap-2">
            <FaShieldAlt /> SÜREÇTE NELER VAR?
          </div>
          <h2 className="text-3xl md:text-5xl font-black mb-4 text-white">
            Net ve <span className="text-accent-300">Şeffaf</span> Süreç
          </h2>
          <p className="text-xl text-gray-100">
            Satış öncesinde neyi, ne zaman ve kimin karşıladığını baştan bilmeniz için.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {items.map((item) => (
            <div key={item.title} className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all group">
              <div className="w-14 h-14 bg-gradient-to-br from-accent to-accent-600 rounded-xl flex items-center justify-center text-2xl text-white mb-4 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-200 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-white text-gray-900 rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-3xl font-black mb-4">
            Aracınızı <span className="text-primary">Birlikte Değerlendirelim</span>
          </h3>
          <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto">
            Fotoğraf, marka-model ve mevcut belge bilgisini gönderin; aracınız için uygun satış yolunu birlikte netleştirelim.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+905525677164" className="btn bg-primary hover:bg-primary-700 text-white font-bold">Hemen Arayın</a>
            <a href="https://wa.me/905525677164" target="_blank" rel="noopener noreferrer" className="btn bg-success hover:bg-green-600 text-white font-bold">WhatsApp ile Yazın</a>
          </div>
        </div>
      </div>
    </section>
  );
}

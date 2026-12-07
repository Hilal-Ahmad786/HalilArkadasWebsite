// src/data/services.ts
import { Service } from './types';
import { pageContent } from './page-content';
import { FaCar, FaBolt, FaMoneyBillWave, FaTruck, FaFileAlt, FaCheckCircle, FaBuilding, FaWrench, FaPaintBrush, FaCogs, FaMoneyBill, FaClipboardList, FaBalanceScale, FaRecycle, FaFire } from 'react-icons/fa';

const baseServices: Service[] = [
  {
    id: 'kazali',
    slug: 'kazali-arac-alim',
    title: 'Kazalı Araç Alımı',
    shortTitle: 'Kazalı Araç',
    icon: <FaCar />,
    color: 'accent',

    metaTitle: 'Kazalı Araç Alımı - Ücretsiz Ekspertiz ve Teklif | Kazalı Araç Alım Satım',
    metaDescription: 'Kazalı aracınızı satın alıyoruz. 30 dakikada teklif, anında nakit ödeme. Ücretsiz ekspertiz ve çekici hizmeti. Tüm Türkiye\'ye hizmet.',
    keywords: [
      'kazalı araç alımı',
      'kaza yapmış araç satmak',
      'kazalı araç satan',
      'kazalı araç fiyatı',
      'kazalı araç nasıl satılır',
    ],

    hero: {
      badge: <span className="badge bg-white/10 text-white border border-white/20 backdrop-blur-md gap-2 px-4 py-2 rounded-full flex items-center"><FaCar className="text-accent-400" /> 81 İl'de Kazalı Araç Alım Satım Ücretsiz Ekspertiz</span>,
      title: 'KAZALI ARACINIZ',
      titleHighlight: 'HIZLI NAKİT TEKLİFLE',
      subtitle: 'Kaza yapmış aracınızı hızlıca değerlendiriyoruz. 30 dakikada teklif alın.',
    },

    features: [
      {
        icon: <FaBolt />,
        title: 'Hızlı Değerlendirme',
        description: '30 dakika içinde uzman ekibimiz aracınızı değerlendirir ve teklif verir.',
      },
      {
        icon: <FaMoneyBillWave />,
        title: 'Şeffaf Teklif',
        description: 'Teklif aracın durumuna ve ekspertiz bulgularına dayanır.',
      },
      {
        icon: <FaTruck />,
        title: 'Ücretsiz Çekici',
        description: 'Aracınızı bulunduğu yerden ücretsiz olarak alıyoruz.',
      },
      {
        icon: <FaFileAlt />,
        title: 'Tüm Evraklar',
        description: 'Noter, tapu ve tüm resmi işlemler tarafımızdan yapılır.',
      },
      {
        icon: <FaCheckCircle />,
        title: 'Anında Ödeme',
        description: 'Anlaşma sonrası hemen nakit veya havale ile ödeme yapıyoruz.',
      },
      {
        icon: <FaBuilding />,
        title: 'Güvenli İşlem',
        description: '15 yıllık tecrübe ile güvenli ve şeffaf hizmet.',
      },
    ],

    faqs: [
      {
        question: 'Kazalı aracımın değeri nasıl belirlenir?',
        answer: 'Uzman ekibimiz aracınızın marka, model, yıl, hasar durumu ve piyasa koşullarını değerlendirerek en adil fiyatı belirler. 30 dakika içinde ücretsiz ekspertiz sonucu alırsınız.',
        category: 'genel',
      },
      {
        question: 'Çok hasarlı kazalı araçları da alıyor musunuz?',
        answer: 'Evet, hasar durumu ne olursa olsun tüm kazalı araçları satın alıyoruz. Toplam hasar, ağır hasar veya orta hasarlı tüm araçlar için teklif veriyoruz.',
        category: 'genel',
      },
      {
        question: 'Kazalı araç satarken hangi belgeler gerekir?',
        answer: 'Araç ruhsatı, kimlik fotokopisi ve varsa ekspertiz raporu yeterlidir. Eksik belgeler için size yardımcı oluyoruz.',
        category: 'belgeler',
      },
      {
        question: 'Kasko değerinin altında araç alıyor musunuz?',
        answer: 'Hayır, kasko şirketinin verdiği değerin altında teklif vermiyoruz. Genellikle piyasa değerinin üzerinde fiyat sunuyoruz.',
        category: 'fiyat',
      },
      {
        question: 'Kazalı araç satışında noter işlemi nasıl oluyor?',
        answer: 'Tüm noter işlemlerini biz yapıyoruz. Siz sadece kimliğinizle gelmeniz yeterli. Masraflar tarafımızdan karşılanır.',
        category: 'islem',
      },
    ],

    content: {
      intro: 'Kaza yapmış aracınızı satarken ücretsiz ekspertiz ve şeffaf bir teklif süreci sunuyoruz. 15+ yıllık tecrübemizle Türkiye genelinde hizmet veriyoruz.',
      details: [
        'Hafif, orta ve ağır hasarlı tüm kazalı araçları satın alıyoruz',
        'Marka, model ve yıl fark etmeksizin tüm araçlar için değerlendirme',
        '30 dakika içinde ücretsiz ekspertiz ve fiyat teklifi',
        'Anında nakit veya havale ile ödeme seçeneği',
        'Ücretsiz çekici hizmeti ile aracınızı bulunduğu yerden alma',
        'Noter, tapu ve tüm resmi işlemlerin yapılması',
      ],
      whyUs: [
        'Ekspertize dayalı şeffaf teklif',
        '15 yıldır sektörde güvenilir hizmet veriyoruz',
        'Şeffaf ve dürüst değerlendirme yapıyoruz',
        'Hızlı işlem planı',
        'Tüm Türkiye\'ye hizmet veriyoruz',
      ],
    },

    image: '/images/kazali-arac.jpg',
    order: 1,
    published: true,
  },

  {
    id: 'hasarli',
    slug: 'hasarli-arac-alim',
    title: 'Hasarlı Araç Alımı',
    shortTitle: 'Hasarlı Araç',
    icon: <FaWrench />,
    color: 'accent',

    metaTitle: 'Hasarlı Araç Alımı - Hızlı ve Güvenli İşlem | Kazalı Araç Alım Satım',
    metaDescription: 'Hasarlı aracınızı hızlıca değerlendiriyoruz. Tüm hasar türleri için profesyonel hizmet. Ücretsiz çekici ve ekspertiz.',
    keywords: [
      'hasarlı araç alımı',
      'hasarlı araç satmak',
      'hasarlı araç fiyatı',
      'hasarlı araç değeri',
      'hasarlı araç satan yerler',
    ],

    hero: {
      badge: <span className="badge bg-white/10 text-white border border-white/20 backdrop-blur-md gap-2 px-4 py-2 rounded-full flex items-center"><FaWrench className="text-accent-400" /> 81 İl'de Hasarlı Araç Alım Satım Ücretsiz Ekspertiz</span>,
      title: 'HASARLI ARACINIZI',
      titleHighlight: 'NAKDE ÇEVİRİN',
      subtitle: 'Boya, kaporta veya mekanik hasarlı aracınız için teklif alın. Hızlı değerlendirme, noter sonrası aynı gün ödeme.',
    },

    features: [
      {
        icon: <FaPaintBrush />,
        title: 'Boya Hasarı',
        description: 'Boya ve kaporta hasarlı araçlar için özel fiyatlandırma.',
      },
      {
        icon: <FaCogs />,
        title: 'Mekanik Hasar',
        description: 'Motor, şanzıman ve diğer mekanik hasarlar için değerlendirme.',
      },
      {
        icon: <FaCar />,
        title: 'Tüm Hasar Türleri',
        description: 'Her türlü hasarlı araç için profesyonel hizmet.',
      },
      {
        icon: <FaMoneyBill />,
        title: 'Adil Fiyat',
        description: 'Hasar durumuna göre en adil fiyatı sunuyoruz.',
      },
      {
        icon: <FaClipboardList />,
        title: 'Kolay İşlem',
        description: 'Tüm evrak ve işlemler bizden, size sadece kimlik yeterli.',
      },
      {
        icon: <FaTruck />,
        title: 'Ücretsiz Taşıma',
        description: 'Aracınızı ücretsiz olarak alıp götürüyoruz.',
      },
    ],

    faqs: [
      {
        question: 'Hangi tür hasarlı araçları alıyorsunuz?',
        answer: 'Boya hasarı, kaporta hasarı, mekanik hasar, elektrik hasarı gibi tüm hasar türlerindeki araçları satın alıyoruz.',
        category: 'genel',
      },
      {
        question: 'Hasarlı araç satarken ekspertiz raporu gerekli mi?',
        answer: 'Ekspertiz raporu zorunlu değil ama varsa değerlendirmemizi kolaylaştırır. Yoksa bizim uzman ekibimiz ücretsiz değerlendirme yapar.',
        category: 'belgeler',
      },
      {
        question: 'Boyalı araç değerini düşürür mü?',
        answer: 'Evet, boyalı parça sayısı ve kalitesi değeri etkiler. Ancak biz hasarlı araçlar konusunda uzmanyız ve adil fiyat sunuyoruz.',
        category: 'fiyat',
      },
      {
        question: 'Hasarlı araç satışında ne kadar sürede para alırım?',
        answer: 'Anlaşma sağlandıktan sonra hemen ödeme yapıyoruz. Nakit veya havale seçenekleri mevcuttur.',
        category: 'islem',
      },
    ],

    content: {
      intro: 'Hasarlı aracınızı satmak artık çok kolay! Kazalı Araç Alım Satım olarak boya, kaporta ve mekanik hasarlı tüm araçları ücretsiz ekspertizle değerlendirip satın alıyoruz.',
      details: [
        'Boya ve kaporta hasarı olan araçlar',
        'Motor, şanzıman ve mekanik hasarlı araçlar',
        'Elektrik ve elektronik sistemlerde hasar olan araçlar',
        'Çarpma, çizik ve ezilme hasarı olan araçlar',
        'Tüm marka ve modeller için değerlendirme',
      ],
      whyUs: [
        'Hasarlı araç konusunda uzman ekip',
        'Ücretsiz ekspertiz',
        'Hızlı ve güvenilir işlem',
        'Ücretsiz ekspertiz hizmeti',
        'Tüm Türkiye\'ye hizmet',
      ],
    },

    image: '/images/hasarli-arac.jpg',
    order: 2,
    published: true,
  },

  {
    id: 'pert',
    slug: 'pert-arac-alim',
    title: 'Pert Araç Alımı',
    shortTitle: 'Pert Araç',
    icon: <FaFileAlt />,
    color: 'accent',

    metaTitle: 'Pert Araç Alımı - Hızlı Alım ve Satım | Kazalı Araç Alım Satım',
    metaDescription: 'Pert ilanı olan aracınızı hemen satın alıyoruz. Tüm pert işlemleri ve evraklar tarafımızdan yapılır. Anında nakit ödeme.',
    keywords: [
      'pert araç alımı',
      'pert araç satmak',
      'pert ilanı olan araç',
      'pert aracım kaç para',
      'pert araç nasıl satılır',
    ],

    hero: {
      badge: <span className="badge bg-white/10 text-white border border-white/20 backdrop-blur-md gap-2 px-4 py-2 rounded-full flex items-center"><FaFileAlt className="text-accent-400" /> 81 İl'de Pert Araç Alım Satım Ücretsiz Ekspertiz</span>,
      title: 'PERT ARACINIZ',
      titleHighlight: 'HIZLI NAKİT TEKLİFLE',
      subtitle: 'Pert ilanı olan aracınız için profesyonel hizmet. Evrak sürecinde destek ve ücretsiz ekspertiz.',
    },

    features: [
      {
        icon: <FaClipboardList />,
        title: 'Tüm Pert Türleri',
        description: 'Sigorta pert, noter pert ve tüm pert türleri için hizmet.',
      },
      {
        icon: <FaBalanceScale />,
        title: 'Yasal İşlemler',
        description: 'Tüm yasal süreçleri biz yönetiyoruz.',
      },
      {
        icon: <FaMoneyBillWave />,
        title: 'Yüksek Teklif',
        description: 'Pert araçlar için ekspertize dayalı teklif sunuyoruz.',
      },
      {
        icon: <FaFileAlt />,
        title: 'Evrak Desteği',
        description: 'Eksik evraklar için tam destek sağlıyoruz.',
      },
      {
        icon: <FaTruck />,
        title: 'Ücretsiz Çekici',
        description: 'Aracınızı bulunduğu yerden ücretsiz alıyoruz.',
      },
      {
        icon: <FaCheckCircle />,
        title: 'Hızlı İşlem',
        description: 'Pert işlemleri hızlı ve sorunsuz tamamlanır.',
      },
    ],

    faqs: [
      {
        question: 'Pert ilanı olan araç satılır mı?',
        answer: 'Evet, pert ilanı olan araçları satın alıyoruz. Tüm pert işlemlerini biz hallederiz.',
        category: 'genel',
      },
      {
        question: 'Pert araç değeri nasıl hesaplanır?',
        answer: 'Aracın marka, model, yıl, hasar durumu ve hurda değeri hesaplanarak en adil fiyat belirlenir.',
        category: 'fiyat',
      },
      {
        question: 'Pert aracın evrakları nasıl yapılır?',
        answer: 'Tüm pert evrak işlemlerini ve noter işlemlerini biz yapıyoruz. Size sadece kimlik fotokopisi yeterli.',
        category: 'islem',
      },
      {
        question: 'Sigorta pert ilanı ile noter pert ilanı aynı mı?',
        answer: 'Hayır, farklıdır. Sigorta pert, sigortanın hasar sonucu verdiği karardır. Noter pert ise mal sahibinin isteğiyle yapılan işlemdir.',
        category: 'genel',
      },
    ],

    content: {
      intro: 'Pert ilanı olan aracınızı satmak için doğru adrestesiniz. Kazalı Araç Alım Satım olarak tüm pert araç türleri için profesyonel alım hizmeti sunuyoruz.',
      details: [
        'Sigorta şirketleri tarafından pert ilan edilen araçlar',
        'Noter pert ilanı olan araçlar',
        'Hasar sonucu pert olan tüm araçlar',
        'Pert evrakları ve işlemleri tam destek',
        'Aracın durumuna dayalı hurda teklifi',
      ],
      whyUs: [
        'Pert araç konusunda 15 yıllık tecrübe',
        'Tüm yasal süreçleri yönetiyoruz',
        'Ücretsiz ekspertiz',
        'Hızlı ve güvenli ödeme',
        'Profesyonel hizmet anlayışı',
      ],
    },

    image: '/images/pert-arac.jpg',
    order: 3,
    published: true,
  },

  {
    id: 'hurda',
    slug: 'hurda-arac-alim',
    title: 'Hurda Araç Alımı',
    shortTitle: 'Hurda Araç',
    icon: <FaRecycle />,
    color: 'accent',

    metaTitle: 'Hurda Araç Alımı - Çevre Dostu Geri Dönüşüm | Kazalı Araç Alım Satım',
    metaDescription: 'Hurda aracınızı çevre dostu yöntemlerle satın alıyoruz. Ücretsiz ekspertiz, çekici desteği ve hızlı işlem.',
    keywords: [
      'hurda araç alımı',
      'hurda araç fiyatı',
      'hurda araç teslim',
      'hurda araç geri dönüşüm',
      'eski araç satmak',
    ],

    hero: {
      badge: <span className="badge bg-white/10 text-white border border-white/20 backdrop-blur-md gap-2 px-4 py-2 rounded-full flex items-center"><FaRecycle className="text-accent-400" /> 81 İl'de Hurda Araç Alım Satım Ücretsiz Ekspertiz</span>,
      title: 'HURDA ARACINIZ',
      titleHighlight: 'ÇEVRE DOSTU GERİ DÖNÜŞÜM',
      subtitle: 'Eski ve kullanılamaz aracınızı çevreye zarar vermeden geri dönüştürüyoruz.',
    },

    features: [
      {
        icon: <FaRecycle />,
        title: 'Çevre Dostu',
        description: 'Araçları çevre dostu yöntemlerle geri dönüştürüyoruz.',
      },
      {
        icon: <FaMoneyBillWave />,
        title: 'Şeffaf Hurda Teklifi',
        description: 'Teklif aracın durumuna ve mevcut kayıt bilgisine dayanır.',
      },
      {
        icon: <FaTruck />,
        title: 'Ücretsiz Çekici',
        description: 'Hurda aracınızı ücretsiz olarak teslim alıyoruz.',
      },
      {
        icon: <FaFileAlt />,
        title: 'Hurdaya Çıkarma İşlemi',
        description: 'Tüm hurdaya çıkarma evraklarını yapıyoruz.',
      },
      {
        icon: <FaBolt />,
        title: 'Hızlı İşlem',
        description: 'Aynı gün içinde işlem ve ödeme yapılır.',
      },
      {
        icon: <FaCheckCircle />,
        title: 'Yasal Güvence',
        description: 'Tüm işlemler yasal prosedürlere uygun yapılır.',
      },
    ],

    faqs: [
      {
        question: 'Hurda araç nasıl değerlendirilir?',
        answer: 'Aracın ağırlığı, metal türleri ve piyasa hurda fiyatları dikkate alınarak değerlendirme yapılır.',
        category: 'fiyat',
      },
      {
        question: 'Çalışmayan araç da alıyor musunuz?',
        answer: 'Evet, çalışmayan, hareket etmeyen veya parçaları eksik araçları da satın alıyoruz.',
        category: 'genel',
      },
      {
        question: 'Hurda araç tesliminde hangi belgeler gerekir?',
        answer: 'Araç ruhsatı ve kimlik fotokopisi yeterlidir. Hurdaya çıkarma işlemlerini biz yapıyoruz.',
        category: 'belgeler',
      },
      {
        question: 'Aracı hurdaya çıkardığımda MTV ödemem devam eder mi?',
        answer: 'Hayır, araç resmi olarak hurdaya çıkarıldıktan sonra MTV ödeme yükümlülüğünüz sona erer.',
        category: 'islem',
      },
      {
        question: 'Hurda araç paraya çevrilir mi?',
        answer: 'Evet, hurda değeri üzerinden araç için ödeme yapıyoruz. Anlık hurda fiyatlarına göre değerlendirme.',
        category: 'fiyat',
      },
    ],

    content: {
      intro: 'Eski ve kullanılamaz hale gelen aracınızı çevre dostu yöntemlerle geri dönüştürüyor ve teklifimizi sunuyoruz.',
      details: [
        'Çalışmayan, hareket etmeyen tüm araçlar',
        'Parçaları eksik veya hasarlı araçlar',
        'Yaşlı ve kullanılamaz durumdaki araçlar',
        'Çevre dostu geri dönüşüm süreci',
        'Yasal hurdaya çıkarma işlemleri',
      ],
      whyUs: [
        'Şeffaf hurda teklifi',
        'Çevre dostu geri dönüşüm',
        'Tüm yasal işlemler tarafımızdan',
        'Aynı gün ödeme',
        'Ücretsiz çekici hizmeti',
      ],
    },

    image: '/images/hurda-arac.jpg',
    order: 4,
    published: true,
  },
  {
    id: 'cekme',
    slug: 'cekme-belgeli-arac-alim',
    title: 'Çekme Belgeli Araç Alımı',
    shortTitle: 'Çekme Belgeli Araç',
    icon: <FaFileAlt />,
    color: 'accent',
    metaTitle: 'Çekme Belgeli Araç Alımı | Kazalı Araç Alım Satım',
    metaDescription: 'Çekme Belgeli Araç Alımı için fotoğraf gönderin; ücretsiz ekspertiz ve noter sonrası aynı gün ödeme.',
    keywords: ['çekme belgeli araç alan yerler', 'çekme belgeli araç alım satım', 'çekme belgeli araç alımı'],
    hero: {
      badge: <span className="badge bg-white/10 text-white border border-white/20 backdrop-blur-md gap-2 px-4 py-2 rounded-full flex items-center"><FaCheckCircle className="text-accent-400" /> Ücretsiz Ekspertiz</span>,
      title: 'ÇEKME BELGELI ARAÇ ALIMI',
      titleHighlight: 'ÖN TEKLİF',
      subtitle: 'Fotoğrafla ön teklif alın; ücretsiz ekspertizle son bedeli netleştirelim.',
    },
    features: [
      { icon: <FaCheckCircle />, title: 'Ücretsiz Ekspertiz', description: 'Aracınızı bulunduğu yerde ücretsiz inceleriz.' },
      { icon: <FaBolt />, title: '30 Dakikada Ön Teklif', description: 'Fotoğraf ve bilgiyle ön değerlendirme paylaşırız.' },
      { icon: <FaTruck />, title: 'Çekici Masrafı Bize Ait', description: 'Alımı gerçekleşen aracın çekici masrafını karşılarız.' },
      { icon: <FaFileAlt />, title: 'Noter Masrafı Bize Ait', description: 'Noter satışı yapılan araçlarda noter masrafı bize aittir.' },
      { icon: <FaMoneyBillWave />, title: 'Noter Sonrası Aynı Gün Ödeme', description: 'Devir tamamlandıktan sonra ödeme aynı gün yapılır.' },
      { icon: <FaClipboardList />, title: 'Belge Kontrolü', description: 'Kayıt ve belge durumu işlemden önce teyit edilir.' },
    ],
    faqs: [],
    content: { intro: '', details: [], whyUs: [] },
    order: 4,
    published: true,
  },
  {
    id: 'arizali',
    slug: 'arizali-motor-hasarli-arac-alim',
    title: 'Arızalı ve Motor Hasarlı Araç Alımı',
    shortTitle: 'Arızalı Araç',
    icon: <FaWrench />,
    color: 'accent',
    metaTitle: 'Arızalı ve Motor Hasarlı Araç Alımı | Kazalı Araç Alım Satım',
    metaDescription: 'Arızalı ve Motor Hasarlı Araç Alımı için fotoğraf gönderin; ücretsiz ekspertiz ve noter sonrası aynı gün ödeme.',
    keywords: ['arızalı araç alan yerler', 'motor arızalı araç alım satım', 'arızalı araba alan yerler'],
    hero: {
      badge: <span className="badge bg-white/10 text-white border border-white/20 backdrop-blur-md gap-2 px-4 py-2 rounded-full flex items-center"><FaCheckCircle className="text-accent-400" /> Ücretsiz Ekspertiz</span>,
      title: 'ARIZALI VE MOTOR HASARLI ARAÇ ALIMI',
      titleHighlight: 'ÖN TEKLİF',
      subtitle: 'Fotoğrafla ön teklif alın; ücretsiz ekspertizle son bedeli netleştirelim.',
    },
    features: [
      { icon: <FaCheckCircle />, title: 'Ücretsiz Ekspertiz', description: 'Aracınızı bulunduğu yerde ücretsiz inceleriz.' },
      { icon: <FaBolt />, title: '30 Dakikada Ön Teklif', description: 'Fotoğraf ve bilgiyle ön değerlendirme paylaşırız.' },
      { icon: <FaTruck />, title: 'Çekici Masrafı Bize Ait', description: 'Alımı gerçekleşen aracın çekici masrafını karşılarız.' },
      { icon: <FaFileAlt />, title: 'Noter Masrafı Bize Ait', description: 'Noter satışı yapılan araçlarda noter masrafı bize aittir.' },
      { icon: <FaMoneyBillWave />, title: 'Noter Sonrası Aynı Gün Ödeme', description: 'Devir tamamlandıktan sonra ödeme aynı gün yapılır.' },
      { icon: <FaClipboardList />, title: 'Belge Kontrolü', description: 'Kayıt ve belge durumu işlemden önce teyit edilir.' },
    ],
    faqs: [],
    content: { intro: '', details: [], whyUs: [] },
    order: 5,
    published: true,
  },
  {
    id: 'yanik',
    slug: 'yanik-sel-hasarli-arac-alim',
    title: 'Yanık ve Sel Hasarlı Araç Alımı',
    shortTitle: 'Yanık ve Sel Hasarlı',
    icon: <FaFire />,
    color: 'accent',
    metaTitle: 'Yanık ve Sel Hasarlı Araç Alımı | Kazalı Araç Alım Satım',
    metaDescription: 'Yanık ve Sel Hasarlı Araç Alımı için fotoğraf gönderin; ücretsiz ekspertiz ve noter sonrası aynı gün ödeme.',
    keywords: ['yanık araç alan yerler', 'sel hasarlı araç satışı', 'yanmış araba alan'],
    hero: {
      badge: <span className="badge bg-white/10 text-white border border-white/20 backdrop-blur-md gap-2 px-4 py-2 rounded-full flex items-center"><FaCheckCircle className="text-accent-400" /> Ücretsiz Ekspertiz</span>,
      title: 'YANIK VE SEL HASARLI ARAÇ ALIMI',
      titleHighlight: 'ÖN TEKLİF',
      subtitle: 'Fotoğrafla ön teklif alın; ücretsiz ekspertizle son bedeli netleştirelim.',
    },
    features: [
      { icon: <FaCheckCircle />, title: 'Ücretsiz Ekspertiz', description: 'Aracınızı bulunduğu yerde ücretsiz inceleriz.' },
      { icon: <FaBolt />, title: '30 Dakikada Ön Teklif', description: 'Fotoğraf ve bilgiyle ön değerlendirme paylaşırız.' },
      { icon: <FaTruck />, title: 'Çekici Masrafı Bize Ait', description: 'Alımı gerçekleşen aracın çekici masrafını karşılarız.' },
      { icon: <FaFileAlt />, title: 'Noter Masrafı Bize Ait', description: 'Noter satışı yapılan araçlarda noter masrafı bize aittir.' },
      { icon: <FaMoneyBillWave />, title: 'Noter Sonrası Aynı Gün Ödeme', description: 'Devir tamamlandıktan sonra ödeme aynı gün yapılır.' },
      { icon: <FaClipboardList />, title: 'Belge Kontrolü', description: 'Kayıt ve belge durumu işlemden önce teyit edilir.' },
    ],
    faqs: [],
    content: { intro: '', details: [], whyUs: [] },
    order: 6,
    published: true,
  },
];

// Helper function to get service by slug
// Merge editorial content (titles, descriptions, hero lines, FAQs) over the base data.
export const services: Service[] = baseServices.map((svc) => {
  const c = pageContent[svc.slug];
  if (!c) return svc;
  return {
    ...svc,
    metaTitle: c.metaTitle,
    metaDescription: c.metaDescription,
    hero: c.hero ? { ...svc.hero, title: c.hero.BASLIK, titleHighlight: c.hero.VURGU, subtitle: c.hero.ALTBASLIK } : svc.hero,
    faqs: c.faqs.map((f) => ({ ...f, category: 'genel' })),
  };
});

export const getServiceBySlug = (slug: string): Service | undefined => {
  return services.find(service => service.slug === slug);
};

// Helper function to get all published services
export const getPublishedServices = (): Service[] => {
  return services.filter(service => service.published).sort((a, b) => a.order - b.order);
};

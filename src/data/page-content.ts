// Editorial page content (reviewed 2026-12). Merged over the base service/city data.
export interface PageContent {
  metaTitle: string; metaDescription: string; intro: string;
  sections: { title: string; html: string }[];
  faqs: { question: string; answer: string }[];
  hero?: { BASLIK: string; VURGU: string; ALTBASLIK: string };
  districts?: string[];
}
export const pageContent: Record<string, PageContent> = {
 "arizali-motor-hasarli-arac-alim": {
  "metaTitle": "Arızalı Araç Alan Yerler | Kazalı Araç Alım Satım",
  "metaDescription": "Arızalı araç alan yerler için teklif karşılaştırın. Motor ve şanzıman arızalı aracınızı ücretsiz ekspertizle değerlendirelim; teslim ve ödemeyi planlayalım.",
  "intro": "<p>Arızalı araç alan yerler ile görüşmek için arızanın adını kesin olarak bilmeniz gerekmez. Aracın neden beklediğini, son bilinen çalışma ve hareket durumunu anlatın; varsa mevcut servis tespitini paylaşın. Kazalı Araç Alım Satım olarak Türkiye genelinde fotoğrafla ön değerlendirme yapıyor, ücretsiz ekspertizde son bedeli netleştiriyoruz. Motor arızalı araç alım satım başvurusunda WhatsApp’tan marka-model, güncel görüntüler ve açık konumu gönderin. Biz teknik bilgi, araç bütünlüğü ve belge hazırlığını ayrı kontrol edelim. Böylece teklifin hangi duruma dayandığı, hangi aksamın teslim edileceği ve masrafları kimin karşılayacağı baştan belli olsun.</p>",
  "sections": [
   {
    "title": "Arızalı araç alan yerler hangi bilgileri değerlendirir?",
    "html": "<p>Motoru çalışmayan, hareket edemeyen veya bilinen bir motor ya da şanzıman sorunu nedeniyle bekleyen araç için değerlendirme isteyebilirsiniz. Motorun çalışmasıyla aracın yürümesi aynı bilgi değildir; bildiğiniz son durumu ayrı aktarın. Teknik tespit kesin değilse belirtileri anlatmanız yeterlidir. Bir fotoğrafa bakarak arızanın kapsamını kesinleştirmiyoruz.</p><p>Arızalı araba alan yerler arasında görüşme yaparken kendi gözleminizle işletmeden aktarılan tespiti ayırın. Varsa raporun tarihini ve sonrasında yapılan değişiklikleri belirtin. Araç servisteyse sökülmüş aksamın nerede tutulduğunu öğrenin. Biz mevcut bütünlüğü ücretsiz ekspertizle değerlendiriyor, teslimde verilecek kapsamı son bedelle birlikte konuşuyoruz. Ön değerlendirme için yeni bir çalıştırma veya hareket denemesi yapmanız gerekmez. Güvenle görüntülenemeyen bölümleri teyit bekleyen konu olarak not edebilirsiniz.</p>"
   },
   {
    "title": "Motor ve şanzıman arızalı araçta satış adımları",
    "html": "<ol><li><strong>Ön görüşmeyi başlatın:</strong> Fotoğrafları, marka-model, bilinen arıza ve açık konumu paylaşın. Bu bilgiler üzerinden 30 dakikada ön teklif sunuyoruz.</li><li><strong>Ücretsiz ekspertizi planlayın:</strong> Araca erişebilen kişiyle saat belirlenir; mevcut durum ve bütünlük yerinde incelenir.</li><li><strong>Son bedelde anlaşın:</strong> Ayrı tutulan aksamın teslim kapsamını, masrafları ve araç alınacak adresi birlikte netleştirelim.</li><li><strong>Noter hazırlığını yapın:</strong> Mevcut kayıt ve devre uygunluk teyit edilir. Kapsamdaki satışta bedel devir öncesi Güvenli Ödeme Sistemi’ne aktarılır.</li><li><strong>Ödeme ve teslimi tamamlayın:</strong> Noter devriyle bedel satıcıya geçer. İşlemi tamamlanan satışta aynı gün ödeme sunuyoruz.</li></ol><p>Alımı yapılan aracın gerekli çekici ve noter masrafı bize aittir. Eksik belge veya kayıt kısıtı bulunuyorsa işlem hazırlığı tamamlanmadan kesin randevu oluşturulmaz.</p>"
   },
   {
    "title": "Teklif öncesi mekanik durum ve teslim kontrol listesi",
    "html": "<p>Bilmediğiniz arıza ayrıntısını tahmin ederek yazmak yerine mevcut bilgileri düzenleyin. Aynı listeyi bütün alıcılarla paylaşmanız tekliflerin hangi kapsam için verildiğini görmenizi kolaylaştırır:</p><ul><li><strong>Araç bilgisi:</strong> Marka, model, yıl ve bilinen kilometreyi belirtin.</li><li><strong>Son durum:</strong> Motorun çalışma ve aracın hareket bilgisini ayrı aktarın.</li><li><strong>Teknik tespit:</strong> Varsa mevcut raporu ve tarihini paylaşın.</li><li><strong>Ayrı aksam:</strong> Sökülen bölümlerin nerede tutulduğunu ve teslim kapsamını öğrenin.</li><li><strong>Güncel görüntü:</strong> Gövde, kabin ve güvenle erişilen alanların fotoğraflarını ekleyin.</li><li><strong>Taşıma erişimi:</strong> Anahtar, giriş saati ve yükleme alanını teyit edin.</li></ul><p>Kapalı otoparktaki araç için giriş yüksekliği gibi bildiğiniz kısıtları da söyleyin. Ölçüsünü bilmiyorsanız tahmin etmeyin. Son teklifi ücretsiz ekspertizde görülen durumla birlikte netleştirelim.</p>"
   },
   {
    "title": "Belgeler ve resmî işlem hazırlığı",
    "html": "<p>Kimlik ve ruhsat veya mevcut tescil belgesini erişilebilir tutun. Teknik rapor varsa değerlendirmeye ekleyin; bu rapor satışa ilişkin belgelerin yerine geçmez. Araç çekme belgeli ise ilgili evrakı ayrıca belirtin. Çalışmayan aracın hangi kayıt durumunda olduğunu yalnız mekanik soruna bakarak belirlemiyoruz. Devre uygunluk mevcut belge üzerinden teyit edilir.</p><p>Kayıt sahibiyle aracı gösterecek kişinin aynı olması gerekmez. Ancak resmî işlemi kayıt sahibi dışında biri yapacaksa temsil yetkisi noterle kontrol edilir. Bilinen rehin, haciz veya başka kayıt kısıtını ilk görüşmede paylaşın. Belge kaybı varsa gerekli tamamlama adımı ilgili noterle netleştirilir. Son bedelde anlaşılması bu eksiklerin çözüldüğü anlamına gelmez; noter ve teslim randevusunu hazır koşullara göre birlikte oluşturalım.</p>"
   },
   {
    "title": "Arızalı araç tekliflerini hangi koşullarla karşılaştırmalısınız?",
    "html": "<p>Bir alıcı aracın bütün aksamıyla teslimini beklerken diğeri sökülmüş durumunu görmüş olabilir. Bedelleri karşılaştırmadan önce aynı araç hâlini ve kapsamı anlattığınızı doğrulayın:</p><div class=\"overflow-x-auto\"><table><thead><tr><th>Konu</th><th>Alıcıya sorulacak soru</th></tr></thead><tbody><tr><td>Bilginin dayanağı</td><td>Mevcut rapor mu, belirtiler mi, yerinde inceleme mi esas alındı?</td></tr><tr><td>Teklif aşaması</td><td>Söylenen bedel ön değerlendirme mi, son teklif mi?</td></tr><tr><td>Bütünlük</td><td>Ayrı tutulan motor veya diğer aksam teslim kapsamına dâhil mi?</td></tr><tr><td>Masraflar</td><td>Ekspertiz, gerekli çekici ve noter gideri kime ait?</td></tr><tr><td>Teslim noktası</td><td>Araç bulunduğu yerden mi alınacak?</td></tr><tr><td>Ödeme sırası</td><td>Bedel hangi resmî işlem aşamasında hesabıma geçecek?</td></tr></tbody></table></div><p>Yanıtları teklifin yanında kaydedin. Teknik bilgi veya teslim kapsamı değişirse son bedeli yeniden teyit edin. Biz anlaşmayı güncel durum ve açık masraf kapsamıyla tamamlıyoruz.</p>"
   }
  ],
  "faqs": [
   {
    "question": "Kesin arıza teşhisi olmadan teklif isteyebilir miyim?",
    "answer": "Bildiğiniz belirtiler ve güncel fotoğraflarla ön değerlendirme isteyebilirsiniz. Tespit kesin değilse bunu belirtin; son bedeli ücretsiz ekspertizle konuşuyoruz."
   },
   {
    "question": "Motor çalışıyor ama araç yürümüyor; değerlendirilir mi?",
    "answer": "Çalışma ve hareket durumunu ayrı aktararak başvurabilirsiniz. İnceleme ve gerekli çekici hazırlığını mevcut duruma göre planlarız."
   },
   {
    "question": "Şanzıman arızalı araç da bu hizmete dâhil mi?",
    "answer": "Evet, bildiğiniz sorunu ve varsa mevcut raporu paylaşabilirsiniz. Yeni bir hareket denemesi yapmanız gerekmez."
   },
   {
    "question": "Motor veya başka aksam araçtan ayrı duruyorsa ne yapmalıyım?",
    "answer": "Nerede tutulduğunu ve teslimde verilip verilmeyeceğini öğrenin. Son teklifi bu kapsam üzerinden netleştirelim."
   },
   {
    "question": "Aracı teklif almak için başka yere götürmem gerekir mi?",
    "answer": "Ücretsiz ekspertizi bulunduğu konuma göre planlayabiliriz. Alımı gerçekleşen araçta gerekli çekici masrafını biz karşılıyoruz."
   },
   {
    "question": "Noter masrafı ve ödeme nasıl ilerler?",
    "answer": "Noterle tamamlanan satışta noter masrafı bize aittir ve aynı gün ödeme sunuyoruz. Kapsamdaki işlemde bedel devir öncesi güvenli sisteme aktarılır, noter devriyle satıcıya geçer."
   }
  ],
  "hero": {
   "BASLIK": "MOTOR ARIZALI ARAÇ ALIMI",
   "VURGU": "MEVCUT DURUMUYLA DEĞERLENDİRME",
   "ALTBASLIK": "Motor veya şanzıman arızalı aracın fotoğraflarını gönderin; ücretsiz ekspertizle son bedeli, çekiciyi ve noter sonrası ödemeyi planlayalım."
  }
 },
 "cekme-belgeli-arac-alim": {
  "metaTitle": "Çekme Belgeli Araç Alan Yerler | Kazalı Araç Alım Satım",
  "metaDescription": "Çekme belgeli araç alan yerler için teklif karşılaştırın. Ücretsiz ekspertizle kaydı, teslim koşullarını ve noter sonrası ödeme hazırlığını netleştirelim.",
  "intro": "<p>Çekme belgeli araç alan yerler ile görüşmeden önce aracın mevcut kaydını ve elinizdeki evrakı öğrenin. Anahtarın kimde olduğu, aracın nerede beklediği ve kayıt sahibinin işlem hazırlığı da önemlidir. Kazalı Araç Alım Satım olarak Türkiye genelinde fotoğrafla ön değerlendirme yapıyor, ücretsiz ekspertizle son bedeli netleştiriyoruz. Çekme belgeli araç alım satım başvurusunda WhatsApp’tan güncel görüntüleri, marka-model ve mevcut belge bilgisini gönderin. Biz görüşmeyi kontrol listesiyle ilerletelim; teklif, masraflar, noter hazırlığı ve teslim koşulları ayrı ayrı belli olsun. Bilmediğiniz ayrıntıları kesinleştirmek yerine teyit bekleyen konu olarak belirtmeniz yeterlidir.</p>",
  "sections": [
   {
    "title": "Çekme belgeli araç alan yerler kayıt durumunu neden sorar?",
    "html": "<p>Çekme belgesi, aracın trafikten çekilmesine ilişkin kayıt durumunu anlatır. Hurda belgesiyle aynı değildir. Aracın kullanılmıyor veya çalışmıyor olması da hangi kayda sahip olduğunu tek başına göstermez. Elinizdeki evrakı incelemeden görünümden sonuç çıkarmıyoruz; fiziki durum ve resmî kayıt ayrı ele alınır.</p><p>Günlük aramalarda kullanılan çekme belgeli hurda araç alanlar ifadesi bu iki durumu bir arada anlatabilir. Siz başvuruda belgenizdeki bilgiyi paylaşın; işlem yolunu buna göre teyit edelim. Hasarlı, kazalı veya motor arızalı bir araçta çekme kaydı ayrıca bulunabilir. Aracın çalışması, mevcut kaydıyla karayolunda kullanılabileceğini göstermez. Biz incelemeyi mevcut konumda planlıyor, taşıma hazırlığını belge ve erişim koşullarıyla birlikte konuşuyoruz. Eksik kayıt bilgisini son görüşmeye bırakmadan belirtmeniz yararlıdır.</p>"
   },
   {
    "title": "Ön tekliften noter ve ödemeye hangi adımlar izlenir?",
    "html": "<ol><li><strong>Bilgileri gönderin:</strong> Güncel fotoğrafları, marka-model, açık konum ve çekme kaydına ilişkin bilgiyi paylaşın. Bu bilgilerle 30 dakikada ön teklif sunuyoruz.</li><li><strong>Ücretsiz ekspertizi planlayın:</strong> Anahtara erişebilen kişiyle uygun saat belirlenir ve aracın mevcut durumu yerinde incelenir.</li><li><strong>Son bedelde anlaşın:</strong> Araçla verilecek aksam, teslim noktası ve masraf kapsamı birlikte netleştirilir.</li><li><strong>Noter hazırlığını yapın:</strong> Devre uygunluk ve gerekli belgeler noterle teyit edilir. Kapsamdaki satışta bedel devir öncesi Güvenli Ödeme Sistemi’ne aktarılır.</li><li><strong>Ödemeyi ve teslimi tamamlayın:</strong> Noter devriyle bedel satıcıya geçer. İşlemi tamamlanan satışta aynı gün ödeme sunuyoruz.</li></ol><p>Alımını yaptığımız araçta gerekli çekici ve noter masrafı bize aittir. Eksik belge veya işlem kısıtı varsa kesin randevudan önce tamamlanacak adım belirlenir.</p>"
   },
   {
    "title": "Teklif öncesi belge ve araç kontrol listesi",
    "html": "<p>İlk görüşmede her bilginin hazır olması gerekmez. Eksik konuları işaretleyerek elinizdeki durumu düzenli aktarmanız yeterlidir. Aracı başkasının alanında tutuyorsanız erişim bilgisini de aynı listeye ekleyin:</p><ul><li><strong>Kayıt bilgisi:</strong> Mevcut tescil ve çekme kaydına ilişkin evrakı öğrenin.</li><li><strong>Kayıt sahibi:</strong> Resmî işlemi kimin yapacağını ve temsil ihtiyacını belirtin.</li><li><strong>Güncel durum:</strong> Genel fotoğrafları ve görünür hasarın ayrıntılarını gönderin.</li><li><strong>Araç bütünlüğü:</strong> Eksik veya ayrı tutulan aksamın teslim kapsamını açıklayın.</li><li><strong>Hareket bilgisi:</strong> Son bilinen çalışma ve yüklemeye ilişkin durumu paylaşın.</li><li><strong>Erişim:</strong> Anahtarın yerini, giriş saatini ve açık konumu teyit edin.</li></ul><p>Bilmediğiniz teknik noktayı teşhis gibi sunmayın. Yeni bir çalıştırma denemesi yapmanız gerekmez. Son bedeli ücretsiz ekspertizde görülen bütünlük üzerinden birlikte netleştirelim.</p>"
   },
   {
    "title": "Satış belgeleri ve noterle teyit edilecek noktalar",
    "html": "<p>Kimlik, ruhsat veya mevcut tescil belgesiyle çekme kaydına ilişkin evrakı erişilebilir tutun. Elinizde olmayan belgeyi ilk görüşmede belirtin. Gerekli tamamlama adımı ve kayıt bilgilerinin uygunluğu noterle teyit edilir. Kayıt sahibi yerine başka biri işlem yapacaksa temsil yetkisi ayrıca kontrol edilir; aracın anahtarına sahip olmak tek başına satış yetkisi değildir.</p><p>Bilinen rehin, haciz veya başka kayıt kısıtını baştan paylaşın. Ön teklif alınması bu konuların çözüldüğünü göstermez. Çekme kaydından farklı olarak resmî hurda durumu ortaya çıkarsa uygulanacak işlem ve teslim yolu ayrıca değerlendirilir. Biz belge hazırlığını aracın mevcut kaydı üzerinden yürütüyoruz. Aracı gösterecek kişiyle resmî işlemi yapacak kişinin uygunluğunu ayrı öğrenip noter ve teslim randevusunu birlikte oluşturalım.</p>"
   },
   {
    "title": "Alıcı karşılaştırmasında aynı belge ve kapsamı esas alın",
    "html": "<p>Her alıcıya aynı güncel görüntüleri ve mevcut kayıt bilgisini gönderin. Birinin yalnız model üzerinden, diğerinin yerinde incelemeyle verdiği bedeller aynı aşamayı temsil etmez. Karşılaştırma notunuzu şu sorularla hazırlayabilirsiniz:</p><div class=\"overflow-x-auto\"><table><thead><tr><th>Konu</th><th>Alıcıya sorulacak soru</th></tr></thead><tbody><tr><td>Teklif aşaması</td><td>Bu ön değerlendirme mi, yerinde verilen son bedel mi?</td></tr><tr><td>Kayıt kontrolü</td><td>Mevcut çekme kaydı ve devre uygunluk teyit edildi mi?</td></tr><tr><td>Araç bütünlüğü</td><td>Ayrı tutulan aksam teklifin ve teslimin içinde mi?</td></tr><tr><td>Giderler</td><td>Ekspertiz, gerekli çekici ve noter masrafı kime ait?</td></tr><tr><td>İşlem sırası</td><td>Noter, ödeme ve teslim hangi sırayla tamamlanacak?</td></tr></tbody></table></div><p>Yanıtları söylenen bedelle birlikte kaydedin. Aracı başka konuma taşımanız isteniyorsa bunu da karşılaştırmaya ekleyin. Bizimle anlaşırken son bedeli, teslim adresini ve masrafları birlikte teyit edelim.</p>"
   }
  ],
  "faqs": [
   {
    "question": "Çekme belgesi ile hurda belgesi aynı mı?",
    "answer": "Hayır, farklı kayıt durumlarını anlatırlar. İşlem yolu mevcut belge ve kayıt bilgisiyle teyit edilir."
   },
   {
    "question": "Çekme belgeli araç alım satım için ilk mesajda ne göndereyim?",
    "answer": "Marka-model, güncel fotoğraflar, açık konum ve mevcut belge bilgisini paylaşın. Eksik konuları ayrıca belirtmeniz yeterlidir."
   },
   {
    "question": "Araç çalışmıyorsa başvuru yapabilir miyim?",
    "answer": "Mevcut hâliyle ön değerlendirme isteyebilirsiniz. Yeni çalıştırma denemesi yapmadan bilinen son durumu aktarın."
   },
   {
    "question": "Belgeye ulaşamıyorsam görüşme başlayabilir mi?",
    "answer": "Fotoğraflar ve bildiğiniz durumla ilk görüşmeyi başlatabiliriz. Eksik belgenin tamamlanması ve işlem uygunluğu noter hazırlığında teyit edilir."
   },
   {
    "question": "Noter masrafı ve çekici ücretini kim öder?",
    "answer": "Alımını yaptığımız araçta gerekli çekici ve noter masrafını biz karşılıyoruz. Mevcut araç borçları ve kayıt kısıtları ayrıca görüşülür."
   },
   {
    "question": "Ödeme ne zaman hesabıma geçer?",
    "answer": "Kapsamdaki satışta bedel devir öncesi güvenli sisteme aktarılır ve noter devriyle satıcıya geçer. İşlemi tamamlanan satışta noter sonrası aynı gün ödeme sunuyoruz."
   }
  ],
  "hero": {
   "BASLIK": "ÇEKME BELGELİ ARAÇ ALIMI",
   "VURGU": "BELGEYE UYGUN SATIŞ HAZIRLIĞI",
   "ALTBASLIK": "Mevcut belgeyi ve fotoğrafları paylaşın; ücretsiz ekspertizle son bedeli, çekiciyi ve noter sonrası ödeme adımlarını planlayalım."
  }
 },
 "hasarli-arac-alim": {
  "metaTitle": "Hasarlı Araç Alan Yerler | Kazalı Araç Alım Satım",
  "metaDescription": "Hasarlı araç alan yerler için teklif karşılaştırın. Fotoğrafla ön değerlendirme, ücretsiz ekspertiz, çekici ve noter sonrası aynı gün ödeme adımlarını öğrenin.",
  "intro": "<p>Hasarlı araç alan yerler arasında seçim yaparken yalnız söylenen bedele bakmayın. Teklifin hangi görüntülere dayandığını, ekspertizin nasıl yapılacağını ve teslim masraflarını da sorun. Kazalı Araç Alım Satım olarak Türkiye genelinde aracınızı fotoğrafla ön değerlendiriyor, ücretsiz ekspertizden sonra son bedelde anlaşma sağlıyoruz. WhatsApp’tan marka-model, güncel görüntüler ve açık konumu gönderin; hasarlı araç alım satım hazırlığını birlikte başlatalım. Bildiğiniz hasarı anlatmanız yeterlidir; kesinleşmemiş bir teknik teşhis üretmeniz gerekmez. Önce aracın durumunu, sonra belge ve ödeme adımlarını sıralayarak hangi konunun hazır olduğunu belirleyelim.</p>",
  "sections": [
   {
    "title": "Hasarlı araç alan yerler hangi durumları değerlendirir?",
    "html": "<p>Hasar yalnızca dışarıdan görülen çizik veya göçükle sınırlı olmayabilir. Gövde, kabin ve mekanik bölümler hakkında bildiğiniz durumu ayrı aktarın. Bir bölümdeki görünür izden aracın tamamı hakkında kesin sonuç çıkarmıyoruz. Elinizde rapor varsa tarihiyle paylaşın; bulunmadığında güncel fotoğraflar ve bilinen durumla ilk görüşme yapılabilir.</p><p>Kaza, yangın veya suya maruz kalma gibi bildiğiniz olayları ayrıca belirtin. Günlük konuşmada kullanılan pert veya ağır hasar ifadesi mevcut tescil durumunun yerine geçmez. Biz fiziki incelemeyle belge bilgisini birlikte ele alıyoruz. Araç başka bir işletmede bekliyorsa anahtarı ve erişim saatini öğrenin. Ön değerlendirme için çalıştırma denemesi yapmanız veya görülemeyen bir alanı zorlamanız gerekmez. Bilmediğiniz ayrıntıyı teyit bekleyen konu olarak işaretleyebilirsiniz.</p>"
   },
   {
    "title": "Hasarlı araç alım satım süreci hangi sırayla ilerler?",
    "html": "<ol><li><strong>Ön değerlendirme:</strong> Genel fotoğrafları, hasar ayrıntılarını, marka-model ve mevcut belge bilgisini gönderin. Paylaştığınız bilgiler üzerinden 30 dakikada ön teklif sunuyoruz.</li><li><strong>Ücretsiz ekspertiz:</strong> Araca erişebilen kişiyle uygun saati belirler, mevcut bütünlüğü yerinde değerlendiririz.</li><li><strong>Anlaşma:</strong> Son bedeli ve araçla teslim edilecek aksamı netleştirir, masrafları birlikte konuşuruz.</li><li><strong>Noter hazırlığı:</strong> Mevcut kayıt ve devre uygunluk teyit edilir. Kapsamdaki satışta bedel, devir öncesinde Güvenli Ödeme Sistemi’ne aktarılır.</li><li><strong>Ödeme ve teslim:</strong> Noter devriyle bedel satıcıya geçer. İşlemi tamamlanan satışta aynı gün ödeme sunuyoruz.</li></ol><p>Alımını gerçekleştirdiğimiz aracın gerekli çekici ve noter masrafı bize aittir. Belge eksikliği veya kayıt kısıtı varsa, tamamlanması gereken adım kesin randevu öncesinde teyit edilir.</p>"
   },
   {
    "title": "Teklif istemeden önce hasar bilgisi kontrol listesi",
    "html": "<p>Aynı araca ilişkin farklı bilgilerle alınan teklifler doğrudan karşılaştırılamayabilir. Ön görüşmeden önce bu kısa listeyi hazırlayın; her alıcıya aynı güncel bilgiyi iletin:</p><ul><li><strong>Genel görüntü:</strong> Aracın farklı yönlerden çekilmiş güncel fotoğraflarını ekleyin.</li><li><strong>Hasarın ayrıntısı:</strong> Görünür izleri ve bildiğiniz olay bilgisini ayrı anlatın.</li><li><strong>Mevcut rapor:</strong> Varsa rapor tarihini ve sonradan değişen durumu belirtin.</li><li><strong>Çalışma bilgisi:</strong> Motorun son bilinen durumuyla aracın hareketini ayırın.</li><li><strong>Araç bütünlüğü:</strong> Sökülmüş veya eksik aksamın teslim kapsamını öğrenin.</li><li><strong>Erişim:</strong> Açık konumu, anahtarı ve giriş koşullarını paylaşın.</li></ul><p>Fotoğraflar eskiyse ne zamana ait olduğunu söyleyin. Görülemeyen bölümü hasarsız olarak tanımlamayın. Son bedeli ücretsiz ekspertizde incelenen durum ve üzerinde anlaştığımız kapsam üzerinden birlikte netleştirelim.</p>"
   },
   {
    "title": "Belgeler ve resmî işlem öncesi teyitler",
    "html": "<p>Kimlik, ruhsat veya mevcut tescil belgesini erişilebilir tutun. Varsa önceki hasar raporunu ve çekme kaydına ilişkin evrakı belirtin. Raporun bulunması, satış için bütün belgelerin hazır olduğunu göstermez. Kayıt sahibinin kim olduğu ve işlemi kimin yapacağı ayrıca öğrenilir. Temsil gerekiyorsa gerekli yetki noterle teyit edilir.</p><p>Bilinen rehin, haciz veya başka kayıt kısıtını ilk görüşmede söyleyin. Eksik belgenin nasıl tamamlanacağı ve işleme etkisi ilgili noterle netleştirilir. Araç başındaki kişinin incelemeyi göstermesiyle resmî satış yetkisi farklı konulardır. Hurda kaydı veya farklı bir kayıt durumu varsa işlem yolu ayrıca teyit edilir. Son bedelde anlaşılması, kayıt kısıtlarının çözüldüğü anlamına gelmez; noter randevusunu mevcut hazırlıkla birlikte belirleyelim.</p>"
   },
   {
    "title": "Alıcıların tekliflerini karşılaştırırken ne sormalısınız?",
    "html": "<p>Karşılaştırmayı fiyatın yanında teklif aşaması ve teslim kapsamıyla yapın. Görüntüleri gören alıcıların bile inceleme ve masraf koşulları farklı olabilir. Her görüşmede aşağıdaki soruların yanıtını kaydedin:</p><div class=\"overflow-x-auto\"><table><thead><tr><th>Konu</th><th>Sorulacak soru</th></tr></thead><tbody><tr><td>Bedelin dayanağı</td><td>Fotoğraftan ön teklif mi, yerinde son bedel mi veriliyor?</td></tr><tr><td>İnceleme</td><td>Ekspertiz nerede yapılacak ve masrafını kim karşılayacak?</td></tr><tr><td>Kapsam</td><td>Araçla birlikte hangi aksam teslim edilecek?</td></tr><tr><td>Taşıma</td><td>Mevcut adresten alım ve gerekli çekici kime ait?</td></tr><tr><td>Resmî işlem</td><td>Noter masrafı ve belge hazırlığı nasıl ilerleyecek?</td></tr><tr><td>Ödeme</td><td>Bedel hangi işlem aşamasında hesabıma geçecek?</td></tr></tbody></table></div><p>Bir alıcı aracı başka yere götürmenizi istiyorsa bunu karşılaştırma notuna ekleyin. Koşulları aynıymış gibi varsaymadan son bedeli bütün kapsamıyla teyit edin. Bizimle anlaşırken teslim adresini ve masrafları da netleştirelim.</p>"
   }
  ],
  "faqs": [
   {
    "question": "Hasarlı araç için rapor olmadan başvurabilir miyim?",
    "answer": "Güncel görüntüler ve bildiğiniz durumla ön değerlendirme isteyebilirsiniz. Rapor bulunmadığını belirtin; son bedeli ücretsiz ekspertiz sonrası netleştiririz."
   },
   {
    "question": "Fotoğraftan verilen teklif son bedel midir?",
    "answer": "Fotoğrafla teklif, gönderdiğiniz mevcut bilgilere dayanır. Yerinde inceleme ve teslim kapsamı görüşüldükten sonra son bedelde anlaşırız."
   },
   {
    "question": "Araç çalışmıyorsa inceleme nasıl yapılır?",
    "answer": "Mevcut konumda ücretsiz ekspertiz planlayabiliriz. Yeni bir çalıştırma denemesi yapmanız gerekmez; bilinen hareket durumunu paylaşın."
   },
   {
    "question": "İncelemeyi servis görevlisi gösterebilir mi?",
    "answer": "Araca erişebilen kişi uygun saatte incelemeyi gösterebilir. Resmî satış işlemini yapacak kişinin yetkisi ayrıca teyit edilir."
   },
   {
    "question": "Çekici ve noter masrafı tekliften ayrıca düşülür mü?",
    "answer": "Alımını gerçekleştirdiğimiz araçta gerekli çekici ve noter masrafını biz karşılıyoruz. Son bedeli ve kapsamı anlaşmada netleştiririz; mevcut araç borçları ve kayıt kısıtları ayrıca görüşülür."
   },
   {
    "question": "Ödeme noter işleminden sonra mı geçer?",
    "answer": "Kapsamdaki satışta bedel devir öncesinde güvenli sisteme aktarılır ve noter devriyle satıcıya geçer. İşlemi tamamlanan satışta noter sonrası aynı gün ödeme sunuyoruz."
   }
  ],
  "hero": {
   "BASLIK": "HASARLI ARAÇ ALIMI",
   "VURGU": "TEKLİFİ KOŞULLARIYLA DEĞERLENDİRİN",
   "ALTBASLIK": "Aracın güncel durumunu paylaşın; ücretsiz ekspertizle son bedeli, masrafları ve noter sonrası ödeme hazırlığını netleştirelim."
  }
 },
 "hurda-arac-alim": {
  "metaTitle": "Hurda Araç Alım Satım | Kazalı Araç Alım Satım",
  "metaDescription": "Hurda araç alım satım için fotoğraf gönderin. Ücretsiz ekspertizle teklifin kapsamını, çekici ve noter sonrası aynı gün ödeme adımlarını netleştirelim.",
  "intro": "<p>Hurda araç alım satım için araştırmaya başladığınızda önce üç bilgiyi toparlayın: aracın bugünkü hâli, mevcut kayıt durumu ve bulunduğu konum. Kazalı Araç Alım Satım olarak Türkiye genelinde fotoğrafla ön değerlendirme yapıyor, ücretsiz ekspertizle son bedeli netleştiriyoruz. Uzun süredir bekleyen aracınızı sırf teklif almak için başka bir yere götürmeniz gerekmez. WhatsApp’tan genel fotoğrafları, marka-model ve mevcut belge bilgisini gönderin. Biz önce teklifin kapsamını, ardından resmî işlem ve teslim hazırlığını konuşalım. Böylece hangi bilginin hazır olduğunu ve nelerin teyit edileceğini baştan belirleyebiliriz.</p>",
  "sections": [
   {
    "title": "Hurda araç alım satım hangi araçları kapsar?",
    "html": "<p>Günlük konuşmada hurda denilen araç; uzun süredir kullanılmayan, çalışmayan veya ciddi hasarı bulunan bir otomobil olabilir. Bu anlatım, aracın resmî olarak hurdaya ayrıldığını göstermez. Ön değerlendirmede fiziki durumla mevcut kaydı ayrı soruyoruz. Çekme belgesi de hurda belgesiyle aynı değildir; hangi evrakın bulunduğunu belirtmeniz önemlidir.</p><p>Başvururken aracın tamamını gösteren görüntülerle görünür hasarın ayrıntılarını paylaşın. Motorun çalıştığını bilmiyorsanız kesin bilgi vermeniz gerekmez. Araç serviste veya bir yakınınızın yanında duruyorsa anahtarın kimde olduğunu öğrenin. Biz mevcut hâliyle değerlendirme yaparken belgeye uygun işlem yolunu da netleştiriyoruz. Resmî hurda kaydı bulunan araçta teslim ve ödeme şartları ayrıca teyit edilir; her başvurunun normal noter satışıyla tamamlanacağı varsayılmaz.</p>"
   },
   {
    "title": "Ön tekliften ödeme ve teslime satış adımları",
    "html": "<ol><li><strong>Fotoğrafları gönderin:</strong> Marka, model, yıl, bilinen kilometre, mevcut belge ve açık konumu paylaşın. Bu bilgiler üzerinden 30 dakikada ön teklif sunuyoruz.</li><li><strong>Ücretsiz ekspertizi planlayın:</strong> Araç yerinde incelenir; fotoğrafta görülemeyen noktalar ve mevcut bütünlük değerlendirilir.</li><li><strong>Kapsamda anlaşın:</strong> Son bedeli, araçla verilecek aksamı ve teslim adresini birlikte belirleyelim.</li><li><strong>Resmî işlemi hazırlayın:</strong> Devre uygun araçta noter hazırlığı yapılır. Kapsamdaki satışta bedel devirden önce Güvenli Ödeme Sistemi’ne aktarılır.</li><li><strong>Ödeme ve teslimi tamamlayın:</strong> Noter devriyle bedel satıcıya geçer; aynı gün ödeme sunuyoruz. Alımını yaptığımız araçta gerekli çekici ve noter masrafı bize aittir.</li></ol><p>Hurdaya ayırma veya farklı kayıt durumunda uygulanacak teslim, belge ve ödeme yolu anlaşmadan önce ayrıca teyit edilir.</p>"
   },
   {
    "title": "Hurda araç alımı fiyatları için değerlendirme kontrol listesi",
    "html": "<p>Hurda araç alımı fiyatları için yalnızca model yılına veya tek bir hasar fotoğrafına bakarak kesin bedel söylemek yeterli değildir. Teklif istemeden önce aşağıdaki bilgileri aynı notta toplayın:</p><ul><li><strong>Araç kimliği:</strong> Marka, model ve yıl bilgisini mevcut belgeyle karşılaştırın.</li><li><strong>Güncel bütünlük:</strong> Eksik veya sökülmüş aksamı, teslimde verilecekleri belirtin.</li><li><strong>Gövde ve kabin:</strong> Genel görünümü ve bilinen hasarı fotoğraflarla gösterin.</li><li><strong>Mekanik durum:</strong> Bildiğiniz son çalışma ve hareket bilgisini paylaşın.</li><li><strong>Mevcut kayıt:</strong> Çekme veya hurda kaydına ilişkin evrakı ayrıca belirtin.</li><li><strong>Teslim erişimi:</strong> Anahtarı, giriş saatini ve yükleme alanını öğrenin.</li></ul><p>Emin olmadığınız maddeyi tahminle doldurmayın. Son bedeli ücretsiz ekspertizde görülen durum ve üzerinde anlaştığımız teslim kapsamı üzerinden netleştirelim.</p>"
   },
   {
    "title": "Belgeler ve işlem öncesinde teyit edilecek konular",
    "html": "<p>Kimlik, ruhsat veya mevcut tescil belgesiyle başlayın. Varsa çekme kaydına ilişkin evrakı ve önceki raporu belirtin. Belge kayıpsa ilk görüşmede söyleyin; gerekli tamamlama adımı ilgili işlem yerinden teyit edilir. Kayıt sahibi dışında biri resmî işlem yapacaksa temsil yetkisi noterle kontrol edilir. Anahtara sahip olmak satış yetkisini tek başına göstermez.</p><p>Resmî hurdaya ayırmada ilgili kapsamdaki araçlar için yetkili ÖTA teslimi ve kayıt kapatma belgesi süreci bulunur. Uygulanacak şartlar araç özelinde teyit edilir. Satın alma değerlendirmemiz bu resmî teslim belgesinin yerine geçmez. Bilinen rehin, haciz veya başka kayıt kısıtını da paylaşın. Noter masrafını karşılamamız, mevcut araç borçlarının kapatıldığı anlamına gelmez; bunlar işlem hazırlığında ayrı görüşülür.</p>"
   },
   {
    "title": "Alıcıları karşılaştırırken aynı koşulları sorun",
    "html": "<p>Farklı alıcılara aynı güncel fotoğrafları, belge bilgisini ve teslim adresini gönderin. Birinin eski görüntüden söylediği bedelle diğerinin yerinde inceleme sonrası verdiği son bedel aynı değerlendirme değildir. Karşılaştırma notunuzu şu sorularla hazırlayın:</p><div class=\"overflow-x-auto\"><table><thead><tr><th>Karşılaştırılacak konu</th><th>Her alıcıya sorulacak soru</th></tr></thead><tbody><tr><td>Teklif aşaması</td><td>Bu bedel ön değerlendirme mi, yerinde son teklif mi?</td></tr><tr><td>Teslim kapsamı</td><td>Araçla hangi aksam birlikte verilecek?</td></tr><tr><td>Masraflar</td><td>Ekspertiz, noter ve çekici giderini kim karşılayacak?</td></tr><tr><td>Resmî hazırlık</td><td>Mevcut kayda uygun işlem yolu teyit edildi mi?</td></tr><tr><td>Ödeme ve teslim</td><td>Bedel hangi aşamada geçecek, araç kime teslim edilecek?</td></tr></tbody></table></div><p>Yanıtları bedelle birlikte kaydedin. Koşullardan biri değişirse son teklifi yeniden teyit edin; anlaşmayı güncel araç hâli üzerinden tamamlayalım.</p>"
   }
  ],
  "faqs": [
   {
    "question": "Eski ve çalışmayan her araç hurda kayıtlı mıdır?",
    "answer": "Hayır, yaş ve görünüm resmî kaydı göstermez. Mevcut tescil bilgisi ve ilgili evrak ayrıca kontrol edilir."
   },
   {
    "question": "Çekme belgesiyle hurda belgesi aynı mı?",
    "answer": "Hayır, farklı kayıt durumlarını anlatırlar. İşlem yolu mevcut belgeye göre teyit edilir."
   },
   {
    "question": "Aracı getirmeden teklif alabilir miyim?",
    "answer": "Güncel fotoğrafları ve açık konumu paylaşarak ön değerlendirme isteyebilirsiniz. Son bedeli ücretsiz yerinde ekspertizle netleştiriyoruz."
   },
   {
    "question": "Hurda araç alımı fiyatları neden tek rakamla verilmiyor?",
    "answer": "Araç bütünlüğü, mevcut durum ve teslim kapsamı her başvuruda farklı olabilir. Son bedeli inceleme sonrasında bu bilgiler üzerinden belirliyoruz."
   },
   {
    "question": "Çekici ve noter masrafını kim karşılar?",
    "answer": "Alımını gerçekleştirdiğimiz araçta gerekli çekici masrafını ve noterle tamamlanan satışta noter masrafını biz karşılıyoruz. Farklı kayıt yolundaki teslim şartları ayrıca teyit edilir."
   },
   {
    "question": "Ödeme hangi aşamada yapılır?",
    "answer": "Devre uygun araçta noter sonrası aynı gün ödeme sunuyoruz. Kapsamdaki satışta bedel devir öncesinde güvenli sisteme aktarılır ve noter devriyle satıcıya geçer; resmî hurda yolundaki ödeme şartları ayrıca görüşülür."
   }
  ],
  "hero": {
   "BASLIK": "HURDA ARAÇ ALIMI",
   "VURGU": "MEVCUT HÂLİYLE DEĞERLENDİRME",
   "ALTBASLIK": "Fotoğrafla ön teklif alın; ücretsiz ekspertizden sonra bedeli, belgeye uygun işlemi ve teslim koşullarını birlikte netleştirelim."
  }
 },
 "kazali-arac-alim": {
  "metaTitle": "Kazalı Araç Alan Yerler | Kazalı Araç Alım Satım",
  "metaDescription": "Kazalı araç alan yerler arasında teklifleri karşılaştırın. Fotoğrafla ön değerlendirme, ücretsiz ekspertiz, çekici ve noter sonrası aynı gün ödeme için yazın.",
  "intro": "<p>Kazalı araç alan yerler araştırırken aracın kaza anındaki görüntüsüyle bugünkü durumunu ayrı değerlendirin. Araç servise taşınmış, bazı aksamı sökülmüş veya yeni bir rapor hazırlanmış olabilir. Kazalı Araç Alım Satım olarak Türkiye genelinde güncel fotoğraflarla ön değerlendirme yapıyor, ücretsiz ekspertizde son bedeli konuşuyoruz. Kazalı araç alım satım görüşmesine marka-model, açık konum ve bildiğiniz olay bilgisini paylaşarak başlayabilirsiniz. WhatsApp’tan görüntüleri gönderin; hangi bilginin mevcut olduğunu birlikte sıralayalım. Ardından araç bütünlüğü, belge hazırlığı, masraflar ve teslim koşullarını aynı görüşmede netleştirerek satış adımlarını düzenleyelim.</p>",
  "sections": [
   {
    "title": "Kazalı araç alan yerler değerlendirmeye nereden başlar?",
    "html": "<p>Kaza sonrası aracın dış görünümü, hasarın bütün kapsamını tek başına açıklamayabilir. Önce mevcut durumunu gösteren fotoğrafları, bildiğiniz olay bilgisini ve varsa raporu paylaşın. Çarpmanın yönünü biliyorsanız anlatabilirsiniz; görmediğiniz bölümler hakkında kesin teknik tespit yapmanız gerekmez. Biz yerinde incelemeyle görülebilen durumu değerlendiriyoruz.</p><p>Her kazalı araç pert veya ağır hasarlı olarak kayıtlı değildir. Bu ifadeleri mevcut dosya ve tescil bilgisiyle ayrıca karşılaştırmak gerekir. Kaza anındaki fotoğrafları bugünkü görüntülerden ayırın. Araç bir işletmeye taşınmışsa yeni adresi ve anahtarın kimde olduğunu belirtin. Sonradan sökülen aksam varsa teslimde verilip verilmeyeceğini öğrenin. Ön teklifin hangi araç hâline dayandığı baştan belli olsun; son bedeli güncel bütünlük üzerinden birlikte netleştirelim.</p>"
   },
   {
    "title": "Kazalı araç alım satım sürecini adım adım düzenleyin",
    "html": "<ol><li><strong>Başvuruyu hazırlayın:</strong> Güncel fotoğrafları, marka-model, açık konum ve mevcut belge bilgisini gönderin. Bu bilgiler üzerinden 30 dakikada ön teklif sunuyoruz.</li><li><strong>Ücretsiz ekspertiz için erişim sağlayın:</strong> Aracı gösterecek kişiyi ve uygun saati belirleyin. Yerinde mevcut durum incelenir.</li><li><strong>Son bedelde anlaşın:</strong> Teklifin hangi bütünlüğe dayandığını, araçla verilecek aksamı ve teslim noktasını netleştirelim.</li><li><strong>Noter hazırlığını tamamlayın:</strong> Devre uygunluk ve gerekli evrak teyit edilir. Kapsamdaki satışta bedel devir öncesi Güvenli Ödeme Sistemi’ne aktarılır.</li><li><strong>Ödeme ve teslimi sonuçlandırın:</strong> Noter devriyle bedel satıcıya geçer; tamamlanan satışta aynı gün ödeme sunuyoruz.</li></ol><p>Alımını yaptığımız araçta gerekli çekici ve noter masrafı bize aittir. Eksik belge veya farklı kayıt durumu varsa işlem yolu randevu öncesinde ayrıca teyit edilir.</p>"
   },
   {
    "title": "Kaza sonrası teklif hazırlığı için kontrol listesi",
    "html": "<p>Aracın bulunduğu işletmeden bilgi toplarken eski ve yeni durumu karıştırmayın. Her alıcıya aynı güncel bilgileri göndermek teklifleri karşılaştırmayı kolaylaştırır. Ön değerlendirme için şu listeyi kullanabilirsiniz:</p><ul><li><strong>Görüntü tarihi:</strong> Kaza anındaki fotoğraflarla bugünkü görüntüleri ayrı işaretleyin.</li><li><strong>Araç bilgisi:</strong> Marka, model, yıl ve bilinen kilometreyi yazın.</li><li><strong>Bilinen hasar:</strong> Gördüğünüz alanları ve varsa rapordaki tespiti belirtin.</li><li><strong>Bütünlük:</strong> Sökülen aksamın nerede olduğunu ve teslim kapsamını öğrenin.</li><li><strong>Hareket durumu:</strong> Son bilinen çalışma, yürüme ve yükleme bilgisini paylaşın.</li><li><strong>Erişim:</strong> Anahtarı, açık konumu ve uygun giriş saatini teyit edin.</li></ul><p>Yeni fotoğraf çekmek için kapı veya kaputu zorlamanız, aracı çalıştırmanız gerekmez. Eksik bilgiyi açık bırakın; ücretsiz ekspertizde incelenebilen alanlarla son teklifi birlikte netleştirelim.</p>"
   },
   {
    "title": "Kaza dosyası ve satış belgeleri ayrı kontrol edilir",
    "html": "<p>Varsa kaza tespit tutanağını, hasar raporunu ve sonraki değerlendirmeleri tarihleriyle belirtin. Bu evrak, kimlik ve mevcut tescil belgesiyle yapılacak satış hazırlığının yerine geçmez. Dosyada sonuçlanmamış işlem olduğunu biliyorsanız baştan söyleyin. Bu durumun satışa etkisi ilgili kurum ve noterle teyit edilir; fotoğraflardan kesin sonuç çıkarılmaz.</p><p>Kayıt sahibinin kim olduğu, işlemi kendisinin mi yoksa temsilcisinin mi yapacağı ayrıca belirlenir. Temsil yetkisi, belge eksikliği ve bilinen kayıt kısıtları noter hazırlığında kontrol edilir. Aracı servis görevlisinin göstermesi satış yetkisi bulunduğunu göstermez. Çekme veya hurda kaydı varsa uygulanacak resmî işlem yolu ayrıca teyit edilir. Son bedelde anlaşmadan sonra noter ve teslim saatini hazır olan belgelere göre birlikte planlayalım.</p>"
   },
   {
    "title": "Alıcıları teklifin dayanağı ve teslim şartlarıyla karşılaştırın",
    "html": "<p>Bir alıcı kaza anındaki fotoğrafı, diğeri güncel görüntüleri görmüş olabilir. Söylenen bedelleri karşılaştırmadan önce ikisine de aynı durumu anlatın. Aşağıdaki sorular hangi koşulların eşit olduğunu gösterir:</p><div class=\"overflow-x-auto\"><table><thead><tr><th>Karşılaştırma noktası</th><th>Netleştirilecek soru</th></tr></thead><tbody><tr><td>İnceleme aşaması</td><td>Bu bedel fotoğraftan ön teklif mi, yerinde son teklif mi?</td></tr><tr><td>Araç hâli</td><td>Kaza sonrası değişiklikler ve sökülmüş aksam hesaba katıldı mı?</td></tr><tr><td>Giderler</td><td>Ekspertiz, gerekli çekici ve noter masrafı kime ait?</td></tr><tr><td>Belgeler</td><td>Mevcut kayıt ve işlem uygunluğu teyit edildi mi?</td></tr><tr><td>Teslim ve ödeme</td><td>Araç nereden alınacak, bedel hangi aşamada aktarılacak?</td></tr></tbody></table></div><p>Yanıtları teklifin yanına not edin. Bir alıcı aracı başka adrese götürmenizi istiyorsa bu koşulu ayrıca kaydedin. Bizimle son bedelde anlaşırken teslim kapsamını ve masrafları da netleştirelim.</p>"
   }
  ],
  "faqs": [
   {
    "question": "Kaza anındaki fotoğraflar teklif için yeterli mi?",
    "answer": "İlk görüşmede paylaşabilirsiniz; sonradan değişen durumu da belirtin. Güncel görüntüler ve ücretsiz ekspertizle son bedeli netleştiriyoruz."
   },
   {
    "question": "Her kazalı araç pert kabul edilir mi?",
    "answer": "Hayır, kaza geçirmiş olması tek başına böyle bir tespiti göstermez. Varsa rapor ve mevcut kayıt bilgisi ayrıca değerlendirilir."
   },
   {
    "question": "Dosyadaki işlem henüz sonuçlanmadıysa başvurabilir miyim?",
    "answer": "Fotoğraflarla ön görüşme başlatabilirsiniz. Dosyanın ve mevcut kaydın satışa etkisi resmî işlem öncesinde ilgili kurum ve noterle teyit edilir."
   },
   {
    "question": "Araç serviste sökülmüş hâlde duruyorsa ne bildirmeliyim?",
    "answer": "Hangi aksamın nerede tutulduğunu ve teslimde araçla verilip verilmeyeceğini öğrenin. Son bedeli bu güncel kapsam üzerinden konuşalım."
   },
   {
    "question": "Çalışmayan aracı incelemeye getirmem gerekir mi?",
    "answer": "Ücretsiz ekspertizi aracın bulunduğu konuma göre planlayabiliriz. Alım gerçekleşirse gerekli çekici masrafını biz karşılıyoruz; yeni çalıştırma denemesi yapmanız gerekmez."
   },
   {
    "question": "Noter masrafı ve ödeme nasıl ilerler?",
    "answer": "Noterle tamamlanan satışta noter masrafı bize aittir ve aynı gün ödeme sunuyoruz. Kapsamdaki işlemde bedel devir öncesi güvenli sisteme aktarılır, noter devriyle satıcıya geçer."
   }
  ],
  "hero": {
   "BASLIK": "KAZALI ARAÇ ALIMI",
   "VURGU": "SÜRECİ BİRLİKTE PLANLAYALIM",
   "ALTBASLIK": "Kaza sonrası mevcut durumu paylaşın; ücretsiz ekspertizle son bedeli, teslim kapsamını ve noter sonrası ödemeyi netleştirelim."
  }
 },
 "pert-arac-alim": {
  "metaTitle": "Pert Araç Alan Firmalar | Kazalı Araç Alım Satım",
  "metaDescription": "Pert araç alan firmalar arasında teklifleri karşılaştırın. Ücretsiz ekspertizle mevcut durumu, belge hazırlığını, teslim ve ödeme koşullarını netleştirelim.",
  "intro": "<p>Pert araç alan firmalar ile görüşürken önce elinizdeki raporun ne söylediğini, sonra aracın bugünkü durumunu paylaşın. Günlük dilde pert denilen her araç aynı resmî kayda sahip değildir. Kazalı Araç Alım Satım olarak Türkiye genelinde fotoğrafla ön değerlendirme yapıyor, ücretsiz ekspertizde son bedeli netleştiriyoruz. Pert araç alım satım görüşmesine mevcut belge, marka-model ve açık konumla başlayabilirsiniz. WhatsApp’tan güncel görüntüleri gönderin; rapor, araç bütünlüğü ve işlem hazırlığını ayrı kontrol edelim. Böylece alıcı tekliflerini yalnız bedelle değil, uygulanacak resmî yol ve teslim koşullarıyla da karşılaştırabilirsiniz.</p>",
  "sections": [
   {
    "title": "Pert araç alan firmalar rapor ve kaydı nasıl değerlendirir?",
    "html": "<p>Pert sözcüğü günlük konuşmada ciddi hasarlı araçlar için kullanılabilir. Resmî dosyadaki tam hasar veya ağır hasar tespiti ise rapor üzerinden ayrıca öğrenilir. Bu tespitlerle mevcut tescil durumunu aynı bilgi gibi ele almamak gerekir. Biz elinizdeki raporu ve güncel görüntüleri birlikte soruyoruz; fotoğraftan resmî hasar sınıflandırması yapmıyoruz.</p><p>Raporun ön değerlendirme mi, kesinleşmiş tespit mi olduğunu biliyorsanız belirtin. Tam hasar, ağır hasar, çekme ve hurda durumlarının gerektirdiği işlemler aynı kabul edilmez. Uygun yol ilgili kayıt ve belgelerle teyit edilir. Aracın çalışması da tek başına devre uygunluğunu açıklamaz. Son teklif görüşmesinden önce hangi evrakın mevcut olduğunu, aracın nerede durduğunu ve anahtara kimin eriştiğini öğrenerek başlayabilirsiniz.</p>"
   },
   {
    "title": "Pert araç alım satım sürecinde izlenecek sıra",
    "html": "<ol><li><strong>Ön değerlendirme isteyin:</strong> Fotoğrafları, marka-model, mevcut rapor ve kayıt bilgisini paylaşın. Bu bilgilerle 30 dakikada ön teklif sunuyoruz.</li><li><strong>Ücretsiz ekspertizi düzenleyin:</strong> Yerinde erişim sağlanır; aracın mevcut bütünlüğü ve görülebilen durumu incelenir.</li><li><strong>Son bedelde anlaşın:</strong> Araçla verilecek aksamı, teslim noktasını ve masraf kapsamını birlikte netleştirelim.</li><li><strong>Belgeye uygun işlemi hazırlayın:</strong> Devre uygun araçta noter hazırlığı yapılır. Kapsamdaki satışta bedel devir öncesi Güvenli Ödeme Sistemi’ne aktarılır.</li><li><strong>Ödeme ve teslimi tamamlayın:</strong> Noter devriyle bedel satıcıya geçer; işlemi tamamlanan satışta aynı gün ödeme sunuyoruz.</li></ol><p>Alımı yapılan araçta gerekli çekici ve noter masrafı bize aittir. Tam hasar veya hurda yolunda yetkili teslim, kayıt ve ödeme şartları ayrıca teyit edilir; normal devir varsayılmaz.</p>"
   },
   {
    "title": "Son teklifi hazırlamak için kontrol listesi",
    "html": "<p>Rapor aracın geçmişteki tespitini gösterirken teslimde verilecek bütünlük sonradan değişmiş olabilir. Ön teklif istemeden önce mevcut bilgiyi bu listeyle toparlayın:</p><ul><li><strong>Rapor durumu:</strong> Belgenin tarihini ve ön veya kesin tespit bilgisini belirtin.</li><li><strong>Araç kimliği:</strong> Marka, model, yıl ve bilinen kilometreyi paylaşın.</li><li><strong>Güncel görüntüler:</strong> Aracın tamamını ve görünür hasarlı alanları gösterin.</li><li><strong>Ayrı tutulan aksam:</strong> Nerede bulunduğunu ve teslimde verilecekleri öğrenin.</li><li><strong>Mevcut kayıt:</strong> Elinizdeki tescil ve ilgili belge bilgisini aktarın.</li><li><strong>Erişim koşulları:</strong> Anahtarı, açık konumu ve yükleme alanını teyit edin.</li></ul><p>Emin olmadığınız bilgiyi tahminle tamamlamayın. Eski fotoğrafı bugünkü görüntüden ayırın. Biz son bedeli ücretsiz ekspertizde görülen durum ve üzerinde anlaşacağımız teslim kapsamıyla birlikte belirliyoruz; yeni gelişmeleri görüşmeye ekleyebilirsiniz.</p>"
   },
   {
    "title": "Belgeler, dosya durumu ve işlem uygunluğu",
    "html": "<p>Kimlik, ruhsat veya mevcut tescil belgesiyle varsa hasar raporunu hazırlayın. Çekme ya da hurda kaydına ilişkin evrak varsa türünü ayrıca belirtin. Kayıt sahibinin kim olduğu ve resmî işlemi kimin yapacağı kontrol edilir. Temsil gerekiyorsa yetki, eksik belge varsa tamamlama adımı noterle teyit edilir.</p><p>Dosyada sonuçlanmamış bir işlem olduğunu biliyorsanız bildirin; satışa etkisi ilgili kurumla netleştirilir. Tam hasar durumundaki ilgili araçlarda yetkili ÖTA teslimi ve kayıt kapatma hazırlığı ayrıca ele alınır. Satın alma değerlendirmemiz resmî teslim belgesinin yerine geçmez. Bilinen rehin, haciz veya başka kısıtı baştan söyleyin. Teklifin kabul edilmesi, dosyanın ve resmî hazırlığın tamamlandığı anlamına gelmez; kesin randevu mevcut belge durumuna göre oluşturulur.</p>"
   },
   {
    "title": "Firmaları karşılaştırırken bedelin yanında neye bakmalısınız?",
    "html": "<p>Bir firma ön raporu, diğeri kesinleşmiş dosyayı görmüş olabilir. Önce aynı güncel bilgileri paylaşın; sonra teklifin dayanağını ve uygulanacak işlem yolunu sorun. Karşılaştırma notuyla görüşmeleri izleyebilirsiniz:</p><div class=\"overflow-x-auto\"><table><thead><tr><th>Karşılaştırma konusu</th><th>Firmaya sorulacak soru</th></tr></thead><tbody><tr><td>Değerlendirme</td><td>Hangi rapor ve hangi tarihli görüntüler esas alındı?</td></tr><tr><td>Son bedel</td><td>Teklif fotoğraftan mı, yerinde inceleme sonrası mı verildi?</td></tr><tr><td>Kapsam</td><td>Ayrı tutulan aksam araçla birlikte değerlendirildi mi?</td></tr><tr><td>Resmî yol</td><td>Mevcut kayda göre hangi işlem ve teslim belgeleri gerekiyor?</td></tr><tr><td>Giderler</td><td>Ekspertiz, çekici ve noter masraflarını kim karşılıyor?</td></tr><tr><td>Ödeme</td><td>Hangi işlem aşamasında bedel hesabıma geçecek?</td></tr></tbody></table></div><p>Yanıtları teklifin yanında kaydedin. Teslim kapsamı veya belge durumu değişirse bedeli yeniden teyit edin. Bizimle anlaşırken teslimin kime ve hangi koşullarla yapılacağını da netleştirelim.</p>"
   }
  ],
  "faqs": [
   {
    "question": "Pert ile ağır hasar aynı şey midir?",
    "answer": "Günlük pert ifadesi farklı durumlar için kullanılabilir. Resmî dosyadaki tam veya ağır hasar tespiti ve mevcut kayıt ayrıca kontrol edilir."
   },
   {
    "question": "Rapor kesinleşmeden başvurabilir miyim?",
    "answer": "Elinizdeki bilgiler ve fotoğraflarla ön görüşme isteyebilirsiniz. Dosyanın ve kayıt durumunun satışa etkisi resmî hazırlıkta teyit edilir."
   },
   {
    "question": "Çalışan araç normal satışa uygun sayılır mı?",
    "answer": "Çalışması, kayıt ve işlem uygunluğunu tek başına göstermez. Uygulanacak yol mevcut belgeyle teyit edilir."
   },
   {
    "question": "Araçtan ayrılmış aksam teklifin içinde olur mu?",
    "answer": "Nerede bulunduğunu ve teslimde araçla verilip verilmeyeceğini belirtin. Son bedeli üzerinde anlaştığımız kapsam üzerinden netleştiriyoruz."
   },
   {
    "question": "Çekici ve noter masrafı kime ait?",
    "answer": "Alımını yaptığımız araçta gerekli çekici ve noter masrafı bize aittir. Farklı resmî teslim yolundaki koşullar ilgili işlem için ayrıca teyit edilir."
   },
   {
    "question": "Ödeme her kayıt türünde noter sonrası mı yapılır?",
    "answer": "Devre uygun araçta noter sonrası aynı gün ödeme sunuyoruz; kapsamdaki satışta bedel güvenli sistem üzerinden aktarılır. Tam hasar veya hurda yolunda teslim ve ödeme şartları ayrıca görüşülür."
   }
  ],
  "hero": {
   "BASLIK": "PERT ARAÇ ALIMI",
   "VURGU": "KAYDI VE TEKLİFİ NETLEŞTİRİN",
   "ALTBASLIK": "Raporu ve güncel fotoğrafları paylaşın; ücretsiz ekspertizle son bedeli, belgeye uygun işlemi ve teslim kapsamını konuşalım."
  }
 },
 "yanik-sel-hasarli-arac-alim": {
  "metaTitle": "Yanık Araç Alan Yerler | Kazalı Araç Alım Satım",
  "metaDescription": "Yanık araç alan yerler ve sel hasarlı araç satışı için yazın. Ücretsiz ekspertizle hasarı, belgeleri, teslim koşullarını ve ödeme hazırlığını netleştirelim.",
  "intro": "<p>Yanık araç alan yerler araştırırken yangının etkilediğini bildiğiniz bölümleri açıkça belirtin. Sel hasarlı araç satışı veya dolu hasarlı aracınız için de güncel görüntüler ve varsa raporla başlayabilirsiniz. Kazalı Araç Alım Satım olarak Türkiye genelinde fotoğrafla ön değerlendirme yapıyor, ücretsiz ekspertizle son bedeli konuşuyoruz. Hasarın kapsamını kesin bilmiyorsanız tahmin üretmeniz gerekmez. WhatsApp’tan marka-model, açık konum ve elinizdeki belge bilgisini gönderin; bildiğiniz durumla teyit bekleyen konuları ayıralım. Ardından teklifin dayanağını, masrafları ve teslim hazırlığını birlikte netleştirelim. Erişilemeyen alanı görüntülemek için zorlamanız gerekmez.</p>",
  "sections": [
   {
    "title": "Yanık araç alan yerler hangi hasarları değerlendirir?",
    "html": "<p>Yangından kısmen veya tamamen etkilenmiş, suya maruz kalmış ya da dolu izleri bulunan araç için değerlendirme isteyebilirsiniz. Bu hasarlar aynı şekilde ele alınmaz. Yanık araçta bilinen etkilenen alanları, sel hasarında olay bilgisini, dolu hasarında gövdenin güncel görünümünü ayrı paylaşın. Fotoğraf, görünmeyen bölümlerin durumunu veya resmî kayıt statüsünü tek başına açıklamaz.</p><p>Biz elinizdeki raporla mevcut bütünlüğü birlikte değerlendiriyoruz. Belirli bir bölüm görüntülenemiyorsa bunu not edin; hasarsız olduğunu varsaymayın. Birden fazla olay veya hasar varsa hepsini belirtin. Araç başka bir işletmeye taşındıysa güncel konumu ve fotoğraf tarihini ekleyin. Ücretsiz ekspertizde görülebilen alanları inceleyip son bedeli konuşuruz. Değerlendirmemiz, resmî hasar tespitinin veya kayıt işleminin yerine geçmez.</p>"
   },
   {
    "title": "Ön değerlendirmeden resmî işlem ve teslime satış sırası",
    "html": "<ol><li><strong>Bilgileri paylaşın:</strong> Güncel fotoğrafları, marka-model, bilinen hasarı ve mevcut belge bilgisini gönderin. Bu bilgilerle 30 dakikada ön teklif sunuyoruz.</li><li><strong>Ücretsiz ekspertizi düzenleyin:</strong> Araca erişim sağlayan kişiyle saat belirlenir; mevcut durum yerinde incelenir.</li><li><strong>Son bedeli netleştirin:</strong> Araç bütünlüğü, teslimde verilecek aksam ve masraf kapsamı üzerinde anlaşalım.</li><li><strong>Resmî yolu teyit edin:</strong> Devre uygun araçta noter hazırlığı yapılır. Kapsamdaki satışta bedel devir öncesi Güvenli Ödeme Sistemi’ne aktarılır.</li><li><strong>Ödeme ve teslimi tamamlayın:</strong> Noter devriyle bedel satıcıya geçer. Tamamlanan satışta aynı gün ödeme sunuyoruz.</li></ol><p>Alımını yaptığımız araçta gerekli çekici ve noter masrafı bize aittir. Hurda kaydı veya hurdaya ayırma yolunda ilgili teslim, belge ve ödeme şartları ayrıca teyit edilir.</p>"
   },
   {
    "title": "Yangın, su ve dolu hasarı için bilgi kontrol listesi",
    "html": "<p>İlk görüşme için elinizdeki bilgileri düzenleyin. Bütün teknik ayrıntıların kesinleşmesi gerekmez; bildiğiniz durumla belirsiz noktaları ayrı yazmanız yeterlidir. Şu kontrol listesini kullanabilirsiniz:</p><ul><li><strong>Olay bilgisi:</strong> Yangın, suya maruz kalma veya dolu olayını bildiğiniz kadarıyla anlatın.</li><li><strong>Görüntü tarihi:</strong> Eski fotoğrafla bugünkü durumu birbirinden ayırın.</li><li><strong>Etkilenen alanlar:</strong> Güvenle görüntülenebilen bölümleri genel ve yakın planla gösterin.</li><li><strong>Mevcut rapor:</strong> Varsa tespiti, tarihini ve sonradan değişen durumu paylaşın.</li><li><strong>Araç bütünlüğü:</strong> Sökülmüş aksamın teslim kapsamını öğrenin.</li><li><strong>Erişim bilgisi:</strong> Açık konumu, anahtarı ve uygun giriş saatini belirtin.</li></ul><p>Fotoğraf almak için aracı çalıştırmanız veya erişilemeyen alanı zorlamanız gerekmez. Bilmediğiniz alanı hasarsız diye tanımlamayın. Son bedeli ücretsiz ekspertizde görülen durum ve teslim kapsamıyla birlikte konuşalım.</p>"
   },
   {
    "title": "Belgeler ve kayıt durumunda neler teyit edilir?",
    "html": "<p>Kimlik, ruhsat veya mevcut tescil belgesini erişilebilir tutun. Varsa yangın, su veya dolu hasarına ilişkin raporu ve ilgili kayıt evrakını belirtin. Hasarın görünümü, normal noter devrinin yapılabileceğini tek başına göstermez. Devre uygunluk ve gerekli belgeler mevcut kayıt üzerinden teyit edilir. Temsil gerekiyorsa yetki noterle kontrol edilir.</p><p>Bilinen rehin, haciz veya başka kısıtı ilk görüşmede paylaşın. Tam hasar veya hurdaya ayırma söz konusuysa ilgili yetkili teslim ve kayıt kapatma yolu ayrıca ele alınır. Satın alma değerlendirmemiz yetkili teslim belgesinin yerine geçmez. Belgeler eksikse ilgili işlem yeriyle tamamlama adımı netleştirilir. Anlaşma sonrası teslimin kime ve hangi evrak karşılığında yapılacağı belli olmalıdır; randevuyu bu hazırlığa göre birlikte oluşturalım.</p>"
   },
   {
    "title": "Alıcıları aynı hasar bilgisi ve kapsamla karşılaştırın",
    "html": "<p>Her alıcıya aynı güncel fotoğrafları ve rapor bilgisini iletin. Yalnız dış görünümü değerlendiren ön teklifle yerinde inceleme sonrası verilen son bedeli ayrı kaydedin. Karşılaştırmada şu soruları kullanabilirsiniz:</p><div class=\"overflow-x-auto\"><table><thead><tr><th>Karşılaştırma konusu</th><th>Netleştirilecek soru</th></tr></thead><tbody><tr><td>Hasar bilgisi</td><td>Yangın, su veya dolu bilgisi teklif hazırlanırken dikkate alındı mı?</td></tr><tr><td>İnceleme aşaması</td><td>Bedel fotoğraftan mı, yerinde inceleme sonrası mı verildi?</td></tr><tr><td>Teslim kapsamı</td><td>Eksik veya ayrı tutulan aksam nasıl değerlendirildi?</td></tr><tr><td>Giderler</td><td>Ekspertiz, gerekli çekici ve noter masrafı kime ait?</td></tr><tr><td>Resmî işlem</td><td>Mevcut kayda uygun teslim ve ödeme yolu teyit edildi mi?</td></tr></tbody></table></div><p>Yanıtları söylenen bedelle birlikte not edin. Araç başka yere taşındıysa veya yeni bir rapor geldiyse bütün görüşmeleri güncelleyin. Biz son bedeli güncel durum ve açık teslim koşullarıyla netleştiriyoruz.</p>"
   }
  ],
  "faqs": [
   {
    "question": "Kısmi yanmış araç için başvuru yapabilir miyim?",
    "answer": "Etkilendiğini bildiğiniz alanları ve güncel görüntüleri paylaşabilirsiniz. Son bedeli ücretsiz ekspertizle mevcut duruma göre netleştiriyoruz."
   },
   {
    "question": "Tamamen yanmış aracın normal noter satışı yapılır mı?",
    "answer": "İşlem yolu yalnız görüntüye bakılarak belirlenmez. Mevcut tescil, dosya ve ilgili resmî şartlar teyit edilir."
   },
   {
    "question": "Sel hasarlı araç satışı için aracı çalıştırmalı mıyım?",
    "answer": "Yeni bir çalıştırma denemesi yapmanız gerekmez. Bilinen son durumu, olay bilgisini ve varsa raporu gönderin."
   },
   {
    "question": "Dolu hasarlı araç da değerlendiriliyor mu?",
    "answer": "Güncel gövde görüntüleriyle başvurabilirsiniz. Hasarın yalnız görünür yüzeylerle sınırlı olduğunu varsaymadan varsa raporu da paylaşın."
   },
   {
    "question": "Rapor yoksa teklif isteyebilir miyim?",
    "answer": "Elinizdeki fotoğraflar ve bildiğiniz olay bilgisiyle ön değerlendirme yapılabilir. Rapor bulunmadığını belirtin; görülemeyen alanları inceleme hazırlığında ayrıca ele alalım."
   },
   {
    "question": "Masraflar ve ödeme nasıl ilerler?",
    "answer": "Alımı yapılan araçta gerekli çekici ve noter masrafı bize aittir; devre uygun araçta noter sonrası aynı gün ödeme sunuyoruz. Kapsamdaki satışta bedel güvenli sistem üzerinden aktarılır, farklı kayıt yolundaki şartlar ayrıca teyit edilir."
   }
  ],
  "hero": {
   "BASLIK": "YANIK HASARLI ARAÇ ALIMI",
   "VURGU": "SEL VE DOLU DÂHİL",
   "ALTBASLIK": "Güncel fotoğrafları ve bilinen hasarı paylaşın; ücretsiz ekspertizle son bedeli, belgeye uygun işlemi ve teslim koşullarını konuşalım."
  }
 },
 "sehir-ankara": {
  "metaTitle": "Ankara Hasarlı, Kazalı Araç Alımı | Kazalı Araç Alım Satım",
  "metaDescription": "Ankara’da hasarlı, kazalı, pert, hurda ve çekme belgeli araç alımı. Ücretsiz ekspertiz, çekici ve noter sonrası aynı gün ödeme ile hazırlığı netleştirin.",
  "intro": "<p>Ankara’da aracınız OSTİM’de bir işletmede, siz başka bir ilçede olabilirsiniz. Hasarlı, kazalı, pert, hurda veya çekme belgeli araç için ilk görüşmeye başlarken üç kişiyi belirleyin: kayıt sahibi, araca erişebilen kişi ve belgeye ulaşabilen kişi. Bunların aynı kişi olması gerekmez. Biz Kazalı Araç Alım Satım olarak fotoğrafla ön değerlendirme yapıyor, ücretsiz ekspertizde son bedeli netleştiriyoruz. Güncel görüntüleri ve açık konumu WhatsApp’tan gönderin. Ankara’daki inceleme, resmî işlem ve teslim hazırlığını ayrı adımlarla düzenleyelim; hangi bilginin hazır olduğunu ve kimin hangi konuyu takip edeceğini birlikte belirleyelim.</p>",
  "sections": [
   {
    "title": "Ankara’da hasarlı ve kazalı araç için başvuru kontrol listesi",
    "html": "<p>Hasarlı veya kazalı aracın fotoğraflarını gönderirken yalnız olay anındaki görüntüleri kullanmayın. OSTİM’deki bir işletmeye taşındıysa bugünkü hâlini ve gerçek giriş konumunu da ekleyin. Ankara başvurusu için şu listeyi hazırlayın:</p><ul><li>Genel görüntülerle hasarın yakın planını birlikte gönderin.</li><li>Fotoğraf tarihini ve sonradan değişen durumu belirtin.</li><li>Marka, model ve bilinen kilometreyi paylaşın.</li><li>Anahtarı tutan kişiyi ve erişim saatini öğrenin.</li><li>Varsa raporu, yoksa bilinen hasarı aktarın.</li></ul><p>Biz ön teklifi bu bilgiyle hazırlıyor, ücretsiz ekspertizle son bedeli konuşuyoruz. İnceleme için aracı başka ilçeye götürmeniz gerekmez. Giriş kapısı farklı sokaktaysa araç başındaki kişiden konum isteyin. Yeni görüntü için erişilemeyen alanı zorlamanız veya çalıştırma denemesi yapmanız gerekmez.</p>"
   },
   {
    "title": "Ankara’da pert ve ağır hasarlı araçta dosya ve teslim kapsamı",
    "html": "<p>Yenimahalle’deki bir işletmede duran aracın raporuyla bugünkü bütünlüğü farklı olabilir. Pert olarak anılan aracın dosyadaki tam veya ağır hasar tespiti, mevcut tescil bilgisiyle ayrıca karşılaştırılır. Bizim satın alma değerlendirmemiz resmî hasar tespitinin yerine geçmez. Raporun tarihi ve kesinleşme durumu biliniyorsa paylaşın.</p><p>Aksamın bir bölümü başka yerde tutuluyorsa nerede olduğunu ve teslimde verilip verilmeyeceğini öğrenin. Son bedeli bu kapsamla belirleyelim. Çankaya’daki kayıt sahibi incelemede bulunamıyorsa araca erişen kişi gösterebilir; resmî işlem yetkisi ayrı teyit edilir. Dosyada sonuçlanmamış işlem veya bilinen kayıt kısıtı varsa baştan belirtin. Kesin noter ve teslim randevusu, uygulanacak yol ve belge hazırlığı netleşince oluşturulur.</p>"
   },
   {
    "title": "Ankara’da hurda ve çekme belgeli araç için belge kontrolü",
    "html": "<p>Polatlı’da veya Haymana’da uzun zamandır kullanılmayan aracın günlük dilde hurda diye anlatılması resmî statüsünü göstermez. Çekme belgesi de hurda belgesiyle aynı değildir. Mevcut tescil bilgisini ve elinizdeki ilgili evrakı paylaşarak başlayın. Belgeyi bulamıyorsanız kimde bulunduğunu öğrenin; tahminle kayıt türü yazmayın.</p><p>Devre uygun araç için noter hazırlığı yapılırken resmî hurdaya ayırma yolundaki yetkili teslim ve kayıt kapatma şartları ayrıca teyit edilir. Bizim teklifimiz bu resmî teslim belgesinin yerine geçmez. Aracın kime, hangi kayıtla ve hangi evrak karşılığında verileceğini netleştirin. Anahtar, kayıt sahibi ve temsil ihtiyacını aynı görüşmede konuşalım. Aracın çalışması, mevcut kaydıyla yola çıkarılabileceğini tek başına göstermez; taşımayı uygun koşullarla planlayalım.</p>"
   },
   {
    "title": "Ankara’da yanık, sel, dolu ve motor-şanzıman arızalı araç",
    "html": "<p>Yanık araçta yangının etkilediğini bildiğiniz alanları güvenle görüntüleyin; kapalı bölümleri zorlamayın. Sel hasarında suya maruz kalma bilgisini ve varsa raporu paylaşın. Dolu hasarını genel gövde görüntüsüyle yakın planları birlikte göndererek anlatabilirsiniz. İlçe veya mevsim bilgisinden aracın hasar geçmişini çıkarmıyoruz.</p><p>Motor-şanzıman arızalı araçta bilinen son çalışma ve hareket durumunu ayrı belirtin. Yeni deneme yapmanız gerekmez. Etimesgut’ta kapalı otoparktaki aracın giriş yüksekliğiyle Akyurt’taki bir işletmenin kapı bilgisi taşıma hazırlığında farklı konular olabilir. Ölçüyü bilmiyorsanız teyit gerektiğini söyleyin. Her hasarı kendi bilgisiyle ele alıp ücretsiz ekspertizin hazırlığını yapalım. Son bedeli güncel bütünlük ve teslimde verilecek kapsam üzerinden birlikte netleştirelim.</p>"
   },
   {
    "title": "Ankara’da araç ve kayıt sahibi farklı ilçelerdeyse satış planı",
    "html": "<p>Siz Çankaya’dayken araç Sincan’da bulunuyorsa incelemeyi gösterecek kişiyle belge hazırlığını yapacak kişiyi ayrı belirleyin. Ankara Çevre Yolu bağlantısını tarif etmek, işletmenin araç kapısını açıklamaz; son giriş konumunu da gönderin. Beypazarı gibi farklı ilçelerde konum ve erişim görülmeden kesin varış süresi vermiyoruz.</p><p>Fotoğrafla 30 dakikada ön teklif, ardından ücretsiz ekspertiz ve anlaşma adımlarını izliyoruz. Alımı yapılan aracın gerekli çekici ve noter masrafı bize aittir. Devre uygun satışta bedel önce güvenli sisteme aktarılır, noter devriyle satıcıya geçer; noter sonrası aynı gün ödeme sunuyoruz. Başka alıcılara “Bedel hangi incelemeye dayanıyor, taşıma ve noter kime ait?” sorularını yöneltin. Yanıtları aynı teslim kapsamıyla karşılaştırın.</p>"
   }
  ],
  "faqs": [
   {
    "question": "OSTİM’deki araç için hangi konumu göndereyim?",
    "answer": "İşletmenin araç girişini ve uygun saatini paylaşın. Anahtarın kimde bulunduğunu da belirtin."
   },
   {
    "question": "Polatlı’daki araç için Çankaya’dan görüşebilir miyim?",
    "answer": "Fotoğraflarla ön değerlendirmeyi bulunduğunuz yerden başlatabilirsiniz. İncelemeyi yerinde gösterecek kişinin uygunluğunu ayrıca öğrenelim."
   },
   {
    "question": "Çalışmayan araç için ekspertiz olur mu?",
    "answer": "Mevcut konumda ücretsiz inceleme planlayabiliriz. Çalıştırma denemesi yapmadan bildiğiniz son durumu paylaşın."
   },
   {
    "question": "Çekme belgeli veya pert araçta hangi evrak gerekir?",
    "answer": "Mevcut tescil bilgisiyle varsa ilgili kayıt evrakını ve raporu belirtin. İşlem uygunluğu, belge eksikleri ve temsil şartları noterle teyit edilir."
   }
  ],
  "districts": [
   "Çankaya",
   "Keçiören",
   "Yenimahalle",
   "Mamak",
   "Altındağ",
   "Etimesgut",
   "Sincan",
   "Gölbaşı",
   "Pursaklar",
   "Polatlı",
   "Kahramankazan",
   "Akyurt",
   "Çubuk",
   "Elmadağ",
   "Beypazarı",
   "Haymana",
   "Kızılcahamam",
   "Şereflikoçhisar",
   "Nallıhan",
   "Ayaş",
   "Bala",
   "Kalecik",
   "Güdül",
   "Çamlıdere",
   "Evren"
  ]
 },
 "sehir-antalya": {
  "metaTitle": "Antalya Hasarlı, Kazalı Araç Alımı | Kazalı Araç Alım Satım",
  "metaDescription": "Antalya’da hasarlı, kazalı, pert, hurda ve çekme belgeli araç alımı. Ücretsiz ekspertiz, çekici ve noter sonrası aynı gün ödeme için hazırlıkları planlayın.",
  "intro": "<p>Antalya’da aracın bulunduğu ilçeyi ve araca ne zaman erişilebildiğini ilk görüşmede belirtin. Alanya’daki bir işletmeyle Elmalı’daki bir avlunun hazırlığı farklı olabilir. Hasarlı, kazalı, pert, hurda veya çekme belgeli aracınızda önce mevcut durum ve belge bilgisini toplayın. Biz Kazalı Araç Alım Satım olarak fotoğrafla ön değerlendirme yapıyor, ücretsiz ekspertizle son bedeli konuşuyoruz. WhatsApp’tan güncel görüntüleri, marka-model ve açık konumu gönderin. Siz araç başında değilseniz anahtara erişebilen kişiyi belirleyelim. Antalya’daki inceleme, resmî işlem ve teslim randevusunu hazır bilgilere göre birlikte düzenleyelim; eksik konuları önceden not edelim.</p>",
  "sections": [
   {
    "title": "Antalya’da hasarlı ve kazalı araç için erişim kontrol listesi",
    "html": "<p>Hasarlı veya kazalı araç için teklif isterken konum bilgisini yalnız ilçe adıyla bırakmayın. Kepez’deki işletmenin araç girişiyle Konyaaltı’ndaki kapalı otoparkın koşulları farklı olabilir. Randevu öncesi şu listeyi hazırlayın:</p><ul><li>Güncel genel görüntülerle hasarlı alanın yakın planını gönderin.</li><li>Fotoğrafların tarihini ve varsa sonraki değişiklikleri belirtin.</li><li>Mahalleyle gerçek araç girişinin konumunu birlikte paylaşın.</li><li>Anahtara erişen kişinin uygun saatini öğrenin.</li><li>Kapalı otopark veya dar kapı gibi bilinen kısıtları yazın.</li></ul><p>Biz bu bilgilerle ön değerlendirme yapıyor, ücretsiz ekspertizde son bedeli netleştiriyoruz. Bilmediğiniz ölçüyü tahmin etmeyin. Döşemealtı’ndaki Antalya OSB içinde bekleyen araç için işletmenin kapısını ayrıca gösterin. Araçla belgenin farklı kişilerde olması hâlinde hazırlığı ayrı yürütebiliriz.</p>"
   },
   {
    "title": "Antalya’da pert ve ağır hasarlı araçta rapor ve güncel bütünlük",
    "html": "<p>Manavgat’ta bekleyen aracın dosyadaki tespitiyle bugünkü durumu farklı bilgiler sunar. Pert diye anlatılan aracın varsa tam veya ağır hasar raporunu, tarihini ve mevcut tescil bilgisini paylaşın. Bizim satın alma değerlendirmemiz resmî hasar tespitinin yerine geçmez. Raporda belirsiz bir konu varsa kesinleşmiş gibi anlatmanız gerekmez.</p><p>Araç işletmede sökülmüş durumdaysa hangi aksamın nerede tutulduğunu öğrenin. Teslimde verilecek bütünlüğü son bedelle birlikte belirleyelim. Muratpaşa’daki kayıt sahibinin ilk incelemede bulunamaması hâlinde aracı erişebilen kişi gösterebilir. Resmî işlem yetkisi ise ayrıca teyit edilir. Bilinen dosya eksikliği veya kayıt kısıtını baştan söyleyin. Uygulanacak yol netleşince noter ve teslim randevusunu hazırlığa göre birlikte düzenleyelim.</p>"
   },
   {
    "title": "Antalya’da hurda ve çekme belgeli araçta kayıt ayrımı",
    "html": "<p>Finike’de veya Kumluca’da uzun zamandır kullanılmayan araç için hurda ifadesi günlük anlatım olabilir. Resmî hurda kaydı belgeyle ayrıca öğrenilir; çekme belgesiyle aynı değildir. Mevcut tescil ve ilgili evrakın türünü başvuruda belirtin. Belgeye ulaşamıyorsanız kimde bulunduğunu öğrenerek başlayın; kayıt durumunu tahminle kesinleştirmeyin.</p><p>Devre uygun araç için noter hazırlığı yapılır. Hurdaya ayırma gerekiyorsa ilgili yetkili teslim ve kayıt kapatma şartları ayrıca teyit edilir. Satın alma teklifimiz bu resmî teslim belgesinin yerine geçmez. Aracın kime, nereden ve hangi evrak karşılığında verileceği anlaşmada açık olsun. Motorun çalışması mevcut kaydıyla yola çıkarılabileceğini göstermez. Taşıma ve resmî hazırlığı belgeye uygun biçimde birlikte planlayalım. Temsil ihtiyacını randevu öncesinde netleştirelim.</p>"
   },
   {
    "title": "Antalya’da yanık, sel, dolu ve motor-şanzıman arızalı araç",
    "html": "<p>Sel hasarında bildiğiniz suya maruz kalma bilgisini ve varsa raporu paylaşın. Aracın kıyı ilçesinde bulunması böyle bir hasarı tek başına kanıtlamaz. Yanık araçta bilinen etkilenen alanları, dolu hasarında genel gövde görüntüsüyle ayrıntıları gönderin. Erişilemeyen bölümleri görüntülemek için zorlamanız gerekmez; bilinmeyen alanı hasarsız varsaymayın.</p><p>Motor-şanzıman arızalı araçta son bilinen çalışma ve hareket bilgisini ayrı aktarın. Yeni deneme yapmanız gerekmez. Serik’teki avlunun yükleme alanı veya Kemer’deki otoparkın giriş koşulları inceleme hazırlığına eklenir. Her sorunu kendi bilgisiyle değerlendiriyoruz. Teknik tespit kesinleşmediyse belirtileri söyleyebilirsiniz. Son bedeli ücretsiz ekspertizde görülen durum ve teslimde verilecek kapsam üzerinden konuşalım. Aynı araçta birden fazla hasar varsa hepsini ayrıca belirtin.</p>"
   },
   {
    "title": "Antalya’da ilçeler arası çekici, noter ve teklif karşılaştırması",
    "html": "<p>Antalya-Alanya yolu üzerinden tarif edilen bir adrese ek olarak gerçek araç girişini paylaşın. Kaş’taki araçla Korkuteli’ndeki aracın erişim hazırlığını aynı varsaymıyoruz. Konumu görmeden kesin varış süresi vermiyoruz. Fotoğrafla 30 dakikada ön tekliften sonra ücretsiz ekspertiz ve anlaşma adımlarına geçiyoruz.</p><p>Alımı gerçekleşen aracın gerekli çekici ve noter masrafı bize aittir. Devre uygun satışta bedel devir öncesi güvenli sisteme aktarılır; noter devriyle satıcıya geçer ve aynı gün ödeme sunuyoruz. Başka alıcılara “Mevcut yerden alım dâhil mi, bedel hangi incelemeye dayanıyor, masrafları kim karşılıyor?” sorularını sorun. Yanıtları aynı teslim kapsamıyla kaydedin. Araç başındaki kişiyle kayıt sahibinin programını ayrı düzenleyip kesin randevuyu hazırlık tamamlanınca oluşturalım.</p>"
   }
  ],
  "faqs": [
   {
    "question": "Alanya’daki araç için Muratpaşa’dan görüşebilir miyim?",
    "answer": "Güncel fotoğraflarla ön değerlendirmeyi bulunduğunuz yerden başlatabilirsiniz. Aracı yerinde gösterecek kişiyi ayrıca belirleyelim."
   },
   {
    "question": "Döşemealtı’ndaki Antalya OSB içinde araç için hangi konum gerekli?",
    "answer": "İşletmenin gerçek araç girişini ve uygun saatini paylaşın. Anahtara kimin eriştiğini de belirtin."
   },
   {
    "question": "Çalışmayan araç için başka bir yere gitmem gerekir mi?",
    "answer": "Ücretsiz ekspertizi mevcut konuma göre planlayabiliriz. Alım gerçekleşirse gerekli çekici hazırlığını birlikte yaparız."
   },
   {
    "question": "Çekme belgeli veya pert araçta evrak nasıl hazırlanır?",
    "answer": "Mevcut tescil, ilgili kayıt belgesi ve varsa raporu paylaşın. Devre uygunluk, eksik evrak ve temsil şartları noterle teyit edilir."
   }
  ],
  "districts": [
   "Muratpaşa",
   "Kepez",
   "Konyaaltı",
   "Aksu",
   "Döşemealtı",
   "Serik",
   "Manavgat",
   "Alanya",
   "Gazipaşa",
   "Kemer",
   "Kumluca",
   "Finike",
   "Demre",
   "Kaş",
   "Korkuteli",
   "Elmalı",
   "Akseki",
   "Gündoğmuş",
   "İbradı"
  ]
 },
 "sehir-bursa": {
  "metaTitle": "Bursa Hasarlı, Kazalı Araç Alımı | Kazalı Araç Alım Satım",
  "metaDescription": "Bursa’da hasarlı, kazalı, pert, hurda ve çekme belgeli araç alımı. Ücretsiz ekspertizle teklifleri, çekici, noter ve aynı gün ödeme koşullarını karşılaştırın.",
  "intro": "<p>Bursa’da araç satışı için aldığınız iki teklif, farklı teslim koşullarına dayanıyor olabilir. Nilüfer’deki bir işletmeden alınacak araçla İnegöl’de sizin başka adrese götürmeniz istenen araç için aynı hazırlık yapılmaz. Hasarlı, kazalı, pert, hurda veya çekme belgeli aracınızda önce güncel bilgiyi ve teslim kapsamını belirleyin. Biz Kazalı Araç Alım Satım olarak fotoğrafla ön değerlendirme yapıyor, ücretsiz ekspertizde son bedeli konuşuyoruz. WhatsApp’tan görüntüleri gönderin; Bursa’daki teklif, belge ve masraf karşılaştırmasını birlikte düzenleyelim. Bilmediğiniz konuları kesinleştirmek yerine eksik olarak işaretleyin; her alıcıya aynı bilgiyi aktarın.</p>",
  "sections": [
   {
    "title": "Bursa’da hasarlı ve kazalı araç için karşılaştırılabilir bilgi hazırlayın",
    "html": "<p>Kazalı aracın ilk fotoğrafıyla Nilüfer’deki bir işletmede beklediği bugünkü hâl aynı olmayabilir. Hasarlı araç için teklif isterken bütün alıcılara güncel bilgi gönderin. Görüşme öncesinde şu listeyi kullanın:</p><ul><li>Aracın genel görüntülerini hasar ayrıntılarıyla tamamlayın.</li><li>Eski ve yeni fotoğrafların tarihini ayrı belirtin.</li><li>Marka-model ile bilinen kilometreyi aynı notta toplayın.</li><li>Varsa raporu ve sonraki değişiklikleri ekleyin.</li><li>Teslim adresini, anahtarı ve giriş saatini öğrenin.</li></ul><p>Biz fotoğraflarla ön değerlendirme yapıp ücretsiz ekspertizde son bedeli netleştiriyoruz. Bursa OSB içinde bulunan araçta yalnız bölge adını vermeyin; işletme kapısını işaretleyin. Aynı bilgi ve kapsamı kullanmak, bedelleri anlamlı karşılaştırmanıza yardımcı olur. Görülemeyen alanı hasarsız varsaymadan inceleme notuna ekleyebilirsiniz.</p>"
   },
   {
    "title": "Bursa’da pert ve ağır hasarlı araçta teklifin dayanağını sorun",
    "html": "<p>İnegöl’de bir işletmede bekleyen pert veya ağır hasarlı aracın bazı aksamı ayrı tutuluyor olabilir. Aracın raporundaki tespit, mevcut kayıt ve teslimde verilecek bütünlük ayrı değerlendirilir. Raporun tarihini ve sonradan değişen durumu paylaşın. Bizim ücretsiz ekspertizimiz satın alma değerlendirmesidir; resmî hasar tespitinin yerine geçmez.</p><p>Bir alıcı eski görüntüden teklif verdiyse güncel kapsamı yeniden anlatın. Ayrı tutulan aksamın nerede olduğunu ve teslimde verilip verilmeyeceğini öğrenin. Osmangazi’deki kayıt sahibiyle araç başındaki kişi farklıysa bunu da belirtin. Resmî işlemi kimin yapacağı ve yetkisi noterle teyit edilir. Belge veya dosyada eksik konu varsa önce tamamlanacak adımı belirleyelim; son bedelle birlikte noter ve teslim hazırlığını düzenleyelim.</p>"
   },
   {
    "title": "Bursa’da hurda ve çekme belgeli aracın kaydını ayırın",
    "html": "<p>Karacabey’de veya Mustafakemalpaşa’da kullanılmadan duran aracın eski görünmesi resmî hurda kaydını göstermez. Çekme belgesi de hurda belgesinin başka adı değildir. Mevcut tescil ve ilgili evrakın ne söylediğini öğrenin. Kayıt bilgisini bütün teklif görüşmelerine aynı şekilde aktarın; bilinmeyen durumu tahminle tamamlamayın.</p><p>Devre uygun araç için noter hazırlığı yapılır. Hurdaya ayırma gerekiyorsa ilgili yetkili teslim ve kayıt kapatma şartları ayrıca teyit edilir. Bir alıcının teklif vermesi yetkili teslim belgesi sağladığını göstermez. Biz fiziki değerlendirmeyle resmî yolu ayrı konuşuyoruz. Belge kaybı, temsil ihtiyacı veya bilinen kısıt varsa baştan söyleyin. Aracın kime ve hangi evrakla teslim edileceği bedel kadar açık olmalıdır. Randevuyu bu bilgiler netleşince oluşturalım.</p>"
   },
   {
    "title": "Bursa’da yanık, sel, dolu ve motor-şanzıman arızasını anlatın",
    "html": "<p>Yanık araçta etkilendiğini bildiğiniz alanları ve varsa raporu paylaşın. Sel hasarında bilinen suya maruz kalma bilgisini aktarın; Gemlik veya Mudanya’da bulunmasından hasar geçmişi çıkarmıyoruz. Dolu hasarında genel gövde görüntülerine yakın planları ekleyin. Bu hasarların görünmeyen alanları için kesin sonuç varsaymayın.</p><p>Motor-şanzıman arızalı araçta çalışma ve hareket bilgisi ayrı alınır. Yeniden deneme yapmanız gerekmez. Gürsu’daki bir işletmenin giriş saatiyle Yıldırım’daki kapalı otoparkın yüksekliği farklı erişim hazırlıkları gerektirebilir. Bilmediğiniz ayrıntıyı teyit bekleyen konu olarak yazın. Biz mevcut durumu ücretsiz ekspertizle değerlendiriyoruz. Sökülmüş aksam varsa nerede olduğunu öğrenin; son bedeli teslim edilecek bütünlük üzerinden konuşalım. Yeni bilgi geldikçe diğer teklif görüşmelerinizi de güncelleyin.</p>"
   },
   {
    "title": "Bursa’da çekici, noter ve ödeme koşullarını birlikte karşılaştırın",
    "html": "<p>Bursa OSB’nin Bursa-Mudanya ve Bursa-Balıkesir yollarından girişleri bulunur; aracınız için gerçek işletme kapısını ayrıca gösterin. İnegöl veya Orhaneli’deki araç için de açık konum ve erişim görülmeden kesin varış saati vermiyoruz. Fotoğrafla 30 dakikada ön tekliften sonra ücretsiz ekspertiz ve anlaşma adımlarına geçiyoruz.</p><p>Alımını yaptığımız aracın gerekli çekici ve noter masrafı bize aittir. Devre uygun satışta bedel devir öncesi güvenli sisteme aktarılır; noter devriyle satıcıya geçer ve aynı gün ödeme sunuyoruz. Diğer alıcılara “Aracı mevcut adresten mi alacaksınız, bedel son teklif mi, giderleri kim karşılıyor?” sorularını sorun. Yanıtları teslim kapsamıyla birlikte kaydedin. Farklı resmî kayıt yolunda şartları ayrıca teyit edelim.</p>"
   }
  ],
  "faqs": [
   {
    "question": "Nilüfer’de Bursa OSB içindeki araç için hangi adres gerekli?",
    "answer": "İşletmenin gerçek araç girişini ve uygun saatini paylaşın. Yalnız bölge adını vermek araca erişimi açıklamayabilir."
   },
   {
    "question": "Araç İnegöl’de, ben Osmangazi’deyim; başvuru yapabilir miyim?",
    "answer": "Güncel görüntülerle görüşmeyi başlatabilirsiniz. Yerinde incelemeyi kimin göstereceğini ayrıca belirleyelim."
   },
   {
    "question": "Motor arızası nedeniyle yürümeyen araca teklif alınır mı?",
    "answer": "Bilinen son durum ve fotoğraflarla ön değerlendirme isteyebilirsiniz. Yeni çalıştırma denemesi yapmanız gerekmez."
   },
   {
    "question": "Pert veya çekme belgesi noter hazırlığı için yeterli mi?",
    "answer": "Mevcut tescil, rapor ve ilgili evrak birlikte değerlendirilir. Gerekli belgeler, temsil ve işlem uygunluğu noterle teyit edilir."
   }
  ],
  "districts": [
   "Osmangazi",
   "Nilüfer",
   "Yıldırım",
   "İnegöl",
   "Gemlik",
   "Mudanya",
   "Orhangazi",
   "İznik",
   "Karacabey",
   "Mustafakemalpaşa",
   "Yenişehir",
   "Kestel",
   "Gürsu",
   "Orhaneli",
   "Keles",
   "Büyükorhan",
   "Harmancık"
  ]
 },
 "sehir-istanbul": {
  "metaTitle": "İstanbul Hasarlı, Kazalı Araç Alımı | Kazalı Araç Alım Satım",
  "metaDescription": "İstanbul’da hasarlı, kazalı, pert, hurda ve çekme belgeli araç alımı. Ücretsiz ekspertiz, çekici ve noter sonrası aynı gün ödeme için satış planını netleştirin.",
  "intro": "<p>İstanbul’da satış görüşmesinin ilk adımı, aracın hangi yakada ve hangi ilçede durduğunu belirlemektir. Siz Pendik’teyken araç Başakşehir’deki bir işletmede bekliyor olabilir. Hasarlı, kazalı, pert, hurda veya çekme belgeli araç için konumu, anahtarı ve belgeye erişimi ayrı öğrenin. Biz Kazalı Araç Alım Satım olarak fotoğrafla ön değerlendirme yapıyor, ücretsiz ekspertizde son bedeli konuşuyoruz. WhatsApp’tan güncel görüntüleri ve marka-model bilgisini gönderin. İstanbul’daki inceleme, resmî işlem ve teslim hazırlığını farklı kişilerin programına göre düzenleyelim. Her görüşmede aynı güncel bilgiyi kullanarak teklifleri teslim koşullarıyla birlikte karşılaştırabilirsiniz; eksikleri baştan belirtin.</p>",
  "sections": [
   {
    "title": "İstanbul’da hasarlı ve kazalı araç için otopark kontrol listesi",
    "html": "<p>Hasarlı veya kazalı araç kapalı otoparktaysa sokak adresinin yanında araca nasıl erişildiğini de anlatın. Kadıköy’deki bir apartmanla Başakşehir’deki işletmenin giriş koşulları farklı olabilir. Ön görüşmede şu listeyi kullanın:</p><ul><li>Genel görüntülerle hasarın yakın planlarını birlikte gönderin.</li><li>Güncel adresi, otopark katını ve araç girişini belirtin.</li><li>Giriş yüksekliği gibi bildiğiniz erişim kısıtlarını paylaşın.</li><li>Anahtarı tutan kişiyi ve uygun saati öğrenin.</li><li>Varsa raporu ve fotoğraftan sonra değişen durumu ekleyin.</li></ul><p>Biz ücretsiz ekspertizi mevcut erişim koşullarıyla planlıyoruz. Bilmediğiniz ölçüyü tahmin etmeyin. İkitelli OSB’deki araç için bölge adından ayrı olarak işletme kapısını işaretleyin. Son bedeli yerinde görülen durum ve teslim kapsamı üzerinden netleştirelim; görüntü için aracı zorlamanız gerekmez.</p>"
   },
   {
    "title": "İstanbul’da pert ve ağır hasarlı araçta bilgi ve yetki ayrımı",
    "html": "<p>Tuzla’da bir işletmede duran aracın raporu kayıt sahibinin farklı bir adresteki evrakları arasında olabilir. Pert veya ağır hasarlı araçta rapordaki tespiti, mevcut tescili ve güncel bütünlüğü ayrı öğrenin. Bizim satın alma değerlendirmemiz resmî hasar tespitinin yerine geçmez. Raporun ön veya kesin durumu biliniyorsa belirtin.</p><p>İncelemeyi aracın bulunduğu yerde erişim sağlayan kişi gösterebilir. Bu kişinin resmî satış yetkisi bulunduğu varsayılmaz; temsil gerekiyorsa noterle teyit edilir. Sökülmüş aksamın başka adreste tutulduğunu biliyorsanız teslimde verilecek kapsamı öğrenin. Son bedeli ücretsiz ekspertizden sonra bu bilgilerle konuşuyoruz. Dosyada sonuçlanmamış işlem veya bilinen kısıt varsa baştan paylaşın. Noter ve teslim programını eksik hazırlıklar tamamlanınca birlikte düzenleyelim.</p>"
   },
   {
    "title": "İstanbul’da hurda ve çekme belgeli araçta mevcut kaydı öğrenin",
    "html": "<p>Silivri’deki bir avluda uzun süredir bekleyen aracın günlük dilde hurda diye anılması resmî kaydını göstermez. Çekme belgesi de hurda belgesiyle aynı değildir. Elinizdeki tescil ve ilgili evrakın türünü öğrenip görüşmeye ekleyin. Belgeye henüz ulaşamadıysanız bu bilgiyi eksik olarak işaretleyin; tahminle kayıt türü belirlemeyin.</p><p>Devre uygun aracın noter hazırlığı yapılır. Resmî hurdaya ayırma gerekiyorsa ilgili yetkili teslim ve kayıt kapatma şartları ayrıca teyit edilir. Ön teklifimiz resmî teslim belgesinin yerine geçmez. Aracın kime ve hangi evrak karşılığında teslim edileceğini netleştirin. Anahtara erişimle resmî işlem yetkisini birbirinden ayırın. Kayıt sahibi şehir dışındaysa temsil ihtiyacını erken konuşmak randevu hazırlığını kolaylaştırır. Taşımayı mevcut kayda uygun şekilde planlayalım.</p>"
   },
   {
    "title": "İstanbul’da yanık, sel, dolu ve motor-şanzıman arızalı araç",
    "html": "<p>Sel hasarında bildiğiniz suya maruz kalma bilgisini ve varsa raporu gönderin. Yanık araçta yangının etkilediği bilinen alanları, dolu hasarında gövdenin genel görünümünü ve ayrıntılarını paylaşın. İlçenin konumundan hasar geçmişi varsaymıyoruz. Görülemeyen bölümleri hasarsız diye tanımlamadan not edin; görüntü almak için zorlamanız gerekmez.</p><p>Motor-şanzıman arızalı araçta çalışma ve hareket bilgisi ayrı değerlendirilir. Yeni deneme yapmanız gerekmez. Ümraniye’deki bir işletmede anahtarın kimde olduğunu, Beylikdüzü’ndeki otoparkta yükleme erişimini öğrenin. Kesin teşhis yoksa bildiğiniz belirtilerle başlayabilirsiniz. Biz ücretsiz ekspertizi bu hazırlığa göre planlıyoruz. Son bedeli güncel bütünlük ve teslimde verilecek aksamla birlikte netleştirelim. Araçta birden fazla sorun varsa hepsini aynı bilgi notunda ayrı ayrı belirtin.</p>"
   },
   {
    "title": "İstanbul’da iki yaka arasında inceleme, noter ve teslim düzeni",
    "html": "<p>TEM bağlantısına yakın olduğunu söylemeniz araca ulaşılacak kapıyı tek başına açıklamaz. Gerçek giriş konumunu ve erişim saatini gönderin. Pendik’teki kayıt sahibiyle Başakşehir’deki aracın programını ayrı düzenleyebiliriz; konum ve erişim görülmeden kesin varış süresi vermiyoruz. Fotoğrafla 30 dakikada ön tekliften sonra ücretsiz ekspertiz ve anlaşma adımlarına geçilir.</p><p>Alımı yapılan aracın gerekli çekici ve noter masrafı bize aittir. Devre uygun satışta bedel önce güvenli sisteme aktarılır, noter devriyle satıcıya geçer ve aynı gün ödeme sunuyoruz. Alıcılara “Araç mevcut yerinden mi alınacak, teklif hangi incelemeye dayanıyor, noter ve taşıma kime ait?” sorularını sorun. Aynı teslim kapsamını esas alarak yanıtları bedelle birlikte kaydedin.</p>"
   }
  ],
  "faqs": [
   {
    "question": "Ben Anadolu Yakası’ndayım, araç Avrupa Yakası’nda; başlayabilir miyiz?",
    "answer": "Fotoğraflarla ilk değerlendirmeyi yapabiliriz. Aracı yerinde gösterecek kişiyi ve uygun saatini ayrıca belirleyelim."
   },
   {
    "question": "İkitelli OSB’deki araç için hangi bilgiyi göndereyim?",
    "answer": "İşletme kapısının konumunu, anahtarın kimde olduğunu ve giriş saatini paylaşın. Giriş izni gerekiyorsa inceleme öncesinde düzenleyelim."
   },
   {
    "question": "Çalışmayan aracı başka yere götürmem gerekir mi?",
    "answer": "Ücretsiz ekspertizi bulunduğu konuma göre planlıyoruz. Alım gerçekleşirse gerekli çekici masrafı bize aittir; çalıştırma denemesi yapmanız gerekmez."
   },
   {
    "question": "Çekme belgeli veya pert araç için temsilci işlem yapabilir mi?",
    "answer": "Yetki ve gerekli evrak noterle önceden teyit edilir. Aracın anahtarını tutmak tek başına resmî satış yetkisi sağlamaz."
   }
  ],
  "districts": [
   "Pendik",
   "Tuzla",
   "Kartal",
   "Maltepe",
   "Kadıköy",
   "Üsküdar",
   "Ümraniye",
   "Ataşehir",
   "Sancaktepe",
   "Çekmeköy",
   "Beykoz",
   "Şile",
   "Sultanbeyli",
   "Başakşehir",
   "Bağcılar",
   "Küçükçekmece",
   "Avcılar",
   "Esenyurt",
   "Beylikdüzü",
   "Büyükçekmece",
   "Silivri",
   "Çatalca",
   "Arnavutköy",
   "Kağıthane",
   "Şişli",
   "Sarıyer",
   "Zeytinburnu",
   "Bakırköy",
   "Bahçelievler",
   "Eyüpsultan"
  ]
 },
 "sehir-izmir": {
  "metaTitle": "İzmir Hasarlı, Kazalı Araç Alımı | Kazalı Araç Alım Satım",
  "metaDescription": "İzmir’de hasarlı, kazalı, pert, hurda ve çekme belgeli araç alımı. Ücretsiz ekspertiz, çekici ve noter sonrası aynı gün ödeme için hazırlıkları planlayın.",
  "intro": "<p>İzmir’de aracınızın durduğu adresle belgelerin bulunduğu adres farklı olabilir. Karşıyaka’dan görüşmeyi yürütürken Bornova’daki işletmeden güncel fotoğrafları, kayıt sahibinden mevcut evrakı öğrenebilirsiniz. Hasarlı, kazalı, pert, hurda ve çekme belgeli araçta bu iki bilgi akışını birlikte düzenlemek yararlıdır. Biz Kazalı Araç Alım Satım olarak fotoğrafla ön değerlendirme yapıyor, ücretsiz ekspertizde son bedeli konuşuyoruz. WhatsApp’tan marka-model, güncel görüntü ve gerçek konumu gönderin. İzmir’de inceleme, belge ve teslim hazırlığını ayrı kontrol edelim; eksik konularla kesinleşmiş bilgileri ayırarak bütün alıcı görüşmelerinde aynı kapsamı kullanın. Son randevuyu hazırlık tamamlanınca belirleyelim.</p>",
  "sections": [
   {
    "title": "İzmir’de hasarlı ve kazalı araç için iki ayrı hazırlık listesi",
    "html": "<p>Kazalı veya hasarlı araç Bornova’da bir işletmedeyse görüntüleri araç başındaki kişiden isteyin. Belge başka yerdeyse tescil bilgisini kayıt sahibinden öğrenin. Ön görüşme için iki hazırlığı ayrı kontrol edin:</p><ul><li>Araç başında: Genel fotoğraflar, hasar ayrıntısı ve güncel konum.</li><li>Araç başında: Anahtarın kimde olduğu ve uygun giriş saati.</li><li>Belge tarafında: Marka-model, mevcut tescil ve varsa rapor.</li><li>Belge tarafında: Kayıt sahibi ve resmî işlemi yapacak kişi.</li></ul><p>Biz bu bilgilerle ön değerlendirme yapıyor, ücretsiz ekspertizle son bedeli netleştiriyoruz. Buca’daki bir otoparka taşınan araçta eski işletme adresini kullanmayın. Görülemeyen bölümleri ayrıca belirtin. Teknik tespit kesin değilse bildiğiniz belirtilerle başlayabilirsiniz. Böylece araç ve belgeye erişim farklı kişilerde olsa da aynı güncel bilgiyle ilerleriz.</p>"
   },
   {
    "title": "İzmir’de pert ve ağır hasarlı araçta güncel kayıt ve kapsam",
    "html": "<p>Karabağlar’daki bir işletmede bekleyen aracın raporuyla teslimdeki bütünlüğü aynı olmayabilir. Pert olarak anlatılan aracın dosyadaki tam veya ağır hasar tespitini ve mevcut tescil durumunu ayrı öğrenin. Rapor ön tespit aşamasındaysa bunu belirtin. Bizim araç satın alma değerlendirmemiz resmî hasar tespitinin yerine geçmez.</p><p>Sökülen aksam başka yerde tutuluyorsa nerede olduğunu ve araçla verilecek kapsamı öğrenin. Karşıyaka’daki kayıt sahibinin ilk incelemede bulunamaması hâlinde aracı erişebilen kişi gösterebilir; satış yetkisi ayrıca kontrol edilir. Sonuçlanmamış dosya veya bilinen kayıt kısıtı varsa ilk görüşmede söyleyin. Son bedeli ücretsiz ekspertiz ve güncel bütünlükle belirledikten sonra noter hazırlığını mevcut belgeye göre birlikte düzenleyelim. Eksik noktaları tamamlamadan kesin randevu oluşturmayalım.</p>"
   },
   {
    "title": "İzmir’de hurda ve çekme belgeli aracın resmî durumunu kontrol edin",
    "html": "<p>Menemen’de veya Torbalı’da yıllardır kullanılmayan araç için hurda ifadesi günlük anlatım olabilir. Resmî hurda kaydı ayrı kontrol edilir; çekme belgesiyle aynı değildir. Elinizde hangi evrakın bulunduğunu ve bu belgeye kimin ulaşabildiğini belirtin. Kayıt bilgisini tahmin ederek bütün görüşmelere kesin bilgi gibi aktarmayın.</p><p>Devre uygun aracın noter hazırlığıyla resmî hurdaya ayırma yolundaki teslim ve kayıt kapatma şartları ayrı ele alınır. İlgili yetkili teslim ve belge gereklilikleri teyit edilir. Bizim ön teklifimiz resmî teslim belgesi sağlamaz. Araç kime, nereden ve hangi evrak karşılığında verilecek, anlaşmada belli olsun. Kayıt sahibi başka şehirdeyse temsil ihtiyacı noterle sorulur. Belge eksikliğini son güne bırakmadan paylaşarak uygulanacak yolu birlikte netleştirelim.</p>"
   },
   {
    "title": "İzmir’de yanık, sel, dolu ve motor-şanzıman arızalı araç",
    "html": "<p>Yanık aracın bilinen etkilenen alanlarını güvenle görüntüleyin. Sel hasarında olay bilgisini ve varsa raporu paylaşın; kıyıda bulunması tek başına böyle bir geçmişi kanıtlamaz. Dolu hasarında genel gövde görüntülerini yakın planlarla tamamlayın. Görülemeyen alanlar hakkında kesin sonuç varsaymadan bilgileri ayrı aktarın.</p><p>Motor-şanzıman arızalı araçta bilinen son çalışma ve hareket durumunu belirtin. Yeni deneme yapmanız gerekmez. Çiğli’deki İzmir Atatürk OSB içinde bulunan araç için işletmenin girişini, Gaziemir’deki kapalı otopark için erişim koşullarını öğrenin. Bilinmeyen ölçü veya teknik tespiti tahmin etmeyin. Biz ücretsiz ekspertiz hazırlığını mevcut bilgilerle yapıyoruz. Son bedeli ve teslim kapsamını birlikte netleştirelim. Birden fazla hasar varsa hepsini aynı görüşmeye ekleyin.</p>"
   },
   {
    "title": "İzmir’de ilçeler arası teslim ve alıcı karşılaştırması",
    "html": "<p>İzmir Çevre Yolu bağlantısını tarif ederken gerçek araç girişini de paylaşın. Çiğli’de işletme içinde veya Ödemiş’te bir avluda bekleyen araç için aynı erişim koşulunu varsaymıyoruz. Bergama gibi farklı ilçelerden başvuruda da konum görülmeden kesin varış saati vermiyoruz. Fotoğrafla 30 dakikada ön teklif, ücretsiz ekspertiz ve anlaşma adımlarıyla ilerliyoruz.</p><p>Alımı yapılan aracın gerekli çekici ve noter masrafı bize aittir. Devre uygun satışta bedel devir öncesi güvenli sisteme aktarılır; noter devriyle satıcıya geçer ve aynı gün ödeme sunuyoruz. Alıcılara “Ön teklif mi son bedel mi, mevcut yerden alım dâhil mi, hangi aksam teslim edilecek?” sorularını sorun. Yanıtları aynı kayıt ve teslim kapsamıyla karşılaştırın.</p>"
   }
  ],
  "faqs": [
   {
    "question": "Araç Bornova’da, belgeler Karşıyaka’da; nasıl başlayayım?",
    "answer": "Güncel fotoğrafları araç başındaki kişiden, mevcut kayıt bilgisini belgeye erişen kişiden öğrenin. İlk görüşmede ikisini birlikte paylaşabilirsiniz."
   },
   {
    "question": "Çiğli’deki İzmir Atatürk OSB içinde araç nasıl gösterilir?",
    "answer": "İşletmenin araç girişini, anahtar bilgisini ve uygun saati gönderin. Giriş izni gerekiyorsa randevu öncesinde düzenleyelim."
   },
   {
    "question": "Motoru çalışmayan araç için ilk teklif alınabilir mi?",
    "answer": "Fotoğraflar ve bilinen son durumla ön değerlendirme isteyebilirsiniz. Yeni bir çalıştırma denemesi yapmanız gerekmez."
   },
   {
    "question": "Çekme belgeli veya pert araçta temsilci işlem yapabilir mi?",
    "answer": "Gerekli yetki ve evrak noterle önceden teyit edilir. Aracı incelemede göstermek, resmî satış yetkisi bulunduğunu tek başına göstermez."
   }
  ],
  "districts": [
   "Konak",
   "Karşıyaka",
   "Bornova",
   "Buca",
   "Karabağlar",
   "Bayraklı",
   "Çiğli",
   "Gaziemir",
   "Balçova",
   "Narlıdere",
   "Güzelbahçe",
   "Menemen",
   "Aliağa",
   "Torbalı",
   "Kemalpaşa",
   "Menderes",
   "Seferihisar",
   "Urla",
   "Çeşme",
   "Bergama",
   "Ödemiş",
   "Tire",
   "Selçuk",
   "Dikili",
   "Foça",
   "Bayındır",
   "Beydağ",
   "Karaburun",
   "Kınık",
   "Kiraz"
  ]
 }
};

/* =====================================================================
   DERS VERİSİ: Grafik ve Animasyon I (Canva)
   Sayfadaki her şey bu dosyadan gelir. Bir metni değiştirmek için
   ilgili satırı düzenleyip kaydetmeniz yeterli.
   - Teslim tarihi eklemek için haftaya  tarih: "2027-03-12"  yazın.
   - Vitrine çalışma eklemek için görseli bu klasördeki galeri/ içine
     koyup en alttaki galeri listesine ekleyin.
   ===================================================================== */
window.DERS = {
  kod: "BT111B3",
  ad: "001. Grafik ve Animasyon I",
  altBaslik: "Canva ile Grafik Tasarım ve Animasyon",
  emoji: "🎨",
  aciklama: "Hiç tasarım deneyimin olmasa da olur. Her hafta yeni bir ürün tasarlıyor, dönem sonunda kendi markanın logosundan tanıtım videosuna kadar eksiksiz bir portfolyon oluyor.",
  ogretmen: "Öğr. Gör. Muhammet İkbal YILDIZ",
  kurum: "Bayburt Üniversitesi TBMYO · Bilgisayar Programcılığı",
  kitap: { ad: "Canva ile Grafik Tasarım ve Animasyon", url: "https://ikbalyildiz.com/kitaplar/Canva_ile_Grafik_Tasarim_ve_Animasyon.pdf" },
  renk: { ana: "#7c3aed", ikinci: "#06b6d4", vurgu: "#f59e0b" },

  yolculuk: {
    baslik: "Kendi markanı 7 haftada kur",
    aciklama: "3. haftada bir marka uyduruyorsun (kafe, spor salonu, kitapçı, ne istersen). 9. haftaya kadar her hafta o markaya yeni bir parça ekliyorsun. Teslim ettiğin projeyi işaretle, rozetlerin renklensin."
  },

  // Proje sayfalarındaki dosya adı örneği (NN hafta numarasıyla değişir)
  dosyaAdi: "ogrenciNo_AdSoyad_haftaNN_proje",
  varsayilanTeslim: "Bir sonraki ders başlamadan",
  teslimYeri: "Dosyalarını ve Canva görüntüleme bağlantını derste belirtilen teslim alanına yükle.",

  teslim: [
    "Her projede **Canva görüntüleme bağlantısı** + istenen **indirilmiş dosyalar** teslim edilir.",
    "Dosya adı: `ogrenciNo_AdSoyad_haftaNN_proje` (ör. `2501234_AyseKaya_hafta03_logo.pdf`).",
    "Teslim süresi: bir sonraki ders başlamadan önce.",
    "Her hafta **kendi markanla** çalış. Derste yaptığımız Korkut Kahve örneği teslim edilmez."
  ],
  kurallar: [
    "Teslimden önce tasarımda **taç simgeli (Pro) öğe kalmadığını** kontrol et.",
    "Şablon kullandıysan düzen, renkler, yazı tipleri ve görseller **anlamlı ölçüde değiştirilmeli** ve şablondan yola çıktığını belirtmelisin.",
    "Başkasının çalışmasını kopyalamak projeyi geçersiz sayar.",
    "Kullandığın fotoğrafların kaynağını yaz; yalnızca Canva içi veya kullanım izni olan görselleri kullan."
  ],

  haftalar: [
    { no: 1, tur: "lab", baslik: "Dijital Görüntünün Temelleri", bolum: "Bölüm 1", ozet: "Piksel, çözünürlük, raster ve vektör, dosya formatları. Laboratuvar: Büyüt ve Karşılaştır" },
    { no: 2, tur: "lab", baslik: "Kompozisyon İlkeleri ve Canva'ya Giriş", bolum: "Bölüm 2", ozet: "Denge, hizalama, kontrast, hiyerarşi, beyaz alan. Canva hesabı ve düzenleyici. Laboratuvar: Afiş Dedektifi" },

    {
      no: 3, baslik: "Logo Tasarımı", bolum: "Bölüm 3",
      ozet: "Logo türleri, iyi logonun özellikleri, versiyonlar",
      proje: {
        ad: "Markanın Logosu", emoji: "✒️", dosyaEki: "logo",
        renk1: "#7c3aed", renk2: "#c026d3",
        kisa: "Kendi markanı oluştur ve ona ana logo, tek renk, ters renk ve ikon versiyonlarıyla bir logo ailesi tasarla.",
        amac: "Markanı tanımla ve her boyutta, her zeminde okunabilen sade bir logo ailesi tasarla.",
        olcu: "500 × 500 px", sure: "1 hafta", puan: "100", kitap: "Bölüm 3 · s.65",
        ornek: { baslik: "Korkut Kahve logosu", metin: "Bayburt'ta küçük bir kahve dükkânı için **kelime + simge** birleşik logo yapıyoruz: fincan simgesi, sıcak kahverengi tonlar ve okunaklı bir yazı tipi." },
        gorev: { baslik: "Kendi markanın logosu", metin: "Hayali bir marka uydur (ad, ne sattığı, hedef kitlesi, 3 sıfatla kişiliği). Bu marka **9. haftaya kadar** tüm projelerinde kullanılacak, o yüzden sevdiğin bir şey seç." },
        bilgi: [
          { baslik: "Logo türleri", metin: "**Yazı (wordmark)**, **harf (lettermark)**, **simge (sembol)**, **birleşik** ve **amblem**. Markanın adı uzunsa harf logosu, kısa ve akılda kalıcıysa yazı logosu iyi çalışır." },
          { baslik: "İyi logo: BASİT", metin: "Sade, akılda kalıcı, zamansız, çok yönlü (küçük boyutta ve tek renkte de çalışır) ve markaya uygun. **Favicon boyutunda (32 px) da tanınabilmeli.**" },
          { baslik: "Versiyonlar", metin: "**Ana** (renkli), **tek renk** (siyah), **ters** (koyu zeminde beyaz) ve yalnızca simgeden oluşan **ikon** versiyonu." },
          { baslik: "Vektör mü, raster mı?", metin: "Logo aslında vektör olmalıdır. Canva ücretsiz sürümde SVG ve şeffaf PNG Pro gerektirir; bu yüzden **PDF Baskı** ve **PNG** indiriyoruz." }
        ],
        adimlar: [
          { baslik: "Marka kartını yaz", detay: "Marka adı, slogan, sektör, hedef kitle ve kişiliği anlatan 3 sıfat. Bunları kâğıda veya Canva'da bir sayfaya yaz." },
          { baslik: "Kâğıtta 6 eskiz çiz", detay: "Bilgisayara geçmeden en az 6 farklı fikri hızlıca çiz. En güçlü 2 tanesini seç." },
          { baslik: "Canva'da 500 × 500 px tasarım aç", detay: "**Tasarım oluştur > Özel boyut** ile 500 × 500 px kare bir tasarım oluştur." },
          { baslik: "Simge ve yazıyı yerleştir", detay: "Öğeler'den basit şekiller veya çizgi ikonlar kullan. En fazla **2 yazı tipi** ve **2-3 renk** seç." },
          { baslik: "Versiyonları çıkar", detay: "Sayfayı 3 kez çoğalt: tek renk (siyah), ters (koyu zemin üzerine beyaz) ve yalnızca ikon." },
          { baslik: "Küçültme testi yap", detay: "Logoyu çok küçültüp ekrandan uzaklaş. Hâlâ okunuyor mu? Okunmuyorsa ince detayları sil." },
          { baslik: "Sunum sayfası hazırla", detay: "Son sayfaya marka kartını, renk kodlarını (HEX) ve yazı tiplerinin adlarını koy." },
          { baslik: "İndir", detay: "Tüm sayfaları **PDF Baskı**, ana logoyu ayrıca **PNG** olarak indir." }
        ],
        teslim: [
          { ne: "Logo ailesi + sunum sayfası (tüm sayfalar)", olcu: "500 × 500 px", format: "PDF Baskı" },
          { ne: "Ana logo", olcu: "500 × 500 px", format: "PNG" },
          { ne: "Canva görüntüleme bağlantısı", olcu: "", format: "Bağlantı" }
        ],
        kontrol: [
          "Marka adı, slogan, hedef kitle ve 3 sıfat yazıldı.",
          "4 versiyon var: ana, tek renk, ters, ikon.",
          "En fazla 2 yazı tipi ve 2-3 renk kullanıldı.",
          "Logo çok küçükken de okunuyor.",
          "Renk kodları (HEX) sunum sayfasında yazıyor.",
          "Taç simgeli (Pro) öğe yok.",
          "Dosya adı kurala uygun."
        ],
        rubrik: [
          { olcut: "Marka fikri ve logonun markaya uygunluğu", puan: 20 },
          { olcut: "Sadelik, akılda kalıcılık, küçük boyutta okunabilirlik", puan: 25 },
          { olcut: "Tipografi ve renk seçimi", puan: 20 },
          { olcut: "Versiyonların eksiksiz ve tutarlı olması", puan: 20 },
          { olcut: "Sunum sayfası, dosya formatı ve teslim kuralları", puan: 15 }
        ],
        ipuclari: [
          "Önce siyah beyaz tasarla, rengi en son ekle. Siyah beyaz güçlüyse renkli hâli de güçlü olur.",
          "Logonun içine fotoğraf koyma; fotoğraf küçükken ne olduğu anlaşılmaz.",
          "Markanın adını yüksek sesle oku. Yazı tipi bu sesi yansıtıyor mu?"
        ],
        hatalar: [
          "Çok fazla detay ve gölge: küçültünce leke gibi görünür.",
          "3'ten fazla yazı tipi kullanmak.",
          "Canva'daki hazır logo şablonunu sadece adını değiştirip teslim etmek."
        ]
      }
    },

    {
      no: 4, baslik: "Kartvizit ve Basılı Tasarım", bolum: "Bölüm 4",
      ozet: "Baskı ölçüleri, taşma payı, kesim çizgisi, güvenli alan",
      proje: {
        ad: "Markanın Kartviziti", emoji: "🪪", dosyaEki: "kartvizit",
        renk1: "#0ea5e9", renk2: "#6366f1",
        kisa: "Logonu kullanarak ön ve arka yüzlü, matbaaya gönderilmeye hazır bir kartvizit tasarla.",
        amac: "Baskı mantığını öğren: taşma payı, güvenli alan ve baskıya hazır PDF ile çift yüzlü bir kartvizit hazırla.",
        olcu: "85 × 55 mm", sure: "1 hafta", puan: "100", kitap: "Bölüm 4 · s.83",
        ornek: { baslik: "Korkut Kahve kartviziti", metin: "Ön yüzde yalnızca logo ve kahverengi zemin, arka yüzde isim, unvan, telefon, adres ve sosyal medya hesabı." },
        gorev: { baslik: "Kendi markanın kartviziti", metin: "3. haftadaki logonla, markanda çalışan hayali bir kişi için ön ve arka yüzlü kartvizit tasarla ve **baskıya hazır PDF** olarak indir." },
        bilgi: [
          { baslik: "Ölçü", metin: "Türkiye'de standart kartvizit **85 × 55 mm**. Canva'da **Özel boyut**ta birimi **mm** seç." },
          { baslik: "Taşma payı", metin: "Zemin rengi ve kenara dayanan görseller kesim çizgisini **3 mm** aşmalı. Canva'da **Dosya > Ayarlar > Taşma payını göster**." },
          { baslik: "Güvenli alan", metin: "Yazılar ve logo kenardan en az **4-5 mm** içeride kalmalı, yoksa kesimde kesilebilir." },
          { baslik: "Baskı dosyası", metin: "**PDF Baskı** seç, **Kesim çizgileri ve taşma payı** kutusunu işaretle. Ekran 72 PPI, baskı **300 PPI** ister." }
        ],
        adimlar: [
          { baslik: "85 × 55 mm tasarım aç", detay: "Özel boyut, birim mm. Ardından taşma payını görünür yap." },
          { baslik: "Bilgileri topla", detay: "Ad Soyad, unvan, telefon, e-posta, adres, web/sosyal medya. Hayali ama gerçekçi olsun." },
          { baslik: "Ön yüzü tasarla", detay: "Logo + marka rengi. Sade tut, kartvizitin vitrini burası." },
          { baslik: "Arka yüzü ekle", detay: "Yeni sayfa ekle. Bilgileri **hiyerarşiyle** yerleştir: isim en büyük, iletişim bilgileri küçük ve hizalı." },
          { baslik: "Güvenli alanı kontrol et", detay: "Kenarlardan 5 mm içeride yardımcı çizgiler (cetvel) kullan. Hiçbir yazı bu çizgiyi geçmesin." },
          { baslik: "Okunabilirlik testi", detay: "Yazılar en az 7-8 pt olmalı. %100 yakınlaştırmada rahat okunuyor mu bak." },
          { baslik: "Baskıya hazır indir", detay: "**PDF Baskı** + **Kesim çizgileri ve taşma payı** işaretli. Ayrıca önizleme için PNG indir." }
        ],
        teslim: [
          { ne: "Ön + arka yüz (2 sayfa), kesim çizgili", olcu: "85 × 55 mm + 3 mm taşma", format: "PDF Baskı" },
          { ne: "Önizleme görseli (ön ve arka)", olcu: "Canva varsayılanı", format: "PNG" },
          { ne: "Canva görüntüleme bağlantısı", olcu: "", format: "Bağlantı" }
        ],
        kontrol: [
          "Boyut 85 × 55 mm, birim mm.",
          "Zemin taşma payına kadar uzanıyor.",
          "Tüm yazılar güvenli alanın içinde.",
          "İsim en belirgin, iletişim bilgileri hizalı.",
          "En küçük yazı 7 pt'tan büyük.",
          "3. haftadaki logo ve renkler kullanıldı.",
          "PDF Baskı + kesim çizgileri işaretli indirildi.",
          "Taç simgeli (Pro) öğe yok."
        ],
        rubrik: [
          { olcut: "Doğru ölçü, taşma payı ve güvenli alan", puan: 30 },
          { olcut: "Bilgi hiyerarşisi ve hizalama", puan: 25 },
          { olcut: "Marka kimliğiyle tutarlılık (logo, renk, yazı tipi)", puan: 20 },
          { olcut: "Genel estetik ve sadelik", puan: 15 },
          { olcut: "Baskıya hazır dosya ve teslim kuralları", puan: 10 }
        ],
        ipuclari: [
          "İkonlarla (telefon, e-posta) bilgileri gruplamak okumayı kolaylaştırır.",
          "Arka yüze QR kod eklemek için Canva'da **Uygulamalar > QR Kodu** kullanabilirsin.",
          "Koyu zeminde ince yazı baskıda kaybolabilir, kalınlığı biraz artır."
        ],
        hatalar: [
          "Telefon numarasının kesim çizgisine çok yakın olması.",
          "Zeminin taşma payına uzatılmaması (kesimde beyaz kenar çıkar).",
          "PDF yerine PNG ile matbaaya gidilmesi."
        ]
      }
    },

    {
      no: 5, baslik: "Afiş Tasarımı ve Tipografi", bolum: "Bölüm 5",
      ozet: "Afiş kompozisyonu, yazı tipi eşleştirme, okunabilirlik",
      proje: {
        ad: "Markanın Afişi", emoji: "📣", dosyaEki: "afis",
        renk1: "#f97316", renk2: "#e11d48",
        kisa: "Markan için bir açılış, kampanya ya da etkinlik afişi tasarla. 3 saniyede okunmalı.",
        amac: "Tipografi ve hiyerarşiyle uzaktan bakıldığında 3 saniyede anlaşılan A3 bir afiş tasarla.",
        olcu: "A3 · 297 × 420 mm", sure: "1 hafta", puan: "100", kitap: "Bölüm 5 · s.99",
        ornek: { baslik: "Korkut Kahve açılış afişi", metin: "Büyük başlık, tek güçlü görsel, açılış tarihi ve adres. Göz önce başlığa, sonra görsele, en son ayrıntılara gider." },
        gorev: { baslik: "Kendi markanın afişi", metin: "Markan için bir **olay** seç (açılış, indirim, yeni ürün, konser, atölye) ve A3 afişini tasarla. Afişi okulun panosunda gördüğünü düşün." },
        bilgi: [
          { baslik: "3 saniye kuralı", metin: "Yoldan geçen biri afişe ortalama 3 saniye bakar. **Ne, ne zaman, nerede** sorularının cevabı bu sürede okunmalı." },
          { baslik: "Hiyerarşi", metin: "3 seviye yeter: **başlık** (çok büyük), **alt başlık/görsel**, **ayrıntılar** (tarih, adres, iletişim)." },
          { baslik: "Yazı tipi eşleştirme", metin: "En fazla **2 yazı tipi**: dikkat çeken bir başlık fontu + sade, okunaklı bir metin fontu. Aynı aileden kalın/ince de kullanabilirsin." },
          { baslik: "Okunabilirlik", metin: "Zemin ve yazı arasında yüksek kontrast. Fotoğraf üstüne yazı koyuyorsan yarı saydam bir şerit veya gölge kullan." }
        ],
        adimlar: [
          { baslik: "Mesajı tek cümleye indir", detay: "Afişin söylediği tek şey ne? Ör. \"Kitapçımız 1 Mart'ta açılıyor!\"" },
          { baslik: "A3 afiş aç", detay: "Canva'da **Afiş (A3)** veya Özel boyut 297 × 420 mm." },
          { baslik: "Izgarayı kur", detay: "Kenar boşluklarını belirle, öğeleri üçler kuralına göre yerleştir." },
          { baslik: "Başlığı yerleştir", detay: "Afişin en büyük öğesi. Ekrandan uzaklaşınca bile okunmalı." },
          { baslik: "Tek güçlü görsel seç", detay: "Birden fazla küçük görsel yerine tek, büyük ve anlamlı bir görsel." },
          { baslik: "Ayrıntıları ekle", detay: "Tarih, saat, adres, iletişim ve logo. Küçük ama düzenli ve hizalı." },
          { baslik: "Uzaktan test", detay: "Tasarımı %25'e küçült. Başlık ve tarih hâlâ okunuyor mu?" },
          { baslik: "İndir", detay: "**PDF Baskı** (kesim çizgili) ve önizleme için **PNG**." }
        ],
        teslim: [
          { ne: "Afiş", olcu: "297 × 420 mm (A3)", format: "PDF Baskı" },
          { ne: "Önizleme görseli", olcu: "Canva varsayılanı", format: "PNG" },
          { ne: "Canva görüntüleme bağlantısı", olcu: "", format: "Bağlantı" }
        ],
        kontrol: [
          "Mesaj 3 saniyede anlaşılıyor (ne, ne zaman, nerede).",
          "En fazla 2 yazı tipi var.",
          "3 seviyeli hiyerarşi açıkça görülüyor.",
          "Yazı ile zemin arasında kontrast yeterli.",
          "Logo ve marka renkleri kullanıldı.",
          "Öğeler hizalı, kenar boşlukları eşit.",
          "Görsellerin kaynağı belli, Pro öğe yok."
        ],
        rubrik: [
          { olcut: "Mesajın netliği ve 3 saniyede okunabilirlik", puan: 25 },
          { olcut: "Tipografi: font seçimi, eşleştirme, boyutlar", puan: 25 },
          { olcut: "Kompozisyon: hiyerarşi, hizalama, beyaz alan", puan: 25 },
          { olcut: "Görsel seçimi ve marka tutarlılığı", puan: 15 },
          { olcut: "Dosya formatı ve teslim kuralları", puan: 10 }
        ],
        ipuclari: [
          "Başlıkta harf aralığını biraz daraltmak daha güçlü bir görünüm verir.",
          "Beyaz alandan korkma; nefes alan afiş daha profesyonel görünür.",
          "Tarihi rakamla ve büyük yaz: \"1 MART\" gibi."
        ],
        hatalar: [
          "Her yazının ortalanması ve aynı boyutta olması (hiyerarşi yok).",
          "Süslü el yazısı fontların uzun metinde kullanılması.",
          "Kalabalık fotoğraf üstüne doğrudan beyaz ince yazı."
        ]
      }
    },

    {
      no: 6, baslik: "Renk ve Sosyal Medya Tasarımı", bolum: "Bölüm 6",
      ozet: "Renk çemberi, uyumlar, renk psikolojisi, palet kurmak",
      proje: {
        ad: "Sosyal Medya Seti", emoji: "📱", dosyaEki: "sosyalmedya",
        renk1: "#ec4899", renk2: "#8b5cf6",
        kisa: "Markan için bir renk paleti kur ve bu paletle 5 kareden oluşan bir Instagram karuseli tasarla.",
        amac: "Markan için gerekçeli bir renk paleti kur ve bu paletle birbirine bağlı, kaydırmaya teşvik eden bir karusel tasarla.",
        olcu: "1080 × 1080 px", sure: "1 hafta", puan: "100", kitap: "Bölüm 6 · s.117",
        ornek: { baslik: "Korkut Kahve karuseli", metin: "\"Kahveni nasıl içersin?\" başlıklı 5 karelik karusel. Her kare aynı paleti ve düzeni kullanıyor, son kare takip etmeye davet ediyor." },
        gorev: { baslik: "Markanın sosyal medya seti", metin: "Markan için **5 renkli bir palet** kur (gerekçesiyle) ve bir konu seçip **5 karelik karusel** tasarla. Gönderinin açıklama metnini ve 3-5 etiketini de yaz." },
        bilgi: [
          { baslik: "Rengin 3 özelliği", metin: "**Ton** (hangi renk), **doygunluk** (ne kadar canlı), **değer/parlaklık** (ne kadar açık-koyu)." },
          { baslik: "Renk uyumları", metin: "**Tamamlayıcı** (karşıt), **analog** (komşu), **üçlü** (triadik) ve **tek renkli** uyumlar. Canva'da Renk paleti oluşturucuyu deneyebilirsin." },
          { baslik: "60-30-10 kuralı", metin: "Alanın %60'ı ana renk, %30'u ikinci renk, %10'u vurgu rengi. Vurgu rengi butonlara ve önemli kelimelere." },
          { baslik: "Karusel", metin: "İlk kare **kanca** (merak uyandırır), ortadakiler **içerik**, son kare **çağrı** (takip et, kaydet, ziyaret et)." }
        ],
        adimlar: [
          { baslik: "Paleti kur", detay: "Logodaki renklerden başla. Ana, ikinci, vurgu, koyu (yazı) ve açık (zemin) olmak üzere 5 renk seç ve HEX kodlarını yaz." },
          { baslik: "Paleti gerekçelendir", detay: "Her renk için bir cümle: neden bu renk? (Renk psikolojisi.)" },
          { baslik: "Konu seç", detay: "Markana uygun bir konu: \"3 adımda...\", \"Bilmediğin 4 şey\", \"Menümüzde yeni\" gibi." },
          { baslik: "1080 × 1080 px tasarım aç", detay: "Canva'da **Instagram Gönderisi (kare)**." },
          { baslik: "Tek bir düzen kur", detay: "Başlık konumu, sayfa numarası ve logo yeri her karede aynı olsun. İlk kareyi bitirip 4 kez çoğalt." },
          { baslik: "İçeriği doldur", detay: "Kare 1 kanca, 2-4 içerik, 5 çağrı. Her karede tek fikir." },
          { baslik: "Açıklama metnini yaz", detay: "2-3 cümlelik gönderi metni + 3-5 etiket. Ayrı bir sayfaya ya da teslim notuna ekle." },
          { baslik: "İndir", detay: "Tüm sayfaları **PNG** (sosyal medya için) ve tek dosya halinde **PDF Standart**." }
        ],
        teslim: [
          { ne: "Renk paleti sayfası (HEX kodları + gerekçe)", olcu: "1080 × 1080 px", format: "PNG" },
          { ne: "5 karelik karusel", olcu: "1080 × 1080 px", format: "PNG (5 dosya) + PDF Standart" },
          { ne: "Gönderi açıklama metni ve etiketler", olcu: "", format: "Metin / PDF sayfası" },
          { ne: "Canva görüntüleme bağlantısı", olcu: "", format: "Bağlantı" }
        ],
        kontrol: [
          "Palet 5 renk ve HEX kodları yazıyor.",
          "Her rengin gerekçesi var.",
          "5 kare aynı düzeni ve paleti kullanıyor.",
          "İlk kare merak uyandırıyor, son kare bir çağrı içeriyor.",
          "Yazılar telefonda okunacak büyüklükte.",
          "60-30-10 dengesi gözetildi.",
          "Açıklama metni ve etiketler yazıldı.",
          "Pro öğe yok, dosya adları kurala uygun."
        ],
        rubrik: [
          { olcut: "Renk paleti ve gerekçesi", puan: 25 },
          { olcut: "Karuselin bütünlüğü ve akışı (kanca → içerik → çağrı)", puan: 25 },
          { olcut: "Telefonda okunabilirlik ve kompozisyon", puan: 20 },
          { olcut: "Marka tutarlılığı", puan: 15 },
          { olcut: "Açıklama metni ve teslim kuralları", puan: 15 }
        ],
        ipuclari: [
          "Kareleri yan yana dizdiğinde birbirine bağlanan bir şekil veya çizgi kullanmak kaydırmaya teşvik eder.",
          "Tasarımı telefona gönderip gerçekten telefonda bak.",
          "Vurgu rengini az kullan; her yer vurguluysa hiçbir yer vurgulu değildir."
        ],
        hatalar: [
          "Her karede farklı renk ve font (set değil, karışık gönderi olur).",
          "Bir kareye paragraf dolusu yazı sığdırmak.",
          "Açık sarı zemin üstüne beyaz yazı gibi düşük kontrast."
        ]
      }
    },

    {
      no: 7, baslik: "Fotoğrafla Çalışma ve Hikâye Tasarımı", bolum: "Bölüm 7",
      ozet: "Doğru fotoğraf, telif, düzenleme, maskeleme ve montaj",
      proje: {
        ad: "Montajlı Hikâye", emoji: "📸", dosyaEki: "hikaye",
        renk1: "#10b981", renk2: "#0ea5e9",
        kisa: "Fotoğraf düzenleme ve maskelemeyle markan için 3 karelik bir Instagram/WhatsApp hikâyesi tasarla.",
        amac: "Fotoğrafları düzenleyip maskeleyerek, güvenli bölgeye dikkat eden 3 karelik dikey bir hikâye tasarla.",
        olcu: "1080 × 1920 px", sure: "1 hafta", puan: "100", kitap: "Bölüm 7 · s.143",
        ornek: { baslik: "\"Bayburt'ta Bir Fincan\" hikâyesi", metin: "Bayburt Kalesi fotoğrafı ile fincan fotoğrafının çerçeve ve maskeyle birleştirildiği, 3 karelik bir hikâye." },
        gorev: { baslik: "Markanın montajlı hikâyesi", metin: "En az **2 fotoğrafı** maskeleme/çerçeveyle birleştirdiğin **3 karelik** bir hikâye tasarla. Mümkünse fotoğraflardan birini **kendin çek**." },
        bilgi: [
          { baslik: "Telif", metin: "İnternetten bulduğun her fotoğraf serbest değildir. **Canva içi görseller**, kendi fotoğrafların veya Unsplash/Pexels gibi açık lisanslı kaynaklar kullan ve kaynağı yaz." },
          { baslik: "Temel düzenleme", metin: "**Düzenle** panelinde parlaklık, kontrast, doygunluk ve sıcaklık. Tüm fotoğraflara benzer ayar ver ki aynı hikâyeye ait görünsünler." },
          { baslik: "Maskeleme", metin: "Canva'da **Öğeler > Çerçeveler** ile fotoğrafı bir şeklin içine yerleştirirsin. Harf ve şekil çerçeveleri ilginç montajlar sağlar." },
          { baslik: "Güvenli bölge", metin: "Hikâyede üstte profil adı, altta yanıt kutusu çıkar. Önemli yazıları **üstten ve alttan ~250 px** içeride tut." }
        ],
        adimlar: [
          { baslik: "Hikâyeyi kurgula", detay: "3 kare: giriş, gelişme, çağrı. Her karenin tek bir mesajı olsun." },
          { baslik: "Fotoğrafları topla", detay: "En az 2 fotoğraf. Kaynaklarını bir kenara not et." },
          { baslik: "1080 × 1920 px tasarım aç", detay: "Canva'da **Instagram Hikâyesi**." },
          { baslik: "Fotoğrafları düzenle", detay: "Parlaklık, kontrast ve sıcaklığı eşitle. Gerekirse kırp ve odak noktasını üçler kuralına göre yerleştir." },
          { baslik: "Maskele ve birleştir", detay: "Çerçeveler ile en az bir montaj yap (ör. şekil içinde fotoğraf, fotoğraf üstünde fotoğraf)." },
          { baslik: "Yazıları güvenli bölgeye koy", detay: "Üst ve alt 250 px'e cetvel çiz, yazıları aradaki alana yerleştir." },
          { baslik: "Kaynakça ekle", detay: "Son karenin altına küçük yazıyla veya teslim notuna fotoğraf kaynaklarını yaz." },
          { baslik: "İndir", detay: "Her kareyi **PNG** (veya fotoğraf ağırlıklıysa **JPG**) olarak indir." }
        ],
        teslim: [
          { ne: "3 karelik hikâye", olcu: "1080 × 1920 px", format: "PNG veya JPG (3 dosya)" },
          { ne: "Fotoğraf kaynakları listesi", olcu: "", format: "Metin" },
          { ne: "Canva görüntüleme bağlantısı", olcu: "", format: "Bağlantı" }
        ],
        kontrol: [
          "En az 2 fotoğraf kullanıldı ve kaynakları yazıldı.",
          "En az bir maskeleme/çerçeve montajı var.",
          "Fotoğrafların renk ve ışık ayarları birbiriyle uyumlu.",
          "Yazılar güvenli bölgede.",
          "3 kare bir hikâye anlatıyor (giriş, gelişme, çağrı).",
          "Marka renkleri ve logo kullanıldı.",
          "Pro öğe yok."
        ],
        rubrik: [
          { olcut: "Fotoğraf seçimi ve düzenleme kalitesi", puan: 25 },
          { olcut: "Maskeleme / montaj tekniği", puan: 25 },
          { olcut: "Hikâye kurgusu ve güvenli bölge", puan: 20 },
          { olcut: "Marka tutarlılığı ve tipografi", puan: 15 },
          { olcut: "Telif/kaynak gösterimi ve teslim kuralları", puan: 15 }
        ],
        ipuclari: [
          "Kendi çektiğin bir fotoğraf projeyi çok daha özgün yapar. Gün ışığında, pencere kenarında çek.",
          "Arka planı kaldırma Pro özelliğidir; bunun yerine çerçeve ve şekillerle yaratıcı ol.",
          "Tüm karelere aynı filtreyi uygulamak bütünlük sağlar."
        ],
        hatalar: [
          "Google görsellerden indirilen, filigranlı veya telifli fotoğraflar.",
          "Yazının profil adı ya da yanıt kutusunun altında kalması.",
          "Bulanık, düşük çözünürlüklü fotoğrafı büyütmek."
        ]
      }
    },

    {
      no: 8, baslik: "Broşür Tasarımı", bolum: "Bölüm 8",
      ozet: "Broşür türleri, üç kırımlı broşürün panelleri, içerik düzeni",
      proje: {
        ad: "Tanıtım Broşürü", emoji: "📰", dosyaEki: "brosur",
        renk1: "#14b8a6", renk2: "#3b82f6",
        kisa: "Markanı tanıtan, iki yüzlü, üç kırımlı (6 panelli) bir broşür tasarla.",
        amac: "Panellerin katlanma sırasını doğru kurgulayıp markanı tanıtan baskıya hazır bir üç kırımlı broşür tasarla.",
        olcu: "A4 yatay · 297 × 210 mm", sure: "1 hafta", puan: "100", kitap: "Bölüm 8 · s.161",
        ornek: { baslik: "Korkut Kahve broşürü", metin: "Kapakta logo ve slogan, içte hikâyemiz, menü ve kahve türleri, arka kapakta adres, harita ve iletişim." },
        gorev: { baslik: "Markanın tanıtım broşürü", metin: "Markanı tanıtan **iki sayfalı (dış ve iç)**, **üç kırımlı** bir broşür tasarla. Önceki haftalarda yaptığın logo, renk ve fotoğrafları kullan." },
        bilgi: [
          { baslik: "6 panel", metin: "A4 yatay sayfa 3 eşit panele (~99 mm) bölünür. **Dış yüz**: iç kapak | arka kapak | ön kapak. **İç yüz**: 3 içerik paneli." },
          { baslik: "Okuma sırası", metin: "Okur önce **ön kapağı**, sonra açınca **iç kapağı**, sonra tamamen açınca **iç yüzü** görür. Arka kapak en son okunur." },
          { baslik: "İçerik düzeni", metin: "Her panelde tek konu, kısa paragraflar, ara başlıklar ve maddeler. Yazıyı kat yerlerinden **5 mm** uzak tut." },
          { baslik: "Baskı", metin: "Kartvizitteki gibi **taşma payı** ve **PDF Baskı**. Canva'da hazır \"Broşür (üç kırımlı)\" boyutunu kullanabilirsin." }
        ],
        adimlar: [
          { baslik: "İçeriği yaz", detay: "Kapak (logo + slogan), hakkımızda, ürünler/hizmetler, neden biz, iletişim. Önce metinleri hazırla." },
          { baslik: "Kâğıt maketi yap", detay: "Bir A4'ü üçe katla, panellere ne geleceğini kurşun kalemle yaz. Kat sırasını görmenin en kolay yolu." },
          { baslik: "Tasarımı aç", detay: "A4 yatay (297 × 210 mm), 2 sayfa. Kılavuzlarla 3 panele böl." },
          { baslik: "Dış yüzü tasarla", detay: "Sağ panel ön kapak, orta panel arka kapak (iletişim), sol panel iç kapak." },
          { baslik: "İç yüzü tasarla", detay: "3 panel: ürünler, hikâye, neden biz. Ortak bir ızgara ve ara başlık stili kullan." },
          { baslik: "Görsel ve ikon ekle", detay: "7. haftadaki fotoğraflar, ikonlar ve marka renkleri." },
          { baslik: "Katlama testi", detay: "PDF'i yazdırıp katla. Yazılar kat yerinde kalıyor mu, sıra doğru mu kontrol et." },
          { baslik: "İndir", detay: "**PDF Baskı** (kesim çizgili + taşma payı)." }
        ],
        teslim: [
          { ne: "Dış ve iç yüz (2 sayfa)", olcu: "297 × 210 mm", format: "PDF Baskı" },
          { ne: "Önizleme görselleri", olcu: "Canva varsayılanı", format: "PNG" },
          { ne: "Canva görüntüleme bağlantısı", olcu: "", format: "Bağlantı" }
        ],
        kontrol: [
          "Ön kapak sağ panelde, arka kapak orta panelde.",
          "Yazılar kat yerlerinden en az 5 mm uzakta.",
          "Her panelin tek bir konusu var.",
          "Ara başlık ve madde stilleri tutarlı.",
          "Logo, palet ve fotoğraflar önceki haftalarla uyumlu.",
          "Taşma payı var, PDF Baskı ile indirildi.",
          "Yazım hatası kontrolü yapıldı.",
          "Pro öğe yok."
        ],
        rubrik: [
          { olcut: "Panel düzeni ve katlanma sırası", puan: 25 },
          { olcut: "İçerik organizasyonu ve okunabilirlik", puan: 25 },
          { olcut: "Görsel tasarım ve tutarlılık", puan: 25 },
          { olcut: "Metin kalitesi ve yazım", puan: 10 },
          { olcut: "Baskıya hazır dosya ve teslim kuralları", puan: 15 }
        ],
        ipuclari: [
          "İç yüzde bir görseli 2 panele yayarak açıldığında etkileyici bir görünüm elde edebilirsin.",
          "Metni yazarken önce broşürü kimin eline alacağını düşün.",
          "QR kodu arka kapağa koy, haritaya veya sosyal medyaya yönlendir."
        ],
        hatalar: [
          "Ön kapağı sol panele koymak (katlanınca içe gelir).",
          "Panelleri dolu dolu yazıyla doldurmak.",
          "Kat yerine yazı veya yüz gelen fotoğraf koymak."
        ]
      }
    },

    {
      no: 9, baslik: "İnfografik Tasarımı", bolum: "Bölüm 9",
      ozet: "Hangi veri, hangi grafik; iyi infografiğin ilkeleri",
      proje: {
        ad: "Gerçek Veriyle İnfografik", emoji: "📊", dosyaEki: "infografik",
        renk1: "#6366f1", renk2: "#22c55e",
        kisa: "Gerçek ve kaynaklı bir veriyi doğru grafik türleriyle anlatan dikey bir infografik tasarla.",
        amac: "Gerçek bir veri setini seçip doğru grafik türleriyle, bir bakışta anlaşılan ve kaynağı belli bir infografik tasarla.",
        olcu: "800 × 2000 px", sure: "1 hafta", puan: "100", kitap: "Bölüm 9 · s.177",
        ornek: { baslik: "\"Korkut Kahve'de Bir Kış\" infografiği", metin: "Kış aylarında satılan kahve türleri, en yoğun saatler ve sıcaklıkla satış ilişkisi; çubuk grafik, pasta grafik ve ikon dizisiyle." },
        gorev: { baslik: "Gerçek veriyle infografik", metin: "Markanla veya ilgini çeken bir konuyla ilgili **gerçek bir veri** bul (ör. TÜİK, resmi kurumlar, haber kaynakları) ve **en az 3 farklı görselleştirme** içeren bir infografik tasarla. Kaynağı mutlaka yaz." },
        bilgi: [
          { baslik: "Hangi veri, hangi grafik?", metin: "**Karşılaştırma**: çubuk. **Zaman içindeki değişim**: çizgi. **Bütünün parçaları**: pasta/halka (en fazla 5 dilim). **Tek çarpıcı sayı**: büyük rakam + ikon." },
          { baslik: "İyi infografik", metin: "Tek bir ana soru sorar, yukarıdan aşağıya bir hikâye anlatır, **kaynak** gösterir ve gereksiz süs içermez." },
          { baslik: "Canva araçları", metin: "**Öğeler > Grafikler** ile çubuk, çizgi ve pasta grafik ekleyip verileri tablo gibi girebilirsin. İkon dizileri için aynı ikonu çoğalt." },
          { baslik: "Dürüst grafik", metin: "Çubuk grafikte eksen **0'dan başlamalı**. Ölçeği bozmak veriyi olduğundan farklı gösterir." }
        ],
        adimlar: [
          { baslik: "Soruyu belirle", detay: "İnfografiğin cevapladığı tek soru: \"Türkiye'de en çok hangi içecek tüketiliyor?\" gibi." },
          { baslik: "Veriyi bul ve not al", detay: "Güvenilir bir kaynaktan en az 3 veri parçası. Kaynak adı, yıl ve bağlantıyı kaydet." },
          { baslik: "Hikâye sırası kur", detay: "Başlık → çarpıcı sayı → karşılaştırma → değişim → sonuç/çağrı." },
          { baslik: "800 × 2000 px tasarım aç", detay: "Canva'da **İnfografik** veya Özel boyut." },
          { baslik: "Grafikleri ekle", detay: "Öğeler > Grafikler. Verileri gir, renkleri paletine göre ayarla." },
          { baslik: "Bölümleri ayır", detay: "Her bölümün ara başlığı olsun, arada yeterli beyaz alan bırak." },
          { baslik: "Kaynak ve logo", detay: "En alta \"Kaynak: ...\" satırı ve marka logosu." },
          { baslik: "İndir", detay: "**PNG** (ekran için) ve **PDF Standart**." }
        ],
        teslim: [
          { ne: "İnfografik", olcu: "800 × 2000 px", format: "PNG + PDF Standart" },
          { ne: "Veri kaynakları (ad, yıl, bağlantı)", olcu: "", format: "Metin" },
          { ne: "Canva görüntüleme bağlantısı", olcu: "", format: "Bağlantı" }
        ],
        kontrol: [
          "Tek bir ana soru var ve başlıkta açıkça görülüyor.",
          "Veri gerçek ve kaynağı yazılı.",
          "En az 3 farklı görselleştirme var.",
          "Grafik türleri veriye uygun seçildi.",
          "Çubuk grafiklerde eksen 0'dan başlıyor.",
          "Yukarıdan aşağıya mantıklı bir akış var.",
          "Paletin ve logon kullanıldı.",
          "Pro öğe yok."
        ],
        rubrik: [
          { olcut: "Veri seçimi, doğruluğu ve kaynak gösterimi", puan: 25 },
          { olcut: "Doğru grafik türü seçimi", puan: 25 },
          { olcut: "Hikâye akışı ve bilgi hiyerarşisi", puan: 20 },
          { olcut: "Görsel tasarım ve okunabilirlik", puan: 20 },
          { olcut: "Teslim kuralları", puan: 10 }
        ],
        ipuclari: [
          "En çarpıcı sayıyı en üste, çok büyük yaz. İnsanlar önce onu hatırlar.",
          "Pasta grafikte 5'ten fazla dilim varsa çubuk grafiğe geç.",
          "Renkleri anlam için kullan: aynı kategori her grafikte aynı renk."
        ],
        hatalar: [
          "Uydurma veya kaynaksız sayılar.",
          "3D grafikler ve gereksiz gölgeler (veriyi bozar).",
          "Bir bölüme çok fazla grafik sıkıştırmak."
        ]
      }
    },

    { no: 10, baslik: "Animasyonun Temelleri", bolum: "Bölüm 10", ozet: "Hareket ilkeleri, GIF ve MP4, Canva'da animasyon. Uygulama: animasyonlu açılış gönderisi" },
    { no: 11, baslik: "Kısa Video Tasarımı", bolum: "Bölüm 11", ozet: "Kurgu, telefonla çekim, ses, altyazı ve güvenli bölge. Uygulama: tanıtım videosu (Reels)" },
    { no: 12, baslik: "Dönem Projesi Atölyesi", ozet: "Markanın tüm parçalarını gözden geçirme ve geliştirme" },
    { no: 13, baslik: "Dönem Projesi Atölyesi", ozet: "Marka kiti ve portfolyo hazırlığı" },
    { no: 14, tur: "sinav", baslik: "Portfolyo Sunumları", ozet: "Kendi markanın 7 haftalık yolculuğunu sun" }
  ],

  // Öğrenci vitrini: { gorsel: "galeri/dosya.png", baslik: "Ayşe K. · Kitap Kurdu logosu", hafta: 3 }
  galeri: []
};

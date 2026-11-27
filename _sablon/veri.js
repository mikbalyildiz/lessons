/* =====================================================================
   YENİ DERS ŞABLONU
   1) Bu _sablon klasörünü kopyalayın ve adını değiştirin:
      ör. 002-web-tasarim-temelleri  (Türkçe karakter ve boşluk kullanmayın)
   2) Aşağıdaki alanları doldurun.
   3) Ana klasördeki dersler.js dosyasına dersi ekleyin.
   Ayrıntılı örnek için 001-grafik-ve-animasyon-1/veri.js dosyasına bakın.
   ===================================================================== */
window.DERS = {
  kod: "DERS KODU",
  ad: "002. Dersin Tam Adı",
  altBaslik: "Dersin sayfadaki büyük başlığı",
  emoji: "📘",
  aciklama: "Dersi bir iki cümleyle anlatın.",
  ogretmen: "Öğr. Gör. Muhammet İkbal YILDIZ",
  kurum: "Bayburt Üniversitesi TBMYO",
  kitap: { ad: "Ders kitabı", url: "" },
  renk: { ana: "#2563eb", ikinci: "#10b981", vurgu: "#f59e0b" },
  yolculuk: { baslik: "Proje yolculuğun", aciklama: "Teslim ettiğin projeleri işaretle." },
  dosyaAdi: "ogrenciNo_AdSoyad_haftaNN_proje",
  varsayilanTeslim: "Bir sonraki ders başlamadan",
  teslimYeri: "Dosyalarını derste belirtilen teslim alanına yükle.",
  teslim: ["Teslim kuralı 1", "Teslim kuralı 2"],
  kurallar: ["Dikkat edilecek kural 1"],
  haftalar: [
    { no: 1, baslik: "Giriş", ozet: "Haftanın konusu" },
    {
      no: 2, baslik: "Haftanın konusu", bolum: "Bölüm 2", tarih: "",
      proje: {
        ad: "Proje adı", emoji: "🚀", dosyaEki: "proje",
        kisa: "Kartta görünecek kısa açıklama.",
        amac: "Projenin amacı.",
        olcu: "", sure: "1 hafta", puan: "100", kitap: "",
        ornek: { baslik: "Derste birlikte", metin: "Derste yapılacak örnek." },
        gorev: { baslik: "Kendin dene", metin: "Öğrencinin teslim edeceği görev." },
        bilgi: [{ baslik: "Kavram", metin: "Açıklama. **kalın** ve `kod` yazabilirsiniz." }],
        adimlar: [{ baslik: "Adım", detay: "Açıklama" }],
        teslim: [{ ne: "Dosya", olcu: "", format: "PDF" }],
        kontrol: ["Kontrol maddesi"],
        rubrik: [{ olcut: "Ölçüt", puan: 100 }],
        ipuclari: ["İpucu"],
        hatalar: ["Sık yapılan hata"]
      }
    }
  ],
  galeri: []
};

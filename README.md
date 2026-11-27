# 🎓 Dersler

**Öğr. Gör. Muhammet İkbal YILDIZ** · Bayburt Üniversitesi TBMYO

Derslerin haftalık projeleri, teslim kuralları ve tüm detayları burada.

### 👉 [Ders sitesini aç](https://mikbalyildiz.github.io/lessons/)

| No | Ders | Site | Klasör |
|---|---|---|---|
| 000 | 🐙 GitHub Kurulum | [Aç](https://mikbalyildiz.github.io/lessons/000-github-kurulum/) | [`000-github-kurulum`](000-github-kurulum) |
| 001 | 🎨 Grafik ve Animasyon I (Canva) | [Aç](https://mikbalyildiz.github.io/lessons/001-grafik-ve-animasyon-1/) | [`001-grafik-ve-animasyon-1`](001-grafik-ve-animasyon-1) |

Beğendiysen sağ üstten ⭐ **Star** vermeyi unutma!

---

## Öğretmen notları

### Klasör yapısı

```
lessons/
├── index.html              Ana sayfa (tüm dersler)
├── dersler.js              Ana sayfadaki ders listesi
├── assets/                 Ortak tasarım (ders.css) ve sayfa oluşturucu (ders.js)
├── 000-github-kurulum/     Öğrenciler için GitHub başlangıç rehberi
├── 001-grafik-ve-animasyon-1/
│   ├── veri.js             ← Dersin tüm içeriği (haftalar, projeler, puanlama)
│   ├── index.html          Ders sayfası
│   ├── proje.html          Proje detay sayfası (proje.html?hafta=3)
│   └── galeri/             Öğrenci vitrini görselleri
└── _sablon/                Yeni ders için boş şablon
```

### İçeriği değiştirmek

Sayfalardaki her şey dersin klasöründeki **`veri.js`** dosyasından gelir. GitHub'da dosyayı açıp ✏️ ile düzenleyip **Commit changes** demeniz yeterli; site 1-2 dakika içinde güncellenir.

- Teslim tarihi eklemek: ilgili haftaya `tarih: "2027-03-12"` yazın.
- Vitrine çalışma eklemek: görseli `galeri/` klasörüne yükleyip `galeri` listesine `{ gorsel: "galeri/dosya.png", baslik: "Ayşe K. · logo", hafta: 3 }` ekleyin.

### Yeni ders eklemek

1. `_sablon` klasörünü kopyalayıp adını değiştirin: `002-ders-adi` (Türkçe karakter ve boşluk kullanmayın).
2. İçindeki `veri.js` dosyasını doldurun.
3. Kök klasördeki `dersler.js` dosyasına dersi ekleyin ve bu README'deki tabloya bir satır ekleyin.

### GitHub Pages

**Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)`** ayarlıdır. Site adresi: https://mikbalyildiz.github.io/lessons/

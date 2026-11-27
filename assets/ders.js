/* Ortak sayfa oluşturucu.
   Her ders klasöründeki veri.js dosyası window.DERS nesnesini tanımlar,
   bu dosya da o nesneden sayfaları oluşturur. İçeriği değiştirmek için
   yalnızca veri.js dosyasını düzenlemeniz yeterlidir. */
(function () {
  "use strict";

  var esc = function (s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  };
  // Basit biçim: **kalın**, `kod`
  var fmt = function (s) {
    return esc(s)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/`(.+?)`/g, '<code class="kod">$1</code>');
  };
  var iki = function (n) { return n < 10 ? "0" + n : String(n); };
  var depo = {
    al: function (k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    yaz: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* yok say */ } }
  };
  var tarihYaz = function (iso) {
    if (!iso) return "";
    var d = new Date(iso + "T12:00:00");
    if (isNaN(d)) return iso;
    return d.toLocaleDateString("tr-TR", { day: "numeric", month: "long", weekday: "long" });
  };

  /* ---------- Tema ---------- */
  var temaKur = function () {
    var kayitli = depo.al("tema");
    if (kayitli) document.documentElement.setAttribute("data-theme", kayitli);
    var btn = document.querySelector(".tema-btn");
    if (!btn) return;
    var guncelle = function () {
      var t = document.documentElement.getAttribute("data-theme");
      var koyu = t ? t === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
      btn.textContent = koyu ? "☀️" : "🌙";
      btn.title = koyu ? "Açık tema" : "Koyu tema";
    };
    btn.addEventListener("click", function () {
      var t = document.documentElement.getAttribute("data-theme");
      var koyu = t ? t === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
      var yeni = koyu ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", yeni);
      depo.yaz("tema", yeni);
      guncelle();
    });
    guncelle();
  };

  var ustMenu = function (yol) {
    return '<header class="ust"><div class="kap"><div class="yol">' + yol +
      '</div><div class="bosluk"></div><button class="tema-btn" type="button" aria-label="Tema değiştir"></button></div></header>';
  };
  var altBilgi = function (D) {
    return '<footer><div class="kap"><span>' + esc(D.ogretmen || "") + (D.kurum ? " · " + esc(D.kurum) : "") +
      '</span><span>' + (D.kitap && D.kitap.url ? '<a href="' + esc(D.kitap.url) + '" target="_blank" rel="noopener">📘 ' + esc(D.kitap.ad) + "</a>" : "") +
      "</span></div></footer>";
  };
  var renkUygula = function (D) {
    if (!D.renk) return;
    var r = document.documentElement.style;
    if (D.renk.ana) r.setProperty("--ana", D.renk.ana);
    if (D.renk.ikinci) r.setProperty("--ikinci", D.renk.ikinci);
    if (D.renk.vurgu) r.setProperty("--vurgu", D.renk.vurgu);
  };
  var projeler = function (D) { return (D.haftalar || []).filter(function (h) { return h.proje; }); };
  var bittiAnahtar = function (D) { return "bitti:" + (D.kod || D.ad); };

  /* ---------- Tüm dersler (ana sayfa) ---------- */
  var anaSayfa = function () {
    var L = window.DERSLER || { dersler: [] };
    document.title = L.baslik || "Dersler";
    var kartlar = L.dersler.map(function (d) {
      return '<a class="proje-karti ders-karti" href="' + esc(d.klasor) + '/" style="--k1:' + esc(d.renk1 || "#7c3aed") + ";--k2:" + esc(d.renk2 || "#06b6d4") + '">' +
        '<div class="ust-serit"><span class="hafta-no">' + esc(d.kod || "") + '</span><span class="emoji">' + esc(d.emoji || "📚") + "</span></div>" +
        '<div class="govde"><h3>' + esc(d.ad) + "</h3><p>" + esc(d.aciklama || "") + '</p><div class="etiketler">' +
        (d.etiketler || []).map(function (e) { return '<span class="etiket">' + esc(e) + "</span>"; }).join("") +
        "</div></div></a>";
    }).join("");
    document.body.innerHTML = ustMenu('<a href="./">🎓 ' + esc(L.baslik || "Dersler") + "</a>") +
      '<section class="kahraman"><div class="kap"><span class="rozet">🎓 ' + esc(L.ogretmen || "") + "</span><h1>" + esc(L.baslik || "Dersler") +
      "</h1><p>" + esc(L.aciklama || "") + "</p></div></section>" +
      '<main class="kap"><section class="bolum yukari"><div class="proje-izgara">' +
      (kartlar || '<div class="bos">Henüz ders eklenmedi.</div>') + "</div></section></main>" +
      altBilgi({ ogretmen: L.ogretmen, kurum: L.kurum });
    temaKur();
  };

  /* ---------- Ders sayfası ---------- */
  var dersSayfasi = function () {
    var D = window.DERS;
    renkUygula(D);
    document.title = D.ad + " · " + (D.altBaslik || "");
    var bitti = depo.al(bittiAnahtar(D)) || {};
    var P = projeler(D);
    var bitenSayi = P.filter(function (h) { return bitti[h.no]; }).length;
    var yuzde = P.length ? Math.round(bitenSayi / P.length * 100) : 0;

    var kartlar = P.map(function (h) {
      var p = h.proje;
      return '<a class="proje-karti' + (bitti[h.no] ? " bitti" : "") + '" href="proje.html?hafta=' + h.no + '" style="--k1:' + esc(p.renk1 || "var(--ana)") + ";--k2:" + esc(p.renk2 || "var(--ikinci)") + '">' +
        '<span class="durum">✓ Teslim edildi</span>' +
        '<div class="ust-serit"><span class="hafta-no">' + h.no + '. Hafta</span><span class="emoji">' + esc(p.emoji || "🎨") + "</span></div>" +
        '<div class="govde"><h3>' + esc(p.ad) + "</h3><p>" + esc(p.kisa || "") + '</p><div class="etiketler">' +
        (p.olcu ? '<span class="etiket">📐 ' + esc(p.olcu) + "</span>" : "") +
        (p.puan ? '<span class="etiket">⭐ ' + esc(p.puan) + " puan</span>" : "") +
        (h.tarih ? '<span class="etiket">📅 ' + esc(tarihYaz(h.tarih)) + "</span>" : "") +
        "</div></div></a>";
    }).join("");

    var akis = (D.haftalar || []).map(function (h) {
      var sinif = h.proje ? "proje" : (h.tur || "");
      return '<li class="' + esc(sinif) + '"><div class="nokta">' + h.no + '</div><div class="icerik"><strong>' + esc(h.baslik) + "</strong><span>" +
        esc(h.ozet || "") + (h.bolum ? " · " + esc(h.bolum) : "") + "</span>" +
        (h.proje ? '<div><a href="proje.html?hafta=' + h.no + '">Proje: ' + esc(h.proje.ad) + " →</a></div>" : "") +
        "</div></li>";
    }).join("");

    var serit = P.map(function (h) {
      return '<i class="' + (bitti[h.no] ? "tamam" : "") + '" title="' + esc(h.proje.ad) + '">' + esc(h.proje.emoji || "🎨") + "</i>";
    }).join("");

    var galeri = (D.galeri || []).length ? '<div class="galeri">' + D.galeri.map(function (g) {
      return "<figure>" + '<img src="' + esc(g.gorsel) + '" alt="' + esc(g.baslik || "") + '" loading="lazy"><figcaption>' + esc(g.baslik || "") + (g.hafta ? " · " + g.hafta + ". hafta" : "") + "</figcaption></figure>";
    }).join("") + "</div>" : '<div class="bos">✨ Dönem boyunca en beğenilen çalışmalar burada sergilenecek. Sizinki de olabilir!</div>';

    document.body.innerHTML = ustMenu('<a href="../">🎓 Dersler</a><span>›</span><span>' + esc(D.ad) + "</span>") +
      '<section class="kahraman"><div class="kap"><span class="rozet">' + esc(D.emoji || "🎨") + " " + esc(D.kod || "") + "</span>" +
      "<h1>" + esc(D.altBaslik || D.ad) + "</h1><p>" + esc(D.aciklama || "") + "</p>" +
      '<div class="meta"><span>👩‍🏫 ' + esc(D.ogretmen || "") + "</span>" + (D.kurum ? "<span>🏫 " + esc(D.kurum) + "</span>" : "") + "</div>" +
      '<div class="dugmeler"><a class="dugme" href="#projeler">🚀 Haftalık projeler</a>' +
      (D.kitap && D.kitap.url ? '<a class="dugme seffaf" href="' + esc(D.kitap.url) + '" target="_blank" rel="noopener">📘 Ders kitabı (PDF)</a>' : "") +
      '<a class="dugme seffaf" href="#kurallar">📌 Teslim kuralları</a></div></div></section>' +
      '<main class="kap">' +
      '<section class="bolum yukari"><div class="kart ilerleme"><div class="halka" style="--y:' + yuzde + '"><span>' + bitenSayi + "/" + P.length + "</span></div>" +
      "<div><h3>" + esc(D.yolculuk && D.yolculuk.baslik || "Proje yolculuğun") + "</h3><p>" + esc(D.yolculuk && D.yolculuk.aciklama || "") +
      '</p><div class="marka-seridi">' + serit + "</div></div></div></section>" +
      '<section class="bolum" id="projeler"><h2>🚀 Haftalık projeler</h2><p class="alt">Her karta tıklayınca projenin tüm detayları açılır: senaryo, adımlar, ölçüler, kontrol listesi ve puanlama.</p>' +
      '<div class="proje-izgara">' + kartlar + "</div></section>" +
      '<section class="bolum" id="kurallar"><h2>📌 Teslim kuralları</h2><p class="alt">Tüm projeler için geçerlidir.</p><div class="ikili">' +
      '<div class="kart"><h3>📤 Nasıl teslim edilir?</h3><ul class="liste">' + (D.teslim || []).map(function (k) { return "<li>" + fmt(k) + "</li>"; }).join("") + "</ul></div>" +
      '<div class="kart uyari kirmizi"><h3>⚠️ Dikkat</h3><ul class="liste">' + (D.kurallar || []).map(function (k) { return "<li>" + fmt(k) + "</li>"; }).join("") + "</ul></div>" +
      "</div></section>" +
      '<section class="bolum" id="akis"><h2>🗓️ Dönem akışı</h2><p class="alt">Mor kutular proje haftalarıdır.</p><ol class="akis">' + akis + "</ol></section>" +
      '<section class="bolum" id="vitrin"><h2>🏆 Öğrenci vitrini</h2><p class="alt">Öne çıkan çalışmalar.</p>' + galeri + "</section>" +
      "</main>" + altBilgi(D);
    temaKur();
  };

  /* ---------- Proje sayfası ---------- */
  var projeSayfasi = function () {
    var D = window.DERS;
    renkUygula(D);
    var no = parseInt(new URLSearchParams(location.search).get("hafta"), 10);
    var P = projeler(D);
    var i = P.findIndex(function (h) { return h.no === no; });
    if (i < 0) { location.replace("./#projeler"); return; }
    var h = P[i], p = h.proje;
    document.title = h.no + ". Hafta · " + p.ad;
    var kAnahtar = "kontrol:" + (D.kod || D.ad) + ":" + h.no;
    var isaretli = depo.al(kAnahtar) || {};
    var bitti = depo.al(bittiAnahtar(D)) || {};
    if (p.renk1) document.documentElement.style.setProperty("--ana", p.renk1);
    if (p.renk2) document.documentElement.style.setProperty("--ikinci", p.renk2);

    var dosyaAdi = (D.dosyaAdi || "ogrenciNo_adSoyad_haftaNN_proje").replace("NN", iki(h.no)).replace("proje", p.dosyaEki || "proje");
    var toplam = (p.rubrik || []).reduce(function (t, r) { return t + r.puan; }, 0) || 1;

    var ozet = [
      ["Hafta", h.no + ". hafta"],
      ["Ölçü", p.olcu],
      ["Süre", p.sure],
      ["Puan", p.puan],
      ["Kitap", p.kitap],
      ["Teslim", h.tarih ? tarihYaz(h.tarih) : (D.varsayilanTeslim || "")]
    ].filter(function (x) { return x[1]; }).map(function (x) {
      return '<div class="ozet-kutu"><small>' + x[0] + "</small><div>" + esc(x[1]) + "</div></div>";
    }).join("");

    var once = P[i - 1], sonra = P[i + 1];

    document.body.innerHTML = ustMenu('<a href="../">🎓 Dersler</a><span>›</span><a href="./">' + esc(D.ad) + "</a><span>›</span><span>" + h.no + ". Hafta</span>") +
      '<section class="kahraman"><div class="kap"><span class="rozet">' + h.no + ". Hafta · " + esc(h.bolum || "") + "</span>" +
      "<h1>" + esc(p.emoji || "") + " " + esc(p.ad) + "</h1><p>" + esc(p.amac || p.kisa || "") + "</p>" +
      '<div class="dugmeler"><a class="dugme" href="#gorev">🎯 Görev</a><a class="dugme seffaf" href="#adimlar">🧭 Adımlar</a><a class="dugme seffaf" href="#teslim">📦 Teslim</a><a class="dugme seffaf" href="#puan">⭐ Puanlama</a></div>' +
      "</div></section>" +
      '<main class="kap">' +
      '<section class="bolum yukari"><div class="ozet-izgara">' + ozet + "</div></section>" +

      '<section class="bolum" id="gorev"><h2>🎯 Görev</h2><p class="alt">Önce derste birlikte örneği yapıyoruz, sonra aynı işi kendi markan için sen yapıyorsun.</p><div class="senaryo">' +
      '<div class="kart"><small>Derste birlikte</small><h3>☕ ' + esc(p.ornek && p.ornek.baslik || "") + "</h3><p>" + fmt(p.ornek && p.ornek.metin || "") + "</p></div>" +
      '<div class="kart sen"><small>Kendin dene (teslim edilecek)</small><h3>🚀 ' + esc(p.gorev && p.gorev.baslik || "") + "</h3><p>" + fmt(p.gorev && p.gorev.metin || "") + "</p></div>" +
      "</div></section>" +

      (p.bilgi && p.bilgi.length ? '<section class="bolum"><h2>💡 Bilmen gerekenler</h2><p class="alt">Projeye başlamadan önce bu kavramları hatırla.</p><div class="ikili">' +
        p.bilgi.map(function (b) { return '<div class="kart"><h3>' + esc(b.baslik) + "</h3><p>" + fmt(b.metin) + "</p></div>"; }).join("") + "</div></section>" : "") +

      '<section class="bolum" id="adimlar"><h2>🧭 Adım adım</h2><p class="alt">Canva\'da bu sırayı takip et.</p><ol class="adimlar">' +
      (p.adimlar || []).map(function (a) { return "<li><div><strong>" + esc(a.baslik) + "</strong><span>" + fmt(a.detay) + "</span></div></li>"; }).join("") + "</ol></section>" +

      '<section class="bolum" id="teslim"><h2>📦 Teslim edilecekler</h2><p class="alt">Dosya adı örneği: <code class="kod">' + esc(dosyaAdi) + '.pdf</code></p><div class="tablo-kap"><table><thead><tr><th>Ne?</th><th>Ölçü</th><th>Format</th></tr></thead><tbody>' +
      (p.teslim || []).map(function (t) { return "<tr><td>" + fmt(t.ne) + "</td><td>" + esc(t.olcu || "") + "</td><td>" + esc(t.format || "") + "</td></tr>"; }).join("") +
      "</tbody></table></div></section>" +

      '<section class="bolum"><div class="ikili">' +
      '<div class="kart" id="kontrol"><h3>✅ Teslim etmeden önce kontrol et</h3><p class="alt" style="color:var(--soluk);margin-top:0">İşaretlerin bu tarayıcıda saklanır.</p><div class="kontrol">' +
      (p.kontrol || []).map(function (k, j) {
        return '<label><input type="checkbox" data-j="' + j + '"' + (isaretli[j] ? " checked" : "") + "><span>" + fmt(k) + "</span></label>";
      }).join("") + "</div></div>" +
      '<div class="kart" id="puan"><h3>⭐ Puanlama (' + toplam + " puan)</h3>" +
      (p.rubrik || []).map(function (r) {
        return '<div class="rubrik-satir"><span>' + fmt(r.olcut) + "</span><b>" + r.puan + '</b><div class="cubuk"><i style="width:' + Math.round(r.puan / toplam * 100) + '%"></i></div></div>';
      }).join("") + "</div></div></section>" +

      '<section class="bolum"><div class="ikili">' +
      (p.ipuclari && p.ipuclari.length ? '<div class="kart uyari yesil"><h3>✨ İpuçları</h3><ul class="liste">' + p.ipuclari.map(function (x) { return "<li>" + fmt(x) + "</li>"; }).join("") + "</ul></div>" : "") +
      (p.hatalar && p.hatalar.length ? '<div class="kart uyari kirmizi"><h3>🚫 Sık yapılan hatalar</h3><ul class="liste">' + p.hatalar.map(function (x) { return "<li>" + fmt(x) + "</li>"; }).join("") + "</ul></div>" : "") +
      "</div></section>" +

      '<section class="bolum"><div class="teslim-kutu"><div><h3>Projeni teslim ettin mi?</h3><p>' + esc(D.teslimYeri || "") + '</p></div><button class="dugme" type="button" id="bittiBtn"></button></div></section>' +

      '<nav class="sayfa-gecis">' +
      (once ? '<a href="proje.html?hafta=' + once.no + '"><small>← ' + once.no + ". Hafta</small>" + esc(once.proje.ad) + "</a>" : '<a href="./"><small>←</small>Tüm projeler</a>') +
      (sonra ? '<a href="proje.html?hafta=' + sonra.no + '"><small>' + sonra.no + ". Hafta →</small>" + esc(sonra.proje.ad) + "</a>" : '<a href="./"><small>→</small>Tüm projeler</a>') +
      "</nav></main>" + altBilgi(D);

    document.querySelectorAll(".kontrol input").forEach(function (el) {
      el.addEventListener("change", function () {
        isaretli[el.getAttribute("data-j")] = el.checked;
        depo.yaz(kAnahtar, isaretli);
      });
    });
    var btn = document.getElementById("bittiBtn");
    var btnYaz = function () { btn.textContent = bitti[h.no] ? "✓ Teslim ettim (geri al)" : "🎉 Teslim ettim olarak işaretle"; };
    btn.addEventListener("click", function () {
      bitti[h.no] = !bitti[h.no];
      depo.yaz(bittiAnahtar(D), bitti);
      btnYaz();
    });
    btnYaz();
    temaKur();
  };

  var sayfa = document.body.getAttribute("data-sayfa");
  if (sayfa === "ana") anaSayfa();
  else if (sayfa === "ders") dersSayfasi();
  else if (sayfa === "proje") projeSayfasi();
  else temaKur();
})();

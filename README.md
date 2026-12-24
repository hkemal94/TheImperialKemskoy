# The Imperial Kemskoy

Birinci şahıs bir otel resepsiyonu oyunu. **Oyun baştan ele alınıyor**
(Kemal, 16 Kasım 2026); kararlar `docs/tasarim-belgesi.md`'de (0. bölüm),
sıra `docs/yol-haritasi.md`'de. Kısaca: sakin masa başı resepsiyon, belge
karşılaştırma, otel işletme ve misafirlerden sezilen hikâyenin harmanı.

- **Mekân:** 1954 yapımı, 20 odalı, eski ve lüks bir Ege oteli.
- **Dönem:** Ekim 2008 (hikâye modunda takvim ilerler, sandbox modunda hep Ekim 2008).
- **Görsel stil:** mekân kalem-suluboya, karakterler Canva'da kâğıt kukla (Kemal, 25 Kasım 2026; tasarım belgesi 0.3).
- **Kontrol:** yatay ekran; dokunma ve fare. Önce web.

> **Şu anki durum:** oyun kodu 8 Aralık 2026'da sıfırlandı (Kemal). Depoda oynanan
> bir şey yok; yalnız "Yapım aşamasında" yazan tek sayfa var. Eski oyun (üç bölgeli
> ekran, masa araçları, örnek içerik dosyaları) ve 3B iç mekân maketinin kodu silindi,
> git geçmişinde durur. Yeni kod, Kemal'in onayladığı çizimlerle yazılacak.

## Klasörler ne işe yarıyor?

```
.
├── index.html              Tarayıcının açtığı tek sayfa ("Yapım aşamasında")
├── package.json            Projenin kullandığı paketlerin listesi ve komutlar
├── vite.config.ts          Vite (geliştirme/derleme aracı) ayarları
├── tsconfig*.json          TypeScript (kod dili) ayarları
├── .github/workflows/
│   └── yayinla.yml         Sayfayı derleyip GitHub Pages'te yayınlar
├── araclar/
│   ├── yer-tutucu-denetimi.mjs  Derlemeden önce ekrandaki yazılarda yer tutucu arar
│   └── surec-denetimi.mjs  Derlemeden önce süreç dosyasının bozuk olmadığına bakar
├── public/                 Uygulama ikonu ve "Ana ekrana ekle" bilgisi
├── src/
│   ├── main.ts             Sayfanın yazılarını yerleştirir
│   ├── stil.css            Sayfanın görünümü
│   └── i18n/               Yazılar: tr.json (Türkçe), en.json (İngilizce)
└── docs/
    ├── tasarim-belgesi.md  Oyunun tek kaynağı: kararlar ve açık sorular
    ├── yol-haritasi.md     Neredeyiz, sıra, bitenler
    ├── maket-sorulari.md   İç mekân için dört soru ve Kemal'in cevapları (karar kaydı)
    ├── surec.json          Oyunun fikirden yayına fazları (KKM okur)
    ├── cikis-hazirlik.json Çıkışa hazırlık listesi (KKM okur)
    ├── lisanslar.md        Dışarıdan gelen parçalar ve lisansları
    ├── gorseller/          Mekân çizimi taslakları ve silinen maketten kalan kareler
    ├── ekran/              Bugünkü sayfanın görüntüleri
    └── ekran-goruntuleri/  Silinen eski oyunun görüntüleri (KKM'nin kapağı buradan)
```

### Yazılar (`src/i18n`)

Ekranda görünen her yazı `tr.json` dosyasından gelir. Dosyada her satır
`"anahtar": "yazı"` biçimindedir; yalnızca sağdaki yazıyı değiştirin, soldaki
anahtara dokunmayın. İngilizcesi aynı anahtarlarla `en.json`'da; anahtarlar
tutmazsa derleme hata verir. Görsellerin içine yazı gömülmez.

## Çalıştırmak için

Bilgisayarda [Node.js](https://nodejs.org) kurulu olmalı. Sonra proje
klasöründe terminalden:

```
npm install      # ilk seferde bir kez: gerekli paketleri indirir
npm run dev      # sayfayı tarayıcıda açılacak şekilde başlatır
npm run build    # hatasız derlendiğini kontrol eder, dist/ klasörüne paketler
```

Bu komutlar şimdilik yalnız "Yapım aşamasında" sayfasını açar.

## Yayın

Sayfa GitHub Pages'te yayında:
<https://hkemal94.github.io/TheImperialKemskoy/>

Ana dala her birleştirmede kendiliğinden derlenip yeniden yayınlanır
(`.github/workflows/yayinla.yml`). Önceden Vercel'deydi; artık değil.

## Eski tasarım dosyası (Figma)

[Kemsköy Tasarım](https://www.figma.com/design/A8sB4u37VEpVI4GG4VHs2p) silinen eski
oyunun ekranını ve masa araçlarını anlatır; yeni oyunda esas alınmaz.

## Kurallar

- Gerçek marka adı veya logo kullanılmaz; ekrandaki sistemler kurgusaldır.
- Ekrandaki yazılar `src/i18n` içinde tutulur, koda gömülmez.
- Masaüstü (Steam) paketi ileride eklenecek.

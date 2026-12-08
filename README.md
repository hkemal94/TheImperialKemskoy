# The Imperial Kemskoy

Birinci şahıs bir otel resepsiyonu oyunu. **Oyun baştan ele alınıyor**
(Kemal, 16 Kasım 2026); yeni kararlar `docs/tasarim-belgesi.md`'de (0. bölüm),
sıra `docs/yol-haritasi.md`'de. Kısaca: sakin masa başı resepsiyon, belge
karşılaştırma, otel işletme ve misafirlerden sezilen hikâyenin harmanı.

- **Mekân:** 1954 yapımı, 20 odalı, eski ve lüks bir Ege oteli.
- **Dönem:** Ekim 2008 (hikâye modunda takvim ilerler, sandbox modunda hep Ekim 2008).
- **Görsel stil:** mekân kalem-suluboya, karakterler Canva'da kâğıt kukla (Kemal, 25 Kasım 2026; tasarım belgesi 0.3).
- **Kontrol:** yatay ekran; dokunma ve fare. Önce web.

> Şu anki durum: depoda eski iskelet duruyor (aşağıdaki ekran düzeni ve
> klasörler onu anlatır). Yeni kod, Kemal'in onayladığı çizimlerle yazılacak.

## Ekran düzeni (eski iskelet)

Ekran üç yatay bölgeden oluşur:

1. **Üst – Lobi:** Otelin lobisi; pencerelerden deniz görünür.
2. **Orta – Misafir:** Desk'e gelen misafir burada durur.
3. **Alt – Masa:** Resepsiyon masası ve üzerindeki araçlar: tüplü monitör
   (kurgusal otel yönetim sistemi), kablolu telefon, anahtar panosu, kayıt
   defteri, kredi kartı makinesi, hesap makinesi, kasa çekmecesi.

## Klasörler ne işe yarıyor?

```
.
├── index.html              Tarayıcının açtığı ana sayfa (oyunu içine yükler)
├── package.json            Projenin kullandığı paketlerin listesi ve komutlar
├── vite.config.ts          Vite (geliştirme/derleme aracı) ayarları
├── .github/workflows/
│   └── yayinla.yml         Oyunu derleyip GitHub Pages'te yayınlar
├── tsconfig*.json          TypeScript (kod dili) ayarları
├── docs/
│   ├── lisanslar.md        Dışarıdan gelen yazı tipleri ve lisansları
│   └── ekran-goruntuleri/  Yayındaki oyundan ekran görüntüleri ve listesi (liste.json)
└── src/                    Oyunun kaynak kodu
    ├── main.tsx            Başlangıç noktası; oyunu sayfaya yerleştirir
    ├── App.tsx             Ana ekran; üç bölgeyi alt alta dizer
    ├── styles.css          Renk paleti ve genel görünüm
    ├── components/         Ekran parçaları
    │   ├── Lobby.tsx       Üst bölge: lobi çizimi
    │   ├── GuestArea.tsx   Orta bölge: misafir alanı
    │   ├── Desk.tsx        Alt bölge: masa ve üzerindeki araçlar
    │   └── art.tsx         Ortak çizim parçaları: yaprak, sarmaşık, saksı, gölge
    ├── i18n/               Çeviriler (oyunda görünen bütün yazılar)
    │   ├── index.ts        Yazıları dosyadan okuyan küçük yardımcı
    │   └── tr.json         Türkçe yazılar
    └── data/               Oyun içeriği (buraya siz yazacaksınız)
        ├── rooms.json      Odalar (20 oda)
        ├── guests.json     Misafirler
        ├── days.json       Günler ve o gün gelecek misafirler
        └── dialogues.json  Diyaloglar
```

### İçerik (`src/data`)

Oyunun hikâyesi ve içeriği kodun içine yazılmaz; bu klasördeki JSON
dosyalarına yazılır. Şu an içlerinde yalnızca örnek birer kayıt var. İçeriği
doldurmak için kod bilmeniz gerekmez; dosyadaki kalıbı kopyalayıp
çoğaltmanız yeterli.

### Yazılar (`src/i18n`)

Ekranda görünen her yazı `tr.json` dosyasından gelir. Dosyada her satır
`"anahtar": "yazı"` biçimindedir; yalnızca sağdaki yazıyı değiştirin, soldaki
anahtara dokunmayın. İngilizce eklenirken aynı anahtarlarla bir `en.json`
dosyası oluşturulacak. Görsellerin içine yazı gömülmez.

## Tasarım (Figma)

Görsel tasarımlar Figma'da tutulur:
[Kemsköy Tasarım](https://www.figma.com/design/A8sB4u37VEpVI4GG4VHs2p)

Dosyada renk paleti, 1280×720 oyun ekranı ve her masa aracı ayrı çerçeve
olarak durur. Çerçevenin adı, oyuna konacak SVG dosyasının adıdır
(örn. `telefon`). Yeniden çizilen bir araç Figma'dan SVG olarak dışa
aktarılıp oyuna eklenir.

## Çalıştırmak için

Bilgisayarda [Node.js](https://nodejs.org) kurulu olmalı. Sonra proje
klasöründe terminalden:

```
npm install      # ilk seferde bir kez: gerekli paketleri indirir
npm run dev      # sayfayı tarayıcıda açılacak şekilde başlatır
npm run build    # hatasız derlendiğini kontrol eder, dist/ klasörüne paketler
```

8 Aralık 2026'dan beri oyun kodu sıfırlandı: bu komutlar yalnız "Yapım aşamasında"
sayfasını açar (`index.html`, `src/main.ts`, yazılar `src/i18n/tr.json` ve `en.json`).
Yukarıdaki ekran düzeni ve klasör listesi eski iskeleti anlatır; o kod git geçmişinde duruyor.

## Yayın

Oyun GitHub Pages'te yayında:
<https://hkemal94.github.io/TheImperialKemskoy/>

Ana dala her birleştirmede kendiliğinden derlenip yeniden yayınlanır
(`.github/workflows/yayinla.yml`). Önceden Vercel'deydi; artık değil.

## Kurallar

- Gerçek marka adı veya logo kullanılmaz; ekrandaki sistemler kurgusaldır.
- İçerik `src/data`, yazılar `src/i18n` içinde tutulur.
- Masaüstü (Steam) paketi ileride eklenecek.

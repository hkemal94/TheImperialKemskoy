# The Imperial Kemskoy · Tasarım belgesi

Son güncelleme: **24 Aralık 2026**. Bu belge oyunun tek kaynağıdır; kısa
tutulur: yalnız Kemal'in verdiği kararlar ve açık sorular. Kurgu metni,
karakter ve misafir adları burada yazılmaz (Kemal'in). Bir karar değişirse
önce bu belge, sonra kod güncellenir. Düzada bilgisi yalnız KKM'deki
`docs/03-duzada-kunyesi.md`'den alınır.

**Oyun baştan ele alınıyor** (Kemal, 16 Kasım 2026). Eski çalışma dalı
`claude/exciting-ride-wteyia`'dan hiçbir şey alınmaz. Yeni kararlar 0. bölümde;
eski kararlardan geçerli olanlar 1. bölümde, geçersiz olanlar orada işaretli.
**Oyun kodu 8 Aralık 2026'da sıfırlandı** (Kemal): eski oyun ve iç mekân maketinin kodu silindi (git geçmişinde);
depoda yalnız "Yapım aşamasında" sayfası var. Bu belgedeki kararlar geçerli.

## 0. Baştan kararlar (Kemal, 16 Kasım 2026)

Kaynak: Kems Ajans `oneriler/imperial-yeniden-soru-seti-16-11-2026.md` (soru a1…g2).

### 0.1 Oyunun özü ve oyuncu

- **Öz:** dört şeyin harmanı: sakin masa başı resepsiyon, belge karşılaştırma
  (tutarsızlık yakalama), otel işletme ve misafirlerden sezilen hikâye.
- **Oyuncu:** yüzü görünmeyen, adsız bir resepsiyonist (şimdilik; ileride adı
  olup olmayacağı açık soru, 7. bölüm).

### 0.2 Bir gün ve temel mekanik

- **Gün = bir vardiya:** sabah masa açılır, akşam devir teslimle biter.
- **İşler:** hepsi: giriş (check-in), çıkış (check-out), telefon ve istekler, sorun çözme.
- **Beceri:** hepsi: odaları doğru dağıtmak, belgelerdeki tutarsızlığı yakalamak,
  hız, doğru cevap. Hangilerinin açık olduğu **zorluk seviyesine göre** açılır ya da
  kapanır (seviyeler açık soru, 7. bölüm).

### 0.3 Görünüş, kamera, ekran

- **Görsel dil** (Kemal, 25 Kasım 2026): mekân kalem ve suluboya; karakterler Canva'da kâğıt kukla
  (kalem-suluboya çizilir, kukla gibi parçalı). Resepsiyon dizisiyle aynı dil; 6 Kasım kararıyla örtüşür.
  Kemal denemelerden 1. ve 2.'nin dilini seçti (Kems Ajans `raporlar/imperial-gorsel-dil-25-11-2026/`).
- **Otel binasının biçimi** (Kemal, 25 Kasım 2026): KKM'deki tek harita modelinden ve planlarından alınır
  (otel kalıbı, cep plajı; KKM `public/harita`, `gen/`). Tarife dışarıdan bir şey eklenmez.
  - **Kaynak:** KKM `public/viki/imperial-giris-kati-plani.jpg` (giriş katı planı, Kemal'in çizimi,
    4 Kasım; planın kendi notu "taslak") ve KKM'deki tek harita modeli.
  - **Biçim (giriş katı planından):** U biçim; ön cephe 48 m, iki kol 12 m geniş ve 48 m uzun, aralarında
    24 × 36 m iç avlu, arkaya açık. Ön (deniz) yanının iki köşesinde birer yuvarlak kule.
  - **Çatı:** kiremit kırmızısı, KKM modelindeki gibi (Kemal onayladı, 25 Kasım 2026).
  - Düzeltme (25 Kasım 2026): bu bölümün önceki hâlinde "U biçim ve kiremit çatı ajansın eklemesiydi, kanon
    değil" yazıyordu; yanlıştı. U biçim ve iç avlu KKM planında, kiremit çatı KKM modelinde var.
- **Kamera:** masanın arkasından, birinci şahıs.
- **Ekran:** yatay; dokunma ve fare ikisi de çalışır.

### 0.4 Otelin oyundaki bölümleri

- **Görünen bölümler:** lobi ve resepsiyon masası, iç avlu. Ayrıca karakter müsaitken
  sağa ve sola bakabilir.
- **Resepsiyonun ayrıntıları** (Kemal, 30 Kasım 2026; `maket-sorulari.md`): iki kademeli banko, bankolar arasında
  alçak bölme; anahtar panosu bar tarafındaki yan dolapta; dışa bakan pencereler düz üstlü; avluya bakan duvarlar
  boydan cam, dikmeli.
- **Odalar:** anahtar panosu ve oda kartlarıyla görünür (20 oda, 1. bölüm).
- **Personel** (Kat Hizmetleri, Güvenlik, restoran): telefonla yönlendirilir, ara sıra
  masaya uğrar. Adları Kemal'in ([Kemal]); departmanlara ad uydurulmaz.

### 0.5 İlerleme, kaybetme, takvim, görev

- **Kaybetme:** üç biçim de olabilir: misafir memnuniyeti, gün sonu değerlendirmesi,
  çok hatada günün bitmesi. Muhtemelen moda ve zorluğa göre değişir; hangisinin
  nerede olacağı açık soru (7. bölüm).
- **İki mod var:**
  - **Hikâye modu:** oyun takvimi Ekim 2008'den başlar ve ilerler.
  - **Sandbox (serbest) modu:** takvim hep Ekim 2008'de kalır.
  - Modların ayrıntısı açık soru (7. bölüm).
- **Ayın görevi** (pul koleksiyonu, 1.1) iki türdür:
  1. Özel misafir ya da grup ağırlama.
  2. Ay boyu süren bir iş.
  İçerikleri Kemal'in ([Kemal]). Pul artık bu göreve bağlı değil (6 Aralık 2026); görevin kalıp kalmayacağı, pulun
  kazanımıyla birlikte netleşecek (1.1, 7. bölüm).

### 0.6 Metin ve ses

- **Konuşma:** misafir konuşur, oyuncu 2–3 cevaptan birini seçer.
- **Metinleri ajanlar hazırlar ve denetler:** her konuşma "taslak" diye işaretli gelir,
  Kemal onaylamadan oyuna girmez. Karakter, misafir, mekân adları Kemal'in ([Kemal]).
- **Ses:** ortam sesi ve az efekt; müzik seyrek.

### 0.7 Platform ve para

- **Platform:** önce web (tarayıcı).
- **Para modeli:** şimdilik yok.

## 1. Önceki kararlar

### 1.0 Geçerli kalanlar

| Konu | Karar |
|---|---|
| Oyunun adı | The Imperial Kemskoy (sekme başlığı ve README böyle) |
| Oyun içi otel tabelası | The Imperial Kemsköy (ö ile, kanondaki gibi) |
| Yazım | Evrende her yerde Kemsköy (ö), Düzada (ü); tek istisna oyunun adı |
| Otel | 1954 yapımı |
| Oda | 20 oda = 4 oda katı × 5 oda (giriş katı ayrı) (101–105, 201–205, 301–305, 401–405); anahtar panosu bu düzende |
| Dönem | **Ekim 2008** (Kemal, 16 Kasım 2026; eski hâli "2007 sonu – 2008") |
| Ödül | Pul koleksiyonu; seri Ocak 2027'den başlar, takvimle kazanılmaz; nasıl kazanılacağı açık (Kemal, 6 Aralık 2026; 1.1) |
| Örnek oyun | *Papers, Please* yalnız oynanış TÜRÜ (belge karşılaştırma) olarak örnektir; görseli, karakteri, adı kopyalanmaz |

### 1.0.1 Eski, geçersiz (Kemal 16 Kasım: baştan)

Aşağıdakiler 4 Kasım'dan ve README'nin eski hâlinden kalma; 0. bölümle yer değiştirdi.

| Konu | Eski | Yerine |
|---|---|---|
| Yön | Yalnız masa başı resepsiyon ve evrak | 0.1: dört şeyin harmanı |
| Görsel stil | 2D, vektörel, minimalist | 0.3: kalem-suluboya mekân, kâğıt kukla karakterler (25 Kasım) |
| Kontrol | Yalnız fare | 0.3: dokunma ve fare |
| Ekran düzeni | Üç yatay bölge (lobi, misafir, masa) | 0.3–0.4: masa arkasından birinci şahıs; lobi, iç avlu, sağa sola bakış |
| Öncelik | "Bekleyebilir; şimdilik yalnız belgeler" | 8. bölüm: baştan plan sırası |
| Masadaki tarih | Koda gömülü 01.11.2007 (kod silindi, 8 Aralık) | Kod baştan yazılırken Ekim 2008'e göre gelir (8. bölüm, 5. adım) |

## 1.1 Ödül: pul koleksiyonu (Kemal, 15 Kasım 2026)

Posta pulları bütün oyunlarımızın **ortak ödül sistemi**; henüz kod yok, yalnız karar kaydı.
Her ay bir pul; bir çeyreğin üç pulu toplanınca daha büyük **4. pul** ("3+1" seri). Gerçek posta pulu
gibi, her pul ayrı tasarım, pulun üstünde yazı yok (çeyrek ve yıl altında). Oyunlar arasında ortak
koleksiyon sayfası. Ayrıntı: Kems-Ajans deposunda `docs/pul-koleksiyonu.md`. Kod yapısı kart oyunundaki
`src/pul/` klasörü örnek alınarak kurulacak.
**Bu oyunun pulları** (Kemal, 6 Aralık 2026):

- Seri **Ocak 2027**'den başlar; pullar renkli ağaç baskı tarzında.
- **Takvimle kazanılmaz** ("Takvim yapmayız başka bir kazanımı olur"). Nasıl kazanılacağı açık; oyun baştan ele
  alınınca seçilir (7. bölüm).
- Pul çizimleri, mekân çizimleri onaylanınca başlar.

**Geçersiz (6 Aralık 2026):** ~~Ayın pulu, o ayın görevi bitince gelir~~ (Kemal, 15 Kasım 2026).

**Ayın görevi:** her ay oyunda tek bir büyük görev (Kemal, 15 Kasım 2026); iki türü var (0.5), içerikleri [Kemal].
Kalıp kalmayacağı da pulun kazanımı seçilirken netleşecek.

## 7. Açık sorular (Kemal'in kararını bekliyor)

- **Modlar:** hikâye modu ve sandbox modu tam olarak nasıl ayrışır (ne açık, ne kapalı, oyun hangisiyle açılır)?
- **Zorluk seviyeleri:** kaç seviye, hangi beceriler (oda dağıtma, tutarsızlık yakalama, hız, doğru cevap) hangi seviyede açık? Sayılar [Kemal].
- **Kaybetme hangi modda:** memnuniyet, gün sonu değerlendirmesi, çok hatada bitiş; hangisi hangi mod ve zorlukta?
- **Oyuncunun adı:** resepsiyonist ileride bir ad alacak mı? (Ad Kemal'in.)
- **Pulların kazanımı** (1.1): takvimle değil; nasıl? Acil değil, oyun baştan ele alınınca seçilir (Kemal, 6 Aralık 2026).
- **Ayın görevi:** kalacak mı (pulun kazanımıyla birlikte netleşecek)? Kalırsa içerikleri (iki tür, 0.5): [Kemal].
- Karakter, misafir, personel ve mekân adları: [Kemal].
- ~~Görsel dil: İllüstratör'ün denemelerinden hangisi?~~ Cevaplandı (Kemal, 25 Kasım): kalem-suluboya mekân, kâğıt kukla karakterler (0.3).
- ~~Oynanış döngüsü, kazanma/kaybetme, gün yapısı, ses~~ Cevaplandı (Kemal, 16 Kasım): 0. bölüm.
- ~~Dönem: 2007 sonu – 2008 mi, Ekim 2008 mi?~~ Cevaplandı (Kemal, 16 Kasım): Ekim 2008.
- ~~Pul koleksiyonu (1.1): bu oyunda bir ayın pulu nasıl kazanılır?~~ 15 Kasım'daki cevap (o ayın görevi bitince) 6 Aralık'ta geçersiz oldu; soru yukarıda yeniden açık.

## 8. Baştan plan (Kemal, 16 Kasım 2026)

Her adım bir öncekinin onayıyla başlar; acele yok, tarih yazılmaz.

1. **Sorular** (Oyun Tasarımcısı): bitti. Kemal'in cevapları bu belgenin 0. bölümünde.
2. **Görsel dil denemeleri** (İllüstratör): bitti (25 Kasım 2026); üç deneme.
3. **Kemal seçer:** bitti (25 Kasım 2026). Kalem-suluboya mekân, Canva'da kâğıt kukla karakterler (0.3).
4. **Çizimler** (İllüstratör): seçilen dille ekranlar ve parçalar; önce mekân (kalem-suluboya). Otel binasının
   biçimi KKM'deki otel modelinden ve planlarından alınır, ek uydurma yok (0.3). İlk taslaklar 28–29 Kasım'da geldi,
   Kemal onaylamadı (`gorseller/mekan/`).
5. **Kod** (Oyun Geliştiricisi): yalnız Kemal'in onayladığı çizimlerle, ayrı dalda öneri PR'ıyla.
   Eski iskelet kod 8 Aralık 2026'da silindi; bu adıma kadar yalnız "Yapım aşamasında" sayfası durur.

# The Imperial Kemskoy · Yol haritası

**Kısaca:** Eski oyun silindi, baştan ele alınıyor; çizim tarzı seçildi, oynanacak bir sürüm yok.  
**Sırada:** Kemal'e üç farklı oyun tarzı önerilecek; biri seçilince çizimler ve oyunun yapımı başlayacak.

Son güncelleme: **24 Aralık 2026**. Bu dosya her PR'da güncellenir. KKM'nin
oyun sayfası onu buradan okur. Kararların ayrıntısı `docs/tasarim-belgesi.md`'de;
bu sayfa yalnız nerede olduğumuzu ve sırayı gösterir. Tarih ve süre yazılmaz.

**Kural (Kemal, 24 Aralık 2026):** hiçbir paket Android simülatöründe (13–16) açılış denemesinden geçmeden imzalanmaz ve testçilere gitmez: iki açılış, internetsiz açılış, varsa reklam/ödül akışı, ekran görüntüsü. Her Play yüklemesinden sonra lansman öncesi rapora bakılır. Bu oyunun Android paketi henüz yok; deneme iş akışı paket işi başlarken ilk adım olarak kurulur.

**Kural (Kemal, 24 Aralık 2026):** kapalı teste gitmeden önce dördü de hazır olur: AdMob kaydı ve test modu, testçi listesi, Testers Community siparişi (ödemeyi yalnız Kemal yapar), aynı paketin Kemal'in telefonunda açılması.

## Neredeyiz

8 Aralık 2026: oyun kodu sıfırlandı (Kemal: sıfırdan, en iyisi); yerine 'Yapım aşamasında' sayfası. Belgeler, kararlar, künye ve pullar referans olarak duruyor. Yeni planlama ayrı konuşulacak: Ocak 2027'de Kemal'e üç farklı oyun tarzı önerisi gelecek (Kemal, 15 Aralık 2026).

| | |
|---|---|
| Aşama | **Baştan** (Kemal, 16 Kasım 2026). Görsel dil seçildi (25 Kasım); kod sıfırlandı (8 Aralık). Önce oyun tarzı seçimi (Ocak 2027), sonra çizimler ve kod |
| Son biten | "Yapım aşamasında" sayfasının küçükleri (22 Aralık 2026; öneri `ajans/minik-isler-2`): yazılar telefonda da Poppins; açılıştaki krem ekran lacivert; ana ekrana eklenen simge iPhone'da köşeye kadar dolu, Android'de beyaz daire içinde küçülmüyor. Görüntü `docs/ekran/minik-isler-2/once-sonra.png`; gerçek telefonda denenmedi. Önceki: Belgeler bugüne getirildi (22 Aralık 2026; öneri `ajans/belgeler-guncel`): README, tasarım belgesi, lisanslar, çıkış listesi ve görüntü listesi silinen eski oyunu, yazı tiplerini ve maketin kodunu artık duruyormuş gibi anlatmıyor. Karar ve açık soru değişmedi. Önceki: Oyun kodu sıfırlandı (8 Aralık 2026, `ajans/kod-sifirlama`). Önceki: Yer tutucu denetimi (1 Aralık 2026; öneri `ajans/yer-tutucular`): derleme önce ekrandaki yazıların dosyasına bakar, "[YER TUTUCU", "[PLACEHOLDER" ya da "[Kemal]" kalırsa uyarı yazar (durdurmaz); bugün hiç yok; oyunda değişen yok. Önceki: İç mekân maketi (taslak, 30 Kasım 2026): giriş katı planından kodla kurulmuş maket ve masa arkası bakışları (kodu 8 Aralık'ta silindi, kareler durur); Kemal 4 soruyu cevapladı (`docs/maket-sorulari.md`); oyunda değişen yok |
| Eski çalışma | `claude/exciting-ride-wteyia` dalından hiçbir şey alınmaz (Kemal, 16 Kasım) |
| Yayın | GitHub Pages: https://hkemal94.github.io/TheImperialKemskoy/ ; yalnız "Yapım aşamasında" sayfası; tarih yok |
| Uygulama ikonu | Kemal onayladı (30 Kasım–1 Aralık): lacivert zemin, altın otel silüeti; sekme ikonu ve "Ana ekrana ekle" ikonu (`public/ikon/`) |
| KKM | 11 Kasım: eski oyunun resepsiyon ekranı KKM'de kapak, otelin logosu künyede (`docs/logo.webp`) |

## Sıra (baştan plan, tasarım belgesi 8. bölüm)

1. Sorular (Oyun Tasarımcısı): **bitti** (16 Kasım 2026)
2. Görsel dil denemeleri (İllüstratör): **bitti** (25 Kasım 2026)
3. Kemal bir görsel dil seçer: **bitti** (25 Kasım 2026): kalem-suluboya mekân, kâğıt kukla karakterler
4. Çizimler (İllüstratör), seçilen dille; önce mekân (kalem-suluboya), otel binası KKM'deki modelden: ilk taslaklar geldi (28–29 Kasım, onaylanmadı); devamı oyun tarzı seçilince. İç mekân çizimleri maketin duran karelerinden yapılır (`docs/gorseller/maket/`; Kemal 30 Kasım: kendi modelinin yerine)
5. Kod (Oyun Geliştiricisi), yalnız onaylı çizimlerle, öneri PR'ıyla

## Bitenler

- Süreç dosyası açıldı (24 Aralık 2026; öneri `ajans/surec-dosyasi`; oyunda değişen yok): `docs/surec.json` oyunun hangi fazda olduğunu, bitenleri, sıradakileri ve Kemal'deki işleri tutar, KKM'nin Süreç ekranı okur; faz, biten iş ya da açık soru değişince aynı PR'da güncellenir. Derleme dosyanın bozuk olup olmadığına bakar
- Yayın listesinde sıra (24 Aralık 2026; öneri `ajans/yayin-listesi-24-aralik`; yalnız belge): bitmemiş 20 madde "sonra" diye işaretlendi; önce oyun tarzı seçilecek
- Yayın listesi (24 Aralık 2026; öneri `ajans/yayin-listesi`; yalnız belge): KKM'nin 25 maddesi gerçek hâliyle yazıldı (`docs/cikis-hazirlik.json`); hesap düzeyindeki dört madde ve ikon dışında yapılan yok, çünkü oynanacak oyun yok
- Oyun kodu sıfırlandı (8 Aralık 2026, Kemal: sıfırdan; `ajans/kod-sifirlama`): eski oyun, örnek içerik dosyaları, yazı tipi paketleri ve maketin kodu silindi (git geçmişinde); yerine "Yapım aşamasında" sayfası (Türkçe, altında küçük İngilizce)
- Çıkışa hazırlık denetimi: `docs/cikis-hazirlik.json` (8 Aralık 2026; öneri `ajans/cikis-tablosu`; 1 var / 3 yarım / 27 yok); KKM'de Çıkışa hazırlık sekmesinde görünür. Oyun kodu değişmedi.
- Yer tutucu denetimi (1 Aralık 2026, Kemal: ekrana "[YER TUTUCU …]" yazıları çıkmasın): `araclar/yer-tutucu-denetimi.mjs`, `npm run build`'in ilk adımı; `src/i18n/` ve `index.html`'i tarar, bulursa uyarı yazar, derlemeyi durdurmaz. Bu oyunda bulunan yer tutucu yok
- İç mekân maketi (30 Kasım 2026, Kemal: "Başlasın, benimkinin yerine"): 4 Kasım giriş katı planından three.js ile kurulan basit maket (kodu 8 Aralık'ta silindi, git geçmişinde; kareleri durur); masa arkası, sağa, sola, avluya, anahtar panosuna bakış ve kuşbakışı `docs/gorseller/maket/`. Kemal'in cevapları (30 Kasım 2026): iki kademeli banko + alçak bölme; anahtar panosu bar tarafındaki yan dolapta; dışa bakan pencereler düz üstlü, onaylı dış çizimdeki gibi (önce kemerli denmişti, aynı gün düz üstlüye döndü); avluya bakan bütün duvarlar boydan cam, dikmeli (kemer yok). Seçenek kareleri karar kaydı (`docs/maket-sorulari.md`). Taslak, kanon değil

- Mekân çizimlerinin ilk taslakları (28 Kasım 2026, İllüstratör): lobi, dış görünüş, resepsiyon arkası ve KKM modeliyle yan yana pano `docs/gorseller/mekan/` altında; 29 Kasım'da plana göre yeniden çizilen dış, lobi ve resepsiyon taslakları eklendi (Kemal'in 28 Kasım notları); yapay zekâ taslağı, Kemal onaylamadı, kanon değil. Çatı kararı (25 Kasım 2026, Kemal): kiremit kırmızısı, KKM modelindeki gibi
- Görsel dil kararı (25 Kasım 2026, Kemal): mekân kalem-suluboya, karakterler Canva'da kâğıt kukla (denemelerden 1. ve 2.'nin dili); otel binasının biçimi KKM'deki otel modelinden ve planlarından, ek uydurma yok
- Baştan kararlar (16 Kasım 2026, Kemal): öz (resepsiyon, belge karşılaştırma, işletme, hikâye harmanı), adsız resepsiyonist, vardiya günü, bütün masa işleri, zorluğa göre açılan beceriler, birinci şahıs masa arkası, yatay ekran ve dokunma + fare, lobi + iç avlu + sağa sola bakış, anahtar panosu ve oda kartları, personel telefonla, hikâye ve sandbox modları, iki tür ayın görevi, seçmeli konuşma (metinler ajanlardan taslak, Kemal onaylar), ortam sesi, web önce, para modeli şimdilik yok
- Dönem kararı (16 Kasım 2026, Kemal): oyun **Ekim 2008**'de geçer
- Pul koleksiyonu kararı (6 Aralık 2026, Kemal; belgeye 24 Aralık'ta yazıldı): seri Ocak 2027'den başlar, renkli ağaç baskı, takvimle kazanılmaz; nasıl kazanılacağı açık. Çizimler mekân çizimleri onaylanınca
- Geçersiz (6 Aralık 2026): ~~ayın pulu o ayın görevi bitince gelir~~ (15 Kasım 2026)

### Eski, baştan (Kemal 16 Kasım: oyun baştan ele alınıyor)

Aşağıdaki işler yapılmıştı; yeni planda esas alınmaz. Eski oyunun kodu 8 Aralık 2026'da silindi; yalnız "geçerli" yazan kararlar sürer.

- Kemal'in 4 Kasım kararları: otel tabelası "The Imperial Kemsköy" (ö ile; karar geçerli); kullanılmayan "1954'ten beri" yazısı silindi; tasarım belgesi ve bu yol haritası açıldı
- Anahtar panosu 4 × 5'e göre (101–105, 201–205, 301–305, 401–405); oda düzeni kararı geçerli
- Otel katları (14 Kasım 2026, Kemal): giriş katı + 4 oda katı + kuleler (karar geçerli)
- Yayın GitHub Pages'e taşındı (15 Kasım 2026): ana dala her birleştirmede kendiliğinden yayınlanır (geçerli)
- Görsel yenileme (15 Kasım 2026): yeni renkler, Nunito ve IBM Plex Mono, lobi, misafir alanı ve masa çizimleri: eski, baştan; görsel dil 25 Kasım'da yeniden seçildi (tasarım belgesi 0.3)
- Eski iskelet (üç bölgeli tek ekran, yalnız fare, masadaki tarih 01.11.2007): eski, baştan

## Bekleyenler (Kemal'in kararı)

- Hikâye ve sandbox modlarının ayrıntısı
- Zorluk seviyeleri ve hangi becerinin hangi seviyede açık olduğu
- Kaybetme hangi modda, hangi biçimde
- Oyuncunun ileride adı olacak mı
- Pulların nasıl kazanılacağı (takvimle değil; oyun baştan ele alınınca)
- Ayın görevi kalacak mı; kalırsa içerikleri (iki tür)
- Karakter, misafir, personel ve mekân adları (Kemal'in)

# Lisanslar

Oyunda kullanılan dışarıdan gelen her yazı tipi, ses, simge ve görsel buraya yazılır:
ad, kaynak, lisans. Son güncelleme: 22 Aralık 2026 (oyun kodu 8 Aralık'ta sıfırlandı).

## Yazı tipleri

Depoda ve sayfada **dışarıdan yazı tipi yok.** "Yapım aşamasında" sayfası bilgisayarda varsa Poppins'i, yoksa
cihazın kendi yazı tipini kullanır (`src/stil.css`); hiçbir yazı tipi dosyası indirilmez.

Eski oyundaki Nunito ve IBM Plex Mono 8 Aralık 2026'da kodla birlikte kalktı.

## Uygulama ikonu

| Ad | Nerede | Kaynak | Lisans |
|---|---|---|---|
| The Imperial Kemskoy uygulama ikonu | Sekme ikonu (favicon), "Ana ekrana ekle" ikonu (`public/ikon/`, `public/favicon.ico`, `public/manifest.webmanifest`) | Kems Ajans taslağı, Kemal onayladı (30 Kasım–1 Aralık 2026); yalnız boyutlandırıldı | Kems Company'nin |

## Araçlar (sayfaya girmez)

| Ad | Nerede | Kaynak | Lisans |
|---|---|---|---|
| Vite | Derleme ve geliştirme | https://github.com/vitejs/vite · paket `vite` | MIT |
| TypeScript | Derleme | https://github.com/microsoft/TypeScript · paket `typescript` | Apache 2.0 |

İç mekân maketini çeken three.js de 8 Aralık'ta maketin koduyla kalktı; maketten yalnız kareler kaldı
(`docs/gorseller/maket/`).

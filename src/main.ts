// Oyun kodu 8 Aralık 2026'da sıfırlandı (Kemal); eski kod git geçmişinde duruyor.
// Bu dosya yalnız "Yapım aşamasında" sayfasının yazılarını yerleştirir.
// Ekrandaki her yazı src/i18n/tr.json'dan gelir; İngilizcesi küçük satırda en.json'dan.
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import tr from './i18n/tr.json';
import en from './i18n/en.json';
import './stil.css';

// İki dosyanın anahtarları aynı olmalı; eksik olursa derleme hata verir.
const _ayniAnahtarlar: Record<keyof typeof tr, string> = en;
void _ayniAnahtarlar;

function yaz(id: string, metin: string) {
  const oge = document.getElementById(id);
  if (oge) oge.textContent = metin;
}

yaz('baslik', tr.baslik);
yaz('durum', tr.durum);
yaz('durum-en', en.durum);
yaz('imza', tr.imza);

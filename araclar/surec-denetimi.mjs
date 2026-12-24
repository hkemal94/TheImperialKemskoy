// SÜREÇ DOSYASI DENETİMİ: docs/surec.json'u KKM'nin Süreç ekranı okur; dosya bozuksa ekran sessizce kaybolur.
// Derlemeden önce dosyanın açıldığına, faz adlarına, tarihe ve listelere bakar; yanlış varsa derlemeyi durdurur.
import { readFileSync } from 'node:fs';

const YOL = process.argv[2] ?? 'docs/surec.json';
// KKM'deki faz kimlikleriyle aynı (src/components/oyun/OyunSureci.ts → ASAMALAR)
const FAZLAR = ['konsept', 'gdd', 'dikey', 'uretim', 'alfa', 'beta', 'yayin'];
const LISTELER = ['bitti', 'sirada', 'sende'];
const nesneMi = (v) => typeof v === 'object' && v !== null && !Array.isArray(v);

const hatalar = [];
try {
  const d = JSON.parse(readFileSync(YOL, 'utf8'));
  if (!nesneMi(d)) throw new Error('dosyanın içi { … } biçiminde değil');
  if (!FAZLAR.includes(d.faz)) hatalar.push(`"faz" tanınmıyor: ${d.faz} (olabilecekler: ${FAZLAR.join(', ')})`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d.guncelleme ?? '')) hatalar.push('"guncelleme" 2026-12-24 biçiminde değil');
  if (!nesneMi(d.fazlar)) hatalar.push('"fazlar" yok');
  else for (const [faz, isler] of Object.entries(d.fazlar)) {
    if (!FAZLAR.includes(faz)) hatalar.push(`"fazlar" içinde tanınmayan faz: ${faz}`);
    if (!nesneMi(isler)) { hatalar.push(`${faz}: içi { … } biçiminde değil`); continue; }
    for (const [ad, liste] of Object.entries(isler)) {
      if (!LISTELER.includes(ad)) hatalar.push(`${faz}: tanınmayan liste "${ad}" (olabilecekler: ${LISTELER.join(', ')})`);
      else if (!Array.isArray(liste) || liste.some((x) => typeof x !== 'string' || !x.trim())) hatalar.push(`${faz}.${ad}: dolu yazılardan oluşan bir liste değil`);
    }
  }
} catch (e) {
  hatalar.push(`dosya okunamadı: ${e.message}`);
}

if (hatalar.length) {
  console.error(`\nHATA: ${YOL} bozuk, derleme durdu:\n  ${hatalar.join('\n  ')}\n`);
  process.exit(1);
}
console.log('Süreç dosyası denetimi: temiz.');

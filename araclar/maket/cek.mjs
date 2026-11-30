// Maketin karelerini çeker: node araclar/maket/cek.mjs [ad]
// Deponun kökünü küçük bir sunucuyla açar, her kareyi Chromium'da çizip
// docs/gorseller/maket/ altına yazar. Oyunun derlemesine girmez.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const CIKTI = path.join(KOK, 'docs/gorseller/maket');
const TUR = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript' };

// Önerilen hâl: iki kademeli banko, alçak bölme, pano banko arkasında, düz lentolu pencere, pencereli avlu duvarı
const KARELER = [
  ['01-masa-arkasi', 'gorus=masa'],
  ['02-saga-bakis', 'gorus=sag'],
  ['03-sola-bakis', 'gorus=sol'],
  ['04-avluya-bakis', 'gorus=avlu'],
  ['05-anahtar-panosu', 'gorus=pano'],
  ['06-kusbakisi', 'gorus=kus&tavan=0'],
  // Soru A · banko
  ['a1-banko-iki-kademe-alcak-bolme', 'gorus=banko&yazi=A1 · İki kademeli banko, aralarında alçak bölme (önerilen)'],
  ['a2-banko-iki-kademe-tam-duvar', 'gorus=banko&bolme=tam&yazi=A2 · İki kademeli banko, aralarında tam duvar'],
  ['a3-banko-tek-duz-tezgah', 'gorus=banko&banko=duz&yazi=A3 · Boydan boya tek düz tezgâh, bölmesiz'],
  // Soru B · anahtar panosu
  ['b1-pano-banko-arkasi', 'gorus=pano&yazi=B1 · Pano bankonun arkasındaki duvarda, misafir görür (önerilen)'],
  ['b2-pano-yan-dolap', 'gorus=pano&pano=yan&yazi=B2 · Pano bankonun yanında, bar tarafındaki dolapta'],
  ['b3-pano-personel-koridoru', 'gorus=pano&pano=koridor&yazi=B3 · Pano arkadaki personel koridorunda, misafir görmez'],
  // Soru C · pencere tipi
  ['c1-pencere-duz-lentolu', 'gorus=pencere&yazi=C1 · Düz üstlü dikdörtgen pencere, dış çizimdeki gibi (önerilen)'],
  ['c2-pencere-kemerli', 'gorus=pencere&pencere=kemer&yazi=C2 · Yuvarlak kemerli pencere'],
  ['c3-pencere-yere-kadar-kemerli', 'gorus=pencere&pencere=uzun&yazi=C3 · Yere kadar inen kemerli pencere'],
  // Soru D · masadan görünen
  ['d1-avlu-pencereden', 'gorus=masa&yazi=D1 · Avlu duvarı pencereli: avlu pencerelerden görünür (önerilen)'],
  ['d2-avlu-duvari-sagir', 'gorus=masa&avlu=sagir&yazi=D2 · Avlu duvarı sağır: avlu görünmez'],
  ['d3-avlu-duvari-cam', 'gorus=masa&avlu=cam&yazi=D3 · Avlu duvarı boydan cam: avlu bütünüyle görünür']
];

const sunucu = http.createServer((ist, cev) => {
  const yol = path.join(KOK, decodeURIComponent(new URL(ist.url, 'http://x').pathname));
  if (!yol.startsWith(KOK) || !fs.existsSync(yol) || fs.statSync(yol).isDirectory()) { cev.writeHead(404); return cev.end(); }
  cev.writeHead(200, { 'Content-Type': TUR[path.extname(yol)] || 'application/octet-stream' });
  fs.createReadStream(yol).pipe(cev);
}).listen(0);
const port = sunucu.address().port;
fs.mkdirSync(CIKTI, { recursive: true });
const tarayici = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const sayfa = await tarayici.newPage({ viewport: { width: 1600, height: 900 } });
sayfa.on('pageerror', (h) => console.error('sayfa hatası:', h.message));
const yalniz = process.argv[2];
for (const [ad, sorgu] of KARELER) {
  if (yalniz && !ad.startsWith(yalniz)) continue;
  await sayfa.goto(`http://localhost:${port}/araclar/maket/index.html?${encodeURI(sorgu)}`);
  await sayfa.waitForFunction('window.hazir === true', null, { timeout: 120000 });
  await sayfa.screenshot({ path: path.join(CIKTI, `${ad}.jpg`), type: 'jpeg', quality: 86 });
  console.log('çekildi', ad);
}
await tarayici.close();
sunucu.close();

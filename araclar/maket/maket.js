// The Imperial Kemsköy · giriş katı iç mekân maketi (taslak).
// Ölçüler yalnız Kems Ajans'ın 4 Kasım planından (araclar/imperial_giris_kati.py):
// plan x doğu (sağ), plan y kuzey (arka, denizden uzak); ön cephe (deniz) y = -12.
// three.js'te X = x, Y = yükseklik, Z = -y.
// Planda olmayan ayrıntılar adresteki seçeneklerle değişir. Varsayılan = Kemal'in 30 Kasım cevapları:
// iki kademeli banko + alçak bölme, pano bar tarafındaki yan dolapta, yere kadar kemerli pencere,
// bankonun karşısındaki avlu duvarı boydan cam (avlunun öbür duvarları kemerli pencereli).
import * as THREE from 'three';

const p = new URLSearchParams(location.search);
const SECIM = {
  banko: p.get('banko') || 'iki',        // iki (iki kademeli) | duz (tek düz tezgâh)
  bolme: p.get('bolme') || 'alcak',      // alcak | tam  (bankolar arası)
  pano: p.get('pano') || 'yan',         // arka (banko arkası duvar) | yan (bankonun yanında dolap) | koridor (personel koridoru)
  pencere: p.get('pencere') || 'uzun',    // duz (düz lentolu) | kemer (yuvarlak kemerli) | uzun (yere kadar kemerli)
  avlu: p.get('avlu') || 'cam',      // pencere | sagir | cam
  gorus: p.get('gorus') || 'masa',
  tavan: p.get('tavan') !== '0',
  yazi: p.get('yazi') || ''
};

const KAT = 4.6;        // giriş katı yüksekliği (plan)
const KALIN = 0.3;      // duvar kalınlığı (maket)
const GOZ = 1.6;        // göz yüksekliği

const renk = {
  duvar: 0xEFE9DF, ic: 0xF6F2EA, zemin: 0xD9CFBF, avlu: 0xA9BE8E, tavan: 0xFBF9F5,
  banko: 0x9B6F48, bankoUst: 0xE9DFCF, bar: 0x7E5A3C, paravan: 0xCDBFA8, cam: 0xBFD9E0,
  pano: 0x6B4A30, anahtar: 0xC9A548, sutun: 0xE4DCCD, asansor: 0x9DB8C0
};
const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.92, metalness: 0, ...o });
const M = {
  duvar: mat(renk.duvar), ic: mat(renk.ic), zemin: mat(renk.zemin), avlu: mat(renk.avlu),
  tavan: mat(renk.tavan), banko: mat(renk.banko), bankoUst: mat(renk.bankoUst), bar: mat(renk.bar),
  paravan: mat(renk.paravan), pano: mat(renk.pano), anahtar: mat(renk.anahtar, { metalness: 0.4, roughness: 0.5 }),
  sutun: mat(renk.sutun),
  cam: new THREE.MeshStandardMaterial({ color: renk.cam, transparent: true, opacity: 0.28, roughness: 0.1, depthWrite: false }),
  asansor: new THREE.MeshStandardMaterial({ color: renk.asansor, transparent: true, opacity: 0.45, roughness: 0.2, depthWrite: false })
};

const sahne = new THREE.Scene();
sahne.background = new THREE.Color(0xDCE7EC);

// ---- yardımcılar ----
function ekle(m) { m.castShadow = true; m.receiveShadow = true; sahne.add(m); return m; }
/** plan dikdörtgeni (x0..x1, y0..y1), yükseklik z0..z1 */
function kutu(x0, x1, y0, y1, z0, z1, m) {
  const g = new THREE.BoxGeometry(Math.abs(x1 - x0), z1 - z0, Math.abs(y1 - y0));
  const k = new THREE.Mesh(g, m);
  k.position.set((x0 + x1) / 2, (z0 + z1) / 2, -(y0 + y1) / 2);
  return ekle(k);
}

/** pencere açıklığını duvar düzleminde (u boyunca, v yükseklik) çizer */
function acilik(yol, a, b, tip) {
  const r = (b - a) / 2;
  if (tip === 'duz') { yol.moveTo(a, 0.9); yol.lineTo(b, 0.9); yol.lineTo(b, 3.3); yol.lineTo(a, 3.3); yol.lineTo(a, 0.9); return; }
  const alt = tip === 'uzun' ? 0.15 : 0.9, omuz = tip === 'uzun' ? 2.9 : 2.75;
  yol.moveTo(a, alt); yol.lineTo(b, alt); yol.lineTo(b, omuz);
  yol.absarc(a + r, omuz, r, 0, Math.PI, false); yol.lineTo(a, alt);
}
function acilikUst(tip, r) { return tip === 'duz' ? 3.3 : (tip === 'uzun' ? 2.9 : 2.75) + r; }
function acilikAlt(tip) { return tip === 'uzun' ? 0.15 : 0.9; }

/**
 * Eksen boyunca duvar. kapilar: [[u0,u1,ust]] (yerden açılır), pencere: tip ya da null.
 * Pencereler kapılardan ve uçlardan uzak, 3,5 m aralıkla dizilir.
 */
function duvar(x0, y0, x1, y1, o = {}) {
  const h = o.h ?? KAT, t = o.t ?? KALIN, m = o.m ?? M.duvar;
  const L = Math.hypot(x1 - x0, y1 - y0);
  const grup = new THREE.Group();
  grup.position.set(x0, 0, -y0);
  grup.rotation.y = Math.atan2(y1 - y0, x1 - x0);
  sahne.add(grup);
  const kapilar = (o.kapilar || []).slice().sort((a, b) => a[0] - b[0]);
  const parcalar = []; let u = 0;
  for (const [k0, k1, ust] of kapilar) {
    parcalar.push([u, k0]);
    const lento = new THREE.Mesh(new THREE.BoxGeometry(k1 - k0, h - ust, t), m);
    lento.position.set((k0 + k1) / 2, (h + ust) / 2, 0); lento.castShadow = lento.receiveShadow = true; grup.add(lento);
    if (o.kapiCam) {
      const c = new THREE.Mesh(new THREE.BoxGeometry(k1 - k0, ust, 0.04), M.cam);
      c.position.set((k0 + k1) / 2, ust / 2, 0); grup.add(c);
    }
    u = k1;
  }
  parcalar.push([u, L]);
  const W = 1.3, ARA = 3.5;
  for (const [a, b] of parcalar) {
    if (b - a < 0.05) continue;
    const sekil = new THREE.Shape();
    sekil.moveTo(a, 0); sekil.lineTo(b, 0); sekil.lineTo(b, h); sekil.lineTo(a, h); sekil.lineTo(a, 0);
    if (o.pencere) {
      const n = Math.floor((b - a - 1.6) / ARA);
      if (n >= 1) {
        const bas = (a + b) / 2 - ((n - 1) * ARA) / 2;
        for (let i = 0; i < n; i++) {
          const c = bas + i * ARA, d = new THREE.Path();
          acilik(d, c - W / 2, c + W / 2, o.pencere); sekil.holes.push(d);
          const alt = acilikAlt(o.pencere), ust = acilikUst(o.pencere, W / 2);
          const cam = new THREE.Mesh(new THREE.PlaneGeometry(W, ust - alt), M.cam);
          cam.position.set(c, (alt + ust) / 2, 0); grup.add(cam);
        }
      }
    }
    const g = new THREE.ExtrudeGeometry(sekil, { depth: t, bevelEnabled: false });
    g.translate(0, 0, -t / 2);
    const d = new THREE.Mesh(g, m); d.castShadow = d.receiveShadow = true; grup.add(d);
  }
  return grup;
}

/** cam duvar: ince dikmeler + boydan cam */
function camDuvar(x0, y0, x1, y1) {
  const L = Math.hypot(x1 - x0, y1 - y0), dx = (x1 - x0) / L, dy = (y1 - y0) / L;
  const n = Math.max(1, Math.round(L / 3));
  for (let i = 0; i <= n; i++) {
    const x = x0 + dx * L * i / n, y = y0 + dy * L * i / n;
    kutu(x - 0.12, x + 0.12, y - 0.12, y + 0.12, 0, KAT, M.sutun);
  }
  const grup = new THREE.Group(); grup.position.set(x0, 0, -y0); grup.rotation.y = Math.atan2(y1 - y0, x1 - x0); sahne.add(grup);
  const c = new THREE.Mesh(new THREE.PlaneGeometry(L, KAT - 0.1), M.cam); c.position.set(L / 2, KAT / 2, 0); grup.add(c);
  kutu(Math.min(x0, x1) - 0.15, Math.max(x0, x1) + 0.15, Math.min(y0, y1) - 0.15, Math.max(y0, y1) + 0.15, KAT - 0.35, KAT, M.duvar);
}

function kule(cx, cy, bas) {
  const g = new THREE.CylinderGeometry(4, 4, KAT, 48, 1, true, bas, Math.PI * 1.5);
  const k = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: renk.duvar, roughness: 0.92, side: THREE.DoubleSide }));
  k.position.set(cx, KAT / 2, -cy); ekle(k);
  const z = new THREE.Mesh(new THREE.CircleGeometry(4, 48), M.zemin); z.rotation.x = -Math.PI / 2; z.position.set(cx, 0.01, -cy); z.receiveShadow = true; sahne.add(z);
  if (SECIM.tavan) { const t = new THREE.Mesh(new THREE.CylinderGeometry(4.1, 4.1, 0.2, 48), M.tavan); t.position.set(cx, KAT + 0.1, -cy); ekle(t); }
}

// ---- zemin ----
const dis = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), mat(0xBDB49E));
dis.rotation.x = -Math.PI / 2; dis.position.y = -0.06; dis.receiveShadow = true; sahne.add(dis);
kutu(-24, 24, -12, 0, -0.05, 0, M.zemin);       // ön blok
kutu(-24, -12, 0, 36, -0.05, 0, M.zemin);        // sol kol
kutu(12, 24, 0, 36, -0.05, 0, M.zemin);          // sağ kol
kutu(-5, 5, -13.2, -12, -0.05, 0, M.zemin);      // orta çıkma
kutu(-5, 5, -17, -13.2, -0.05, 0, M.zemin);      // revak
kutu(-12, 12, 0, 36, -0.04, -0.02, M.avlu);      // iç avlu (açık)
// bölge renkleri (çok açık): lobby bar ve oturma
kutu(18, 24, -8, -1, 0, 0.005, mat(0xEADFC2));
kutu(5, 18, -12, -5, 0, 0.005, mat(0xEFE6CF));

if (SECIM.tavan) {
  kutu(-24, 24, -12, 0, KAT, KAT + 0.2, M.tavan);
  kutu(-24, -12, 0, 36, KAT, KAT + 0.2, M.tavan);
  kutu(12, 24, 0, 36, KAT, KAT + 0.2, M.tavan);
  kutu(-5, 5, -17, -12, KAT, KAT + 0.2, M.tavan);
}

// ---- dış duvarlar ----
const PD = SECIM.pencere;
duvar(-20, -12, -5, -12, { pencere: PD });
duvar(5, -12, 20, -12, { pencere: PD });
duvar(-5, -12, -5, -13.2, {}); duvar(5, -13.2, 5, -12, {});
duvar(-5, -13.2, 5, -13.2, { pencere: PD });
duvar(24, -8, 24, 36, { pencere: PD });
duvar(-24, 36, -24, -8, { pencere: PD });
// kolların uçları: sağda otelin girişi, solda personel ve ürün girişi (8,8 m açıklık; plan)
duvar(12, 36, 24, 36, { kapilar: [[1.6, 10.4, 3.6]], kapiCam: true });
duvar(-24, 36, -12, 36, { kapilar: [[1.6, 10.4, 3.6]] });
kule(24, -12, Math.PI * 1.5);
kule(-24, -12, Math.PI);
// revak: açık, sütunlu (dış çizimde sütunlar)
for (const x of [-4.6, -1.55, 1.55, 4.6]) {
  const s = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, KAT, 20), M.sutun);
  s.position.set(x, KAT / 2, 16.7); ekle(s);
}

// ---- avlu duvarları ----
// avlu seçeneği yalnız bankonun karşısındaki duvara (x = 12) uygulanır; öbür avlu duvarları pencere tipiyle
function avluDuvari(x0, y0, x1, y1, kapilar, karsi = false) {
  if (karsi && SECIM.avlu === 'cam') return camDuvar(x0, y0, x1, y1);
  if (!karsi && SECIM.avlu === 'cam') return duvar(x0, y0, x1, y1, { pencere: PD, kapilar, m: M.duvar });
  return duvar(x0, y0, x1, y1, { pencere: SECIM.avlu === 'sagir' ? null : PD, kapilar, m: M.duvar });
}
avluDuvari(12, 0, 12, 36, undefined, true);
avluDuvari(-12, 36, -12, 0);
// ön blok ile avlu arası: asansör kapıları (plan: 2 asansör, revakın karşısı)
duvar(-12, 0, 12, 0, { kapilar: [[8.9, 11.1, 2.3], [12.9, 15.1, 2.3]], pencere: SECIM.avlu === 'sagir' ? null : PD });   // asansör kapıları
kutu(-3.6, -1.0, 0.15, 2.6, 0, KAT, M.asansor);
kutu(1.0, 3.6, 0.15, 2.6, 0, KAT, M.asansor);
kutu(-1.0, 1.0, 0.15, 2.6, 0, KAT, M.duvar);

// ---- sağ kol (misafir) ----
// x = 21 duvarı: arkası personel koridoru; bankolara kapılar (plan: y 3,6 · 11,6 · 18,6)
duvar(21, -1, 21, 22, { kapilar: [[4.0, 5.2, 2.3], [12.0, 13.2, 2.3], [19.0, 20.2, 2.3]], m: M.ic });
duvar(21, -1, 24, -1, { kapilar: [[1.0, 2.2, 2.3]], m: M.ic });      // koridordan bara
duvar(18, 22, 24, 22, { kapilar: [[4.0, 5.2, 2.3]], m: M.ic });      // koridordan bagaj odasına
duvar(18, 22, 18, 36, { m: M.ic });                                  // bagaj odası + acil çıkış (misafir tarafı)
duvar(18, 30, 24, 30, { m: M.ic });

// bankolar arası bölmeler (y = -1, 8, 15)
const bolmeH = SECIM.banko === 'duz' ? 0 : (SECIM.bolme === 'tam' ? KAT : 1.2);
if (bolmeH) for (const y of [-1, 8, 15]) kutu(18, 21, y - 0.06, y + 0.06, 0, bolmeH, M.ic);
else kutu(18, 21, -1.06, -0.94, 0, 1.2, M.ic);

// bankolar: misafir tarafına (x = 18) açık
function banko(y0, y1) {
  if (SECIM.banko === 'duz') { kutu(18.1, 18.75, y0, y1, 0, 1.05, M.banko); kutu(18.05, 18.8, y0, y1, 1.05, 1.1, M.bankoUst); return; }
  // iki kademe: misafir tezgâhı (önde, yüksek) + çalışma masası (arkada, alçak)
  kutu(18.1, 18.45, y0, y1, 0, 1.1, M.banko);
  kutu(18.0, 18.5, y0, y1, 1.1, 1.14, M.bankoUst);
  kutu(18.45, 19.25, y0, y1, 0.72, 0.76, M.bankoUst);
  kutu(18.45, 18.5, y0, y1, 0, 0.72, M.banko);
}
if (SECIM.banko === 'duz') banko(-0.6, 21.6);
else { banko(-0.6, 7.6); banko(8.4, 14.6); banko(15.4, 21.6); }

// anahtar panosu (4 × 5: 101–105 … 401–405; eski karar, geçerli)
function panoDokusu() {
  const c = document.createElement('canvas'); c.width = 640; c.height = 512;
  const x = c.getContext('2d');
  x.fillStyle = '#6B4A30'; x.fillRect(0, 0, 640, 512);
  x.strokeStyle = '#4A321F'; x.lineWidth = 10; x.strokeRect(5, 5, 630, 502);
  x.font = '600 34px Poppins, sans-serif'; x.textAlign = 'center';
  for (let kat = 4; kat >= 1; kat--) for (let i = 1; i <= 5; i++) {
    const cx = 64 + (i - 1) * 128, cy = 40 + (4 - kat) * 122;
    x.fillStyle = '#E8D9B5'; x.fillText(`${kat}0${i}`, cx, cy + 22);
    x.fillStyle = '#C9A548'; x.beginPath(); x.arc(cx, cy + 46, 7, 0, Math.PI * 2); x.fill();
    x.fillRect(cx - 9, cy + 58, 18, 40);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const panoMat = new THREE.MeshStandardMaterial({ map: panoDokusu(), roughness: 0.8 });
function pano(x, y, yon) {   // yon: panonun yüzünün baktığı açı (radyan, three Y ekseni)
  const g = new THREE.Group(); g.position.set(x, 1.65, -y); g.rotation.y = yon; sahne.add(g);
  const k = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.2, 0.06), M.pano); k.castShadow = true; g.add(k);
  const on = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.2), panoMat); on.position.z = 0.031; g.add(on);
  return g;
}
const PANO_YERI = {
  arka: { x: 20.82, y: 6.4, yon: -Math.PI / 2, bak: [21, 1.65, 6.4] },               // banko arkası duvar, misafire dönük
  yan: { x: 20.0, y: -0.56, yon: Math.PI, bak: [20, 1.65, -0.56] },                       // y = -1 bölmesine yaslı dolap, kuzeye dönük
  koridor: { x: 23.82, y: 7.0, yon: -Math.PI / 2, bak: [24, 1.65, 7.0] }           // personel koridoru dış duvarı, misafir görmez
};
const PY = PANO_YERI[SECIM.pano];
if (SECIM.pano === 'yan') kutu(19.2, 20.8, -0.94, -0.6, 0, 2.3, M.banko);
pano(PY.x, PY.y, PY.yon);

// lobby bar: tezgâh (bar alanı 18–24 × −8…−1; tezgâhın biçimi planda yok, yer tutucu)
kutu(18.3, 18.9, -7.6, -1.6, 0, 1.1, M.bar);
kutu(18.2, 19.0, -7.6, -1.6, 1.1, 1.14, M.bankoUst);
// oturma alanı: paravanlarla ayrılmış (plan: (5,−12)→(5,−5)→(18,−5)); misafir yolu için boşluk
function paravanDizisi(x0, y0, x1, y1, bos) {
  const L = Math.hypot(x1 - x0, y1 - y0), dx = (x1 - x0) / L, dy = (y1 - y0) / L;
  for (let u = 0.3; u + 1.2 <= L; u += 1.8) {
    const m = u + 0.6, x = x0 + dx * m, y = y0 + dy * m;
    if (bos && x > bos[0] && x < bos[1]) continue;
    if (dx) kutu(x - 0.6, x + 0.6, y - 0.03, y + 0.03, 0, 1.7, M.paravan);
    else kutu(x - 0.03, x + 0.03, y - 0.6, y + 0.6, 0, 1.7, M.paravan);
  }
}
paravanDizisi(5, -12, 5, -5);
paravanDizisi(5, -5, 18, -5, [12.6, 17.4]);

// ---- ön blok ve sol kol (kaba; kuşbakışı için) ----
duvar(-18, 0, -18, -5, { m: M.ic }); duvar(-18, -5, -5, -5, { m: M.ic, kapilar: [[5.5, 7.5, 2.3]] }); duvar(-5, -5, -5, -12, { m: M.ic });
kutu(-24, -18, -0.06, 0.06, 0, 1.0, M.ic); kutu(-24, -18, -0.03, 0.03, 1.0, 2.6, M.cam);   // yarım cam, açık mutfak
duvar(-18, 0, -18, 30, { m: M.ic }); duvar(-15, 0, -15, 30, { m: M.ic });
duvar(-24, 10, -12, 10, { m: M.ic, kapilar: [[2.2, 3.8, 2.3], [6.7, 8.3, 2.3]] });
for (const y of [16, 23]) duvar(-24, y, -18, y, { m: M.ic });
duvar(-15, 25, -12, 25, { m: M.ic });
duvar(-24, 30, -15, 30, { m: M.ic }); duvar(-18, 30, -18, 36, { m: M.ic });

// ---- ışık ----
sahne.add(new THREE.HemisphereLight(0xFFFFFF, 0xCFC4B0, 2.0));
const gunes = new THREE.DirectionalLight(0xFFF4E0, 2.4);
gunes.position.set(-35, 45, 30); gunes.target.position.set(5, 0, -10);
gunes.castShadow = true; gunes.shadow.mapSize.set(4096, 4096);
Object.assign(gunes.shadow.camera, { left: -50, right: 50, top: 50, bottom: -50, near: 1, far: 160 });
gunes.shadow.bias = -0.0004;
sahne.add(gunes, gunes.target);
if (SECIM.tavan) {   // iç mekân tavan ışıkları (maket)
  for (const [x, y] of [[15, -3], [15, 6], [15, 14], [15, 24], [19.5, 3], [19.5, 11], [19.5, 18], [11, -8], [0, -6], [-10, -8], [21, -5]]) {
    const l = new THREE.PointLight(0xFFF1DC, 6, 11, 1.6); l.position.set(x, KAT - 0.4, -y); sahne.add(l);
  }
}

// ---- kamera ----
const MASA = [19.7, 3.6];   // resepsiyon bankosunun arkası (plan)
const GORUS = {
  masa: { fov: 70, poz: [MASA[0], GOZ, MASA[1]], bak: [12, 1.5, MASA[1]], ad: 'Masa arkası · misafir alanına bakış' },
  sag: { fov: 70, poz: [MASA[0], GOZ, MASA[1]], bak: [13.5, 1.5, 16], ad: 'Masa arkası · sağa bakış (concierge, giriş yönü)' },
  sol: { fov: 70, poz: [MASA[0], GOZ, MASA[1]], bak: [13.5, 1.5, -8], ad: 'Masa arkası · sola bakış (lobby bar, oturma)' },
  avlu: { fov: 45, poz: [MASA[0], GOZ, MASA[1]], bak: [0, 2.0, MASA[1]], ad: 'Masa arkası · avluya bakış' },
  pano: { fov: 70, poz: SECIM.pano === 'koridor' ? [21.9, GOZ, 3.2] : [MASA[0] - 0.6, GOZ, MASA[1] + 0.8], bak: PY.bak, ad: 'Anahtar panosuna bakış' },
  banko: { fov: 65, poz: [13.6, GOZ, -0.6], bak: [19, 0.9, 8.5], ad: 'Misafir tarafından bankolara bakış' },
  pencere: { fov: 65, poz: [16.6, GOZ, 3], bak: [12, 2.0, 12], ad: 'Misafir koridorunda avlu duvarına bakış' },
  kus: { fov: 40, poz: [48, 54, -44], bak: [1, 0, 9], ad: 'Kuşbakışı (çatısız)' }
};
const G = GORUS[SECIM.gorus] || GORUS.masa;
const kamera = new THREE.PerspectiveCamera(G.fov, innerWidth / innerHeight, 0.1, 400);
kamera.position.set(G.poz[0], G.poz[1], -G.poz[2]);
kamera.lookAt(G.bak[0], G.bak[1], -G.bak[2]);

const ciz = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
ciz.setPixelRatio(1); ciz.setSize(innerWidth, innerHeight);
ciz.shadowMap.enabled = true; ciz.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(ciz.domElement);
document.getElementById('yazi').innerHTML =
  `${SECIM.yazi || G.ad}<small>Kodla kurulmuş taslak maket · 4 Kasım giriş katı planı · Kemal onaylamadı</small>`;
ciz.render(sahne, kamera);
window.hazir = true;

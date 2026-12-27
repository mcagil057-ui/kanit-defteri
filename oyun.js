'use strict';
const ANAHTAR = 'kanitdefteri1';
const ekran = document.getElementById('ekran'), pencere = document.getElementById('pencere'), pencereIc = document.getElementById('pencere-ic');
let kayit = {};
try { kayit = JSON.parse(localStorage.getItem(ANAHTAR)) || {}; } catch (e) { kayit = {}; }
const yaz = () => { try { localStorage.setItem(ANAHTAR, JSON.stringify(kayit)); } catch (e) { /* özel sekmede kayıt kapalı olabilir */ } };
const yeni = () => ({ m: {}, geri: [], ip: [], not: '', sec: [null, null, null], hata: 0, tuyo: 0, sure: 0, bitti: false });
const durum = id => kayit[id] || (kayit[id] = yeni());
const sureYaz = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');

let V = null, D = null, dersAdim = -1, sayac = null;
const kisi = i => KISILER[V.kisiler[i]];
const kisiResim = i => portre(V.kisiler[i]);
// Kitaptaki gibi: cinayeti anlatan ipucu listenin sonunda, kalın yazılı
const ipucuListesi = () => [...V.ipuclari, V.kanit];
// Tablo bölümleri: ws silah×şüpheli, wl silah×yer, ls yer×şüpheli
const satirOge = (b, r) => b === 'ls' ? V.yerler[r] : V.silahlar[r];
const sutunOge = (b, c) => b === 'wl' ? V.yerler[c] : kisi(c);

const paragraf = (a, sinif = '') => a.map(p => `<p${sinif}>${p}</p>`).join('');

/* ---------- Dedektif çantası ---------- */
const CANTA = [
  ['kart', 'Üyelik kartı', 'Gece Nöbeti Dedektifler Cemiyeti’nin 21 numaralı kartı. Kapıları açmaz ama kapıyı açan kişiyi biraz tedirgin eder.'],
  ['sifrehalkasi', 'Şifre halkası', 'İç içe iki pirinç halka. Alfabeyi tersine çevirir: A harfi Z, B harfi Y olur. Şifreli metinlerde Türkçe harfler kullanılmaz.'],
  ['buyutec', 'Büyüteç', 'Küçük yazıları okutur, büyük yalanları gösterir. Sapında kazınmış iki harf var ama yıllar içinde silinmiş.'],
  ['kaset', 'Kaset', 'Eski kayıtları dinletir ve izletir. Bir vakada kaset bulursan başa sarıp yeniden oynatabilirsin.'],
  ['kitap', 'Mors kitabı', 'Nokta ve çizgilerle konuşmayı öğretir. Arasında kurutulmuş bir menekşe duruyor.'],
  ['kahve', 'Bir fincan kahve', 'Hiçbir vakayı çözmez. Yine de onsuz çözülmüş bir vaka bilinmiyor.'],
];
const cantaAc = () => pencereAc(`<h2 id="pencere-ad">Dedektif çantası</h2>${CANTA.map(([s, ad, not]) => `<div class="esya yer">${simge(s)}<div><h3>${ad}</h3><p>${not}</p></div></div>`).join('')}<button class="bas" data-kapat>Çantayı kapat</button>`);

/* ---------- Kaydı yedekle, geri yükle ---------- */
const YEDEK_BAS = 'KANIT1.';
const KARELER = ['ws', 'wl', 'ls'].flatMap(b => [0, 1, 2].flatMap(r => [0, 1, 2].map(c => `${b}:${r}:${c}`)));
const isaretSay = d => Object.keys(d.m).length;
const biteni = k => VAKALAR.filter(v => k[v.id] && k[v.id].bitti).length;
function yedekYaz() {
  const v = {};
  VAKALAR.forEach(({ id }) => {
    const d = kayit[id];
    if (d && (d.bitti || isaretSay(d) || d.sure)) v[id] = [KARELER.map(k => d.m[k] || 0).join(''), d.ip, d.not, d.sec, d.hata, d.tuyo, d.sure, +d.bitti, +!!d.dersBitti];
  });
  return YEDEK_BAS + btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(v))));
}
// Bozuk ya da yabancı bir yazıda null döner; tanımadığı hiçbir şeyi kayda almaz
function yedekOku(yazi) {
  try {
    const t = yazi.replace(/\s+/g, '');
    if (!t.startsWith(YEDEK_BAS)) return null;
    const ham = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.slice(YEDEK_BAS.length)), c => c.charCodeAt(0))));
    const sayi = (x, ust) => Number.isInteger(x) && x >= 0 && x <= ust ? x : 0, sonuc = {};
    VAKALAR.forEach(({ id, ipuclari }) => {
      if (!Object.hasOwn(ham, id)) return;
      const [m, ip, not, sec, hata, tuyo, sure, bitti, ders] = ham[id], d = yeni();
      if (!/^[012]{27}$/.test(m)) throw new Error('tablo');
      KARELER.forEach((k, i) => { if (+m[i]) d.m[k] = +m[i]; });
      d.ip = ip.filter(x => Number.isInteger(x) && x >= 0 && x <= ipuclari.length);
      d.not = String(not).slice(0, 200);
      d.sec = [0, 1, 2].map(i => [0, 1, 2].includes(sec[i]) ? sec[i] : null);
      d.hata = sayi(hata, 9999); d.tuyo = sayi(tuyo, 1); d.sure = sayi(sure, 9999999); d.bitti = bitti === 1; if (ders === 1) d.dersBitti = true;
      sonuc[id] = d;
    });
    return sonuc;
  } catch (e) { return null; }
}
// Yükleme hiçbir vakayı geriye götürmez: ikisinden hangisi ilerideyse o kalır
function yedekBirlestir(gelen) {
  let n = 0;
  Object.entries(gelen).forEach(([id, g]) => {
    const b = kayit[id];
    if (b && (b.bitti || (!g.bitti && isaretSay(b) >= isaretSay(g)))) return;
    kayit[id] = g; n++;
  });
  yaz();
  return n;
}
function yedekAc() {
  const n = biteni(kayit), paylasilir = () => { try { return navigator.canShare && navigator.canShare({ files: [dosya()] }); } catch (e) { return false; } };
  const dosya = () => new File([yedekYaz()], 'kanit-defteri-yedek.txt', { type: 'text/plain' });
  pencereAc(`<h2 id="pencere-ad">Kaydı yedekle</h2>
    <p>İlerlemen yalnızca bu cihazda duruyor. Çözülen vaka: <span id="y-sayi">${n}</span>. Yedeği kendine mesaj atabilir ya da dosya olarak saklayabilirsin.</p>
    <button class="bas" id="y-kopya">Yedeği kopyala</button><button class="duz" id="y-dosya">Dosya olarak kaydet</button>
    <p class="olcu" id="y-durum" role="status"></p>
    <h2 class="ikinci">Geri yükle</h2>
    <p>Kopyaladığın yedeği buraya yapıştır ya da dosyasını seç. Çözdüğün vakalar silinmez.</p>
    <label class="y-alan">Yedek yazısı<textarea id="y-yazi" rows="3" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea></label>
    <button class="bas" id="y-yukle">Geri yükle</button>
    <label class="duz y-sec">Dosyadan seç<input type="file" id="y-sec" accept=".txt,text/plain"></label>
    <p class="olcu" id="y-sonuc" role="status"></p>
    <button class="duz" data-kapat>Kapat</button>`);
  const $ = i => document.getElementById(i), de = (i, t) => { $(i).textContent = t; };
  $('y-kopya').onclick = async () => {
    try { await navigator.clipboard.writeText(yedekYaz()); de('y-durum', 'Yedek kopyalandı. Şimdi bir mesaja ya da nota yapıştır.'); }
    catch (e) { $('y-yazi').value = yedekYaz(); $('y-yazi').select(); de('y-durum', 'Kendiliğinden kopyalanamadı. Yedek aşağıdaki kutuda, oradan kopyala.'); }
  };
  $('y-dosya').onclick = async () => {
    if (paylasilir()) { try { await navigator.share({ files: [dosya()] }); de('y-durum', 'Yedek dosyası paylaşıldı.'); return; } catch (e) { if (e.name === 'AbortError') return; } }
    const a = document.createElement('a'); a.href = URL.createObjectURL(dosya()); a.download = 'kanit-defteri-yedek.txt'; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    de('y-durum', 'Yedek dosyası indirildi.');
  };
  const yukle = t => {
    if (!t.trim()) { de('y-sonuc', 'Önce yedek yazısını yapıştır.'); return; }
    const g = yedekOku(t);
    if (!g) { de('y-sonuc', 'Bu yazı bir Kanıt Defteri yedeği değil ya da eksik kopyalanmış. Kaydın değişmedi.'); return; }
    const k = yedekBirlestir(g);
    anaEkran(); de('y-sayi', biteni(kayit));
    de('y-sonuc', k ? `${k} vaka geri yüklendi. Çözülen vaka: ${biteni(kayit)}.` : 'Bu cihazdaki kayıt zaten yedekle aynı ya da ondan ileride. Bir şey değişmedi.');
  };
  $('y-yukle').onclick = () => yukle($('y-yazi').value);
  $('y-sec').onchange = async e => { const f = e.target.files[0]; if (f) yukle(f.size < 200000 ? await f.text() : 'x'); e.target.value = ''; };
}

/* ---------- Ana ekran ---------- */
function anaEkran() {
  V = null; clearInterval(sayac);
  const biten = VAKALAR.filter(v => kayit[v.id] && kayit[v.id].bitti).length;
  const siradaki = VAKALAR.find(v => !(kayit[v.id] && kayit[v.id].bitti));
  document.title = 'Kanıt Defteri';
  ekran.className = '';
  ekran.innerHTML = `
    <header class="kapak">
      <div class="kapak-yazi"><h1>Kanıt Defteri</h1>
      <p>Üç şüpheli, üç silah, üç yer. Herkes farklı bir yerde ve elinde farklı bir silah var. İpuçlarını oku, tabloyu doldur, katili bul.</p>
      ${siradaki ? `<button class="bas" data-vaka="${siradaki.id}">${biten || kayit[siradaki.id] ? 'Devam et' : 'İlk vakayı birlikte çöz'}</button>` : ''}<div class="kapak-alt"><button class="canta" id="canta">${simge('canta')}Dedektif çantası</button><button class="canta" id="yedek">${simge('yedek')}Kaydı yedekle</button></div></div>
      ${kapakResmi()}
    </header>
    <div class="liste-ad"><h2>Vakalar</h2><span>${biten} / ${VAKALAR.length} çözüldü</span></div>
    <ol class="liste">${VAKALAR.map((v, i) => {
      const d = kayit[v.id];
      const yazi = d && d.bitti ? `Çözüldü ${sureYaz(d.sure)}` : d && Object.keys(d.m).length ? 'Sürüyor' : v.ders ? 'Öğretici' : '';
      return `<li><button data-vaka="${v.id}"><span class="kucuk">${sahne(v.id)}</span><span><span class="ad">${i + 1}. ${v.ad}</span>${yazi ? `<span class="durum${d && d.bitti ? ' bitti' : ''}">${yazi}</span>` : ''}</span></button></li>`;
    }).join('')}</ol>`;
  ekran.querySelectorAll('[data-vaka]').forEach(b => b.onclick = () => { location.hash = b.dataset.vaka; });
  document.getElementById('canta').onclick = cantaAc;
  document.getElementById('yedek').onclick = yedekAc;
}

/* ---------- Vaka ekranı ---------- */
const kisiKart = (k, i) => `<div class="kisi">${kisiResim(i)}<div><h3>${k.ad}</h3><p>${k.not}</p><p>${V.dert[i]}</p>
  <p class="ozellik"><span>${k.yas} yaşında</span><span>${k.boy.toFixed(2).replace('.', ',')} m</span><span>${k.el}</span><span>${k.goz} gözlü</span><span>${k.sac === 'Kel' ? 'Kel' : k.sac + ' saçlı'}</span></p></div></div>`;
const esyaKart = (e, sinif) => `<div class="esya ${sinif}">${simge(e.simge)}<div><h3>${e.ad}</h3><span class="tur">${e.tur}</span><p>${e.not}</p></div></div>`;

function halka() {
  const h = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  return `<div class="halka" role="img" aria-label="Şifre halkası: A harfi Z, B harfi Y olur; alfabe ters çevrilir">${[...h].map((x, i) => `<span>${x}<b>${h[25 - i]}</b></span>`).join('')}</div>`;
}
const MORS = { A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', J: '.---', K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..' };
const morsCiz = k => `<i class="mors">${[...k].map(x => x === '.' ? '<i class="n"></i>' : '<i class="c"></i>').join('')}</i>`;
const cozumKutusu = '<label>Çözdüğün yazı<input id="not" autocomplete="off" autocapitalize="characters" spellcheck="false"></label>';
// İpucunun altındaki ek: şifre, mors, küçük yazı, kaset, ters yazı ya da liste
function ipucuEki(p) {
  if (p.sifre) return `<div class="ek"><strong>${p.sifre}</strong>${halka()}${cozumKutusu}</div>`;
  if (p.mors) return `<div class="ek"><div class="morsyazi">${p.mors.split(' ').map(k => `<span>${[...k].map(h => morsCiz(MORS[h])).join('')}</span>`).join('')}</div>
    <div class="morstablo">${Object.entries(MORS).map(([h, k]) => `<span><b>${h}</b>${morsCiz(k)}</span>`).join('')}</div>${cozumKutusu}</div>`;
  if (p.kucuk) return `<div class="ek"><p class="kucukyazi">${p.kucuk}</p><button class="alet" data-buyutec aria-pressed="false">${simge('buyutec')}<span>Büyüteçle bak</span></button></div>`;
  if (p.kaset) return `<div class="ek"><ol class="bant" aria-live="polite" hidden>${p.kaset.map(x => `<li hidden><b>${x.slice(0, 5)}</b><span>${x.slice(7)}</span></li>`).join('')}</ol><button class="alet" data-kaset>${simge('kaset')}<span>Kaseti oynat</span></button></div>`;
  if (p.ters) return `<div class="ek"><p class="ters">${p.ters}</p></div>`;
  if (p.liste) return `<div class="ek"><ul class="defter">${p.liste.map(x => `<li>${x}</li>`).join('')}</ul></div>`;
  return '';
}
function aletleriBagla() {
  ekran.querySelectorAll('[data-buyutec]').forEach(b => b.onclick = () => {
    const acik = b.previousElementSibling.classList.toggle('acik');
    b.setAttribute('aria-pressed', acik); b.querySelector('span').textContent = acik ? 'Büyüteci kaldır' : 'Büyüteçle bak';
  });
  ekran.querySelectorAll('[data-kaset]').forEach(b => b.onclick = () => {
    const bant = b.previousElementSibling, satirlar = [...bant.children], yazi = b.querySelector('span');
    bant.hidden = false; b.disabled = true; yazi.textContent = 'Kaset dönüyor…';
    satirlar.forEach(x => { x.hidden = true; });
    satirlar.forEach((x, i) => setTimeout(() => {
      x.hidden = false;
      if (i === satirlar.length - 1) { b.disabled = false; yazi.textContent = 'Başa sar ve oynat'; }
    }, 500 + i * 1300));
  });
}
function tabloHtml() {
  const bas = (tip, i, o) => `<button class="bas-simge t${tip}" data-bilgi="${tip}${i}" aria-label="${o.ad}, bilgisini aç">${tip === 's' ? kisiResim(i) : simge(o.simge)}</button>`;
  const kare = (b, r, c) => `<button class="kare${c === 0 ? ' sol' : ''}${r === 0 ? ' ustc' : ''}${c === 2 && b !== 'ws' ? ' sag' : ''}${r === 2 && b !== 'ws' ? ' altc' : ''}" data-k="${b}:${r}:${c}"></button>`;
  const u = [0, 1, 2];
  let h = '<span></span>' + u.map(i => bas('s', i, kisi(i))).join('') + u.map(i => bas('l', i, V.yerler[i])).join('');
  u.forEach(r => { h += bas('w', r, V.silahlar[r]) + u.map(c => kare('ws', r, c)).join('') + u.map(c => kare('wl', r, c)).join(''); });
  u.forEach(r => { h += bas('l', r, V.yerler[r]) + u.map(c => kare('ls', r, c)).join('') + '<span></span>'.repeat(3); });
  return `<div class="tablo">${h}</div>`;
}

// Yatayda soldaki sekmeler; ilk üçü dikteki “Dosya”, son ikisi “İpuçları ve tablo” sayfasına denk
const YSEKME = [['hikaye', 'Hikâye'], ['kisi', 'Kişiler'], ['yer', 'Yer ve silah'], ['ipucu', 'İpuçları'], ['sucla', 'Suçla']];
const yatay = matchMedia('(orientation: landscape) and (min-width: 560px)');
function ySekmeAc(b) {
  ekran.querySelectorAll('[data-y]').forEach(e => e.setAttribute('aria-selected', e.dataset.y === b));
  ekran.querySelectorAll('[data-bolum]').forEach(e => e.classList.toggle('acik', e.dataset.bolum === b));
}
yatay.addEventListener('change', () => { if (V) { altyaziVarsayilan(); dersCiz(); } });
function vakaEkrani(id) {
  V = VAKALAR.find(v => v.id === id); D = durum(id);
  const no = VAKALAR.indexOf(V) + 1;
  document.title = V.ad + ' | Kanıt Defteri';
  ekran.className = 'vaka';
  ekran.innerHTML = `
    <div class="ust"><button id="don">‹ Vakalar</button><span class="sure" id="sure"></span></div>
    <div class="ysekme" role="tablist">${YSEKME.map(([b, ad]) => `<button role="tab" data-y="${b}">${ad}</button>`).join('')}</div>
    <div class="bolum" data-bolum="hikaye"><div class="afis">${sahne(V.id)}</div>
    <h1 class="vaka-ad">${no}. ${V.ad}</h1>
    <div class="giris">${paragraf(V.giris)}</div></div>
    <div class="sekme" role="tablist"><button role="tab" data-sekme="0">Dosya</button><button role="tab" data-sekme="1">İpuçları ve tablo</button></div>
    <div class="iki">
      <section class="sayfa">
        <div class="bolum" data-bolum="kisi"><h2>Şüpheliler</h2>${[0, 1, 2].map(i => kisiKart(kisi(i), i)).join('')}</div>
        <div class="bolum" data-bolum="yer"><h2>Yerler</h2><div class="uclu">${V.yerler.map(e => esyaKart(e, 'yer')).join('')}</div>
        <h2>Silahlar</h2><div class="uclu">${V.silahlar.map(e => esyaKart(e, 'silah')).join('')}</div></div>
      </section>
      <section class="sayfa">
        <div class="bolum" data-bolum="ipucu"><h2>İpuçları ve kanıtlar</h2>
        <ul class="ipuclari">${ipucuListesi().map((p, i, l) => `<li class="ipucu${i === l.length - 1 ? ' son' : ''}"><button data-ip="${i}"><span class="kutu" aria-hidden="true">✓</span><span>${p.t || p}</span></button>${ipucuEki(p)}</li>`).join('')}</ul></div>
        <div class="tabloalan"><h2>Çıkarım tablosu</h2>
        ${tabloHtml()}
        <div class="kose"><p class="altyazi" id="altyazi" aria-live="polite"></p>
        <div class="araclar"><button id="geri">Geri al</button><button id="temizle">Temizle</button><button id="tuyo">Tüyo</button></div></div></div>
        <div class="bolum" data-bolum="sucla"><h2>Suçlama</h2>
        ${[['Kim?', [0, 1, 2].map(kisi)], ['Neyle?', V.silahlar], ['Nerede?', V.yerler]].map(([s, o], n) => `<div class="soru s${n}"><h3>${s}</h3><div class="secenek">${o.map((x, i) => `<button data-sec="${n}:${i}">${n ? simge(x.simge) : kisiResim(i)}${x.ad}</button>`).join('')}</div></div>`).join('')}
        <button class="bas sucla" id="sucla">Suçla</button></div>
      </section>
    </div>`;
  const $ = s => ekran.querySelector(s), $$ = s => ekran.querySelectorAll(s);
  aletleriBagla();
  $('#don').onclick = () => { location.hash = ''; };
  $$('[data-sekme]').forEach(b => b.onclick = () => sekmeAc(+b.dataset.sekme, true));
  $$('[data-y]').forEach(b => b.onclick = () => { sekmeAc(YSEKME.findIndex(x => x[0] === b.dataset.y) > 2 ? 1 : 0); ySekmeAc(b.dataset.y); });
  $$('[data-ip]').forEach(b => b.onclick = () => { const i = +b.dataset.ip; D.ip = D.ip.includes(i) ? D.ip.filter(x => x !== i) : [...D.ip, i]; tazele(); });
  $$('[data-k]').forEach(b => b.onclick = () => kareBas(b.dataset.k));
  $$('[data-bilgi]').forEach(b => b.onclick = () => bilgiAc(b.dataset.bilgi));
  $$('[data-sec]').forEach(b => b.onclick = () => { const [n, i] = b.dataset.sec.split(':').map(Number); D.sec[n] = D.sec[n] === i ? null : i; tazele(); });
  $('#geri').onclick = () => { if (D.geri.length) { D.m = D.geri.pop(); tazele(); } };
  $('#temizle').onclick = () => { hatirla(); D.m = {}; tazele(); altyazi('Tablo temizlendi. “Geri al” ile geri getirebilirsin.'); };
  $('#tuyo').onclick = tuyoAc;
  $('#sucla').onclick = sucla;
  const not = $('#not'); if (not) { not.value = D.not; not.oninput = () => { D.not = not.value; yaz(); }; }
  dersAdim = V.ders && !D.bitti && !D.dersBitti ? 0 : -1;
  sekmeAc(0); tazele(); altyaziVarsayilan(); dersCiz();
  scrollTo(0, 0);
  clearInterval(sayac);
  sayac = setInterval(() => { if (!document.hidden && !D.bitti) { D.sure++; sureGoster(); if (D.sure % 5 === 0) yaz(); } }, 1000);
}
const sureGoster = () => { const s = document.getElementById('sure'); if (s) s.textContent = sureYaz(D.sure); };
function sekmeAc(n, kaydir) {
  ekran.querySelectorAll('[data-sekme]').forEach((b, i) => b.setAttribute('aria-selected', i === n));
  ekran.querySelectorAll('.sayfa').forEach((s, i) => { s.hidden = i !== n; });
  ySekmeAc(n ? 'ipucu' : 'hikaye');
  if (kaydir) { const iki = ekran.querySelector('.iki').getBoundingClientRect().top; if (iki < 0) scrollBy(0, iki - 52); }
}
const altyazi = t => { document.getElementById('altyazi').textContent = t; };
const altyaziVarsayilan = () => altyazi(yatay.matches ? 'Bir dokunuş ✗, iki dokunuş ✓' : 'Kareye bir kez dokun: ✗, iki kez dokun: ✓. Simgeye dokununca bilgisi açılır.');

/* ---------- Tablo ---------- */
const hatirla = () => { D.geri.push({ ...D.m }); if (D.geri.length > 40) D.geri.shift(); };
function kareBas(k) {
  const [b, r, c] = k.split(':'), ad = `${satirOge(b, r).ad} ve ${sutunOge(b, c).ad}`;
  const simdi = D.m[k] || 0;
  hatirla();
  if (simdi === 0) D.m[k] = 1; else if (simdi === 1) D.m[k] = 2; else delete D.m[k];
  altyazi(`${ad}: ${['boş', 'olamaz', 'birlikte'][D.m[k] || 0]}`);
  tazele(); dersBak();
}
function tazele() {
  ekran.querySelectorAll('[data-k]').forEach(e => {
    const k = e.dataset.k, [b, r, c] = k.split(':'), d = D.m[k] || 0;
    e.classList.toggle('var', d === 2);
    e.textContent = d === 2 ? '✓' : d === 1 ? '✗' : '';
    e.setAttribute('aria-label', `${satirOge(b, r).ad}, ${sutunOge(b, c).ad}: ${d === 2 ? 'birlikte' : d === 1 ? 'olamaz' : 'boş'}`);
  });
  ekran.querySelectorAll('[data-ip]').forEach(b => b.setAttribute('aria-pressed', D.ip.includes(+b.dataset.ip)));
  ekran.querySelectorAll('[data-sec]').forEach(b => { const [n, i] = b.dataset.sec.split(':').map(Number); b.setAttribute('aria-pressed', D.sec[n] === i); });
  document.getElementById('geri').disabled = !D.geri.length;
  document.getElementById('temizle').disabled = !Object.keys(D.m).length;
  document.getElementById('sucla').disabled = D.sec.includes(null);
  sureGoster(); yaz();
}
function dogruMu(k) {
  const [b, r, c] = k.split(':').map((x, i) => i ? +x : x);
  return V.cozum.some(([s, w, l]) => b === 'ws' ? w === r && s === c : b === 'wl' ? w === r && l === c : l === r && s === c);
}

/* ---------- Pencereler ---------- */
function pencereAc(html) {
  pencereIc.innerHTML = html;
  pencereIc.querySelectorAll('[data-kapat]').forEach(b => b.onclick = () => pencere.close());
  if (!pencere.open) pencere.showModal();
  pencere.scrollTop = 0;
}
pencere.addEventListener('click', e => { if (e.target === pencere) pencere.close(); });
function bilgiAc(b) {
  const i = +b[1];
  pencereAc((b[0] === 's' ? kisiKart(kisi(i), i) : b[0] === 'w' ? esyaKart(V.silahlar[i], 'silah') : esyaKart(V.yerler[i], 'yer')) + '<button class="bas" data-kapat>Tamam</button>');
}
function tuyoAc() {
  D.tuyo = 1; yaz();
  pencereAc(`<h2 id="pencere-ad">Tüyo</h2><p>${V.tuyo}</p><p id="denet" class="olcu" aria-live="polite"></p><button class="bas" data-kapat>Tamam</button><button class="duz" id="denetle">Tablomda hata var mı?</button>`);
  document.getElementById('denetle').onclick = () => {
    const n = Object.entries(D.m).filter(([k, d]) => (d === 2) !== dogruMu(k)).length;
    document.getElementById('denet').textContent = !Object.keys(D.m).length ? 'Tablon henüz boş.' : n ? `Koyduğun işaretlerden ${n} tanesi yanlış.` : 'Şimdiye kadar koyduğun bütün işaretler doğru.';
  };
}
function sucla() {
  const c = V.cozum[V.katil];
  if (D.sec.every((x, i) => x === c[i])) { D.bitti = true; D.dersBitti = true; dersAdim = -1; dersCiz(); yaz(); sonucAc(); return; }
  D.hata++; yaz();
  pencereAc(`<h2 id="pencere-ad">Kanıtlar tutmuyor</h2><p>Kim, neyle ve nerede sorularından en az birinin cevabı yanlış. Şüpheli avukatını aradı, sen de tablona bir daha bak.</p><button class="bas" data-kapat>Tabloya dön</button>`);
}
function sonucAc() {
  const sira = VAKALAR.indexOf(V), sonraki = VAKALAR[sira + 1];
  pencereAc(`<div class="yakalanan">${kisiResim(V.katil)}<span class="damga" aria-hidden="true">Yakalandı</span></div><h2 id="pencere-ad">Vaka çözüldü</h2>${paragraf(V.son)}
    <table class="sonuc">${V.cozum.map(([s, w, l], i) => `<tr${i === V.katil ? ' class="suclu"' : ''}><td>${kisi(s).ad}</td><td>${V.silahlar[w].ad}</td><td>${V.yerler[l].ad}</td></tr>`).join('')}</table>
    <p class="olcu">Süre ${sureYaz(D.sure)}, ${D.hata ? D.hata + ' yanlış suçlama' : 'hatasız'}, ${D.tuyo ? 'tüyo kullanıldı' : 'tüyosuz'}</p>
    <button class="bas" id="ileri">${sonraki ? 'Sonraki vaka' : 'Vakalara dön'}</button><button class="duz" id="bastan">Bu vakayı baştan çöz</button>`);
  document.getElementById('ileri').onclick = () => { pencere.close(); location.hash = sonraki ? sonraki.id : ''; };
  document.getElementById('bastan').onclick = () => { const id = V.id; pencere.close(); kayit[id] = yeni(); yaz(); vakaEkrani(id); };
}

/* ---------- Öğretici: ilk vaka adım adım ---------- */
const kareler = a => a.k ? [].concat(a.k) : [];
const DERS = [
  { sekme: 0, t: 'Önce dosyayı oku. Boy, göz rengi, kullanılan el, silahın ağırlığı… Hepsi işine yarayacak.' },
  { sekme: 1, k: 'ls:1:0', d: 2, t: 'İlk ipucu: Arka bahçedeki kişi solak. Tek solak Sabiha. İşaretli kareye iki kez dokunup ✓ koy.' },
  { sekme: 1, k: ['ls:1:1', 'ls:1:2', 'ls:0:0', 'ls:2:0'], d: 1, t: 'Her yerde tek kişi var. Demek ki bahçede başkası, Sabiha da başka yerde olamaz. İşaretli dört kareye birer kez dokunup ✗ koy.' },
  { sekme: 1, k: 'ws:2:1', d: 2, t: 'İkinci ipucu: İpek mendil mavi gözlü birinde. O da Kaptan Rıfkı. Buraya ✓ koy. Aynı satır ve sütunu yine ✗ ile kapatabilirsin.' },
  { sekme: 1, k: 'ws:0:0', d: 2, t: 'Üçüncü ipucu: Sabiha’nın elinde telve var. Silahların açıklamasına göre telve cezvede. ✓ koy.' },
  { sekme: 1, k: 'ws:1:2', d: 2, t: 'Geriye tek silah ve tek kişi kaldı: Okey ıstakası Cemal’de. ✓ koy.' },
  { sekme: 1, k: 'ls:2:2', d: 2, t: 'Dördüncü ipucu: Istaka soba başına yaklaşmadı. Istaka Cemal’de olduğuna göre Cemal de orada değil. Ona kapı önü kalıyor. ✓ koy.' },
  { sekme: 1, k: 'ls:0:1', d: 2, t: 'Soba başı da Rıfkı’ya kaldı. ✓ koy. Artık herkesin silahı ve yeri belli.' },
  { sekme: 1, sec: true, t: 'Kalın yazılı son ipucu cinayeti anlatır: Kurbanın ayakkabıları çamurlu. Çamur arka bahçede, orada da cezveyle Sabiha vardı. Üçünü de seçip suçla!' },
];
function dersCiz() {
  document.querySelectorAll('.ders').forEach(e => e.remove());
  ekran.querySelectorAll('.hedef').forEach(e => e.classList.remove('hedef'));
  ekran.classList.toggle('dersli', dersAdim >= 0);
  if (dersAdim < 0) return;
  const a = DERS[dersAdim];
  sekmeAc(a.sekme); if (a.sec) ySekmeAc('sucla');
  const kutu = document.createElement('div');
  kutu.className = 'ders'; kutu.setAttribute('role', 'status');
  kutu.innerHTML = `<div class="ders-ic"><p>${a.t}</p><div><button class="gec">Anlatımı kapat</button>${a.d || a.sec ? '' : '<button class="bas">Devam</button>'}</div></div>`;
  kutu.querySelector('.gec').onclick = () => { D.dersBitti = true; yaz(); dersAdim = -1; dersCiz(); };
  const ileri = kutu.querySelector('.bas'); if (ileri) ileri.onclick = () => { dersAdim++; dersCiz(); };
  kutu.style.setProperty('--dersen', Math.round(ekran.querySelector('.tabloalan').getBoundingClientRect().left - 8) + 'px');
  document.body.append(kutu);
  const isaretli = kareler(a).map(k => ekran.querySelector(`[data-k="${k}"]`));
  isaretli.forEach(e => e.classList.add('hedef'));
  const hedef = a.sec ? ekran.querySelector('.soru') : isaretli[0];
  if (hedef && !yatay.matches) {
    const alan = innerHeight - kutu.offsetHeight, y = hedef.getBoundingClientRect();
    if (a.sec) scrollBy({ top: y.top - 110 }); else if (y.top < 110 || y.bottom > alan - 20) scrollBy({ top: y.top - alan / 2 });
  }
  dersBak();
}
function dersBak() {
  if (dersAdim < 0) return;
  const a = DERS[dersAdim];
  kareler(a).forEach(k => ekran.querySelector(`[data-k="${k}"]`).classList.toggle('hedef', D.m[k] !== a.d));
  if (a.d && kareler(a).every(k => D.m[k] === a.d)) { dersAdim++; dersCiz(); }
}

/* ---------- Yönlendirme ---------- */
function git() {
  document.querySelectorAll('.ders').forEach(e => e.remove()); dersAdim = -1;
  if (pencere.open) pencere.close();
  const id = location.hash.slice(1);
  if (VAKALAR.some(v => v.id === id)) vakaEkrani(id); else { anaEkran(); scrollTo(0, 0); }
}
addEventListener('hashchange', git);
document.addEventListener('visibilitychange', yaz);
git();

/* ---------- Yeni sürüm ---------- */
function surumBildir() {
  if (document.querySelector('.surum')) return;
  const kutu = document.createElement('div');
  kutu.className = 'surum'; kutu.setAttribute('role', 'status');
  kutu.innerHTML = '<span>Yeni sürüm hazır</span><button class="bas">Yenile</button><button class="sonra">Sonra</button>';
  kutu.querySelector('.bas').onclick = () => { yaz(); location.reload(); };
  kutu.querySelector('.sonra').onclick = () => kutu.remove();
  document.body.append(kutu);
}
if ('serviceWorker' in navigator) {
  const sw = navigator.serviceWorker;
  let ilkKurulum = !sw.controller;
  // Yeni sürüm arkada inip devreye girince haber ver; ilk kurulum güncelleme sayılmaz
  sw.addEventListener('controllerchange', () => { if (ilkKurulum) ilkKurulum = false; else surumBildir(); });
  if (location.protocol === 'https:') sw.register('sw.js').catch(() => {});
  // Ana ekrandan açılan oyun arkada açık kalır; her dönüşte yeni sürüm var mı diye bak
  document.addEventListener('visibilitychange', () => { if (!document.hidden) sw.getRegistration().then(r => r && r.update()).catch(() => {}); });
}

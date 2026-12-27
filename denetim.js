// node denetim.js: her vakanın ipuçlarıyla TEK çözümü olduğunu ve yazılan çözümle aynı olduğunu sınar.
const { KISILER, VAKALAR } = require('./vakalar.js');
const P = [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const ac = s => s.replace(/[A-Z]/g, c => String.fromCharCode(155 - c.charCodeAt(0)));
// Her kural bir dünya alır: S(ad)=kişi satırı, W(silah no)=taşıyan satır, L(yer no)=oradaki satır. Satır: {k, ki, w, l, wt, lt}
const dis = r => r.lt === 'Dış mekân', agir = r => r.wt === 'Ağır', enUzun = d => d.r.reduce((a, b) => a.k.boy > b.k.boy ? a : b);
const K = {
  kiraathane: [d => d.L(1).k.el === 'Solak', d => d.W(2).k.goz === 'Mavi', d => d.S('sabiha').w === 0, d => d.W(1).l !== 0],
  vapur: [d => d.S('rifki').l === 1, d => d.L(2).k.sac === 'Kel', d => d.r.every(r => !agir(r) || dis(r)), d => d.S('turgut').w !== 0],
  gazino: [d => d.L(0).k.yas < 35, d => d.r.every(r => r.k.sac !== 'Siyah' || !agir(r)), d => d.S('orhan').l !== 2, d => dis(d.W(0))],
  eczane: [d => d.r.every(r => r.k.goz !== 'Yeşil' || !dis(r)), d => { const b = d.r.map(r => r.k.boy), x = d.W(1).k.boy; return x < Math.max(...b) && x > Math.min(...b); }, d => d.S('fikret').w !== 0, d => d.W(2).l !== 0],
  carsi: [d => d.L(1).k.sac === 'Kızıl' && d.L(1).ki !== 'sabiha', d => d.S('sabiha').w === 0, d => d.L(2).k.el === 'Sağlak', d => d.W(1).l !== 1],
  kosk: [d => d.L(0).k.goz !== 'Mavi', d => dis(d.W(2)), d => d.W(0).k.yas > 60, d => d.L(0).w !== 0],
  tren: [d => d.L(2).k.boy === Math.max(...d.r.map(r => r.k.boy)), d => d.W(0).k.goz !== 'Ela', d => d.S('orhan').l !== 0, d => d.W(2).l !== 1],
  sirk: [d => d.L(1).k.el !== 'Solak', d => d.S('rifki').l !== 0, d => (d.S('rifki').l === 1) !== (d.S('suzan').l === 0), d => d.W(2).l === 0, d => d.W(0).l === 1],
  hamam: [d => d.S('nermin').l === 2, d => d.L(0).k.el === 'Sağlak', d => d.W(1).l === 0, d => !dis(d.W(2))],
  lunapark: [d => d.L(0).k.goz !== 'Yeşil', d => d.L(2).k.yas > 40, d => dis(d.W(1)), d => d.W(2).l !== 0, d => d.W(0).k.boy > d.W(2).k.boy],
  kule: [d => d.r.every(r => r.k.sac !== 'Beyaz' || !agir(r)), d => dis(d.W(0)), d => (d.S('leman').w === 2) !== (d.W(2).l === 2), d => d.S('leman').w === 1],
  muze: [d => d.L(2).k.sac !== 'Kel', d => d.r.every(r => !agir(r) || dis(r)), d => d.W(1).k.yas > 60],
  balikhane: [d => d.r.every(r => r.k.goz !== 'Mavi' || !dis(r)), d => enUzun(d).wt === 'Hafif', d => d.W(1).k.yas !== Math.max(...d.r.map(r => r.k.yas)), d => d.W(0).l !== 1],
  dagoteli: [d => d.r.every(r => r.k.el !== 'Solak' || !agir(r)), d => d.L(0).k.boy > KISILER.perihan.boy, d => d.W(2).l !== 1, d => d.L(2).k.yas < 30],
  radyo: [d => d.L(0).k.goz === 'Yeşil' && d.L(2).ki !== 'fikret', d => d.W(1).l !== 1, d => !dis(d.W(2)), d => d.S('muzeyyen').w !== 0, d => d.W(1).k.el === 'Solak'],
  botanik: [d => d.S('ilyas').w !== 1, d => d.r.every(r => !dis(r) || r.k.el === 'Solak'), d => d.S('nermin').w !== 2, d => d.W(0).l !== 1, d => d.L(0).k.goz === 'Yeşil', d => !dis(d.W(2))],
  satranc: [d => d.L(2).k.boy < d.L(1).k.boy, d => d.W(2).k.yas < d.W(0).k.yas, d => d.S('defne').l !== 0 || d.W(0).l === 0, d => d.W(1).l !== 0, d => d.S('saffet').l !== 2, d => d.S('defne').w !== 1, d => d.S('turgut').l !== 0],
  batik: [d => d.L(0).k.boy < 1.7 && d.L(2).k.goz !== 'Kahverengi', d => d.r.every(r => !agir(r) || dis(r)), d => d.S('suzan').l !== 0, d => d.S('baris').w !== 1],
  matbaa: [d => dis(d.W(2)), d => d.W(0).k.goz !== 'Yeşil', d => d.L(1).k.boy < d.W(0).k.boy],
  dugun: [d => d.S('orhan').w !== 0, d => d.L(0).k.boy > KISILER.gulizar.boy, d => dis(d.W(1)), d => d.L(2).k.goz === 'Ela', d => d.S('gulizar').l !== 1 || d.W(2).l === 1],
  gozlemevi: [d => d.W(2).k.boy === Math.min(...d.r.map(r => r.k.boy)), d => d.L(1).k.yas < 60, d => d.W(0).l !== 0, d => d.S('sabiha').l !== 0],
  okul: [d => d.L(0).k.el === 'Solak' && d.L(2).ki !== 'kadir', d => d.W(1).l !== 0, d => d.W(2).k.goz === 'Yeşil', d => agir(enUzun(d))],
  pastane: [d => d.W(2).k.boy === Math.min(...d.r.map(r => r.k.boy)), d => d.W(2).l !== 0, d => !dis(d.S('leman')), d => !dis(d.W(0)), d => d.L(2).k.el === 'Sağlak'],
  stadyum: [d => d.L(0).k.yas > d.L(1).k.yas, d => !dis(d.S('saffet')), d => d.W(1).k.boy < d.W(2).k.boy, d => d.S('baris').w !== 2, d => !dis(d.W(0))],
  defile: [d => d.L(1).k.el === 'Solak', d => d.S('muzeyyen').w !== 1, d => d.S('fikret').l !== 0, d => d.W(0).k.boy > d.W(1).k.boy, d => (d.W(2).l === 2) !== (d.W(0).l === 0), d => !dis(d.W(1))],
  muzayede: [d => d.W(1).k.sac !== 'Beyaz' && d.W(0).k.boy > d.W(1).k.boy && !dis(d.W(2)), d => d.W(2).l !== 0, d => !dis(d.S('zumrut'))],
  sinema: [d => d.L(1).k.el === 'Solak' && d.L(2).k.boy === Math.min(...d.r.map(r => r.k.boy)), d => d.S('ilyas').l !== 1, d => dis(d.W(1)), d => d.W(2).l !== 0],
  adliye: [d => [d.S('cemal').l === 2, d.S('nermin').l === 2, d.S('nermin').l !== 2].filter(Boolean).length === 1, d => dis(d.W(1)), d => d.S('nermin').w !== 1, d => d.W(0).k.boy > d.W(2).k.boy, d => d.W(0).l !== 0],
  balon: [d => enUzun(d).l !== 0, d => d.S('sakir').l !== 0, d => d.L(2).k.yas < d.L(1).k.yas, d => d.W(1).k.yas > d.W(0).k.yas, d => dis(d.W(2))],
  fener: [d => dis(d.W(2)), d => d.L(0).k.yas < 30, d => d.W(0).l !== 2, d => !agir(d.S('rifki'))],
  karakol: [d => d.L(1).k.boy > d.L(0).k.boy, d => dis(d.S('sabiha')), d => !dis(d.W(2)), d => d.S('leman').w !== 2, d => (d.W(0).l === 2) !== (d.W(1).l === 1)],
};
// Cinayet kanıtının işaret ettiği silah (w) ya da yer (l)
const C = { kiraathane: {l:1}, vapur: {w:0}, gazino: {l:1}, eczane: {l:0}, carsi: {l:2}, kosk: {w:2}, tren: {l:0}, sirk: {l:2}, hamam: {l:1}, lunapark: {l:1}, kule: {l:1},
  muze: {l:2}, balikhane: {l:0}, dagoteli: {w:2}, radyo: {l:0}, botanik: {l:1}, satranc: {l:1}, batik: {w:2}, matbaa: {w:1}, dugun: {l:0}, gozlemevi: {l:1},
  okul: {l:0}, pastane: {w:1}, stadyum: {l:2}, defile: {l:0}, muzayede: {w:2}, sinema: {l:2}, adliye: {l:2}, balon: {w:1}, fener: {l:2}, karakol: {w:2} };
let hata = 0;
for (const v of VAKALAR) {
  const dunyalar = [];
  for (const a of P) for (const b of P) {
    const r = v.kisiler.map((ki, i) => ({ ki, k: KISILER[ki], w: a[i], l: b[i], wt: v.silahlar[a[i]].tur, lt: v.yerler[b[i]].tur }));
    dunyalar.push({ r, S: x => r.find(q => q.ki === x), W: n => r.find(q => q.w === n), L: n => r.find(q => q.l === n) });
  }
  const uyan = ks => dunyalar.filter(d => ks.every(k => k(d)));
  const ks = K[v.id], son = uyan(ks), beklenen = JSON.stringify(v.cozum.map(c => [c[1], c[2]]));
  const tek = son.length === 1 && JSON.stringify(son[0].r.map(r => [r.w, r.l])) === beklenen;
  const fazla = ks.map((_, i) => uyan(ks.filter((_, j) => j !== i)).length === 1 ? i + 1 : 0).filter(Boolean);
  const c = v.cozum[v.katil], kanit = C[v.id].w !== undefined ? c[1] === C[v.id].w : c[2] === C[v.id].l;
  const iyi = tek && kanit && ks.length === v.ipuclari.length;
  if (!iyi) hata++;
  console.log(iyi ? 'TAMAM' : 'HATA ', v.id, 'çözüm sayısı', son.length, fazla.length ? 'gereksiz ipucu: ' + fazla : '', v.ipuclari.filter(i => i.sifre).map(i => ac(i.sifre)).join());
}
process.exit(hata ? 1 : 0);

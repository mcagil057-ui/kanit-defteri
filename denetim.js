// node denetim.js: her vakanın ipuçlarıyla TEK çözümü olduğunu ve yazılan çözümle aynı olduğunu sınar.
const { KISILER, VAKALAR } = require('./vakalar.js');
const P = [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const ac = s => s.replace(/[A-Z]/g, c => String.fromCharCode(155 - c.charCodeAt(0)));
// Her kural bir dünya alır: S(ad)=kişi satırı, W(silah no)=taşıyan satır, L(yer no)=oradaki satır. Satır: {k, ki, w, l, wt, lt}
const dis = r => r.lt === 'Dış mekân', agir = r => r.wt === 'Ağır';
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
};
// Cinayet kanıtının işaret ettiği silah (w) ya da yer (l)
const C = { kiraathane: {l:1}, vapur: {w:0}, gazino: {l:1}, eczane: {l:0}, carsi: {l:2}, kosk: {w:2}, tren: {l:0}, sirk: {l:2}, hamam: {l:1}, lunapark: {l:1}, kule: {l:1} };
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

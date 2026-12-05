/* Kartu tim: klik logo UPI/XCEL (kartu "Dibuat oleh" di panel kiri) membuka kartu anggota tim.
   Nama dan foto masih CONTOH (inisial dan siluet) sampai nama dan foto anggota dikirim: ganti isi TIM di bawah.
   Dipasang di halaman lokasi lewat <script src="../lib/kartu_tim.js">. */
(function(){
'use strict';
const TIM=[
  {n:'Nama Anggota 1',i:'A1',p:'Ketua tim · Kartografer'},
  {n:'Nama Anggota 2',i:'A2',p:'Pengolah ortofoto'},
  {n:'Nama Anggota 3',i:'A3',p:'Pengolah LiDAR dan DTM'},
  {n:'Nama Anggota 4',i:'A4',p:'Survei GNSS'},
  {n:'Nama Anggota 5',i:'A5',p:'Pengembang WebGIS'},
  {n:'Nama Pembimbing',p:'Pembimbing lapangan',foto:'siluet'}
];
const WARNA=['#0f766e','#1971c2','#c2255c','#e8590c','#5f3dc4','#2b8a3e'];
const inisial=n=>n.split(/\s+/).filter(w=>/^[A-Za-z]/.test(w)).map(w=>w[0]).join('').slice(0,2).toUpperCase();
const SILUET='<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="24" r="12" fill="currentColor" opacity=".55"/><path d="M8 60c2-14 12-21 24-21s22 7 24 21z" fill="currentColor" opacity=".55"/></svg>';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const css=`
#ktim{position:fixed;inset:0;z-index:2700;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(8,14,14,.55);backdrop-filter:blur(2px)}
#ktim.on{display:flex}
#ktim .kt-isi{position:relative;width:100%;max-width:560px;max-height:calc(100vh - 32px);overflow:auto;background:var(--panel);color:var(--ink);border-radius:18px;box-shadow:var(--shadow);padding:20px 20px 18px}
#ktim .kt-kepala{display:flex;align-items:center;gap:12px;margin-bottom:4px}
#ktim .kt-kepala img{height:34px;width:auto;border-radius:8px;background:#fff;padding:3px 6px}
#ktim h2{margin:0;font-size:18px;font-weight:800;letter-spacing:-.01em;text-transform:none;color:var(--ink)}
#ktim .kt-sub{margin:2px 0 12px;font-size:12.5px;color:var(--muted)}
#ktim .kt-draf{display:inline-block;margin:0 0 12px;padding:3px 9px;border-radius:99px;background:#fff3bf;color:#7a5b00;font-size:11px;font-weight:800;letter-spacing:.04em}
#ktim ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
#ktim li{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;padding:14px 8px 12px;border:1px solid var(--line);border-radius:14px;background:var(--panel2)}
#ktim .kt-foto{width:72px;height:72px;border-radius:50%;display:grid;place-items:center;color:#fff;font-size:24px;font-weight:800;letter-spacing:.02em;box-shadow:inset 0 0 0 3px rgba(255,255,255,.35)}
#ktim .kt-foto svg{width:60px;height:60px;color:#fff}
#ktim li b{font-size:13px;line-height:1.25}
#ktim li span{font-size:11.5px;line-height:1.3;color:var(--muted)}
#ktim .kt-x{position:absolute;right:10px;top:10px;width:34px;height:34px;border:1px solid var(--line);border-radius:50%;background:var(--panel2);color:var(--ink);font-size:18px;line-height:1;cursor:pointer}
#ktim .kt-x:focus-visible{outline:2px solid var(--hi);outline-offset:2px}
#ktim .kt-kaki{margin:12px 0 0;font-size:11px;color:var(--muted)}
.credit .lk{cursor:pointer}
@media(max-width:520px){#ktim ul{grid-template-columns:repeat(2,1fr)}#ktim .kt-foto{width:60px;height:60px;font-size:20px}}
@media print{#ktim{display:none!important}}`;
document.head.insertAdjacentHTML('beforeend','<style>'+css+'</style>');
/* Jalur logo diambil dari logo di halaman, jadi berkas ini sama untuk halaman lokasi (../logo/) dan halaman di akar (logo/). */
const LK=document.querySelector('header .credit .lk')||document.querySelector('.credit .lk');
const LI=LK?[...LK.querySelectorAll('img')].map(i=>i.getAttribute('src')):[];
const LOGO=[LI.find(s=>/upi/i.test(s))||'../logo/upi.svg',LI.find(s=>/xcel/i.test(s))||'../logo/xcel.webp'];
document.body.insertAdjacentHTML('beforeend',`<div id="ktim" role="dialog" aria-modal="true" aria-labelledby="kt-j"><div class="kt-isi">
<button type="button" class="kt-x" aria-label="Tutup">×</button>
<div class="kt-kepala"><img src="${LOGO[0]}" alt="Logo UPI"><img src="${LOGO[1]}" alt="Logo Tortuga Xcel Dynamics"></div>
<h2 id="kt-j">Tim Magang Berdampak</h2>
<p class="kt-sub">Universitas Pendidikan Indonesia × PT Tortuga Xcel Dynamics · 2026</p>
<span class="kt-draf">CONTOH · NAMA DAN FOTO MENYUSUL</span>
<ul>${TIM.map((a,i)=>`<li><span class="kt-foto" style="background:${WARNA[i%WARNA.length]}">${a.foto==='siluet'?SILUET:esc(a.i||inisial(a.n))}</span><b>${esc(a.n)}</b><span>${esc(a.p)}</span></li>`).join('')}</ul>
<p class="kt-kaki">Foto wajah asli dipasang setelah ada persetujuan tiap anggota.</p>
</div></div>`);
const K=document.getElementById('ktim'),X=K.querySelector('.kt-x');let asal=null;
const buka=()=>{asal=document.activeElement;K.classList.add('on');X.focus();};
const tutup=()=>{K.classList.remove('on');if(asal&&asal.focus)asal.focus({preventScroll:true});};
X.onclick=tutup;K.onclick=e=>{if(e.target===K)tutup();};
addEventListener('keydown',e=>{if(!K.classList.contains('on'))return;if(e.key==='Escape'){e.stopPropagation();tutup();}
  else if(e.key==='Tab'){e.preventDefault();X.focus();}},true);
const logo=LK;
if(logo){logo.title='Lihat tim pembuat';logo.tabIndex=0;logo.setAttribute('role','button');logo.setAttribute('aria-label','Lihat tim pembuat');logo.addEventListener('click',()=>setTimeout(buka,180));
  logo.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')setTimeout(buka,180);});}
window.bukaKartuTim=buka;
})();

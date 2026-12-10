(function(){
'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const HEADER=`<!-- ===== NAVBAR (salin ke semua halaman) ===== -->
<header id="nav" class="sticky top-0 z-50 bg-white px-3 lg:px-14">
 <div class="mx-auto mt-6 max-w-[1600px] rounded-[1.25rem] bg-mist p-4">
  <div class="flex items-center justify-between gap-2">
   <a href="index.html" class="flex shrink-0 items-center gap-2" aria-label="Beranda"><img src="images/logo_horizontal.svg" width="140" height="32" alt="Telkom Indonesia" class="h-8 w-auto" onerror="this.replaceWith(Object.assign(document.createElement('b'),{className:'text-lg font-black',textContent:'Telkom Indonesia'}))"></a>
   <nav aria-label="Navigasi utama" class="mx-auto hidden min-w-0 lg:block"><ul id="dnav" class="flex items-center gap-0"></ul></nav>
   <ul class="hidden shrink-0 items-center gap-0 lg:flex">
    <li><button id="s1" class="nl" aria-label="Cari"><svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path stroke-linecap="round" d="M20 20l-3.5-3.5"/></svg></button></li>
    <li class="dd relative"><button class="nl">Bahasa<svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9l6 6 6-6"/></svg></button>
     <div class="dm absolute right-0 top-12 hidden w-40 pt-2"><div class="rounded-3xl bg-white p-2 shadow-[0_4px_6px_-2px_rgba(16,24,40,.4)]"><a href="#" class="block rounded-lg p-3 text-center hover:bg-mist hover:text-brand">English</a><a href="#" class="block rounded-lg p-3 text-center hover:bg-mist hover:text-brand">Indonesia</a></div></div></li>
   </ul>
   <div class="flex gap-2 lg:hidden">
    <button id="m-s" aria-label="Cari" class="flex h-11 items-center rounded-2xl bg-mist px-3 text-mute active:scale-95"><svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path stroke-linecap="round" d="M20 20l-3.5-3.5"/></svg></button>
    <button id="m-l" class="flex h-11 items-center rounded-2xl bg-mist px-3 text-sm font-bold text-mute active:scale-95">ID</button>
    <button id="m-m" aria-label="Menu" class="flex h-11 items-center rounded-2xl bg-mist px-3 text-mute active:scale-95"><svg class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" d="M4 6h16M4 12h16M4 18h16"/></svg></button>
   </div>
  </div>
 </div>
 <div id="mp" class="fixed inset-x-0 top-[var(--nav-h)] bottom-4 z-50 mx-auto hidden w-[92.5%] overflow-y-auto rounded-3xl bg-white shadow-2xl lg:hidden"></div>
</header>
<div id="bd" class="pointer-events-none fixed inset-0 z-40 bg-black/35 opacity-0 transition-opacity duration-200"></div>

<!-- Modal pencarian -->
<div id="sm" class="fixed inset-0 z-[60] hidden items-start justify-center bg-black/35 px-3 pt-24 lg:pt-28">
 <div class="w-full max-w-[1033px] rounded-3xl bg-white p-6">
  <form id="sf" class="flex gap-4"><div class="relative flex-1"><svg class="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
   <input id="si" type="text" placeholder="Ketik Kata Kunci Pencarian" class="h-11 w-full rounded-2xl border border-gray-300 pl-12 pr-3 text-sm outline-2 outline-transparent focus:border-brand focus:outline-brand-soft"></div>
   <button class="btn-r">Cari</button><button type="button" id="sc" aria-label="Tutup" class="h-11 rounded-2xl bg-mist px-3 text-mute hover:bg-gray-100">&times;</button></form>
  <p id="smsg" class="mt-2 text-sm text-mute">Ketik kata kunci minimal 3 karakter dan klik cari untuk menemukan informasi Anda</p>
  <p class="mt-4 border-b py-3 font-black">Rekomendasi</p>
  <div class="text-mute"><a href="#" class="flex justify-between border-b border-gray-200 py-3 hover:border-brand hover:bg-mist hover:text-brand">Dewan direksi <span>&#8599;</span></a><a href="#" class="flex justify-between border-b border-gray-200 py-3 hover:border-brand hover:bg-mist hover:text-brand">Finansial report <span>&#8599;</span></a><a href="#" class="flex justify-between border-b border-gray-200 py-3 hover:border-brand hover:bg-mist hover:text-brand">Karir <span>&#8599;</span></a><a href="#" class="flex justify-between py-3 hover:bg-mist hover:text-brand">ESG <span>&#8599;</span></a></div>
 </div>
</div>

`,FOOTER=`<footer class="mx-3 my-5 overflow-hidden rounded-[30px] bg-[#1D1D1B] text-white lg:mx-14">
 <div class="mx-auto grid max-w-[1600px] gap-10 p-6 lg:grid-cols-[1.2fr_.8fr_1fr] lg:p-14">
  <div class="flex flex-col gap-6">
   <a href="index.html" class="flex items-center gap-2" aria-label="Beranda"><img src="images/footer-logo.svg" alt="Telkom Indonesia" class="h-12 w-auto max-w-[260px]" onerror="this.replaceWith(Object.assign(document.createElement('b'),{className:'text-2xl font-black',textContent:'Telkom Indonesia'}))"></a>
   <p class="leading-relaxed text-gray-200">Kawasan The Telkom Hub, Gedung Telkom Landmark Tower II, lantai 39, Jl. Jend. Gatot Subroto Kav. 52, Kuningan Barat, Mampang Prapatan, Jakarta Selatan 12710.<br>Phone: (6221) 521 5109<br>Fax: (6221) 522 0500</p>
   <div class="flex gap-3.5"><a href="#" aria-label="Facebook" class="soc">f</a><a href="#" aria-label="Instagram" class="soc">ig</a><a href="#" aria-label="X" class="soc">X</a><a href="#" aria-label="LinkedIn" class="soc">in</a><a href="#" aria-label="YouTube" class="soc">&#9654;</a></div>
   <img src="images/Danantara_Indonesia_white.svg" alt="Danantara Indonesia" class="h-[47px] w-auto self-start" onerror="this.replaceWith(Object.assign(document.createElement('b'),{className:'text-sm',textContent:'Danantara Indonesia'}))">
   <p class="mb-0 flex flex-wrap gap-3"><a href="https://fti.unai.edu/" target="_blank" rel="noopener" class="unai">FTI UNAI &#8599;</a><a href="https://unai.edu/" target="_blank" rel="noopener" class="unai">UNAI Website &#8599;</a></p>
   <p class="mb-0 text-sm text-gray-300">&copy; 2026 Proyek latihan mahasiswa. Bukan situs resmi dan tidak berafiliasi dengan perusahaan mana pun. Teks dan gambar sebagian adalah contoh.</p>
  </div>
  <nav aria-label="Navigasi footer" class="flex flex-col gap-4 lg:border-l lg:border-gray-600 lg:pl-10"><b class="text-sm text-gray-400">HALAMAN PROYEK</b><a href="index.html" class="fl">Home</a><a href="biodata.html" class="fl">Biodata</a><a href="contact_us.html" class="fl">Contact Us</a><a href="posts.html" class="fl">Posts</a><a href="freepage.html" class="fl">Free Page</a><b class="mt-4 text-sm text-gray-400">MENU TELKOM (TAMPILAN CONTOH)</b><a href="#" class="fl">Profil Telkom</a><a href="#" class="fl">Bisnis</a><a href="#" class="fl">Hubungan Investor</a><a href="#" class="fl">Berita</a><a href="#" class="fl">Sustainability</a><a href="#" class="fl">PPID</a><a href="#" class="fl">Karir</a><a href="contact_us.html" class="fl">Hubungi Kami</a><a href="#" class="fl">Peta Situs</a></nav>
  <div class="flex w-full max-w-[320px] flex-col rounded-lg bg-[#232880] p-3"><b class="mb-3 text-sm text-white">ARTIKEL DAN INFORMASI</b>
   <div id="fa" class="h-[26rem] overflow-y-auto rounded-lg bg-[#FCFCFC] px-4"></div></div>
 </div>
</footer>`,FLOAT=`<!-- ===== TOMBOL MELAYANG ===== -->
<div id="fl" class="fixed bottom-[5%] right-[3%] z-40 flex items-end gap-5">
 <div class="relative"><div id="cp" class="absolute bottom-14 right-0 hidden w-[min(320px,90vw)] overflow-hidden rounded-3xl bg-white shadow-[0_4px_6px_-2px_rgba(16,24,40,.4)]">
  <div class="bg-[#E71618] p-4 text-center font-bold text-white">TARA</div><div class="h-52 bg-[#f5f5f5] p-4"><div class="max-w-[85%] rounded-xl rounded-bl-sm bg-gray-200 p-3 text-sm text-gray-700">Halo! Ini hanya tampilan latihan, belum terhubung ke layanan chat.</div></div>
  <div class="flex gap-2 border-t p-3"><input class="min-w-0 flex-1 rounded-lg border px-3 py-2 text-sm" aria-label="Pesan"><button class="fab !h-10 !w-10 !rounded-lg" aria-label="Kirim">&#10148;</button></div></div>
  <button id="cb" class="fab" aria-label="Chat"><svg class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z"/></svg></button></div>
 <div class="relative"><div id="ap" class="absolute bottom-14 right-0 hidden w-60 rounded-3xl bg-white p-4 shadow-[0_4px_6px_-2px_rgba(16,24,40,.4)]">
  <p class="border-b pb-3 text-center text-sm font-bold text-mute">Disabilitas Filter</p>
  <div class="mt-3 flex flex-col gap-3 text-sm font-bold text-ink"><button data-f="f-gray" class="text-left">Konversi Abu-abu</button><button data-f="f-inv" class="text-left">Warna / Klise</button><button data-f="f-con" class="text-left">Penerangan</button><button data-f="f-bold" class="text-left">Pertegas Teks</button><button data-f="f-link" class="text-left">Highlight Links</button><button id="tz" class="text-left">Perbesar Teks</button></div></div>
  <button id="ab" class="fab" aria-label="Aksesibilitas"><svg class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="4.5" r="2"/><path stroke-linecap="round" stroke-linejoin="round" d="M5 8.5l7 1.5 7-1.5M12 10v5m0 0l-3 5m3-5l3 5"/></svg></button></div>
 <button id="up" class="!rounded-full fab hidden" aria-label="Ke atas">&#8593;</button>
</div>`;
const put=(id,h)=>{const e=document.getElementById(id);if(e)e.outerHTML=h};put('site-header',HEADER);put('site-footer',FOOTER);put('site-float',FLOAT);
const cur=(location.pathname.split('/').pop()||'index').replace(/\.html$/,'');document.querySelectorAll('footer nav a.fl[href$=".html"]').forEach(a=>{if(a.getAttribute('href').replace(/\.html$/,'')===cur){a.setAttribute('aria-current','page')}});
const IC=['M4 5a2 2 0 012-2h12v16H6a2 2 0 00-2 2V5zM8 7h6','M4 20V10M10 20V4M16 20v-8M22 20H2','M4 21V5l8-2v18M12 9h8v12M7 9h2M7 13h2M7 17h2','M7 3h8l4 4v14H7zM15 3v4h4M10 12h6M10 16h6','M16 11a3 3 0 100-6 3 3 0 000 6zM8 12a3 3 0 100-6 3 3 0 000 6zM2 20c0-3 3-5 6-5s6 2 6 5M14 15c3 0 8 1 8 5','M5 19c0-8 5-14 15-14 0 10-6 15-14 15M5 19l7-7','M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18','M4 10v4h3l6 4V6L7 10zM17 9a4 4 0 010 6','M6 3h12v14H6a2 2 0 00-2 2V5a2 2 0 012-2zM4 19a2 2 0 002 2h12v-4M9 7h6','M12 21a9 9 0 119-9M12 17a5 5 0 115-5M12 13a1 1 0 100-2 1 1 0 000 2zM13 11l7-7M17 4h3v3','M12 11a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 3-7 8-7M17 21l-3-3a2 2 0 013-3 2 2 0 013 3z','M12 3a2 2 0 100 4 2 2 0 000-4zM5 17a2 2 0 100 4 2 2 0 000-4zM19 17a2 2 0 100 4 2 2 0 000-4zM12 7v4M5 17v-3a2 2 0 012-2h10a2 2 0 012 2v3','M3 9l9-6 9 6zM5 9v9M9 9v9M15 9v9M19 9v9M3 21h18M4 18h16','M12 14a6 6 0 100-12 6 6 0 000 12zM8.5 13L7 22l5-3 5 3-1.5-9','M5 3h14v18H5zM9 8h6M9 12h6M9 16h6','M4 10v10h16V10M3 10l2-6h14l2 6zM3 10a3 3 0 006 0 3 3 0 006 0 3 3 0 006 0M10 20v-5h4v5','M5 21V9l6-3v15M11 10l8 3v8M3 21h18M8 11v2M8 15v2','M12 7a2 2 0 100-4 2 2 0 000 4zM5 15a2 2 0 100-4 2 2 0 000 4zM19 15a2 2 0 100-4 2 2 0 000 4zM9 21v-1a3 3 0 016 0v1M2 21v-1a3 3 0 013-3M22 21v-1a3 3 0 00-3-3','M12 3a6 6 0 100 12 6 6 0 000-12zM12 15v3M8 21h8M9 6c1 1 1 5 0 6M15 6c-1 1-1 5 0 6M6 9h12','M12 3a6 6 0 100 12 6 6 0 000-12zM6 9h12M12 3c-3 3-3 9 0 12M12 15v4M3 20h18M4 20v0M20 20v0','M9 4h6v3H9zM9 5.5H6a1 1 0 00-1 1V20a1 1 0 001 1h5M15 5.5h3a1 1 0 011 1V10M9 12h4M9 16h2M17 21a4 4 0 100-8 4 4 0 000 8zM17 15v2l1 1','M5 5h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1zM4 10h16M8 3v4M16 3v4M8 14h2v2H8z','M5 19a1 1 0 100-2 1 1 0 000 2zM4 11a9 9 0 019 9M4 4a16 16 0 0116 16','M3 10v4a1 1 0 001 1h3l8 4V5L7 9H4a1 1 0 00-1 1zM18 9a4 4 0 010 6M7 15l1 5h3l-1-4','M4 4h16v16H4zM8 9h8M8 13h8M8 17h5','M6 6h12v12H6zM4 4h4v4H4zM16 4h4v4h-4zM4 16h4v4H4zM16 16h4v4h-4z','M12 3a5 5 0 00-4 8 3 3 0 004 2 3 3 0 004-2 5 5 0 00-4-8zM12 13v8M9 21h6M12 8v3','M4 21v-6h5v6M9 21V10h5v11M14 21V4h5v17'];
const M=[
['Profil Telkom',[[8,'Profil dan Sejarah','Profile singkat Telkom indonesia'],[9,'TLKM 30','Telkom Indonesia\'s Transformation Pillars.'],[10,'Direksi dan Komisaris','Struktur direksi dan dewan komisaris Telkom Indonesia.'],[11,'Struktur Perusahaan','Struktur Telkom Indonesia beserta anak perusahaan.'],[12,'Governance (GCG)','Panduan Telkom untuk mewujudkan Good Corporate Governance.'],[13,'Penghargaan','Berbagai pencapaian tertinggi Telkom Indonesia.'],[14,'Anggaran Dasar','Tujuan dan peraturan perusahaan Telkom Indonesia.']]],
['Bisnis',[[8,'Overview','Memperkenalkan solusi menyeluruh untuk kebutuhanmu'],[15,'B2C','Telkomsel'],[16,'B2B Infra','Mitratel, Infranexia, NeutraDc, Telkomsat, Telkom Akses, Telkom Infra'],[17,'B2B ICT','Telkomsel Enterprise, Telkom Metra, Metranet, PINS, Telkom Sigma, Telkom Solution, Digiserve'],[18,'International','Telin, Telkomcel'],[19,'Others','Telkom Property']]],
['Hubungan Investor',[[8,'Overview','Informasi menyeluruh terkait performa TelkomGroup'],[27,'Informasi Saham dan Obligasi','Melihat data dan performa saham'],[20,'Report & Finansial','Baca laporan menyeluruh terkait laporan keuangan TelkomGroup'],[21,'Event & Release','Laporan dan acara terbaru mengenai TelkomGroup'],[22,'Berlangganan','Berlangganan informasi mengenai TelkomGroup']]],
['Berita',[[23,'Berita','Berita terbaru mengenai TelkomGroup dan Anak Perusahaan'],[24,'Artikel','Artikel terbaru mengenai TelkomGroup dan Anak Perusahaan'],[25,'Panduan Logo','Panduan mengenai penggunaan logo Telkom Group']]],
['Sustainability',[[26,'ESG','Kerangka kerja untuk mengukur praktik bisnis yang berkelanjutan dan etis meliputi pilar Lingkungan, Sosial, dan Tata Kelola'],[24,'TJSL','Kontribusi perusahaan terhadap tujuan pembangunan berkelanjutan yang mencakup aspek ekonomi, sosial, dan lingkungan']]],
['PPID',null],['Karir',null],
['Halaman Proyek',[[2,'Home','index.html'],[4,'Biodata','biodata.html'],[3,'Contact Us','contact_us.html'],[1,'Posts','posts.html'],[5,'Free Page','freepage.html']]]];
const ic=i=>`<span class="flex h-6 w-6 shrink-0 items-center justify-center text-brand"><svg class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="${IC[i]}"/></svg></span>`;
const hr=(m,it)=>m[0]==='Halaman Proyek'?it[2]:'#';
const item=(m,it)=>`<a href="${hr(m,it)}" class="di">${ic(it[0])}<span><b class="block text-sm text-ink">${it[1]}</b><span class="block text-sm text-mute">${m[0]==='Halaman Proyek'?'Buka '+it[2]:it[2]}</span></span></a>`;
const chev='<svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9l6 6 6-6"/></svg>';
const bd=$('#bd');
$('#dnav').innerHTML=M.map(m=>m[1]?`<li class="dd relative"><button class="nl text-left leading-tight">${m[0]}${chev}</button><div class="dm absolute left-1/2 top-12 hidden w-80 max-w-[90vw] -translate-x-1/2 pt-3"><div class="max-h-[80dvh] overflow-y-auto rounded-3xl bg-white p-6 shadow-[0_4px_6px_-2px_rgba(16,24,40,.4)]">${m[1].map(it=>item(m,it)).join('')}</div></div></li>`:`<li><a href="#" class="nl">${m[0]}</a></li>`).join('');
$$('#dnav .dd').forEach(li=>{li.addEventListener('mouseenter',()=>bd.classList.replace('opacity-0','opacity-100'));li.addEventListener('mouseleave',()=>bd.classList.replace('opacity-100','opacity-0'))});
// navbar tinggi -> variabel
const nav=$('#nav');const setH=()=>document.documentElement.style.setProperty('--nav-h',nav.offsetHeight+'px');setH();addEventListener('resize',setH);
// panel mobile
const mp=$('#mp');let mo=null;
function panel(t){if(mo===t){mp.classList.add('hidden');mo=null;return}mo=t;mp.classList.remove('hidden');
 mp.innerHTML=t==='m'?'<div class="m-6">'+M.map((m,i)=>m[1]?`<div class="border-b border-gray-300"><button class="ac flex w-full justify-between px-4 py-3.5 text-left font-black text-[#1D2939]" data-i="${i}">${m[0]}${chev}</button><div class="hidden bg-mist px-2 pb-2">${m[1].map(it=>item(m,it)).join('')}</div></div>`:`<div class="border-b border-gray-300"><a href="#" class="block px-4 py-3.5 font-black text-[#1D2939]">${m[0]}</a></div>`).join('')+'</div>':'<div class="m-6"><p class="border-b border-gray-300 pb-3 font-black">Bahasa</p><div class="bg-mist"><a href="#" class="block border-b border-gray-300 px-4 py-3.5 font-black text-mute">English</a><a href="#" class="flex border-b border-brand px-4 py-3.5 font-black text-brand">Indonesia <span class="ml-auto">&#10003;</span></a></div></div>';
 $$('.ac').forEach(b=>b.onclick=()=>{b.nextElementSibling.classList.toggle('hidden');b.querySelector('svg').classList.toggle('rotate-180')})}
$('#m-m').onclick=()=>panel('m');$('#m-l').onclick=()=>panel('l');
// pencarian
const sm=$('#sm');const so=()=>{sm.classList.remove('hidden');sm.classList.add('flex');$('#si').focus()};const sx=()=>{sm.classList.add('hidden');sm.classList.remove('flex')};
$('#s1').onclick=so;$('#m-s').onclick=()=>{mp.classList.add('hidden');mo=null;so()};$('#sc').onclick=sx;sm.onclick=e=>{if(e.target===sm)sx()};
$('#sf').onsubmit=e=>{e.preventDefault();const q=$('#si').value.trim();$('#smsg').textContent=q.length<3?'Ketik kata kunci minimal 3 karakter.':`Pencarian "${q}" hanya demonstrasi (belum ada halaman hasil).`};
addEventListener('keydown',e=>{if(e.key==='Escape'){sx();mp.classList.add('hidden');mo=null}});
// tombol melayang
const tg=(b,p)=>$(b).onclick=()=>{$('#cp').classList.add('hidden');$('#ap').classList.add('hidden');if(p!==null)$(p).classList.toggle('hidden')};
$('#cb').onclick=()=>{const o=$('#cp').classList.contains('hidden');$('#ap').classList.add('hidden');$('#cp').classList.toggle('hidden',!o)};
$('#ab').onclick=()=>{const o=$('#ap').classList.contains('hidden');$('#cp').classList.add('hidden');$('#ap').classList.toggle('hidden',!o)};
$$('[data-f]').forEach(b=>b.onclick=()=>{document.documentElement.classList.toggle(b.dataset.f);b.classList.toggle('text-brand')});
let z=0;$('#tz').onclick=()=>{z=(z+1)%3;document.documentElement.style.fontSize=['100%','112.5%','125%'][z];$('#tz').textContent=z?'Perbesar Lagi / Reset':'Perbesar Teks'};
const up=$('#up');addEventListener('scroll',()=>up.classList.toggle('hidden',scrollY<300),{passive:true});up.onclick=()=>scrollTo({top:0});

// artikel footer
const AR=[['08-12-2026 14:50','BMKG Sediakan Informasi Cuaca dan Iklim untuk Dukung Keselamatan Perjalanan Nataru 2026/2027'],['08-12-2026 14:47','Respons Situasi Keamanan di Papua, Kemenkes Kirimkan 2 Ton Logistik Medis dan Tim Kesehatan'],['08-12-2026 13:54','Kaleidoskop 2026: Indonesia Raih 112 Medali di Asian Games dan Asian Para Games Aichi-Nagoya'],['08-12-2026 09:54','Jaga Kepercayaan Publik pada Kebijakan Energi, Kementerian ESDM Perkuat Sinergi Humas Lintas Sektor'],['08-12-2026 08:46','Tiga Gunung Api Indonesia Berstatus Siaga, Masyarakat Diminta Waspada'],['07-12-2026 10:17','Status Gunung Awu Naik ke Level Siaga, BNPB Minta Pemda Perkuat Kesiapsiagaan'],['06-12-2026 23:02','[HOAKS] Prabowo Tunjuk Kaesang Gantikan Zulhas Menjadi Ketua Satgas Kopdes Merah Putih'],['06-12-2026 10:53','Menkomdigi Minta Tak Sebar Informasi yang Belum Terverifikasi'],['05-12-2026 09:40','Sambut Libur Natal 2026 dan Tahun Baru 2027, BPJT Kementerian PU Siapkan Diskon Tarif Tol 30 Persen'],['04-12-2026 14:29','Menhub Dudy: 127,78 Juta Orang Berpotensi Lakukan Perjalanan pada Nataru 2026/2027']];
const NI='<span class="flex h-[67px] w-[67px] shrink-0 items-center justify-center rounded-full bg-[#2E0F7A]"><svg class="h-9 w-9" viewBox="0 0 36 36"><rect x="3" y="9" width="30" height="20" rx="2" fill="#E5E7EB"/><rect x="7" y="14" width="13" height="9" fill="#4B5563"/><path d="M23 15h7M23 19h7M7 26h22" stroke="#9CA3AF" stroke-width="1.5"/></svg></span>';
$('#fa').innerHTML=AR.map(a=>`<a href="#" class="group flex items-center gap-4 border-b border-dotted border-black py-4 last:border-0">${NI}<span class="min-w-0"><b class="block text-[15px] font-black text-[#232880]">Artikel</b><span class="block text-xs text-[#232880]">${a[0]}</span><span class="mt-1 block text-lg leading-8 text-black transition-colors group-hover:text-[#1A7BAA]">${a[1]}</span></span></a>`).join('');

window.siteIcon=ic;
})();
# Peta Rupabumi dan Toponimi Segmen Sendawar

Peta web satu segmen koridor survei Bangkanai–Melak di sekitar Sendawar (Kecamatan Barong Tongkok, Kabupaten Kutai Barat), 2026.

Pembuat: Yunan Aryagama, Farihin Alwi, Muhammad Fiqia Akbar. Logo Universitas Pendidikan Indonesia (UPI) dan Xcel Dynamics ada di `logo/`.

## Fitur
- **Lapisan**: titik toponimi, nama jalan (label mulai zoom 15), digitasi tutupan lahan, garis digitasi, DTM, citra ortofoto, batas segmen, dan pilihan peta dasar.
- **Toponimi**: pencarian, filter kelompok, popup berfoto, unduhan CSV dan GeoJSON.
- **Periksa**: tanda otomatis untuk nama yang perlu dicek ulang, dengan unduhan CSV.
- **Ukur** jarak dan luas, dihitung di UTM zona 50S.
- **Profil ketinggian** dari DTM, dengan unduhan CSV.
- **3D** (tombol 3D): dibuka tegak lurus, tombol 2D/3D untuk memiringkan. Seret kiri menggeser, seret kanan atau Ctrl/Shift+seret memutar dan memiringkan, roda memperbesar ke kursor; di HP satu jari menggeser, dua jari memperbesar, memutar, dan memiringkan. Ada label nama, tinggi di kursor, pilihan Citra/Warna tinggi/Bayangan relief, dan pembesaran tinggi 1x/2x/3x. Tinggi di luar koridor hanya perkiraan.
- **Cetak** A4 lanskap atau simpan sebagai PDF: peta di kiri, kolom keterangan di kanan, legenda hanya kelas yang tampil. Tema cetak: ikuti tampilan, cerah, atau gelap. Koordinat geografis (WGS 84) ditulis di pita tepi luar peta; bisa ditambah grid tipis atau dimatikan.
- **Skala**: klik bilah skala untuk memilih skala peta atau panjang bilah (perkiraan di layar, 96 dpi); skala pilihan dipakai saat mencetak bila semua titik muat.
- **Menu klik kanan** (ketuk-tahan di HP): zoom ke lapisan, salin koordinat, tinggi DTM, ukur dari sini, buka 3D di sini.
- **Layar pembuka** di setiap pemuatan, animasi dimulai setelah data selesai diolah (peta Kalimantan, koridor, titik), bisa dilewati dengan klik atau Esc.
- **Pulihkan pekerjaan**: posisi, lapisan, filter, popup, ukuran, 3D, dan arah disimpan di peramban dan dipulihkan setelah halaman dimuat ulang. "Mulai baru" atau "Atur ulang tampilan" (tab Tentang) mengembalikan tampilan awal.
- **Arah peta**: seret kompas, klik untuk pilihan arah atau derajat, klik ganda untuk kembali ke utara, Shift+Alt+seret di peta, atau putar dua jari.
- **Popup**: kartu berfoto dengan status pemeriksaan dan tombol aksi; di HP berupa lembar bawah yang bisa diseret.
- Versi lama: `?pembuka=lama`, `?popup=lama`, `?arah=lama`.
- **Tema** cerah dan gelap, dan **Panduan** singkat (tombol di tab Tentang).

Unduhan CSV memakai UTF-8 dengan BOM, pemisah titik koma, dan koma desimal, sesuai Excel berbahasa Indonesia. Untuk perangkat lunak GIS, pakai unduhan GeoJSON.

## Lapisan
| Lapisan | Berkas | Keterangan |
|---|---|---|
| Toponimi | `data/toponimi.geojson`, `foto/` | 76 titik survei 4 September 2026, foto 1280 px dan miniatur 320 px |
| Digitasi | `data/tutupan_lahan.geojson`, `data/garis_digitasi.geojson`, `data/nama_jalan.geojson` | poligon tutupan lahan (dirangkai dari garis + titik label) dan garis digitasi asli |
| DTM | `tiles/dtm/` (ubin PNG zoom 12–17), `data/dtm_tinggi_2m.tif` | warna DTM 6–209 m; GeoTIFF tinggi (cm, UInt16) untuk klik tinggi, profil, dan 3D |
| Citra | `tiles/citra/` (ubin WEBP zoom 13–20) + `tiles/citra/info.json` | ortofoto dipotong sebatas area segmen |
| Batas | `data/area_segmen.geojson`, `data/kotak_segmen.geojson`, `data/koridor.geojson` | area survei di dalam segmen dan letaknya di koridor |
| Kalimantan | `data/kalimantan.geojson` | Batas Kalimantan di layar pembuka: Natural Earth 1:10m Admin-1 (domain publik, naturalearthdata.com), disederhanakan 0,005 derajat. Pada versi ini Kalimantan Utara masih tergabung dalam Kalimantan Timur. |

## Menjalankan
Di komputer Windows, klik dua kali `jalankan_server.bat`, lalu buka http://localhost:8800/. Berkas itu memakai Python, atau Python bawaan QGIS bila Python biasa tidak ada. Tutup jendelanya untuk menghentikan server.

Di tempat lain, pakai server web apa pun, misalnya GitHub Pages. Membuka `index.html` langsung dari disk tidak memuat data karena aturan keamanan browser.

## Kebutuhan peramban
- Peta 2D: Chrome, Edge, Firefox, atau Safari versi terbaru (sekitar 2023 ke atas).
- 3D: WebGL 2 dan dukungan import map. Bila tidak ada, peta 2D tetap jalan.
- Internet dipakai untuk peta dasar (OpenStreetMap, Esri), citra sekitar di 3D (Esri World Imagery), dan font Plus Jakarta Sans dari Google Fonts. Tanpa internet, halaman memakai font sistem dan data sendiri tetap tampil.

## Batasan
- Nama jalan di ubin peta dasar ikut miring saat peta diputar; label sendiri tetap tegak. Zoom kotak mati selama peta diputar.
- `arah.js` menimpa fungsi internal Leaflet 1.9.4; uji ulang bila versi Leaflet diganti.
- Pemulihan pekerjaan hanya berlaku di peramban yang sama.
- Tinggi 3D di luar koridor hanya perkiraan.

## Berkas program
`index.html` (peta utama), `fitur.js` (Periksa, ukur, profil, cetak), `tiga_d.js` (3D), `skala.js` (skala), `menu.js` (menu klik kanan), `pembuka_v2.js` (layar pembuka), `keadaan.js` (pulihkan pekerjaan), `popup_v2.js` (popup), `arah.js` (arah peta), `panduan.js` (panduan), `pembuka.js` (pembuka lama, hanya untuk `?pembuka=lama`).

## Pustaka
Semua disimpan di `lib/`, tanpa CDN.

| Pustaka | Versi | Lisensi |
|---|---|---|
| Leaflet | 1.9.4 | BSD 2-Clause |
| proj4js | 2.9.0 | MIT |
| geotiff.js | 2.1.3 | MIT |
| three.js | 0.160.0 | MIT |

## Catatan revisi 2 (2 Des 2026)
- Judul peta diganti menjadi Peta Rupabumi dan Toponimi Segmen Sendawar.
- Setiap kelas digitasi dan kelompok toponimi punya warna sendiri, dan penanda toponimi memakai ikon.
- Unsur peta ditambahkan di peta: judul, legenda, skala, arah utara, proyeksi WGS 84 / UTM 50S, sumber data, dan tahun.
- Titik 4026 GBI Jemaat Ngenyan Asa (X 359505.7, Y 9976179.9) berada sekitar 6 m di luar batas timur segmen, jadi tidak ditampilkan. Datanya disimpan di `_kerja\titik_luar_segmen_4026.geojson`.

## Catatan revisi 3 (3 Des 2026)
- Ditambahkan: tema cerah/gelap, logo dan nama pembuat, Periksa, ukur, profil, cetak, 3D, dan panduan.
- Tata letak HP dirapikan.
- 3D diganti bergaya Google Earth; ditambahkan skala, menu klik kanan, layar pembuka, dan kartu logo.
- Pembuka, popup, arah peta, dan pemulihan pekerjaan versi baru menjadi bawaan; tata letak cetak memakai kolom keterangan di luar peta.

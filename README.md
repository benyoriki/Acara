# BJSM 2027 — Bogor Jamaican Sound Movement

Website festival + Official Proposal (PDF 17 halaman).
Live: https://benyoriki.github.io/Acara/

## Struktur
```
/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── favicon.svg
    ├── og-cover.jpg
    ├── logo-bjsm.png
    ├── artist-radit-echoman.webp
    ├── artist-king-mas-mus.webp
    ├── artist-dub-kubetu.webp
    ├── artist-steppa-gyal.webp
    ├── artist-westboys.webp
    ├── artist-discopper.webp
    ├── artist-andreas-chrs.webp
    ├── gallery-01.webp  gallery-02.webp  gallery-03.webp
    ├── about-01.webp  about-02.webp  experience.webp
    └── BJSM-2027-Proposal.pdf
```
Semua aset ada langsung di `assets/` (tanpa subfolder).

## Ganti foto (placeholder -> foto asli)
Foto saat ini masih placeholder ilustrasi berlabel "FOTO SEGERA HADIR".
Timpa file di `assets/` dengan **nama yang sama**.
- Foto artis: rasio 4:5 (mis. 800x1000), format `.webp`. Dipotong otomatis berbentuk arch.
- Gallery: rasio 4:3 (mis. 1200x900).

## Data resmi yang belum tersedia
Buka `script.js`, bagian `CONFIG` di atas. Isi `ticketUrl`, `ticketInfo`, `eventTime`, `mapsEmbed`, dan `contacts`.
Bagian yang kosong tetap tersembunyi, jadi tidak ada data karangan.

## Tema Light / Dark
Tombol sun/moon di header. Pilihan disimpan di `localStorage` (`bjsm-theme`).
Kunjungan pertama mengikuti preferensi sistem perangkat.

## Upload ke GitHub Pages
1. Ekstrak ZIP.
2. Buka repositori `Acara`, hapus `index.html`, `style.css`, `script.js`, dan folder `assets` lama.
3. Add file > Upload files, seret `index.html`, `style.css`, `script.js`, `README.md`, dan folder `assets`, lalu Commit.
4. Settings > Pages > Deploy from branch > `main` / root.
5. Tunggu 1-3 menit, buka https://benyoriki.github.io/Acara/ (refresh keras: Ctrl+Shift+R).
6. Tes tombol Download Official Proposal.

Sistem & Developer: benyoriki.com

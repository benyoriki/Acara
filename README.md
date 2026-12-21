# Bogor Jamaican Sound Movement 2027 — Merayakan Hari Baru

Website statis (HTML5 + CSS3 + Vanilla JS). Tanpa backend, tanpa build.

## Struktur
```
index.html
style.css
script.js
assets/
  images/    og-cover.svg, about-1.webp, about-2.webp, experience.webp
  artists/   radit-echoman.webp, king-mas-mus.webp, dub-kubetu.webp,
             steppa-gyal.webp, westboys.webp, discopper.webp, andreas-chrs.webp
  gallery/   01.webp … 06.webp  (dokumentasi resmi acara ini saja)
  icons/     favicon.svg
```

## Mengganti placeholder
Cukup taruh file dengan nama di atas. Script mendeteksinya otomatis; tidak perlu mengubah HTML/CSS.
Foto artis hanya boleh foto asli artis yang bersangkutan.

## Mengisi data yang belum ada
Buka `script.js`, edit blok `CONFIG` di bagian atas:
- `ticketUrl` → tombol GET TICKETS muncul
- `ticketInfo`, `eventTime` → muncul di Event Information
- `mapsEmbed` → peta embed (isi setelah lokasi terverifikasi)
- `contacts` → Instagram, TikTok, WhatsApp, Email, Organizer

Kosong = bagian itu disembunyikan.

## Upload ke GitHub Pages
1. Buat repository baru di GitHub (mis. `bjsm-2027`).
2. Upload seluruh isi folder ini (index.html harus di root repo).
3. Settings → Pages → Source: *Deploy from a branch* → Branch: `main`, folder `/ (root)` → Save.
4. Tunggu 1–2 menit; situs aktif di `https://USERNAME.github.io/bjsm-2027/`.

## Preview WhatsApp (Open Graph)
WhatsApp butuh URL gambar absolut dan lebih andal dengan JPG/PNG. Setelah punya URL final, ganti
`og:image` di `index.html` menjadi mis. `https://USERNAME.github.io/bjsm-2027/assets/images/og-cover.jpg`
(ekspor og-cover.svg ke JPG 1200×630).

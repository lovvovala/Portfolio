# PRD: Web Portfolio Rahma

## 1. Ringkasan
Web portfolio personal yang menampilkan karya desain, web/IT, dan tulisan. Tema modern gradient dengan palet Blue Ocean + Strawberry Matcha. Detail visual ada di `DESIGN.md`.

## 2. Tujuan
- Pengunjung paham siapa Rahma dalam 5 detik.
- Karya mudah dilihat per kategori.
- Ada cara jelas untuk menghubungi.

## 3. Target pengunjung
Dosen, rekruter magang, calon klien, teman kolaborasi.

## 4. Fase
1. **Sekarang:** desain di Google Stitch sampai fix.
2. **Nanti:** dibuat jadi web di Antigravity.

## 5. Halaman
Satu halaman (scroll) + satu halaman detail karya.

| Section | Isi |
|---|---|
| Hero | Nama, peran, foto/avatar, tombol "Lihat karyaku" dan "Hubungi aku" |
| 01 Tentang | Bio singkat, pendidikan (Politeknik Negeri Malang) |
| 02 Skill | Tiga kelompok: Desain, Web & Database, Penulisan |
| 03 Karya | Grid kartu + filter kategori |
| 04 Tulisan | Daftar artikel/karya tulis |
| 05 Kontak | Email, LinkedIn, GitHub, Behance |
| Detail karya | Masalah, peran, proses, hasil, galeri |

## 6. Karya (sesuai CV)
| Karya | Kategori | Peran | Sorotan |
|---|---|---|---|
| ADUIN | Web, Desain | Project Manager, System Analyst & Architect | Tim 5 orang, PostgreSQL, 4 peran pengguna |
| Celengin | Web | Pengembang mandiri | Pencatatan tabungan, masih dikembangkan |
| JokiTech | Web & Database | Database & Backend Programmer | PHP, MySQL, proyek tim |
| EcoPalm Insight | Desain sistem | System & Dashboard Designer | 4 besar dari 11 karya |
| SmartShrimpWaste | Desain sistem | System Architecture Designer | 6 besar dari 18 karya |
| Kampus Energi Adaptif | Tulisan | Lead Researcher & Conceptor | Kerangka konservasi energi |

Karya desain tidak perlu repo: pakai screenshot dan link Figma/Canva (view only).

Detail karya: Masalah, Peranku, Proses, Hasil, Galeri.

## 7. Kebutuhan
- Responsif: mobile 360px sampai desktop.
- Kontras teks minimal 4.5:1.
- Gambar WebP dan lazy load, halaman ringan.
- Filter karya tanpa reload.
- Data karya dan tulisan dipisah dari tampilan supaya gampang ditambah.

## 8. Di luar lingkup versi 1
Login, CMS, komentar, dark mode toggle.

## 9. Perlu kamu siapkan
- [ ] Nama tampil dan bio 2-3 kalimat
- [ ] Foto atau avatar
- [ ] 4-6 karya terbaik + screenshot
- [ ] 2-3 tulisan
- [ ] Link kontak

## 10. Desain dianggap fix kalau
Versi desktop dan mobile semua section sudah ada, warnanya sesuai `DESIGN.md`, teks terbaca, dan kamu puas.

## 11. Prompt untuk Google Stitch
Import `DESIGN.md` dulu, lalu jalankan satu per satu.

**Prompt 1, hero:**
```
Design a desktop portfolio hero for "Rahma", web developer, designer and writer. Follow DESIGN.md. Ocean gradient background with soft pink and matcha glows, giant condensed cream word "PORTFOLIO", a character/photo placeholder in the center overlapping the letters, role labels on both sides, floating glass pill navbar, two buttons "Lihat karyaku" and "Hubungi aku". UI copy in casual Indonesian.
```

**Prompt 2, about dan skill:**
```
Keep the same style. Add section "01 Tentang" on a cream background with photo and short bio, then "02 Skill" with three rounded cards: Desain (pink), Web & Database (sky blue), Penulisan (matcha). No percentage bars.
```

**Prompt 3, karya:**
```
Add section "03 Karya": filter pills (Semua, Desain, Web, Tulisan) and a 3-column grid of project cards with 4:3 thumbnail, category chip, title, one-line description and role.
```

**Prompt 4, tulisan dan kontak:**
```
Add section "04 Tulisan" as a clean list (date, title, reading time, arrow), then "05 Kontak" as a large blue-to-pink gradient panel with email, LinkedIn, GitHub and Behance, plus a simple footer.
```

**Prompt 5, mobile:**
```
Create the mobile version of all sections, single column, hero title 64px, collapsible navbar.
```

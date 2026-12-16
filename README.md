# ⚓ Tactical Naval Combat

## 1. Deskripsi Proyek

Tactical Naval Combat adalah permainan kapal laut berbasis web yang mempertemukan pemain melawan Bot AI (Artificial Intelligence).

Permainan ini dikembangkan menggunakan HTML5, CSS3, dan JavaScript ES6+ dengan menerapkan manipulasi DOM secara dinamis.

Pemain bertugas menghancurkan seluruh kapal milik musuh sebelum seluruh kapal milik pemain dihancurkan oleh Bot AI.

## 2. Fitur Permainan

- Papan permainan berukuran 8 × 8 petak.
- Penempatan kapal secara acak dengan orientasi horizontal dan vertikal.
- Empat jenis kapal dengan total 11 petak.
- Sistem serangan pemain terhadap Bot AI.
- Bot AI memberikan serangan balasan secara otomatis.
- Indikator serangan HIT dan MISS.
- Indikator sisa kapal diperbarui secara otomatis.
- Log pertempuran secara real-time.
- Modal hasil kemenangan dan kekalahan.
- Tombol untuk memulai ulang permainan.

## 3. Teknologi yang Digunakan

- HTML5: Membuat struktur halaman permainan.
- CSS3: Mengatur tampilan dan desain permainan.
- JavaScript ES6+: Mengatur logika dan interaksi permainan.
- DOM Manipulation: Mengubah elemen halaman secara dinamis.
- CSS Grid: Membuat papan permainan.
- Event Delegation: Menangani interaksi pada petak permainan.
- DocumentFragment: Membantu proses pembuatan elemen DOM.

## 4. Struktur Folder

```text
pemweb-lab11-kapal-42530036/
│
├── index.html
├── css/
│   └── style.css
├── js/
│   └── game.js
├── assets/
│   └── images/
│       ├── ship-player.png
│       ├── explosion.png
│       └── splash.png
│      
└── README.md
```

Catatan: Sesuaikan daftar aset dengan file gambar yang benar-benar digunakan dalam proyek.

## 5. Cara Menjalankan Game

1. Download atau clone repository proyek.
2. Buka folder proyek menggunakan Visual Studio Code.
3. Pastikan seluruh file HTML, CSS, JavaScript, dan aset gambar tersedia.
4. Instal ekstensi Live Server jika belum tersedia.
5. Klik kanan pada file `index.html`.
6. Pilih **Open with Live Server**.
7. Permainan akan terbuka melalui browser.

## 6. Cara Bermain

1. Pemain akan melihat dua papan permainan, yaitu Armada Anda dan Radar Musuh.
2. Klik salah satu petak pada Radar Musuh untuk melakukan serangan.
3. Jika tembakan mengenai kapal musuh, hasilnya adalah HIT.
4. Jika tembakan tidak mengenai kapal, hasilnya adalah MISS.
5. Setelah pemain menyerang, Bot AI akan memberikan serangan balasan secara otomatis.
6. Pemain harus menghancurkan seluruh 11 petak kapal musuh untuk memenangkan permainan.
7. Jika seluruh kapal pemain dihancurkan terlebih dahulu, pemain dinyatakan kalah.
8. Gunakan tombol Mulai Ulang Permainan untuk memulai permainan baru.

## 7. Daftar Kapal

| Nama Kapal | Panjang |
|---|---:|
| Kapal Induk (Carrier) | 4 petak |
| Kapal Penjelajah (Cruiser) | 3 petak |
| Kapal Perusak (Destroyer) | 2 petak |
| Kapal Selam (Submarine) | 2 petak |
| **Total** | **11 petak** |


## 8. Implementasi Teknis

Beberapa konsep pemrograman web yang diterapkan dalam proyek ini:

- **DOM Manipulation:** Digunakan untuk membuat dan memperbarui elemen papan permainan.
- **Array dan Matrix:** Digunakan untuk menyimpan posisi kapal dan hasil serangan.
- **Randomization:** Digunakan untuk menentukan posisi kapal secara acak.
- **Event Delegation:** Digunakan untuk menangani klik pada petak permainan.
- **DocumentFragment:** Digunakan untuk membantu menampilkan elemen papan secara efisien.
- **Function:** Digunakan untuk memisahkan proses permainan menjadi beberapa bagian agar kode lebih terstruktur.

## 9. Identitas Pengembang

- Nama: Zintia Adella
- NIM: 42530036
- Kelas: Pagi
- Program Studi: Teknologi Informasi
- Mata Kuliah: Pemrograman Web
- Praktikum: Pertemuan 11

---

**Tactical Naval Combat — Pemrograman Web 2026**
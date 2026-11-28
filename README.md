# A Little Coffee Journal

Website surat digital bertema coffee journal / vintage scrapbook.

## Isi folder

```text
coffee-letter-website/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── bgmusic.mp3
    └── photos/
        ├── photo-1.jpg
        ├── photo-2.jpg
        ├── photo-3.jpg
        ├── photo-4.jpg
        └── photo-5.jpg
```

## 1. Memasukkan foto

Ganti file foto placeholder dengan lima foto perjalananmu. Gunakan nama dan format berikut:

- `photo-1.jpg`
- `photo-2.jpg`
- `photo-3.jpg`
- `photo-4.jpg`
- `photo-5.jpg`

Simpan semuanya di `assets/photos/`. Kalau foto kamu berformat PNG atau WebP, ubah juga ekstensi pada atribut `src` di `index.html`.

## 2. Memasukkan background music

Simpan file musik dengan nama persis `bgmusic.mp3` di dalam folder `assets/`.

```text
assets/bgmusic.mp3
```

Musik baru akan mulai setelah pengunjung menekan tombol **Brew a cup** pada opening. Ini mengikuti aturan autoplay browser. Tombol play/pause tersedia di kanan atas halaman.

Pastikan kamu punya hak atau izin untuk menggunakan file musik yang dipilih.

## 3. Memasukkan link YouTube

Buka `script.js`, cari baris:

```js
const YOUTUBE_UNLISTED_URL = "";
```

Masukkan URL video unlisted di antara tanda kutip, contohnya:

```js
const YOUTUBE_UNLISTED_URL = "https://www.youtube.com/watch?v=VIDEO_ID";
```

Tombol di bagian akhir akan otomatis mengarah ke video tersebut.

## 4. Menjalankan website di komputer

Cara paling mudah:
1. Ekstrak ZIP.
2. Buka folder `coffee-letter-website`.
3. Klik dua kali `index.html`.

Untuk pengalaman yang lebih konsisten, kamu juga bisa membuka folder tersebut di VS Code lalu menjalankannya menggunakan ekstensi Live Server.

## 5. Upload ke GitHub Pages

1. Login ke GitHub dan buat repository baru, misalnya `coffee-letter`.
2. Upload seluruh isi folder `coffee-letter-website` ke root repository. Pastikan `index.html` berada langsung di root, bukan di dalam folder tambahan.
3. Buka **Settings → Pages**.
4. Pada bagian **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
6. Tunggu proses deployment selesai. GitHub akan memberikan URL website di halaman Pages.

Setiap perubahan yang kamu push ke branch `main` akan diperbarui melalui GitHub Pages.

## Catatan

- Jangan mengubah nama file foto atau musik kecuali kamu juga memperbarui path di `index.html`.
- Website ini memakai HTML, CSS, dan JavaScript biasa; tidak memerlukan framework atau proses build.
- Google Fonts memerlukan koneksi internet. Jika font gagal dimuat, website tetap memakai font cadangan.
- File audio dan foto harus ikut di-upload ke repository agar tampil di website.

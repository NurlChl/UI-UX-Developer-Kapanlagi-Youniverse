# News Website – Proyek React

Proyek ini merupakan **website portal berita** yang dibuat menggunakan **React (Vite)**.
Desain website ini terinspirasi dari portal berita modern seperti **Merdeka.com** dan **Liputan6**.

Website ini memiliki beberapa halaman dan komponen utama seperti:

* Halaman **Homepage** dengan berbagai section berita
* Halaman **Detail Artikel**
* Sidebar berisi **Berita Terpopuler** dan **Berita Terkini**
* Section **Berita Terkait**
* Section **Video Pilihan Hari Ini**
* Banner **Special Content**

---

# Teknologi yang Digunakan

Proyek ini dibangun menggunakan teknologi berikut:

* React
* Vite
* JavaScript (ES6)
* CSS (Inline Style)
* React Router DOM

---

# Struktur Proyek

Berikut struktur folder utama dalam proyek ini:

```text
src
 ├ assets
 │   └ gambar, icon, dan thumbnail
 │
 ├ components
 │   ├ Navbar.jsx
 │   ├ CategoryMenu.jsx
 │   ├ TrendingSection.jsx
 │   ├ HeadlineBanner.jsx
 │   ├ MainNewsSection.jsx
 │   ├ AdvertorialSection.jsx
 │   ├ VideoSection.jsx
 │   ├ GoldNewsSection.jsx
 │   ├ VideoNewsGrid.jsx
 │   ├ CategoryNewsSection.jsx
 │   ├ PhotoChoiceSection.jsx
 │   ├ SectionCategory.jsx
 │   ├ VideoGrid2.jsx
 │   └ Footer.jsx
 │
 │   └ DetailPages
 │       ├ DetailPage.jsx
 │       ├ PopularNews.jsx
 │       ├ LatestNews.jsx
 │       ├ ArticleFooter.jsx
 │       ├ ExtraContent.jsx
 │       └ RelatedNews.jsx
 │       └ ArticleFooter.jsx
 │
 ├ App.jsx
 ├ main.jsx
 └ index.css
```

---

# Cara Menjalankan Proyek

Ikuti langkah-langkah berikut untuk menjalankan proyek di komputer lokal.

## 1. Clone Repository

Buka terminal kemudian jalankan perintah berikut:

```bash
git clone https://github.com/username/news-website.git
```

Setelah itu masuk ke folder proyek:

```bash
cd news-website
```

---

## 2. Install Dependencies

Install semua package yang dibutuhkan dengan perintah berikut:

```bash
npm install
```

Perintah ini akan menginstall dependency seperti:

* React
* React Router DOM
* Vite

---

## 3. Menjalankan Server Development

Untuk menjalankan proyek, gunakan perintah:

```bash
npm run dev
```

Jika berhasil, terminal akan menampilkan alamat seperti berikut:

```text
Local: http://localhost:5173/
```

Buka alamat tersebut di browser.

---

# Demo Website

Website ini juga dapat diakses secara online melalui link berikut:

https://ui-ux-developer-kapanlagi-younivers.vercel.app/

---

# Routing Halaman

Proyek ini menggunakan **React Router DOM** untuk navigasi halaman.

Contoh routing di file `App.jsx`:

```jsx
<Routes>
  <Route path="/" element={<HomePage />} />
  <Route path="/detail" element={<DetailPage />} />
</Routes>
```

Penjelasan:

| Route     | Fungsi                   |
| --------- | ------------------------ |
| `/`       | Halaman utama (Homepage) |
| `/detail` | Halaman detail artikel   |

---

# Fitur Website

Beberapa fitur yang tersedia pada website ini:

* Tampilan portal berita modern
* Halaman detail artikel
* Sidebar berita populer dan terkini
* Section video berita
* Section berita terkait
* Banner special content
* Tombol share (Facebook, Twitter, WhatsApp)
* Tags berita
* Informasi tim redaksi

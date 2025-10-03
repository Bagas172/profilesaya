// script.js - interaksi dasar: mobile nav, smooth scroll, tahun otomatis

document.addEventListener('DOMContentLoaded', function () {
  // Ambil elemen penting dari DOM
  const burger = document.getElementById('burger');  // tombol hamburger menu (mobile)
  const nav = document.querySelector('.nav');        // elemen navigasi utama
  const navList = document.getElementById('navList');// daftar menu navigasi

  // ========== TOGGLE MOBILE NAV ==========
  // Saat tombol burger diklik, navigasi akan dibuka/ditutup
  burger && burger.addEventListener('click', function () {
    const expanded = this.getAttribute('aria-expanded') === 'true';
    // update atribut aria-expanded untuk aksesibilitas
    this.setAttribute('aria-expanded', String(!expanded));
    // toggle class .open pada .nav -> CSS yang akan menampilkan/menyembunyikan menu
    nav.classList.toggle('open');
  });

  // ========== SMOOTH SCROLL ==========
  // Tambahkan efek scroll halus ketika klik link dengan href="#..."
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') return; // kalau kosong, abaikan
      const el = document.querySelector(href);
      if (!el) return; // kalau tidak ada elemen target, abaikan

      e.preventDefault(); // hentikan perilaku default (langsung lompat)
      el.scrollIntoView({ behavior: 'smooth', block: 'start' }); // scroll halus

      // Jika menu mobile sedang terbuka, tutup setelah klik
      if (nav.classList.contains('open')) {
        nav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // ========== FOOTER YEAR ==========
  // Ambil elemen dengan id="year" di footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  // -> otomatis menampilkan tahun saat ini (misalnya "2025")

  // ========== CONTACT FORM ==========
  // Tangani submit form (demo saja, tidak benar-benar kirim data)
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault(); // cegah reload halaman
      alert('Terima kasih — pesan Anda telah dikirim (demo).');
      contactForm.reset(); // kosongkan kembali form
    });
  }
});

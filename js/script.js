document.addEventListener('DOMContentLoaded', function () {
  // Initialize AOS
  AOS.init({
    duration: 1000,
    once: true, // Animation happens only once
  });

  // === Dictionary for Language Translation ===
  const translations = {
    en: {
      nav_title: 'Class 11-3',
      hero_title: 'Our Unforgettable Journey',
      hero_subtitle: 'A collection of memories from Class 11-3.',
      structure_title: 'Class Structure',
      structure_subtitle: 'The great people behind the scenes.',
      wali_kelas: 'Homeroom Teacher',
      ketua_kelas: 'Class President',
      wakil_ketua_kelas: 'Vice President',
      members_title: 'Class Members',
      album_title: 'Photo Album',
      album_subtitle: 'Unforgettable moments captured.',
      photo_desc_1: 'Clothes for the fashion show made by the class',
      photo_desc_2: 'Farewell gift for our beloved homeroom teacher',
      photo_desc_3: 'School study tour moment to Bali',
      photo_desc_4: 'School study tour moment to Bali with classmates',
      photo_desc_5: 'Our P5 class project exhibition semester 2',
      photo_desc_6: 'Our P5 class project result semester 1',
      photo_desc_7: 'Moments of togetherness while working on the P5 project',
      photo_desc_8: 'Regional traditional clothing fashion show moment during class meeting',
      soon_title: 'Coming Soon!',
      soon_subtitle: 'The 12th-grade memory album will be here soon.',
      soon_card_title_1: 'Class 12',
      soon_card_desc_1: 'A memory album from the unforgettable final years of high school.',
      soon_card_title_2: 'Special Moments',
      soon_card_desc_2: 'Precious experiences leading up to graduation and future preparations.',
      soon_card_title_3: 'More to Come',
      soon_card_desc_3: 'And many more beautiful memories to share.',
      soon_text: 'Stay tuned for more updates!',
      footer_text: 'Class of 11-3. Made with love.',
      load_more: 'Load More...',
      read_more: 'Read more',
      show_less: 'Show less',
    },
    id: {
      nav_title: 'Kelas 11-3',
      hero_title: 'Perjalanan Tak Terlupakan Kami',
      hero_subtitle: 'Kumpulan kenangan dari Kelas 11-3.',
      structure_title: 'Struktur Kelas',
      structure_subtitle: 'Orang-orang hebat di balik layar.',
      wali_kelas: 'Wali Kelas',
      ketua_kelas: 'Ketua Kelas',
      wakil_ketua_kelas: 'Wakil Ketua Kelas',
      members_title: 'Anggota Kelas',
      album_title: 'Album Foto',
      album_subtitle: 'Momen yang tak akan terlupakan.',
      photo_desc_1: 'Pakaian untuk peragaan busana yang dibuat oleh kelas',
      photo_desc_2: 'Kado perpisahan untuk wali kelas tercinta kita',
      photo_desc_3: 'Momen study tour sekolah ke Bali',
      photo_desc_4: 'Momen study tour sekolah ke Bali dengan teman sekelas',
      photo_desc_5: 'Pameran proyek P5 kelas kami semester 2',
      photo_desc_6: 'Hasil proyek P5 kelas kami semester 1',
      photo_desc_7: 'Momen kebersamaan saat mengerjakan proyek P5',
      photo_desc_8: 'Momen Fashion Show baju adat daerah saat classmeeting',
      soon_title: 'Segera Hadir!',
      soon_subtitle: 'Album kenangan kelas 12 akan segera hadir di sini.',
      soon_card_title_1: 'Kelas 12',
      soon_card_desc_1: 'Album kenangan dari masa-masa akhir SMA yang tak terlupakan.',
      soon_card_title_2: 'Momen Spesial',
      soon_card_desc_2: 'Pengalaman berharga menjelang kelulusan dan persiapan masa depan.',
      soon_card_title_3: 'Lebih banyak lagi',
      soon_card_desc_3: 'Dan masih banyak lagi kenangan indah yang akan kami bagikan.',
      soon_text: 'Nantikan terus pembaruan selanjutnya!',
      footer_text: 'Kelas 11-3. Dibuat dengan cinta.',
      load_more: 'Selengkapnya...',
      read_more: 'Selengkapnya',
      show_less: 'Sembunyikan',
    },
  };

  // Dictionary for Class Members
  const dataSiswa = [
    {
      namaLengkap: 'Achmad Davin Dian R.',
      namaPanggilan: 'Ong',
      foto: 'img/person/cropped/ong.jpg',
      pesan: 'aku kira aku no 1 di hati nya <br /> ternyata aku no 1 di arsip chat nya',
    },
    {
      namaLengkap: 'Ahmad Iqbal Maulana',
      namaPanggilan: 'Iqbal',
      foto: 'img/person/cropped/Iqbal.jpg',
      pesan: 'Cihuy', // Contoh pesan singkat
    },
    {
      namaLengkap: 'Alfa Raka Aditia A.',
      namaPanggilan: 'Raja Manok',
      foto: 'img/person/cropped/Rakaa.jpg',
      pesan: 'Aku distributor manuk ternama ndok manding, sing minat pc wae!',
    },
    // ... Tambahkan siswa lainnya ...
    {
      namaLengkap: 'Annisa Dwinov',
      namaPanggilan: 'Annisa',
      foto: 'img/person/cropped/Anisa.jpg',
      pesan: 'hidup itu berjalan, tapi kalau kamu cape naik gojek aja',
    },
    {
      namaLengkap: 'Anugerah Aji Nugroho',
      namaPanggilan: 'Aji',
      foto: 'img/person/cropped/Aji.jpg',
      pesan: 'Love you all especially bu puspa😘🥰',
    },
    {
      namaLengkap: 'Aura Anggun Dwita K.',
      namaPanggilan: 'Anggun',
      foto: 'img/person/cropped/Aura anggun.jpg',
      pesan: 'This is not the end, only a new beginning.', // Contoh pesan singkat
    },
    {
      namaLengkap: 'Danizha Eka Wahyu A',
      namaPanggilan: 'Danizz',
      foto: 'img/person/cropped/Daniss ucull.jpg',
      pesan: 'bermimpilah setinggi langit, jika jatuh kau akan jatuh diantara bintang-bintang. anjayy geloo, kelass banget gk gua?? yareuu~',
    },
    // ... Tambahkan siswa lainnya ...
    {
      namaLengkap: 'Devita Bunga F.',
      namaPanggilan: 'Devita',
      foto: 'img/person/cropped/Devita.jpg',
      pesan: 'Semoga tahun depan menjadi tahun lalu',
    },
    {
      namaLengkap: 'Dyka Adyanata',
      namaPanggilan: 'Bedog',
      foto: 'img/person/cropped/bedok.jpg',
      pesan: 'tolong sing jenengane rama, mas e luwih diperhatekno maneh nggeh',
    },
    {
      namaLengkap: 'Fawas Maulana',
      namaPanggilan: 'Pawas',
      foto: 'img/person/cropped/Pawas.jpg',
      pesan: 'jangan lupa bernapas', // Contoh pesan singkat
    },
    {
      namaLengkap: 'Herdiana Indra R.',
      namaPanggilan: 'Anaa',
      foto: 'img/person/cropped/Anaa.jpg',
      pesan: 'Selamat berjuang, Suksess!!',
    },
    // ... Tambahkan siswa lainnya ...
    {
      namaLengkap: 'Jihad Akhbar',
      namaPanggilan: 'Jidat',
      foto: 'img/person/cropped/jihad.jpg',
      pesan: 'Lek aku ilang berarti aku ngising',
    },
    // ... Tambahkan siswa lainnya ...
    {
      namaLengkap: 'Mochammad Rifqi P.',
      namaPanggilan: 'Celo',
      foto: 'img/person/cropped/celo.jpg',
      pesan: 'Yookk tarek lemboo!!',
    },
    // ... Tambahkan siswa lainnya ...
    {
      namaLengkap: 'Muhammad Akmalul J.',
      namaPanggilan: 'Jamal',
      foto: 'img/person/cropped/Aloel.jpg',
      pesan: 'Pembalasan selalu ada di akhir, kalo belum dibalas berarti belum berakhir. Pengalaman bukan pada puncaknya, akan tetapi pada perjalanannya',
    },
    {
      namaLengkap: 'Muhammad Diaz Alifi',
      namaPanggilan: 'Pecik',
      foto: 'img/person/cropped/Diaz.jpg',
      pesan: 'Allah tidak akan menguji hambanya diluar batas kemampuannya. <br /> (Q.S AL-Baqarah:286)',
    },
    // ... Tambahkan siswa lainnya ...
    {
      namaLengkap: 'Muhammad Fauzan Eka P.',
      namaPanggilan: 'Paujan',
      foto: 'img/person/cropped/Fauzan.jpg',
      pesan: 'Berharap berlebihan kepada manusia adalah kebodohan',
    },
    // ... Tambahkan siswa lainnya ...
    {
      namaLengkap: 'Muhammad Khoirul Ibadi',
      namaPanggilan: 'Ibad',
      foto: 'img/person/cropped/Ibad.jpg',
      pesan: 'jangan lupa sekolah di SMAN1BA',
    },
    {
      namaLengkap: 'Muhammad Utbah',
      namaPanggilan: 'M.U',
      foto: 'img/person/cropped/cute-anime-girl-6.gif',
      pesan: '俺はショートヘアでメガネをかけている日本の女の子が好き。超かわいい >//<',
      customClass: 'custom-utbah-card', // Custom class untuk styling khusus
      customBorderImg: 'img/person/cropped/Ma Logo.png', // Gambar border khusus
    },
    {
      namaLengkap: 'Natasya Saharani',
      namaPanggilan: 'Tasya',
      foto: 'img/person/cropped/Tasya.jpg',
      pesan: 'SEMANGATTT TEMAN-TEMANNN!!! <br /> setelah lulus kita muncakkk',
    },
    // ... Tambahkan siswa lainnya ...
    {
      namaLengkap: 'Natasya Aulia Kuswanto',
      namaPanggilan: 'Nata',
      foto: 'img/person/cropped/Nataa.jpg',
      pesan: 'Ribs',
    },
    // ... Tambahkan siswa lainnya ...
    {
      namaLengkap: 'Nazwa Ardyah Cahyani',
      namaPanggilan: 'Icaa',
      foto: 'img/person/cropped/Icaa imyutt.jpg',
      pesan: 'jangan terlalu baik untuk semua orang, cintailah dan hargailah dirimu sendiri',
    },
    {
      namaLengkap: 'Nazwa Putri Rahmania',
      namaPanggilan: 'Nia',
      foto: 'img/person/cropped/Niaa.jpg',
      pesan: 'mulut yang kau pakai berdoa itu adalah mulut yang sama ketika kau menghina orang. lantas bagaimana ceritanya doamu bisa terkabul?',
    },
    // ... Tambahkan siswa lainnya ...
    {
      namaLengkap: 'Novam Tri Yulianto',
      namaPanggilan: 'Opam',
      foto: 'img/person/cropped/Novam.jpg',
      pesan: 'Ibarat e wong ngising, sesungguhnya setelah kesulitan (ngeden) tiada hal lain selain kemudahan (wes metu)!',
    },
    // ... Tambahkan siswa lainnya ...
    {
      namaLengkap: 'Rama Bagus A. M.',
      namaPanggilan: 'Hankok/Ramtod',
      foto: 'img/person/cropped/Rama.jpg',
      pesan: '—Have a cup of coffee',
    },
    {
      namaLengkap: 'Rizky Raditya Akbar A. M.',
      namaPanggilan: 'Rizky',
      foto: 'img/person/cropped/Radit.jpg',
      pesan: 'Semoga semua jadi orang yang sukses',
    },
    // ... Tambahkan siswa lainnya ...
    {
      namaLengkap: 'Saptiani Agustin S.',
      namaPanggilan: 'Anii',
      foto: 'img/person/cropped/Anieehh.jpg',
      pesan: 'Terima kasih atas cerita,tawa dan perjuangan bersama selama ini. Sampai jumpa di kesuksesan masing-masing dan jangan pernah asing yaa!!',
    },
    // ... Tambahkan siswa lainnya ...
    {
      namaLengkap: 'Satriya Haryo N.',
      namaPanggilan: 'Satria',
      foto: 'img/person/cropped/Satriya.jpg',
      pesan: 'Kalimat/Pesan Anda',
    },
    {
      namaLengkap: 'Sony Kurniawan',
      namaPanggilan: 'Sontol',
      foto: 'img/person/cropped/sonee.jpg',
      pesan: 'Thank you for the past 2 years, the most memorable impression was during the study tour when I was with my friends. Thank you, love you all. ',
    },
    // ... Tambahkan siswa lainnya ...
    {
      namaLengkap: 'Wildan Bima Firdaus A.',
      namaPanggilan: 'Bima',
      foto: 'img/person/cropped/Bima.jpg',
      pesan: 'Kalo badainya semakin kuat, tunjukin kalo kita lebih hebat💪.',
    },
    // ... Tambahkan siswa lainnya ...
    {
      namaLengkap: 'Yurinda Elisiana',
      namaPanggilan: 'Yuyun',
      foto: 'img/person/cropped/Yuyunn.jpg',
      pesan: 'demi unke?',
    },
    // ... pastikan totalnya 33 untuk menguji
  ];

  // === PENGATURAN UNTUK SISTEM DAFTAR SISWA DINAMIS ===
  const studentsContainer = document.getElementById('anggota-kelas-container');
  const loadMoreBtn = document.getElementById('load-more-btn');

  const STUDENTS_PER_PAGE = 6; // Tampilkan 10 siswa per halaman
  const QUOTE_MAX_LENGTH = 80; // Maksimum karakter pesan sebelum disingkat
  let currentPage = 1;

  // Fungsi untuk menampilkan siswa berdasarkan halaman
  function displayStudents() {
    // Hitung siswa mana yang akan ditampilkan
    const startIndex = (currentPage - 1) * STUDENTS_PER_PAGE;
    const endIndex = currentPage * STUDENTS_PER_PAGE;
    const studentsToShow = dataSiswa.slice(startIndex, endIndex);

    let memberHTML = ''; // Siapkan string HTML

    studentsToShow.forEach((siswa, index) => {
      let quoteHTML = '';
      // Cek jika siswa punya pesan dan tidak kosong
      if (siswa.pesan && siswa.pesan.trim() !== '') {
        if (siswa.pesan.length > QUOTE_MAX_LENGTH) {
          // Jika pesan panjang, buat sistem "Read More"
          const shortText = siswa.pesan.substring(0, QUOTE_MAX_LENGTH) + '...';
          const fullText = siswa.pesan;
          quoteHTML = `
                        <p class="student-quote">
                            <span class="short-text">${shortText}</span>
                            <span class="full-text d-none">${fullText}</span>
                            <a href="#" class="read-more-btn" data-lang-key="read_more">${translations[localStorage.getItem('language') || 'id'].read_more}</a>
                        </p>
                    `;
        } else {
          // Jika pesan pendek, tampilkan langsung
          quoteHTML = `<p class="student-quote">${siswa.pesan}</p>`;
        }
      }

      const globalIndex = startIndex + index; // Index global untuk delay animasi
      memberHTML += `
                <div class="col" data-aos="zoom-in" data-aos-delay="${100 + globalIndex * 50}">
                    <div class="member-card ${siswa.customClass ? siswa.customClass : ''}">
                         ${siswa.customBorderImg ? `<img src="${siswa.customBorderImg}" class="custom-border-img" alt="Custom Border" />` : ''}
                         <img src="${siswa.foto}" class="foto-siswa-jpg rounded-circle mb-2" alt="Foto ${siswa.namaLengkap}" loading="lazy">
                         <h6>${siswa.namaLengkap}</h6>
                         <p class="small">"${siswa.namaPanggilan}"</p>
                         ${quoteHTML}
                    </div>
                </div>
            `;
    });

    // Tambahkan HTML siswa ke dalam container
    studentsContainer.insertAdjacentHTML('beforeend', memberHTML);

    // Perbarui status tombol "Load More"
    updateLoadMoreButton();
  }

  // Fungsi untuk mengatur visibilitas tombol "Load More"
  function updateLoadMoreButton() {
    if (currentPage * STUDENTS_PER_PAGE >= dataSiswa.length) {
      // Semua siswa sudah ditampilkan, sembunyikan tombol
      loadMoreBtn.classList.add('hiding');
      setTimeout(() => {
        loadMoreBtn.classList.add('d-none');
      }, 300); // Sesuaikan dengan durasi transisi di CSS
    } else {
      // Masih ada siswa, tampilkan tombol
      loadMoreBtn.classList.remove('d-none');
    }
  }

  // Event listener untuk tombol "Load More"
  loadMoreBtn.addEventListener('click', () => {
    currentPage++;
    displayStudents();
  });

  // Event listener untuk "Read More / Show Less" (Event Delegation)
  studentsContainer.addEventListener('click', function (e) {
    if (e.target && e.target.classList.contains('read-more-btn')) {
      e.preventDefault(); // Mencegah link pindah halaman

      const btn = e.target;
      const quoteContainer = btn.parentElement;
      const shortText = quoteContainer.querySelector('.short-text');
      const fullText = quoteContainer.querySelector('.full-text');
      const currentLang = localStorage.getItem('language') || 'id';

      // Toggle tampilan teks
      shortText.classList.toggle('d-none');
      fullText.classList.toggle('d-none');

      // Ganti teks tombol
      if (fullText.classList.contains('d-none')) {
        btn.textContent = translations[currentLang].read_more;
        btn.setAttribute('data-lang-key', 'read_more');
      } else {
        btn.textContent = translations[currentLang].show_less;
        btn.setAttribute('data-lang-key', 'show_less');
      }
    }
  });

  // --- PANGGIL FUNGSI AWAL ---
  // Hapus fungsi generateMemberList() yang lama jika masih ada
  // Panggil displayStudents() untuk menampilkan batch pertama
  displayStudents();

  // --- All constant selectors ---
  const navbar = document.querySelector('.navbar');
  const themeToggle = document.getElementById('theme-toggle');
  const langToggle = document.getElementById('lang-toggle');
  const scrollProgressBar = document.getElementById('scroll-progress-bar');
  const yearSpan = document.getElementById('year');
  const imageModal = document.getElementById('imageModal');
  const modalImage = document.getElementById('modalImage');

  // === 1. Navbar Scroll Effect ===
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // === 2. Theme Toggle Functionality ===
  const sunIcon = themeToggle.querySelector('.bi-sun-fill');
  const moonIcon = themeToggle.querySelector('.bi-moon-stars-fill');

  const applyTheme = (theme) => {
    if (theme === 'light') {
      document.body.classList.add('light-theme');
      document.body.setAttribute('data-bs-theme', 'light');
      sunIcon.classList.add('d-none');
      moonIcon.classList.remove('d-none');
    } else {
      document.body.classList.remove('light-theme');
      document.body.setAttribute('data-bs-theme', 'dark');
      sunIcon.classList.remove('d-none');
      moonIcon.classList.add('d-none');
    }
  };

  themeToggle.addEventListener('click', () => {
    let currentTheme = localStorage.getItem('theme') || 'dark';
    let newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', newTheme);
    applyTheme(newTheme);
  });

  // Apply saved theme on page load
  const savedTheme = localStorage.getItem('theme') || 'dark';
  applyTheme(savedTheme);

  // === 3. Language Toggle Functionality ===
  const applyLanguage = (lang) => {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-lang-key]').forEach((el) => {
      const key = el.getAttribute('data-lang-key');
      if (translations[lang][key]) {
        el.textContent = translations[lang][key];
      }
    });
    langToggle.textContent = lang === 'id' ? 'EN' : 'ID';
  };

  langToggle.addEventListener('click', () => {
    let currentLang = localStorage.getItem('language') || 'id';
    let newLang = currentLang === 'id' ? 'en' : 'id';
    localStorage.setItem('language', newLang);
    applyLanguage(newLang);
  });

  // Apply saved language on page load
  const savedLang = localStorage.getItem('language') || 'id';
  applyLanguage(savedLang);

  // === 4. Scroll Progress Bar ===
  window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = (scrollTop / scrollHeight) * 100;
    scrollProgressBar.style.width = scrollPercent + '%';
  });

  // === 5. Modal Image Trigger ===
  imageModal.addEventListener('show.bs.modal', function (event) {
    // Button that triggered the modal
    const triggerElement = event.relatedTarget;
    // Extract info from data-img-src attributes
    const imageSrc = triggerElement.getAttribute('data-img-src') || triggerElement.querySelector('img').getAttribute('data-img-src');
    modalImage.src = imageSrc;
  });

  // === 6. Set Copyright Year ===
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
});

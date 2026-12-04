/* ==========================================================================
   Ethnic Rattan Furniture — Main Script
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     Data produk
     ------------------------------------------------------------------------ */
  const PRODUCTS = [
    {
      id: 1,
      name: "Kursi Makan Rotan “Sunda”",
      category: "kursi",
      categoryLabel: "Kursi",
      image: "assets/img/kursi-rattan-1.jpg",
      alt: "Kursi makan rotan anyaman tangan model Sunda",
      desc: "Kursi makan rotan dengan sandaran melengkung dan anyaman rapat. Ringan, kokoh, dan nyaman untuk makan bersama keluarga.",
      keywords: "kursi makan rotan sandaran anyaman natural ruang makan handmade",
      specs: {
        "Ukuran": "45 × 50 × 85 cm (dapat custom)",
        "Bahan": "Rotan alami + rangka kayu keras",
        "Finishing": "Natural / custom warna",
        "Pengerjaan": "7–14 hari kerja"
      }
    },
    {
      id: 2,
      name: "Kursi Santai Rotan “Ubud”",
      category: "kursi",
      categoryLabel: "Kursi",
      image: "assets/img/kursi-rattan-2.jpg",
      alt: "Kursi santai rotan dengan bentuk melengkung",
      desc: "Kursi santai bersandaran tinggi dengan bentuk organik. Cocok untuk sudut baca, teras, atau ruang keluarga bernuansa tropis.",
      keywords: "kursi santai rotan lounge kursi malas teras tropis",
      specs: {
        "Ukuran": "70 × 75 × 95 cm (dapat custom)",
        "Bahan": "Rotan alami + busa dudukan",
        "Finishing": "Natural / custom warna",
        "Pengerjaan": "10–18 hari kerja"
      }
    },
    {
      id: 3,
      name: "Kursi Teras Rotan “Cirebon”",
      category: "kursi",
      categoryLabel: "Kursi",
      image: "assets/img/kursi-rattan-3.jpg",
      alt: "Kursi teras rotan dengan anyaman klasik",
      desc: "Kursi teras dengan anyaman klasik yang kuat dan tahan lama. Sentuhan etnik yang hangat untuk menyambut tamu di rumah.",
      keywords: "kursi teras rotan anyaman klasik outdoor etnik",
      specs: {
        "Ukuran": "50 × 55 × 88 cm (dapat custom)",
        "Bahan": "Rotan alami + pelindung anti jamur",
        "Finishing": "Natural / custom warna",
        "Pengerjaan": "7–14 hari kerja"
      }
    },
    {
      id: 4,
      name: "Kursi Bar Rotan “Java”",
      category: "kursi",
      categoryLabel: "Kursi",
      image: "assets/img/kursi-rattan-4.jpg",
      alt: "Kursi bar rotan tinggi untuk area dapur",
      desc: "Kursi bar ramping dengan dudukan anyam dan sandaran rendah. Menambah kehangatan pada area dapur, kafe, atau meja bar rumah.",
      keywords: "kursi bar rotan tinggi dapur kafe counter stool",
      specs: {
        "Ukuran": "40 × 40 × 75 cm (dapat custom)",
        "Bahan": "Rotan alami + rangka kayu",
        "Finishing": "Natural / custom warna",
        "Pengerjaan": "7–14 hari kerja"
      }
    },
    {
      id: 5,
      name: "Meja Makan Rotan “Nusantara”",
      category: "meja",
      categoryLabel: "Meja",
      image: "assets/img/meja-rattan-1.jpg",
      alt: "Meja makan rotan dengan permukaan kayu",
      desc: "Meja makan dengan kombinasi top table kayu dan rangka rotan. Dirancang untuk ruang makan yang hangat dan berkumpul lebih lama.",
      keywords: "meja makan rotan kayu ruang makan keluarga",
      specs: {
        "Ukuran": "120 × 80 × 75 cm (dapat custom)",
        "Bahan": "Rotan alami + top kayu solid",
        "Finishing": "Natural / custom warna",
        "Pengerjaan": "14–21 hari kerja"
      }
    },
    {
      id: 6,
      name: "Meja Kopi Rotan “Bali”",
      category: "meja",
      categoryLabel: "Meja",
      image: "assets/img/meja-rattan-2.jpg",
      alt: "Meja kopi rotan rendah untuk ruang tamu",
      desc: "Meja kopi rendah dengan detail anyaman yang khas. Pas untuk melengkapi sofa dan menciptakan sudut bersantai yang nyaman.",
      keywords: "meja kopi rotan rendah ruang tamu coffee table",
      specs: {
        "Ukuran": "90 × 50 × 40 cm (dapat custom)",
        "Bahan": "Rotan alami + kaca / kayu",
        "Finishing": "Natural / custom warna",
        "Pengerjaan": "10–18 hari kerja"
      }
    },
    {
      id: 7,
      name: "Meja Kerja Rotan “Semarang”",
      category: "meja",
      categoryLabel: "Meja",
      image: "assets/img/meja-rattan-3.jpg",
      alt: "Meja kerja rotan dengan laci penyimpanan",
      desc: "Meja kerja dengan laci dan ruang penyimpanan sederhana. Menghadirkan nuansa natural pada ruang kerja atau sudut belajar di rumah.",
      keywords: "meja kerja rotan laci kantor belajar natural",
      specs: {
        "Ukuran": "110 × 60 × 75 cm (dapat custom)",
        "Bahan": "Rotan alami + top kayu",
        "Finishing": "Natural / custom warna",
        "Pengerjaan": "14–21 hari kerja"
      }
    },
    {
      id: 8,
      name: "Meja Samping Rotan “Lombok”",
      category: "meja",
      categoryLabel: "Meja",
      image: "assets/img/meja-rattan-4.jpg",
      alt: "Meja samping rotan kecil untuk kursi santai",
      desc: "Meja samping mungil untuk menaruh minuman, buku, atau lampu. Mudah dipindahkan dan cocok dipadukan dengan kursi santai.",
      keywords: "meja samping rotan kecil side table lampu buku",
      specs: {
        "Ukuran": "45 × 45 × 55 cm (dapat custom)",
        "Bahan": "Rotan alami",
        "Finishing": "Natural / custom warna",
        "Pengerjaan": "7–10 hari kerja"
      }
    },
    {
      id: 9,
      name: "Lemari Pakaian Rotan “Jepara”",
      category: "lemari",
      categoryLabel: "Lemari",
      image: "assets/img/lemari-rattan-1.jpg",
      alt: "Lemari pakaian rotan dengan pintu anyaman",
      desc: "Lemari pakaian dengan pintu anyaman rotan yang memberikan sirkulasi udara alami. Tampil hangat dan rapi di kamar tidur.",
      keywords: "lemari pakaian rotan kamar tidur wardrobe pintu anyaman",
      specs: {
        "Ukuran": "100 × 55 × 190 cm (dapat custom)",
        "Bahan": "Rotan alami + rangka kayu",
        "Finishing": "Natural / custom warna",
        "Pengerjaan": "18–28 hari kerja"
      }
    },
    {
      id: 10,
      name: "Lemari Laci Rotan “Priangan”",
      category: "lemari",
      categoryLabel: "Lemari",
      image: "assets/img/lemari-rattan-2.jpg",
      alt: "Lemari laci rotan untuk penyimpanan serbaguna",
      desc: "Lemari laci serbaguna dengan garis sederhana. Cocok untuk menyimpan pakaian, linen, atau perlengkapan rumah dengan tetap rapi.",
      keywords: "lemari laci rotan serbaguna kamar penyimpanan chest drawer",
      specs: {
        "Ukuran": "80 × 45 × 100 cm (dapat custom)",
        "Bahan": "Rotan alami + rangka kayu",
        "Finishing": "Natural / custom warna",
        "Pengerjaan": "14–21 hari kerja"
      }
    },
    {
      id: 11,
      name: "Lemari Buku Rotan “Pustaka”",
      category: "lemari",
      categoryLabel: "Lemari",
      image: "assets/img/lemari-rattan-3.jpg",
      alt: "Rak buku rotan terbuka untuk ruang baca",
      desc: "Rak buku terbuka dengan struktur rotan yang ringan namun kokoh. Membuat koleksi buku dan dekorasi tampil lebih natural.",
      keywords: "lemari buku rak rotan terbuka ruang baca display",
      specs: {
        "Ukuran": "90 × 35 × 180 cm (dapat custom)",
        "Bahan": "Rotan alami + rangka kayu",
        "Finishing": "Natural / custom warna",
        "Pengerjaan": "14–21 hari kerja"
      }
    },
    {
      id: 12,
      name: "Lemari Hias Rotan “Ethnic”",
      category: "lemari",
      categoryLabel: "Lemari",
      image: "assets/img/lemari-rattan-4.jpg",
      alt: "Lemari hias rotan dengan detail etnik",
      desc: "Lemari hias dengan detail anyaman etnik untuk ruang tamu atau koridor. Bukan hanya penyimpanan, tetapi juga pernyataan gaya ruang.",
      keywords: "lemari hias rotan etnik ruang tamu koridor kabinet",
      specs: {
        "Ukuran": "85 × 40 × 170 cm (dapat custom)",
        "Bahan": "Rotan alami + kayu",
        "Finishing": "Natural / custom warna",
        "Pengerjaan": "18–28 hari kerja"
      }
    },
    {
      id: 13,
      name: "Sofa Rotan “Tropis”",
      category: "lainnya",
      categoryLabel: "Lainnya",
      image: "assets/img/lainnya-1.jpg",
      alt: "Sofa rotan bergaya tropis untuk ruang tamu",
      desc: "Sofa rotan dengan dudukan empuk dan rangka anyaman lapang. Menghadirkan suasana resor tropis ke ruang tamu Anda.",
      keywords: "sofa rotan tropis ruang tamu kursi tamu empuk",
      specs: {
        "Ukuran": "180 × 75 × 80 cm (dapat custom)",
        "Bahan": "Rotan alami + busa + kain",
        "Finishing": "Natural / custom warna",
        "Pengerjaan": "18–28 hari kerja"
      }
    },
    {
      id: 14,
      name: "Daybed Rotan “Maluku”",
      category: "lainnya",
      categoryLabel: "Lainnya",
      image: "assets/img/lainnya-2.jpg",
      alt: "Daybed rotan panjang untuk bersantai",
      desc: "Daybed panjang untuk bersantai, membaca, atau menerima tamu. Rangka rotan yang lapang memberi kesan ringan dan luas.",
      keywords: "daybed rotan panjang santai teras sofa bed",
      specs: {
        "Ukuran": "190 × 80 × 70 cm (dapat custom)",
        "Bahan": "Rotan alami + busa dudukan",
        "Finishing": "Natural / custom warna",
        "Pengerjaan": "18–28 hari kerja"
      }
    },
    {
      id: 15,
      name: "Rak Dinding Rotan “Anyam”",
      category: "lainnya",
      categoryLabel: "Lainnya",
      image: "assets/img/lainnya-3.jpg",
      alt: "Rak dinding rotan untuk dekorasi rumah",
      desc: "Rak dinding dengan anyaman halus untuk menata tanaman, buku, atau dekorasi kecil. Solusi penyimpanan yang tetap estetis.",
      keywords: "rak dinding rotan dekorasi tanaman buku gantung",
      specs: {
        "Ukuran": "60 × 20 × 80 cm (dapat custom)",
        "Bahan": "Rotan alami",
        "Finishing": "Natural / custom warna",
        "Pengerjaan": "7–14 hari kerja"
      }
    },
    {
      id: 16,
      name: "Set Kursi Tamu Rotan “Nusantara”",
      category: "lainnya",
      categoryLabel: "Lainnya",
      image: "assets/img/lainnya-4.jpg",
      alt: "Set kursi tamu rotan untuk ruang keluarga",
      desc: "Set kursi tamu lengkap dengan meja kecil, dirancang menyatu untuk ruang keluarga. Bisa disesuaikan jumlah kursi dan ukuran ruang.",
      keywords: "set kursi tamu rotan ruang keluarga sofa meja custom",
      specs: {
        "Ukuran": "Set 4 kursi + meja (dapat custom)",
        "Bahan": "Rotan alami + busa + kain",
        "Finishing": "Natural / custom warna",
        "Pengerjaan": "21–35 hari kerja"
      }
    }
  ];

  const WA_NUMBER = "6289514760700";
  const PER_PAGE = 6;
  const VALID_CATEGORIES = ["kursi", "meja", "lemari", "lainnya"];

  const waLink = (message) =>
    `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;

  const normalize = (value) =>
    value
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

  /* ------------------------------------------------------------------------
     Katalog (hanya aktif di katalog.html)
     ------------------------------------------------------------------------ */
  const initCatalog = () => {
    const grid = document.getElementById("productGrid");
    if (!grid) return;

    const resultCount = document.getElementById("resultCount");
    const emptyState = document.getElementById("catalogEmpty");
    const pagination = document.getElementById("pagination");
    const paginationNav = document.querySelector(".catalog-pagination");
    const searchInput = document.getElementById("productSearch");
    const clearSearch = document.getElementById("clearSearch");
    const filters = document.getElementById("categoryFilters");
    const resetFilters = document.getElementById("resetFilters");

    if (
      !resultCount ||
      !emptyState ||
      !pagination ||
      !paginationNav ||
      !searchInput ||
      !clearSearch ||
      !filters ||
      !resetFilters
    ) {
      return;
    }

    const categoryButtons = Array.from(filters.querySelectorAll(".filter-chip"));

    const state = {
      query: "",
      category: "all",
      page: 1
    };

    // Dukung tautan seperti katalog.html?kategori=kursi
    const params = new URLSearchParams(window.location.search);
    const requestedCategory = (params.get("kategori") || "").toLowerCase();
    if (VALID_CATEGORIES.includes(requestedCategory)) {
      state.category = requestedCategory;
    }

    const requestedQuery = params.get("q");
    if (requestedQuery) {
      state.query = requestedQuery;
      searchInput.value = requestedQuery;
      clearSearch.hidden = false;
    }

    categoryButtons.forEach((button) => {
      const isActive = button.dataset.category === state.category;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    const getFilteredProducts = () => {
      const query = normalize(state.query.trim());

      return PRODUCTS.filter((product) => {
        const inCategory =
          state.category === "all" || product.category === state.category;
        if (!inCategory) return false;
        if (!query) return true;

        const haystack = normalize(
          `${product.name} ${product.desc} ${product.categoryLabel} ${product.keywords}`
        );
        return query.split(/\s+/).every((word) => haystack.includes(word));
      });
    };

    const productCard = (product) => `
      <div class="col-sm-6 col-lg-4">
        <article class="product-card">
          <div class="product-media">
            <img src="${product.image}" alt="${product.alt}" width="1200" height="900" loading="lazy">
            <span class="product-badge">${product.categoryLabel}</span>
            <button type="button" class="product-quick" data-product="${product.id}" aria-label="Lihat detail ${product.name}">
              <i class="bi bi-arrow-up-right" aria-hidden="true"></i>
            </button>
          </div>
          <div class="product-body">
            <p class="product-cat">${product.categoryLabel}</p>
            <h3 class="mb-0">
              <button type="button" class="product-name" data-product="${product.id}">${product.name}</button>
            </h3>
            <p class="product-desc">${product.desc}</p>
            <div class="product-footer">
              <span class="product-made"><i class="bi bi-hand-thumbs-up me-1" aria-hidden="true"></i>Handmade</span>
              <button type="button" class="product-detail" data-product="${product.id}">
                Detail <i class="bi bi-arrow-right" aria-hidden="true"></i>
              </button>
            </div>
          </div>
        </article>
      </div>
    `;

    const renderPagination = (totalPages) => {
      if (totalPages <= 1) {
        paginationNav.classList.add("d-none");
        pagination.innerHTML = "";
        return;
      }

      paginationNav.classList.remove("d-none");

      const pages = [];
      for (let page = 1; page <= totalPages; page += 1) {
        pages.push(`
          <li class="page-item ${page === state.page ? "active" : ""}">
            <button type="button" class="page-link" data-page="${page}" ${page === state.page ? 'aria-current="page"' : ""} aria-label="Halaman ${page}">
              ${page}
            </button>
          </li>
        `);
      }

      pagination.innerHTML = `
        <li class="page-item ${state.page === 1 ? "disabled" : ""}">
          <button type="button" class="page-link page-arrow" data-page="${state.page - 1}" aria-label="Halaman sebelumnya">
            <i class="bi bi-chevron-left" aria-hidden="true"></i>
          </button>
        </li>
        ${pages.join("")}
        <li class="page-item ${state.page === totalPages ? "disabled" : ""}">
          <button type="button" class="page-link page-arrow" data-page="${state.page + 1}" aria-label="Halaman berikutnya">
            <i class="bi bi-chevron-right" aria-hidden="true"></i>
          </button>
        </li>
      `;
    };

    const renderProducts = () => {
      const products = getFilteredProducts();
      const total = products.length;
      const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));

      if (state.page > totalPages) state.page = totalPages;

      const start = (state.page - 1) * PER_PAGE;
      const visible = products.slice(start, start + PER_PAGE);

      grid.innerHTML = visible.map(productCard).join("");
      grid.classList.toggle("d-none", total === 0);
      emptyState.classList.toggle("d-none", total !== 0);

      if (total === 0) {
        resultCount.textContent = "Tidak ada produk yang cocok dengan pencarian.";
      } else {
        resultCount.textContent = `Menampilkan ${start + 1}–${start + visible.length} dari ${total} produk`;
      }

      renderPagination(totalPages);
    };

    const setCategory = (category) => {
      state.category = category;
      state.page = 1;

      categoryButtons.forEach((button) => {
        const isActive = button.dataset.category === category;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });

      renderProducts();
    };

    const scrollToCatalog = () => {
      const catalog = document.getElementById("katalog");
      if (catalog) {
        catalog.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    // Modal produk
    const modalElement = document.getElementById("productModal");
    const productModal = modalElement ? new bootstrap.Modal(modalElement) : null;

    const openProduct = (id) => {
      const product = PRODUCTS.find((item) => item.id === Number(id));
      if (!product || !productModal) return;

      document.getElementById("modalImage").src = product.image;
      document.getElementById("modalImage").alt = product.alt;
      document.getElementById("modalCategory").textContent = product.categoryLabel;
      document.getElementById("productModalTitle").textContent = product.name;
      document.getElementById("modalDesc").textContent = product.desc;

      document.getElementById("modalSpecs").innerHTML = Object.entries(product.specs)
        .map(
          ([label, value]) =>
            `<li><strong>${label}</strong><span>${value}</span></li>`
        )
        .join("");

      document.getElementById("modalWa").href = waLink(
        `Halo Ethnic Rattan Furniture, saya tertarik dengan ${product.name} (kategori: ${product.categoryLabel}). Boleh minta informasi harga, ukuran, dan estimasi pengerjaannya? Terima kasih.`
      );

      productModal.show();
    };

    // Event katalog
    searchInput.addEventListener("input", (event) => {
      state.query = event.target.value;
      state.page = 1;
      clearSearch.hidden = state.query.length === 0;
      renderProducts();
    });

    clearSearch.addEventListener("click", () => {
      state.query = "";
      searchInput.value = "";
      clearSearch.hidden = true;
      state.page = 1;
      renderProducts();
      searchInput.focus();
    });

    filters.addEventListener("click", (event) => {
      const button = event.target.closest("[data-category]");
      if (!button) return;
      setCategory(button.dataset.category);
    });

    pagination.addEventListener("click", (event) => {
      const button = event.target.closest("[data-page]");
      if (!button) return;

      const pageItem = button.closest(".page-item");
      if (!pageItem || pageItem.classList.contains("disabled")) return;

      const page = Number(button.dataset.page);
      if (Number.isNaN(page) || page < 1) return;

      state.page = page;
      renderProducts();
      scrollToCatalog();
    });

    resetFilters.addEventListener("click", () => {
      state.query = "";
      state.page = 1;
      searchInput.value = "";
      clearSearch.hidden = true;
      setCategory("all");
      searchInput.focus();
    });

    grid.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-product]");
      if (!trigger) return;
      openProduct(trigger.dataset.product);
    });

    renderProducts();
  };

  /* ------------------------------------------------------------------------
     Navigasi & tombol kembali ke atas
     ------------------------------------------------------------------------ */
  const initNavigation = () => {
    const navbar = document.getElementById("mainNav");
    const backToTop = document.getElementById("backToTop");
    const navMenu = document.getElementById("navMenu");

    const updateScrollUi = () => {
      const scrollY = window.scrollY;
      if (navbar) navbar.classList.toggle("scrolled", scrollY > 8);
      if (backToTop) backToTop.classList.toggle("show", scrollY > 480);
    };

    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(() => {
          updateScrollUi();
          ticking = false;
        });
      },
      { passive: true }
    );

    updateScrollUi();

    if (backToTop) {
      backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Tutup menu mobile setelah memilih tautan
    if (navMenu) {
      navMenu.querySelectorAll(".nav-link").forEach((link) => {
        link.addEventListener("click", () => {
          if (navMenu.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
          }
        });
      });
    }
  };

  /* ------------------------------------------------------------------------
     Reveal on scroll
     ------------------------------------------------------------------------ */
  const initReveal = () => {
    const revealItems = document.querySelectorAll(".reveal");
    if (!revealItems.length) return;

    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );

      revealItems.forEach((item) => revealObserver.observe(item));
    } else {
      revealItems.forEach((item) => item.classList.add("is-visible"));
    }
  };

  /* ------------------------------------------------------------------------
     Form pertanyaan → WhatsApp (halaman alamat)
     ------------------------------------------------------------------------ */
  const initInquiryForm = () => {
    const form = document.getElementById("inquiryForm");
    const feedback = document.getElementById("formFeedback");
    if (!form) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();
      form.classList.add("was-validated");

      if (!form.checkValidity()) {
        const firstInvalid = form.querySelector(":invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const data = new FormData(form);
      const name = String(data.get("nama") || "").trim();
      const phone = String(data.get("whatsapp") || "").trim();
      const category = String(data.get("kategori") || "").trim();
      const message = String(data.get("pesan") || "").trim();

      const text = [
        "Halo Ethnic Rattan Furniture,",
        "",
        `Nama: ${name}`,
        `No. WhatsApp: ${phone}`,
        `Kategori: ${category}`,
        `Pertanyaan: ${message}`,
        "",
        "Mohon dibantu ya. Terima kasih."
      ].join("\n");

      const link = waLink(text);

      if (feedback) {
        feedback.innerHTML = `
          <div class="alert alert-success">
            <i class="bi bi-check-circle me-1"></i>
            Pesan Anda sudah disiapkan. Jika WhatsApp tidak terbuka otomatis,
            <a href="${link}" target="_blank" rel="noopener" class="alert-link">klik di sini</a>.
          </div>
        `;
      }

      window.open(link, "_blank", "noopener");

      form.reset();
      form.classList.remove("was-validated");
      form.querySelectorAll(".form-control, .form-select").forEach((field) => {
        field.classList.remove("is-invalid");
      });

      window.setTimeout(() => {
        if (feedback) feedback.innerHTML = "";
      }, 10000);
    });
  };

  /* ------------------------------------------------------------------------
     Tahun berjalan
     ------------------------------------------------------------------------ */
  const initYear = () => {
    const year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());
  };

  /* ------------------------------------------------------------------------
     Jalankan
     ------------------------------------------------------------------------ */
  initCatalog();
  initNavigation();
  initReveal();
  initInquiryForm();
  initYear();
})();

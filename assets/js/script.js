/* =========================================================
   JelajahNusa – script.js (versi sederhana)
   Fitur: hero slider, filter paket, pencarian, modal detail,
   form booking & kontak (validasi), toast, lightbox galeri
   ========================================================= */


/* ---------- 1. DATA ---------- */
const PACKAGES = {
  bali: {
    name: "Bali Escape",
    dest: "Bali",
    duration: "3 Hari 2 Malam",
    price: 2450000,
    img: "assets/images/bali.jpg",
    desc: "Nikmati pantai berpasir, pura di tepi tebing, dan budaya Pulau Dewata dalam tiga hari yang santai namun padat pengalaman.",
    highlights: ["Pantai, budaya, dan sunset", "Kunjungan pura ikonik di tepi laut", "Makan malam menghadap matahari terbenam"],
    facilities: [
      { icon: "fa-van-shuttle", text: "Transportasi selama tur" },
      { icon: "fa-bed", text: "Penginapan 2 malam" },
      { icon: "fa-ticket", text: "Tiket masuk objek wisata" },
      { icon: "fa-person-hiking", text: "Pemandu berpengalaman" }
    ],
    itinerary: [
      "<strong>Hari 1:</strong> Tiba, check-in hotel, bersantai di pantai, sunset.",
      "<strong>Hari 2:</strong> Pura, desa budaya, dan pasar seni.",
      "<strong>Hari 3:</strong> Sarapan, belanja oleh-oleh, antar ke bandara."
    ]
  },
  bromo: {
    name: "Bromo Sunrise Trip",
    dest: "Bromo, Jawa Timur",
    duration: "2 Hari 1 Malam",
    price: 1350000,
    img: "assets/images/bromo.jpg",
    desc: "Berangkat dini hari menuju titik pandang untuk menyaksikan matahari terbit di atas lautan pasir dan kawah Bromo.",
    highlights: ["Sunrise dan lautan pasir", "Jeep menuju kawasan kaldera", "Pendakian singkat ke tepi kawah"],
    facilities: [
      { icon: "fa-van-shuttle", text: "Transportasi dan jeep Bromo" },
      { icon: "fa-bed", text: "Penginapan 1 malam" },
      { icon: "fa-ticket", text: "Tiket masuk Taman Nasional" },
      { icon: "fa-person-hiking", text: "Pemandu lokal" }
    ],
    itinerary: [
      "<strong>Hari 1:</strong> Perjalanan menuju area Bromo, check-in, istirahat.",
      "<strong>Hari 2:</strong> Sunrise, lautan pasir, kawah, lalu kembali."
    ]
  },
  rajaampat: {
    name: "Raja Ampat Discovery",
    dest: "Raja Ampat, Papua Barat Daya",
    duration: "4 Hari 3 Malam",
    price: 5750000,
    img: "assets/images/raja-ampat.jpg",
    desc: "Jelajahi gugusan pulau karst dan laguna biru Raja Ampat dengan kapal, lengkap dengan sesi snorkeling di terumbu karang.",
    highlights: ["Island hopping dan snorkeling", "Panorama gugusan pulau dari puncak bukit", "Terumbu karang yang kaya biota laut"],
    facilities: [
      { icon: "fa-ship", text: "Transportasi kapal antar pulau" },
      { icon: "fa-bed", text: "Penginapan 3 malam" },
      { icon: "fa-ticket", text: "Tiket masuk kawasan konservasi" },
      { icon: "fa-person-hiking", text: "Pemandu dan peralatan snorkeling" }
    ],
    itinerary: [
      "<strong>Hari 1:</strong> Tiba di Waisai, transfer ke penginapan.",
      "<strong>Hari 2:</strong> Island hopping dan titik pandang pulau.",
      "<strong>Hari 3:</strong> Snorkeling di terumbu karang.",
      "<strong>Hari 4:</strong> Sarapan, kembali ke bandara."
    ]
  },
  labuanbajo: {
    name: "Labuan Bajo Explorer",
    dest: "Labuan Bajo, Nusa Tenggara Timur",
    duration: "3 Hari 2 Malam",
    price: 3950000,
    img: "assets/images/labuan-bajo.jpg",
    desc: "Berlayar menuju Pulau Komodo dan pulau-pulau eksotis di sekitarnya, dengan waktu untuk berenang dan menikmati senja di atas kapal.",
    highlights: ["Pulau Komodo dan sailing", "Pulau Padar dan pantai berpasir", "Senja di atas dek kapal"],
    facilities: [
      { icon: "fa-sailboat", text: "Kapal sailing selama tur" },
      { icon: "fa-bed", text: "Akomodasi 2 malam" },
      { icon: "fa-ticket", text: "Tiket masuk Taman Nasional" },
      { icon: "fa-person-hiking", text: "Pemandu dan ranger" }
    ],
    itinerary: [
      "<strong>Hari 1:</strong> Tiba, naik kapal, berlayar ke pulau pertama.",
      "<strong>Hari 2:</strong> Pulau Komodo, Pulau Padar, pantai.",
      "<strong>Hari 3:</strong> Snorkeling singkat, kembali ke dermaga."
    ]
  }
};

const SLIDES = [
  { img: "assets/images/hero.jpg", name: "Indonesia",  text: "Pantai tropis, pegunungan, dan budaya Nusantara." },
  { img: "assets/images/bali.jpg", name: "Bali",       text: "Pulau dengan pantai, budaya, dan panorama alam." },
  { img: "assets/images/raja-ampat.jpg", name: "Raja Ampat", text: "Kepulauan dengan keindahan laut dan terumbu karang." },
  { img: "assets/images/bromo.jpg", name: "Bromo",      text: "Pegunungan dengan panorama matahari terbit." }
];

/* ---------- 2. FUNGSI BANTU ---------- */

// Singkatan untuk mengambil elemen
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

// Format angka ke rupiah, contoh: 2450000 -> Rp2.450.000
const rupiah = (angka) => "Rp" + Number(angka).toLocaleString("id-ID");

// Tanggal hari ini format YYYY-MM-DD (sesuai zona waktu lokal)
const todayISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().split("T")[0];
};

const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

// Ganti gambar, dan pakai gambar cadangan jika gagal dimuat
// (window.imgFallback didefinisikan di HTML)
const setImage = (img, src, fallback) => {
  img.removeAttribute("data-fb");
  img.setAttribute("data-fallback", fallback || "");
  img.onerror = () => window.imgFallback(img);
  img.src = src;
};

/* ---------- 3. TOAST (notifikasi kecil) ---------- */

const showToast = (message, type = "success") => {
  const toastEl = document.createElement("div");
  toastEl.className = `toast align-items-center text-bg-${type}`;
  toastEl.setAttribute("role", "status");
  toastEl.innerHTML = `
    <div class="d-flex">
      <div class="toast-body"></div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto"
              data-bs-dismiss="toast" aria-label="Tutup"></button>
    </div>`;
  $(".toast-body", toastEl).textContent = message;
  $("#toastBox").appendChild(toastEl);

  toastEl.addEventListener("hidden.bs.toast", () => toastEl.remove());
  new bootstrap.Toast(toastEl, { delay: 4200 }).show();
};

/* ---------- 4. VALIDASI FORM ---------- */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^(\+62|62|0)[0-9]{8,13}$/;

// Tandai input salah/benar. Mengembalikan true jika valid.
const check = (input, isValid, errorMessage) => {
  input.classList.toggle("is-invalid", !isValid);
  input.classList.toggle("is-valid", isValid);
  if (!isValid) {
    const feedback = input.parentElement.querySelector(".invalid-feedback");
    if (feedback) feedback.textContent = errorMessage;
  }
  return isValid;
};

const checkRequired = (input, message) => check(input, input.value.trim() !== "", message);

const checkEmail = (input) => {
  const value = input.value.trim();
  if (!value) return check(input, false, "Email tidak boleh kosong.");
  return check(input, EMAIL_RE.test(value), "Format email tidak valid. Contoh: nama@email.com");
};

const clearState = (form) => {
  $$(".form-control, .form-select", form).forEach((i) => i.classList.remove("is-invalid", "is-valid"));
};

/* =========================================================
   5. JALANKAN SETELAH HALAMAN SIAP
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* ----- Pengaturan umum ----- */

  $("#year").textContent = new Date().getFullYear();

  // Tanggal tidak boleh sebelum hari ini
  $$('input[type="date"]').forEach((i) => (i.min = todayISO()));

  // Bayangan navbar saat halaman di-scroll
  const header = $(".site-header");
  const navLinks = $$("#mainNav .nav-link, #mainNav .nav-actions a[href^='#']");
  const updateActiveNav = () => {
    const sections = [...new Set(navLinks
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean))]
      .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
    const activationPoint = window.scrollY + header.offsetHeight + 1;
    let activeSection = sections[0];

    sections.forEach((section) => {
      if (section.getBoundingClientRect().top + window.scrollY <= activationPoint) {
        activeSection = section;
      }
    });

    navLinks.forEach((link) => {
      const isActive = activeSection && link.getAttribute("href") === `#${activeSection.id}`;
      link.classList.toggle("active", isActive);
      if (isActive) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };
  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 10);
    updateActiveNav();
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", updateActiveNav);
  window.addEventListener("load", updateActiveNav, { once: true });
  onScroll();

  // Tutup menu mobile setelah link diklik
  const navMenu = $("#navMenu");
  $$(".nav-link, .nav-actions a", navMenu).forEach((link) => {
    link.addEventListener("click", () => {
      if (navMenu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
      }
    });
  });

  // Gambar yang sudah gagal dimuat sebelum script aktif
  $$("img[data-fallback]").forEach((img) => {
    if (img.complete && img.naturalWidth === 0) window.imgFallback(img);
  });

  /* ----- Hero slider ----- */

  const heroImg = $("#heroImg");
  const heroThumb = $("#heroThumb");
  const heroIdx = $("#heroIdx");
  const heroCaption = $("#heroCaption");
  let current = 0; // slide yang sedang tampil

  // Update thumbnail, nomor, dan caption (menampilkan slide berikutnya)
  const renderHeroMeta = () => {
    const next = SLIDES[(current + 1) % SLIDES.length];
    heroIdx.textContent = `/0${current + 1}`;
    heroCaption.textContent = `${next.name} – ${next.text}`;
    setImage(heroThumb, next.img, next.fb);
  };

  $("#heroNext").addEventListener("click", () => {
    current = (current + 1) % SLIDES.length;
    const slide = SLIDES[current];

    heroImg.classList.add("is-fading");
    setTimeout(() => {
      const showAgain = () => heroImg.classList.remove("is-fading");
      heroImg.alt = `Pemandangan ${slide.name}`;
      setImage(heroImg, slide.img, slide.fb);
      heroImg.onload = showAgain;
      setTimeout(showAgain, 900); // jaga-jaga jika onload tidak terpanggil
    }, 300);

    renderHeroMeta();
  });
  renderHeroMeta();

  /* ----- Filter paket ----- */

  const tabs = $$(".tab-pill");
  const cols = $$(".pkg-col");

  const applyFilter = (key) => {
    tabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.filter === key));
    cols.forEach((col) => {
      const hide = key !== "all" && col.dataset.dest !== key;
      col.classList.toggle("is-hidden", hide);
    });
  };

  tabs.forEach((tab) => tab.addEventListener("click", () => applyFilter(tab.dataset.filter)));

  // Tombol panah di kartu destinasi
  $$("[data-filter-go]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyFilter(btn.dataset.filterGo);
      scrollToId("packages");
    });
  });

  /* ----- Form booking: hitung total ----- */

  const bkForm = $("#bookingForm");
  const bkPackage = $("#bkPackage");
  const bkPeople = $("#bkPeople");
  const bkTotal = $("#bkTotal");

  const updateTotal = () => {
    const pkg = PACKAGES[bkPackage.value];
    const people = parseInt(bkPeople.value, 10);
    bkTotal.textContent = pkg && people > 0 ? rupiah(pkg.price * people) : "Rp0";
  };

  bkPackage.addEventListener("change", updateTotal);
  bkPeople.addEventListener("input", updateTotal);
  updateTotal();

  /* ----- Search bar ----- */

  $("#searchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const key = $("#sbDest").value;
    const date = $("#sbDate").value;

    applyFilter(key);

    // Bawa pilihan ke form booking
    if (key !== "all") bkPackage.value = key;
    if (date) $("#bkDate").value = date;
    bkPeople.value = $("#sbPeople").value;
    updateTotal();

    scrollToId("packages");
    const label = key === "all" ? "semua destinasi" : PACKAGES[key].dest.split(",")[0];
    showToast(`Menampilkan paket untuk ${label}.`, "primary");
  });

  /* ----- Modal detail paket ----- */

  const modalEl = $("#packageModal");
  const modal = new bootstrap.Modal(modalEl);
  let activeId = null; // paket yang sedang dibuka

  // Isi <ul> dengan daftar teks (dan ikon jika ada)
  const fillList = (selector, items) => {
    const ul = $(selector);
    ul.innerHTML = "";
    items.forEach((item) => {
      const li = document.createElement("li");
      if (item.icon) {
        const icon = document.createElement("i");
        icon.className = `fa-solid ${item.icon}`;
        li.appendChild(icon);
      }
      li.appendChild(document.createTextNode(item.text));
      ul.appendChild(li);
    });
  };

  const openDetail = (id) => {
    const pkg = PACKAGES[id];
    if (!pkg) return;
    activeId = id;

    const pmImg = $("#pmImg");
    setImage(pmImg, pkg.img, pkg.fallback);
    pmImg.alt = `Foto paket ${pkg.name}`;

    $("#pmName").textContent = pkg.name;
    $("#pmDest").textContent = pkg.dest;
    $("#pmDuration").textContent = pkg.duration;
    $("#pmPrice").textContent = rupiah(pkg.price);
    $("#pmPriceChip").textContent = `${rupiah(pkg.price)} /orang`;
    $("#pmDesc").textContent = pkg.desc;

    fillList("#pmHighlights", pkg.highlights.map((text) => ({ text })));
    fillList("#pmFacilities", pkg.facilities);

    // Itinerary berisi tag <strong>, jadi pakai innerHTML (data dari kode sendiri)
    $("#pmItinerary").innerHTML = pkg.itinerary.map((t) => `<li>${t}</li>`).join("");

    modal.show();
  };

  $$(".btn-detail").forEach((btn) => {
    btn.addEventListener("click", () => openDetail(btn.dataset.package));
  });

  // Tombol "Pesan Paket" di dalam modal (simulasi)
  $("#pmOrder").addEventListener("click", () => {
    if (!activeId) return;
    const id = activeId;
    const pkg = PACKAGES[id];

    // Tunggu modal tertutup dulu, baru scroll ke form booking
    modalEl.addEventListener("hidden.bs.modal", () => {
      bkPackage.value = id;
      updateTotal();
      scrollToId("booking");
      showToast(`Permintaan pemesanan ${pkg.name} berhasil disimulasikan. Lengkapi data di form booking.`, "success");
    }, { once: true });

    modal.hide();
  });

  /* ----- Submit form booking ----- */

  bkForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = $("#bkName");
    const email = $("#bkEmail");
    const phone = $("#bkPhone");
    const date = $("#bkDate");
    const people = parseInt(bkPeople.value, 10);
    const phoneValue = phone.value.replace(/[\s-]/g, ""); // hapus spasi & strip

    // Jalankan semua pengecekan (hasilnya true/false)
    const results = [
      check(bkPackage, bkPackage.value !== "", "Pilih salah satu paket wisata."),
      checkRequired(name, "Nama lengkap tidak boleh kosong."),
      checkEmail(email),
      check(phone, PHONE_RE.test(phoneValue),
        phoneValue ? "Nomor telepon tidak valid. Contoh: 081234567890" : "Nomor telepon tidak boleh kosong."),
      check(date, date.value !== "" && date.value >= todayISO(),
        date.value ? "Tanggal tidak boleh lewat." : "Pilih tanggal."),
      check(bkPeople, people >= 1 && people <= 20, "Isi 1–20 orang.")
    ];

    // Jika ada yang salah, berhenti di sini
    if (results.includes(false)) {
      showToast("Periksa kembali data yang masih salah.", "danger");
      const firstBad = $(".is-invalid", bkForm);
      if (firstBad) firstBad.focus();
      return;
    }

    // Semua valid → tampilkan invoice pengajuan
    const pkg = PACKAGES[bkPackage.value];
    const code = "Pesanan-" + Math.random().toString(36).substring(2, 8).toUpperCase();
    const formatDate = new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });

    $("#outKode").textContent = code;
    $("#outNama").textContent = name.value.trim();
    $("#outPaket").textContent = pkg.name;
    $("#outBerangkat").textContent = formatDate.format(new Date(`${date.value}T00:00:00`));
    $("#outEmail").textContent = email.value.trim();
    $("#outDurasi").textContent = pkg.duration;
    $("#outPeserta").textContent = `${people} orang`;
    $("#outHarga").textContent = `${rupiah(pkg.price)} / orang`;
    $("#outTotal").textContent = rupiah(pkg.price * people);
    $("#bookingFields").classList.add("d-none");
    $("#bagianInvoice").classList.remove("d-none");
    $("#bagianInvoice").scrollIntoView({ behavior: "smooth", block: "nearest" });

    showToast(`Permintaan pemesanan ${pkg.name} berhasil dikirim (simulasi).`, "success");
  });

  $("#tombolKembali").addEventListener("click", () => {
    bkForm.reset();
    clearState(bkForm);
    bkPeople.value = 2;
    $("#bagianInvoice").classList.add("d-none");
    $("#bookingFields").classList.remove("d-none");
    updateTotal();
    scrollToId("booking");
  });

  /* ----- Submit form kontak ----- */

  const ctForm = $("#contactForm");

  ctForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = $("#ctName");
    const results = [
      checkRequired(name, "Nama lengkap tidak boleh kosong."),
      checkEmail($("#ctEmail")),
      checkRequired($("#ctSubject"), "Subjek tidak boleh kosong."),
      checkRequired($("#ctMessage"), "Pesan tidak boleh kosong.")
    ];

    if (results.includes(false)) {
      showToast("Formulir belum lengkap. Periksa kolom yang ditandai.", "danger");
      const firstBad = $(".is-invalid", ctForm);
      if (firstBad) firstBad.focus();
      return;
    }

    showToast(`Terima kasih, ${name.value.trim()}! Pesan Anda berhasil dikirim (simulasi).`, "success");
    ctForm.reset();
    clearState(ctForm);
  });

  // Hilangkan tanda error saat pengguna mulai memperbaiki isian
  $$("#bookingForm .form-control, #bookingForm .form-select, #contactForm .form-control").forEach((input) => {
    const eventName = input.tagName === "SELECT" ? "change" : "input";
    input.addEventListener(eventName, () => input.classList.remove("is-invalid"));
  });

  /* ----- Lightbox galeri ----- */
  const lightbox = new bootstrap.Modal($("#lightbox"));
  const lightboxImg = $("#lightboxImg");

  $$(".g-item").forEach((item) => {
    item.addEventListener("click", () => {
      const thumb = $("img", item);
      lightboxImg.alt = thumb.alt;
      lightboxImg.src = thumb.currentSrc || thumb.src; // pakai gambar yang sedang tampil
      lightbox.show();
    });
  });
});
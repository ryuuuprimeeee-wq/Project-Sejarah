const timelineData = [
  { year: "3000 SM", era: "kuno", icon: "🗿", title: "Sistem Tulisan Cuneiform", desc: "Bangsa Sumeria menciptakan sistem tulisan pertama di dunia menggunakan tablet tanah liat, memungkinkan pencatatan sejarah dan ilmu pengetahuan.", field: "Komunikasi" },
  { year: "2600 SM", era: "kuno", icon: "📐", title: "Matematika Mesir Kuno", desc: "Mesir kuno mengembangkan sistem matematika termasuk geometri untuk membangun piramida dengan presisi luar biasa.", field: "Matematika" },
  { year: "600 SM", era: "kuno", icon: "⚡", title: "Penemuan Listrik Statis", desc: "Thales dari Miletus mengamati bahwa batu amber yang digosok dapat menarik benda ringan, menjadi dasar ilmu listrik.", field: "Fisika" },
  { year: "300 SM", era: "kuno", icon: "📚", title: "Perpustakaan Alexandria", desc: "Perpustakaan terbesar dunia kuno didirikan di Mesir, menjadi pusat ilmu pengetahuan yang mengumpulkan ratusan ribu gulungan papirus.", field: "Ilmu Pengetahuan" },
  { year: "105 M", era: "kuno", icon: "📜", title: "Penemuan Kertas", desc: "Cai Lun dari Tiongkok menyempurnakan teknik pembuatan kertas dari kulit kayu, memungkinkan penyebaran ilmu pengetahuan secara masif.", field: "Material" },
  { year: "1440", era: "pertengahan", icon: "🖨️", title: "Mesin Cetak Gutenberg", desc: "Johannes Gutenberg menciptakan mesin cetak dengan huruf bergerak, merevolusi penyebaran informasi dan memulai era Renaisans.", field: "Komunikasi" },
  { year: "1543", era: "pertengahan", icon: "🌍", title: "Heliosentrisme Copernicus", desc: "Nicolaus Copernicus menerbitkan teori bahwa Bumi berputar mengelilingi Matahari, mengubah pandangan manusia tentang alam semesta.", field: "Astronomi" },
  { year: "1687", era: "pertengahan", icon: "🍎", title: "Hukum Gravitasi Newton", desc: "Isaac Newton merumuskan hukum gravitasi universal dan hukum gerak yang menjadi fondasi fisika klasik selama 200 tahun.", field: "Fisika" },
  { year: "1769", era: "pertengahan", icon: "⚙️", title: "Mesin Uap Watt", desc: "James Watt menyempurnakan mesin uap yang memicu Revolusi Industri, mengubah cara manusia bekerja dan berproduksi secara fundamental.", field: "Mekanik" },
  { year: "1876", era: "modern", icon: "📞", title: "Telepon Bell", desc: "Alexander Graham Bell menemukan telepon, menghubungkan manusia jarak jauh untuk pertama kalinya melalui suara secara real-time.", field: "Komunikasi" },
  { year: "1903", era: "modern", icon: "✈️", title: "Pesawat Wright Bersaudara", desc: "Orville dan Wilbur Wright berhasil menerbangkan pesawat bermesin pertama di Kitty Hawk, membuka era penerbangan modern.", field: "Transportasi" },
  { year: "1928", era: "modern", icon: "💊", title: "Penemuan Penisilin", desc: "Alexander Fleming menemukan penisilin secara tak sengaja, memulai era antibiotik yang menyelamatkan ratusan juta nyawa manusia.", field: "Kedokteran" },
  { year: "1945", era: "modern", icon: "☢️", title: "Era Nuklir Dimulai", desc: "Ujicoba Trinity menandai era nuklir, menghasilkan energi luar biasa namun juga ancaman terbesar bagi peradaban manusia.", field: "Fisika Nuklir" },
  { year: "1957", era: "modern", icon: "🛸", title: "Sputnik — Era Antariksa", desc: "Uni Soviet meluncurkan Sputnik 1, satelit buatan pertama manusia yang mengorbit Bumi, memulai perlombaan luar angkasa.", field: "Antariksa" },
  { year: "1969", era: "modern", icon: "🌕", title: "Manusia Mendarat di Bulan", desc: "Apollo 11 membawa Neil Armstrong dan Buzz Aldrin ke permukaan Bulan, pencapaian teknologi terbesar abad ke-20.", field: "Antariksa" },
  { year: "1969", era: "kontemporer", icon: "🌐", title: "ARPANET — Cikal Bakal Internet", desc: "Departemen Pertahanan AS menciptakan ARPANET, jaringan komputer pertama yang menjadi fondasi internet global yang kita kenal.", field: "Komputasi" },
  { year: "1989", era: "kontemporer", icon: "🕸️", title: "World Wide Web", desc: "Tim Berners-Lee menciptakan WWW di CERN, mengubah internet dari jaringan akademik menjadi platform informasi global.", field: "Internet" },
  { year: "1997", era: "kontemporer", icon: "🧬", title: "Domba Dolly — Kloning Mamalia", desc: "Dolly menjadi mamalia pertama yang berhasil dikloning dari sel dewasa, membuka era baru bioteknologi dan etika sains.", field: "Bioteknologi" },
  { year: "2007", era: "kontemporer", icon: "📱", title: "iPhone — Era Smartphone", desc: "Apple memperkenalkan iPhone, merevolusi cara manusia berkomunikasi, bekerja, dan mengakses informasi dalam genggaman tangan.", field: "Teknologi" },
  { year: "2022", era: "kontemporer", icon: "🤖", title: "Kebangkitan AI Generatif", desc: "ChatGPT diluncurkan dan mencapai 100 juta pengguna dalam 2 bulan, menandai era baru kecerdasan buatan yang mengubah dunia.", field: "Kecerdasan Buatan" }
];

const tokohData = [
  { name: "Albert Einstein", field: "FISIKA TEORETIS", year: "1879–1955", icon: "🧠", bio: "Fisikawan jenius yang merumuskan Teori Relativitas Khusus (E=mc²) dan Teori Relativitas Umum. Karyanya merevolusi pemahaman manusia tentang ruang, waktu, dan gravitasi.", contributions: ["Teori Relativitas Khusus (1905)", "Teori Relativitas Umum (1915)", "Efek Fotoelektrik (Nobel 1921)", "Persamaan E=mc²"] },
  { name: "Marie Curie", field: "FISIKA & KIMIA", year: "1867–1934", icon: "⚗️", bio: "Ilmuwan wanita pertama yang meraih Hadiah Nobel dan satu-satunya orang yang memenangkan Nobel di dua bidang ilmu berbeda. Pionir penelitian radioaktivitas.", contributions: ["Penemuan Polonium", "Penemuan Radium", "Nobel Fisika 1903", "Nobel Kimia 1911"] },
  { name: "Isaac Newton", field: "MATEMATIKA & FISIKA", year: "1643–1727", icon: "🍎", bio: "Salah satu ilmuwan terbesar sepanjang masa yang merumuskan hukum gerak dan gravitasi universal, mengembangkan kalkulus, dan mempelajari optik cahaya.", contributions: ["Tiga Hukum Newton", "Hukum Gravitasi Universal", "Kalkulus Diferensial", "Dekomposisi Cahaya"] },
  { name: "Nikola Tesla", field: "TEKNIK ELEKTRO", year: "1856–1943", icon: "⚡", bio: "Penemu visioner yang mengembangkan sistem arus bolak-balik (AC) yang menjadi standar distribusi listrik global dan berkontribusi pada pengembangan radio.", contributions: ["Motor Induksi AC", "Sistem Transmisi Listrik AC", "Tesla Coil", "Kontribusi pada Radio"] },
  { name: "Charles Darwin", field: "BIOLOGI EVOLUSI", year: "1809–1882", icon: "🦋", bio: "Naturalis yang mengubah pemahaman manusia tentang asal-usul kehidupan melalui teori evolusi melalui seleksi alam berdasarkan perjalanan 5 tahun di HMS Beagle.", contributions: ["Teori Evolusi (1859)", "Seleksi Alam", "On The Origin of Species", "Studi Variasi Spesies"] },
  { name: "Alan Turing", field: "ILMU KOMPUTER", year: "1912–1954", icon: "💻", bio: "Bapak ilmu komputer yang menciptakan konsep mesin komputasi universal (Mesin Turing) dan berperan krusial dalam memecahkan kode Enigma Nazi pada Perang Dunia II.", contributions: ["Mesin Turing", "Tes Turing (AI)", "Pemecah Kode Enigma", "Fondasi Algoritma"] },
  { name: "Tim Berners-Lee", field: "TEKNOLOGI INFORMASI", year: "1955–Kini", icon: "🌐", bio: "Ilmuwan komputer Inggris yang menciptakan World Wide Web pada 1989 di CERN. Secara sukarela melepaskan patennya agar web bisa diakses semua orang secara gratis.", contributions: ["World Wide Web (1989)", "HTTP Protocol", "HTML Language", "URL System"] },
  { name: "Stephen Hawking", field: "KOSMOLOGI", year: "1942–2018", icon: "🌌", bio: "Fisikawan teoretis yang mengembangkan teori radiasi Hawking dan berkontribusi pada fisika lubang hitam. Menjalani hidup dengan ALS namun tetap produktif secara ilmiah.", contributions: ["Radiasi Hawking", "Teori Lubang Hitam", "A Brief History of Time", "Kosmologi Kuantum"] },
  { name: "Galileo Galilei", field: "ASTRONOMI & FISIKA", year: "1564–1642", icon: "🔭", bio: "Bapak ilmu pengetahuan modern yang memperbaiki teleskop dan menggunakannya untuk mengamati langit, mendukung heliosentrisme Copernicus.", contributions: ["Pengamatan Teleskopik", "Hukum Gerak Jatuh Bebas", "Dukungan Heliosentrisme", "Penemuan Satelit Jupiter"] },
  { name: "James Watson & Crick", field: "BIOLOGI MOLEKULER", year: "1920–2004", icon: "🧬", bio: "Duo ilmuwan yang mengungkap struktur double helix DNA pada 1953, membuka era biologi molekuler modern dan revolusi genetika.", contributions: ["Struktur DNA Double Helix (1953)", "Nobel Fisiologi 1962", "Fondasi Genetika Molekuler", "Era Bioteknologi Modern"] },
  { name: "Gregor Mendel", field: "GENETIKA", year: "1822–1884", icon: "🌱", bio: "Biarawan Austria yang melalui percobaan tanaman kacang merumuskan hukum dasar pewarisan sifat, menjadi bapak ilmu genetika.", contributions: ["Hukum Mendel tentang Pewarisan", "Konsep Gen Dominan & Resesif", "Fondasi Ilmu Genetika", "Percobaan Tanaman Kacang"] },
  { name: "Louis Pasteur", field: "MIKROBIOLOGI", year: "1822–1895", icon: "🦠", bio: "Ilmuwan Perancis yang membuktikan teori kuman penyakit, menciptakan proses pasteurisasi dan mengembangkan vaksin rabies yang menyelamatkan nyawa.", contributions: ["Teori Kuman Penyakit", "Proses Pasteurisasi", "Vaksin Rabies", "Vaksin Antraks"] }
];

const dampakPositif = [
  { title: "Revolusi Komunikasi", desc: "Internet dan smartphone menghubungkan 5+ miliar manusia secara real-time, menghapus batas geografis dalam pertukaran informasi." },
  { title: "Kemajuan Kedokteran", desc: "Vaksin, antibiotik, dan teknologi medis modern telah meningkatkan harapan hidup rata-rata manusia dari 35 tahun menjadi 73 tahun." },
  { title: "Ketahanan Pangan", desc: "Revolusi hijau dan bioteknologi pertanian memungkinkan produksi pangan global yang cukup untuk memenuhi kebutuhan 8 miliar penduduk bumi." },
  { title: "Efisiensi Energi", desc: "Teknologi energi terbarukan seperti panel surya dan turbin angin semakin mengurangi ketergantungan pada bahan bakar fosil yang mencemari." },
  { title: "Akses Pendidikan Global", desc: "Platform pendidikan online memungkinkan siapapun di manapun mengakses ilmu pengetahuan berkualitas tinggi secara gratis atau terjangkau." },
  { title: "Eksplorasi Antariksa", desc: "Teknologi roket memungkinkan manusia menjelajah tata surya dan menempatkan satelit yang mendukung GPS, cuaca, dan komunikasi global." }
];

const dampakNegatif = [
  { title: "Ancaman Senjata Massal", desc: "Teknologi nuklir, biologi, dan kimia dapat digunakan sebagai senjata yang mampu memusnahkan populasi besar dalam waktu singkat." },
  { title: "Ketergantungan Digital", desc: "Adiksi media sosial dan teknologi digital mengancam kesehatan mental, terutama generasi muda yang tumbuh di era smartphone." },
  { title: "Pemanasan Global", desc: "Industrialisasi dan penggunaan bahan bakar fosil memicu perubahan iklim yang mengancam ekosistem dan kehidupan di seluruh penjuru bumi." },
  { title: "Kesenjangan Digital", desc: "Akses teknologi yang tidak merata menciptakan digital divide antara negara maju dan berkembang, memperlebar ketimpangan global." },
  { title: "Ancaman Privasi Data", desc: "Pengumpulan data masif oleh perusahaan teknologi mengancam privasi individu dan berpotensi digunakan untuk manipulasi dan pengawasan." },
  { title: "Disrupsi Lapangan Kerja", desc: "Otomasi dan kecerdasan buatan berpotensi menggantikan jutaan pekerjaan manusia, membutuhkan adaptasi besar dalam sistem ekonomi global." }
];

const quizData = [
  { q: "Siapakah yang menciptakan World Wide Web (WWW) pada tahun 1989?", options: ["Bill Gates", "Tim Berners-Lee", "Steve Jobs", "Vint Cerf"], answer: 1 },
  { q: "Apa formula terkenal yang dikembangkan oleh Albert Einstein dalam Teori Relativitas Khusus?", options: ["F=ma", "E=mc²", "V=IR", "PV=nRT"], answer: 1 },
  { q: "Tahun berapa Wright Bersaudara berhasil menerbangkan pesawat bermesin untuk pertama kalinya?", options: ["1895", "1903", "1911", "1920"], answer: 1 },
  { q: "Marie Curie menemukan dua unsur radioaktif. Salah satunya adalah Radium. Apa yang satunya lagi?", options: ["Uranium", "Thorium", "Polonium", "Plutonium"], answer: 2 },
  { q: "Siapakah yang dikenal sebagai 'Bapak Genetika' berkat percobaan tanaman kacangnya?", options: ["Charles Darwin", "Louis Pasteur", "Gregor Mendel", "James Watson"], answer: 2 },
  { q: "Satelit buatan pertama yang mengorbit Bumi diluncurkan oleh negara mana pada 1957?", options: ["Amerika Serikat", "Tiongkok", "Jerman", "Uni Soviet"], answer: 3 },
  { q: "Konsep 'Mesin Universal' yang menjadi dasar komputer modern dicetuskan oleh siapa?", options: ["Ada Lovelace", "Alan Turing", "John von Neumann", "Charles Babbage"], answer: 1 },
  { q: "Proses pasteurisasi dinamai berdasarkan nama ilmuwan mana?", options: ["Alexander Fleming", "Robert Koch", "Louis Pasteur", "Joseph Lister"], answer: 2 },
  { q: "Struktur DNA double helix diungkap pada tahun berapa?", options: ["1945", "1953", "1962", "1970"], answer: 1 },
  { q: "Penemuan apakah yang memulai Revolusi Industri secara masif pada abad ke-18?", options: ["Listrik", "Mesin Uap", "Lokomotif", "Telegraf"], answer: 1 }
];

let quizState = { current: 0, score: 0, correct: 0, wrong: 0, timer: null, timeLeft: 30 };
let allAnswered = [];

function initClock() {
  function update() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    document.getElementById('nav-clock').textContent = `${h}:${m}:${s}`;
  }
  update();
  setInterval(update, 1000);
}

function initCursor() {
  const trail = document.getElementById('cursor-trail');
  let mx = 0, my = 0;
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    trail.style.left = (mx - 10) + 'px';
    trail.style.top = (my - 10) + 'px';
  });
  document.addEventListener('mousedown', () => trail.style.transform = 'scale(0.6)');
  document.addEventListener('mouseup', () => trail.style.transform = 'scale(1)');
}

function initParticles() {
  const container = document.getElementById('time-particles');
  if (!container) return;
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const angle = Math.random() * 360;
    const dist = 80 + Math.random() * 130;
    const tx = Math.cos(angle * Math.PI / 180) * dist;
    const ty = Math.sin(angle * Math.PI / 180) * dist;
    p.style.cssText = `
      left: 50%; top: 50%;
      --tx: ${tx}px; --ty: ${ty}px;
      --dur: ${3 + Math.random() * 4}s;
      --delay: ${Math.random() * -4}s;
      background: ${Math.random() > 0.5 ? 'var(--neon-cyan)' : 'var(--neon-purple)'};
      width: ${2 + Math.random() * 3}px;
      height: ${2 + Math.random() * 3}px;
    `;
    container.appendChild(p);
  }
}

function initNavScroll() {
  const nav = document.getElementById('navbar');
  const btt = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      nav.classList.add('scrolled');
      btt.classList.add('visible');
    } else {
      nav.classList.remove('scrolled');
      btt.classList.remove('visible');
    }
  });
  btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function initHeroCounters() {
  const counters = document.querySelectorAll('.stat-num[data-target]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        let count = 0;
        const inc = target / 60;
        const timer = setInterval(() => {
          count += inc;
          if (count >= target) { count = target; clearInterval(timer); }
          el.textContent = Math.floor(count);
        }, 16);
        observer.unobserve(el);
      }
    });
  });
  counters.forEach(c => observer.observe(c));
}

function initTimeline() {
  const container = document.getElementById('timeline-items');
  
  function render(filter) {
    container.innerHTML = '';
    const filtered = filter === 'all' ? timelineData : timelineData.filter(d => d.era === filter);
    filtered.forEach((item, i) => {
      const isLeft = i % 2 === 0;
      const div = document.createElement('div');
      div.className = `timeline-item ${isLeft ? 'left' : ''}`;
      div.innerHTML = `
        <div class="timeline-item-content">
          <div class="timeline-card">
            <div class="timeline-era-tag">ERA ${item.era.toUpperCase()} — ${item.field}</div>
            <div class="timeline-year">${item.year}</div>
            <div class="timeline-title">${item.title}</div>
            <p class="timeline-desc">${item.desc}</p>
          </div>
        </div>
        <div class="timeline-icon-wrap">
          <div class="timeline-dot">${item.icon}</div>
        </div>
        <div class="timeline-item-content" ${isLeft ? '' : 'style="visibility:hidden"'}></div>
      `;
      container.appendChild(div);
      setTimeout(() => {
        const obs = new IntersectionObserver(entries => {
          entries.forEach(e => {
            if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
          });
        }, { threshold: 0.2 });
        obs.observe(div);
      }, 50);
    });
  }

  render('all');

  document.querySelectorAll('.era-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.era-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      render(btn.dataset.era);
    });
  });
}

function initTokoh() {
  const grid = document.getElementById('tokoh-grid');
  const modal = document.getElementById('tokoh-modal');
  const modalContent = document.getElementById('modal-content');
  const closeBtn = document.getElementById('modal-close');

  tokohData.forEach(t => {
    const card = document.createElement('div');
    card.className = 'tokoh-card';
    card.dataset.name = t.name.toLowerCase();
    card.innerHTML = `
      <span class="tokoh-emoji">${t.icon}</span>
      <div class="tokoh-name">${t.name}</div>
      <div class="tokoh-field">${t.field}</div>
      <div class="tokoh-year">${t.year}</div>
    `;
    card.addEventListener('click', () => openModal(t));
    grid.appendChild(card);
  });

  function openModal(t) {
    modalContent.innerHTML = `
      <span class="m-emoji">${t.icon}</span>
      <div class="m-name">${t.name}</div>
      <div class="m-field">${t.field} · ${t.year}</div>
      <p class="m-bio">${t.bio}</p>
      <div class="m-contrib">
        <h4>KONTRIBUSI UTAMA</h4>
        <ul>${t.contributions.map(c => `<li>${c}</li>`).join('')}</ul>
      </div>
    `;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  document.getElementById('tokoh-search').addEventListener('input', e => {
    const val = e.target.value.toLowerCase();
    document.querySelectorAll('.tokoh-card').forEach(card => {
      card.classList.toggle('hidden', !card.dataset.name.includes(val));
    });
  });
}

function initDampak() {
  const posContainer = document.getElementById('dampak-positif');
  const negContainer = document.getElementById('dampak-negatif');

  dampakPositif.forEach((item, i) => {
    const div = document.createElement('div');
    div.className = 'dampak-item';
    div.style.transitionDelay = `${i * 0.1}s`;
    div.innerHTML = `
      <span class="dampak-num">[${String(i+1).padStart(2,'0')}]</span>
      <div class="dampak-text"><strong>${item.title}</strong>${item.desc}</div>
    `;
    posContainer.appendChild(div);
  });

  dampakNegatif.forEach((item, i) => {
    const div = document.createElement('div');
    div.className = 'dampak-item';
    div.style.transitionDelay = `${i * 0.1}s`;
    div.innerHTML = `
      <span class="dampak-num">[${String(i+1).padStart(2,'0')}]</span>
      <div class="dampak-text"><strong>${item.title}</strong>${item.desc}</div>
    `;
    negContainer.appendChild(div);
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        document.querySelectorAll('.dampak-item').forEach(el => el.classList.add('visible'));
      }
    });
  }, { threshold: 0.1 });
  observer.observe(document.getElementById('dampak'));
}

function initQuiz() {
  allAnswered = new Array(quizData.length).fill(null);
  renderQuestion();

  document.getElementById('quiz-restart').addEventListener('click', () => {
    quizState = { current: 0, score: 0, correct: 0, wrong: 0, timer: null, timeLeft: 30 };
    allAnswered = new Array(quizData.length).fill(null);
    document.getElementById('quiz-screen').classList.remove('hidden');
    document.getElementById('quiz-result').classList.add('hidden');
    renderQuestion();
  });
}

function renderQuestion() {
  const q = quizData[quizState.current];
  document.getElementById('q-current').textContent = quizState.current + 1;
  document.getElementById('q-total').textContent = quizData.length;
  document.getElementById('q-score').textContent = quizState.score;
  document.getElementById('q-num').textContent = `Q.${String(quizState.current + 1).padStart(2, '0')}`;
  document.getElementById('q-text').textContent = q.q;
  document.getElementById('q-progress-bar').style.width = `${((quizState.current) / quizData.length) * 100}%`;

  const optContainer = document.getElementById('q-options');
  optContainer.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'q-option';
    btn.textContent = opt;
    btn.addEventListener('click', () => selectAnswer(i));
    optContainer.appendChild(btn);
  });

  startTimer();
}

function startTimer() {
  clearInterval(quizState.timer);
  quizState.timeLeft = 30;
  updateTimerDisplay();
  quizState.timer = setInterval(() => {
    quizState.timeLeft--;
    updateTimerDisplay();
    if (quizState.timeLeft <= 0) {
      clearInterval(quizState.timer);
      autoNext();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const el = document.getElementById('q-timer');
  el.textContent = quizState.timeLeft;
  el.style.color = quizState.timeLeft <= 10 ? '#ff3232' : 'var(--neon-cyan)';
}

function selectAnswer(index) {
  clearInterval(quizState.timer);
  const q = quizData[quizState.current];
  const opts = document.querySelectorAll('.q-option');
  opts.forEach(o => o.classList.add('disabled'));
  opts[q.answer].classList.add('correct');
  if (index !== q.answer) {
    opts[index].classList.add('wrong');
    quizState.wrong++;
  } else {
    quizState.score += 10 + quizState.timeLeft;
    quizState.correct++;
  }
  allAnswered[quizState.current] = index === q.answer;
  document.getElementById('q-score').textContent = quizState.score;
  setTimeout(() => nextQuestion(), 1200);
}

function autoNext() {
  const q = quizData[quizState.current];
  const opts = document.querySelectorAll('.q-option');
  opts.forEach(o => o.classList.add('disabled'));
  opts[q.answer].classList.add('correct');
  allAnswered[quizState.current] = false;
  quizState.wrong++;
  setTimeout(() => nextQuestion(), 1000);
}

function nextQuestion() {
  quizState.current++;
  if (quizState.current >= quizData.length) {
    showResult();
  } else {
    renderQuestion();
  }
}

function showResult() {
  document.getElementById('quiz-screen').classList.add('hidden');
  document.getElementById('quiz-result').classList.remove('hidden');
  document.getElementById('q-progress-bar').style.width = '100%';

  const pct = Math.round((quizState.correct / quizData.length) * 100);
  let rank = '🏆';
  let msg = '';

  if (pct >= 90) { rank = '🥇'; msg = 'LUAR BIASA! Kamu adalah pakar sejarah IPTEK sejati!'; }
  else if (pct >= 70) { rank = '🥈'; msg = 'SANGAT BAGUS! Pengetahuanmu tentang IPTEK sangat kuat.'; }
  else if (pct >= 50) { rank = '🥉'; msg = 'CUKUP BAIK! Terus pelajari sejarah IPTEK lebih dalam.'; }
  else { rank = '🔬'; msg = 'Jangan menyerah! Pelajari materi timeline dan coba lagi.'; }

  document.getElementById('result-rank').textContent = rank;
  document.getElementById('result-score-big').textContent = `${quizState.score} PTS`;
  document.getElementById('result-msg').textContent = msg;
  document.getElementById('result-breakdown').innerHTML = `
    <span>✅ Benar: ${quizState.correct}</span>
    <span>❌ Salah: ${quizState.wrong}</span>
    <span>📊 ${pct}%</span>
  `;
}

function initStats() {
  const internetData = [
    { year: '2000', val: 361, pct: 10 }, { year: '2005', val: 1018, pct: 22 },
    { year: '2010', val: 1971, pct: 37 }, { year: '2015', val: 3185, pct: 50 },
    { year: '2020', val: 4660, pct: 60 }, { year: '2024', val: 5400, pct: 68 }
  ];

  const container = document.getElementById('internet-chart');
  const maxVal = Math.max(...internetData.map(d => d.val));

  internetData.forEach(d => {
    const group = document.createElement('div');
    group.className = 'chart-bar-group';
    const barH = Math.round((d.val / maxVal) * 130);
    group.innerHTML = `
      <div class="chart-bar-val">${d.val}M</div>
      <div class="chart-bar" style="height:0px" data-height="${barH}px"></div>
      <div class="chart-bar-label">${d.year}</div>
    `;
    container.appendChild(group);
  });

  const miniContainer = document.getElementById('mini-bars');
  [40, 55, 60, 65, 72, 80, 88, 95].forEach(h => {
    const bar = document.createElement('div');
    bar.className = 'mini-bar';
    bar.style.height = '0px';
    bar.dataset.height = `${Math.round(h * 0.6)}px`;
    miniContainer.appendChild(bar);
  });

  const processorData = [
    { year: '1971', mhz: 0.1 }, { year: '1980', mhz: 8 }, { year: '1990', mhz: 25 },
    { year: '2000', mhz: 1500 }, { year: '2010', mhz: 3000 }, { year: '2020', mhz: 5000 }
  ];

  const svgContainer = document.getElementById('processor-chart');
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 600 150');
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.classList.add('chart-line-svg');

  const maxMhz = Math.max(...processorData.map(d => d.mhz));
  const points = processorData.map((d, i) => {
    const x = (i / (processorData.length - 1)) * 580 + 10;
    const y = 140 - (d.mhz / maxMhz) * 120;
    return `${x},${y}`;
  });

  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  defs.innerHTML = `
    <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#00f0ff"/>
      <stop offset="100%" stop-color="#b200ff"/>
    </linearGradient>
    <linearGradient id="fillGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="rgba(0,240,255,0.2)"/>
      <stop offset="100%" stop-color="rgba(0,240,255,0)"/>
    </linearGradient>
  `;
  svg.appendChild(defs);

  const area = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
  const areaPoints = `10,140 ${points.join(' ')} 590,140`;
  area.setAttribute('points', areaPoints);
  area.setAttribute('fill', 'url(#fillGrad)');
  svg.appendChild(area);

  const line = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
  line.setAttribute('points', points.join(' '));
  line.setAttribute('fill', 'none');
  line.setAttribute('stroke', 'url(#lineGrad)');
  line.setAttribute('stroke-width', '2.5');
  line.setAttribute('stroke-linecap', 'round');
  svg.appendChild(line);

  processorData.forEach((d, i) => {
    const x = (i / (processorData.length - 1)) * 580 + 10;
    const y = 140 - (d.mhz / maxMhz) * 120;
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', x); circle.setAttribute('cy', y);
    circle.setAttribute('r', '4'); circle.setAttribute('fill', '#00f0ff');
    circle.setAttribute('filter', 'drop-shadow(0 0 4px #00f0ff)');
    svg.appendChild(circle);
    const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    label.setAttribute('x', x); label.setAttribute('y', 148);
    label.setAttribute('text-anchor', 'middle');
    label.setAttribute('fill', 'rgba(232,244,255,0.4)');
    label.setAttribute('font-size', '9');
    label.setAttribute('font-family', 'Share Tech Mono');
    label.textContent = d.year;
    svg.appendChild(label);
  });

  svgContainer.appendChild(svg);

  const statsObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        document.querySelectorAll('.chart-bar[data-height]').forEach(b => {
          b.style.height = b.dataset.height;
        });
        document.querySelectorAll('.mini-bar[data-height]').forEach(b => {
          b.style.height = b.dataset.height;
        });
        statsObserver.disconnect();
      }
    });
  }, { threshold: 0.3 });
  statsObserver.observe(document.getElementById('stats'));
}

function initScrollAnimations() {
  const sections = document.querySelectorAll('section, .stat-card, .team-card');
  sections.forEach(s => s.classList.add('fade-in-section'));

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  sections.forEach(s => observer.observe(s));
}

function initRingYear() {
  const years = ['3000 SM', '1687', '1876', '1969', '1989', '2007', '2022', '2024'];
  let idx = 0;
  setInterval(() => {
    idx = (idx + 1) % years.length;
    document.getElementById('ring-year').textContent = years[idx];
  }, 2000);
}

document.addEventListener('DOMContentLoaded', () => {
  initClock();
  initCursor();
  initParticles();
  initNavScroll();
  initHeroCounters();
  initTimeline();
  initTokoh();
  initDampak();
  initQuiz();
  initStats();
  initScrollAnimations();
  initRingYear();
});
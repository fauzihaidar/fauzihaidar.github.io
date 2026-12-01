(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ====== EDIT YOUR PROJECTS HERE ====== */
  var EXPERTISE = [
    {
      "name": "Company Website Feature Testing",
      "cat": "Functional",
      "desc": "End-to-end testing of new features on a company website with the team to confirm the system works as specified.",
      "role": "Software Quality Assurance",
      "scope": "New website features written in the business requirements document.",
      "acts": [
        "Designed positive, negative and edge-case test cases from business requirements",
        "Prepared and validated relevant test data",
        "Logged bugs in Jira with steps, evidence and impact"
      ],
      "tools": [
        "Jira",
        "Postman",
        "Microsoft Excel"
      ],
      "outcome": "Features verified against specifications before release.",
      "img": ""
    },
    {
      "name": "B2B Integration & SIT",
      "cat": "Integration",
      "desc": "System Integration Testing and B2B integration testing between companies to keep data exchange running smoothly.",
      "role": "Software Quality Assurance",
      "scope": "Data exchange between company systems and partner systems.",
      "acts": [
        "Tested API requests and responses with Postman",
        "Verified exchanged data in the user interface and database",
        "Reported and tracked integration bugs with developers"
      ],
      "tools": [
        "Postman",
        "Jira",
        "SQL Server"
      ],
      "outcome": "Smooth data exchange between companies confirmed.",
      "img": ""
    },
    {
      "name": "UAT Coordination",
      "cat": "UAT",
      "desc": "Coordinated User Acceptance Testing with users, guided each session and documented their feedback.",
      "role": "UAT Coordinator",
      "scope": "UAT sessions with business users and the follow-up documentation.",
      "acts": [
        "Guided users through the trial runs",
        "Documented feedback and issues",
        "Compiled test reports and UAT documentation"
      ],
      "tools": [
        "Jira",
        "Microsoft Excel"
      ],
      "outcome": "Feedback turned into improvements so features fit user needs better.",
      "img": ""
    },
    {
      "name": "Database Data Validation",
      "cat": "Database",
      "desc": "Validated data on the user interface and directly in the database to confirm consistent, accurate system information.",
      "role": "Software Quality Assurance",
      "scope": "Data shown in the application compared with stored records.",
      "acts": [
        "Wrote SQL queries in SQL Server Management Studio",
        "Compared UI values with database records",
        "Reviewed AI-drafted queries manually before use"
      ],
      "tools": [
        "SQL Server",
        "MySQL",
        "Microsoft Excel"
      ],
      "outcome": "Consistency and accuracy of system data confirmed.",
      "img": ""
    },
    {
      "name": "AI-Assisted Test Preparation",
      "cat": "Functional",
      "desc": "Used Microsoft Copilot and Claude to draft test cases, API scripts, SQL queries and test data, with manual review before execution.",
      "role": "Software Quality Assurance",
      "scope": "Test preparation for web features and API validation.",
      "acts": [
        "Generated draft test cases and edge-case scenarios from requirements",
        "Created and improved Postman API scripts",
        "Reviewed, adjusted and validated every output manually"
      ],
      "tools": [
        "Microsoft Copilot",
        "Claude",
        "Postman"
      ],
      "outcome": "Shorter test preparation time while keeping quality through manual review.",
      "img": ""
    }
  ];

  /* PROJECTS: add your real (anonymised) projects here. Leave empty to show a "coming soon" message.
     Example: { name: '', cat: 'Functional', desc: '', role: '', scope: '', acts: [''], tools: [''], outcome: '', img: '' } */
  var PROJECTS = [
    {
      "featured": true,
      "url": "https://fauzihaidar.github.io/timesheet-generator/",
      "name": "Timesheet Generator",
      "label": "Web application",
      "cat": "Functional",
      "desc": "A web app that fills in the twice-monthly timesheet automatically: dates, weekends, national holidays and leave are set for you, and the result downloads as Excel or PDF.",
      "steps": [
        "Enter the period, identity and leave dates",
        "Weekends, national holidays (SKB) and leave are marked automatically",
        "Download the finished timesheet as Excel or PDF"
      ],
      "tools": [
        "Excel",
        "PDF",
        "SKB 2026–2027"
      ],
      "paras": [
        "The Timesheet Generator app is designed to simplify and automate the monthly timesheet process, which is filled in twice a month.",
        "Users only fill in the timesheet data form and attendance dates, without having to match dates and days to the calendar by hand.",
        "The system automatically sets dates, days, weekends and national holidays based on the applicable SKB (Joint Ministerial Decree). For leave dates, users simply pick the dates in the calendar and the system marks them in red automatically.",
        "Users also no longer need to colour cells manually or paste a signature into the Excel file. Simply upload the timesheet template and the signature file, and the system processes all the data automatically.",
        "The timesheet can be downloaded as Excel or PDF, making the process more practical, efficient, accurate and ready to submit."
      ]
    },
    {
      "featured": true,
      "url": "https://fauzihaidar.github.io/tabungan-saya/",
      "name": "Finwise",
      "label": "Web application",
      "cat": "Functional",
      "desc": "A personal finance app for recording income and daily expenses, so every transaction is documented and the financial report can be downloaded as PDF.",
      "steps": [
        "Record income and daily expenses",
        "Monitor and evaluate your finances from the recorded transactions",
        "Download the financial report as PDF"
      ],
      "tools": [
        "PDF"
      ],
      "paras": [
        "Finwise is a finance recording and management app designed to help users monitor all financial activity systematically, from recording income to daily expenses.",
        "Every transaction is documented properly, which makes it easier to monitor, control and evaluate financial condition.",
        "The recorded transaction data can be processed and presented as a financial report in PDF format, making documentation and financial analysis easier."
      ]
    }
  ];

  var root = document.documentElement;
  var esc = function (s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; };

  /* ====== LANGUAGE (EN / ID) ====== Add new English text on the left and its Indonesian version on the right. */
  var D = {
      "Skip to content": "Lewati ke konten",
      "Home": "Beranda",
      "About Me": "Tentang Saya",
      "Projects": "Proyek",
      "Contact": "Kontak",
      "Main": "Utama",
      "Language": "Bahasa",
      "Toggle dark mode": "Ubah mode gelap",
      "Open menu": "Buka menu",
      "Back to top": "Kembali ke atas",
      "Close": "Tutup",
      "Download CV": "Unduh CV",
      "Software quality,": "Kualitas perangkat lunak,",
      "tested before it reaches your users.": "diuji sebelum sampai ke pengguna Anda.",
      "Explore My Work": "Lihat Karya Saya",
      "Typical testing workflow": "Alur kerja pengujian umum",
      "Test cycle": "Siklus pengujian",
      "Requirements reviewed": "Requirement ditinjau",
      "Test cases written": "Test case disusun",
      "Software Quality Assurance with 5+ years in IT, from web development to leading a QA team.": "Software Quality Assurance dengan pengalaman lebih dari 5 tahun di bidang IT, dari web development hingga memimpin tim QA.",
      "I started my career as a Web Developer with PHP and Laravel, which helps me understand applications from the developer's side. Most recently I led a QA team using Scrum, covering sprint planning, sprint review and test metrics reporting.": "Saya memulai karier sebagai Web Developer dengan PHP dan Laravel, sehingga memahami aplikasi dari sudut pandang developer. Terakhir, saya memimpin tim QA dengan Scrum, mencakup Sprint Planning, Sprint Review, dan pelaporan metrik pengujian.",
      "Focus": "Fokus",
      "Works with": "Bekerja dengan",
      "Interests": "Minat",
      "Contribution:": "Kontribusi:",
      "Filter projects": "Filter proyek",
      "All": "Semua",
      "Functional": "Fungsional",
      "View Details": "Lihat Detail",
      "Functional testing": "Pengujian fungsional",
      "UAT testing": "Pengujian UAT",
      "Role": "Peran",
      "Scope": "Cakupan",
      "Testing activities": "Aktivitas pengujian",
      "Tools used": "Tools yang digunakan",
      "Outcome": "Hasil",
      "Let's Work Together": "Mari Bekerja Sama",
      "Looking for a tester who cares about the details? Send me a message about your team or project and I will get back to you.": "Mencari tester yang peduli pada detail? Kirim pesan tentang tim atau proyek Anda dan saya akan membalasnya.",
      "Full Name": "Nama Lengkap",
      "Email Address": "Alamat Email",
      "Subject": "Subjek",
      "Message": "Pesan",
      "Send Message": "Kirim Pesan",
      "Demo form: this opens your email app with the message prepared. Nothing is sent until you press send there.": "Form demo: tombol ini membuka aplikasi email dengan pesan yang sudah disiapkan. Tidak ada yang terkirim sampai Anda menekan kirim di sana.",
      "Enter your full name.": "Masukkan nama lengkap Anda.",
      "Enter a valid email address, for example name@company.com.": "Masukkan alamat email yang valid, misalnya nama@perusahaan.com.",
      "Enter a subject of at least 3 characters.": "Masukkan subjek minimal 3 karakter.",
      "Write a message of at least 10 characters.": "Tulis pesan minimal 10 karakter.",
      "Please fix the highlighted fields.": "Perbaiki kolom yang ditandai.",
      "Your email app should open with the message ready. The message is not sent until you send it there.": "Aplikasi email Anda akan terbuka dengan pesan siap kirim. Pesan belum terkirim sampai Anda mengirimnya dari sana.",
      "Hello, I'm Fauzi Haidar Basyir.": "Halo, saya Fauzi Haidar Basyir.",
      "Software Quality Assurance with 5+ years in IT: 4 years in IT Quality Assurance and 1 year as a Web Developer. I design test scenarios and test cases, run functional, SIT, B2B integration and UAT testing, and validate data with SQL, bridging business teams and developers.": "Software Quality Assurance dengan pengalaman lebih dari 5 tahun di bidang IT: 4 tahun sebagai IT Quality Assurance dan 1 tahun sebagai Web Developer. Saya merancang test scenario dan test case, menjalankan functional testing, SIT, integrasi B2B, dan UAT, serta memvalidasi data dengan SQL, menjembatani tim bisnis dan developer.",
      "Portrait of Fauzi Haidar Basyir": "Potret Fauzi Haidar Basyir",
      "SIT & UAT executed": "SIT & UAT dijalankan",
      "Bugs reported & retested": "Bug dilaporkan & diuji ulang",
      "I am a Software Quality Assurance professional with more than 5 years in information technology: 4 years in IT Quality Assurance and 1 year as a Web Developer. I design test scenarios and test cases, run functional testing, System Integration Testing (SIT), B2B integration testing and UAT, and validate data with SQL.": "Saya adalah profesional Software Quality Assurance dengan pengalaman lebih dari 5 tahun di bidang teknologi informasi: 4 tahun sebagai IT Quality Assurance dan 1 tahun sebagai Web Developer. Saya merancang test scenario dan test case, menjalankan functional testing, System Integration Testing (SIT), pengujian integrasi B2B, dan UAT, serta memvalidasi data dengan SQL.",
      "I use AI tools (Microsoft Copilot and Claude) to speed up drafting test cases, test scripts and test data, and I always review and validate the results manually to keep quality high. I bridge communication between business teams and developers.": "Saya memanfaatkan AI (Microsoft Copilot dan Claude) untuk mempercepat penyusunan test case, test script, dan test data, dengan tetap mereview dan memvalidasi hasilnya secara manual demi menjaga kualitas. Saya menjembatani komunikasi antara tim bisnis dan developer.",
      "Experience": "Pengalaman",
      "5+ years in IT (4 in QA, 1 as Web Developer)": "5+ tahun di bidang IT (4 tahun QA, 1 tahun Web Developer)",
      "Functional testing, SIT, B2B integration and UAT": "Functional testing, SIT, integrasi B2B, dan UAT",
      "Business teams, Developers, QA team": "Tim bisnis, Developer, tim QA",
      "Education": "Pendidikan",
      "Bachelor of Computer Science (S.Kom.), Information Systems, Universitas Gunadarma": "Sarjana Komputer (S.Kom.), Sistem Informasi, Universitas Gunadarma",
      "Software quality, problem solving, AI-assisted testing": "Kualitas perangkat lunak, pemecahan masalah, pengujian berbantuan AI",
      "Apr 2026 – Aug 2026": "Apr 2026 – Agu 2026",
      "Nov 2022 – Present": "Nov 2022 – Sekarang",
      "Lead the QA team and manage the task backlog with Scrum so projects run efficiently and releases meet Go-Live targets.": "Memimpin tim QA dan mengelola backlog tugas dengan Scrum agar proyek berjalan efisien dan rilis memenuhi target Go-Live.",
      "Design mindmaps and testing guidance that satisfy the RTM document, a mandatory quality requirement before release to production.": "Merancang mindmap dan testing guidance untuk memenuhi dokumen RTM, persyaratan wajib penjaminan kualitas sebelum rilis ke production.",
      "Facilitate Sprint Planning and lead Sprint Review, presenting test metrics and the number of test scenarios executed.": "Memfasilitasi Sprint Planning dan memimpin Sprint Review untuk mempresentasikan metrik pengujian dan jumlah test scenario yang dieksekusi.",
      "Monitor bug tracking and SQL database validation with developers so technical issues are resolved quickly.": "Memantau pelacakan bug dan validasi database SQL bersama developer agar isu teknis segera terselesaikan.",
      "introduced AI support (Microsoft Copilot and Claude) for test cases, test data and test scripts, with a manual review step before results are used.": "mendorong pemanfaatan AI (Microsoft Copilot dan Claude) untuk test case, test data, dan test script, dengan proses review manual sebelum hasilnya digunakan.",
      "Design test scenarios and test cases from business requirements, covering positive, negative and edge cases.": "Merancang test scenario dan test case dari business requirement, mencakup skenario positif, negatif, dan edge case.",
      "Run functional testing, System Integration Testing (SIT) and B2B integration testing to keep data exchange between companies running smoothly.": "Melaksanakan functional testing, System Integration Testing (SIT), dan pengujian integrasi B2B untuk memastikan pertukaran data antarperusahaan berjalan lancar.",
      "Verify data on the user interface and validate it directly in the database for consistency and accuracy.": "Memverifikasi data pada antarmuka pengguna dan memvalidasinya langsung di database untuk memastikan konsistensi dan akurasi.",
      "Log and track bugs in Jira with reproduction steps, evidence and impact.": "Mencatat dan melacak bug di Jira lengkap dengan langkah reproduksi, bukti, dan dampaknya.",
      "Coordinate User Acceptance Testing (UAT) with users, guide the sessions and document feedback.": "Mengoordinasikan User Acceptance Testing (UAT) bersama pengguna, mendampingi sesi uji, dan mendokumentasikan feedback.",
      "used AI (Microsoft Copilot and Claude) to draft test cases, Postman API scripts and SQL queries, then reviewed them manually, which shortened test preparation time.": "memanfaatkan AI (Microsoft Copilot dan Claude) untuk membuat draft test case, script API Postman, dan query SQL, lalu mereviewnya secara manual sehingga waktu persiapan pengujian lebih singkat.",
      "Built and maintained internal web applications with PHP and the Laravel framework.": "Membangun dan memelihara aplikasi web internal dengan PHP dan framework Laravel.",
      "Implemented new features from business needs and optimised the performance of running applications.": "Mengimplementasikan fitur baru sesuai kebutuhan bisnis dan mengoptimalkan performa aplikasi yang berjalan.",
      "Tracked and fixed bugs found in testing and production environments.": "Melacak dan memperbaiki bug yang ditemukan di lingkungan testing maupun production.",
      "Optimised MySQL queries to improve response speed and protect data integrity.": "Mengoptimalkan query MySQL untuk meningkatkan kecepatan respons dan menjaga integritas data.",
      "Ran unit and feature tests myself before handing the application over to UAT.": "Melakukan pengujian mandiri (unit/feature testing) sebelum aplikasi diserahkan ke tahap UAT.",
      "wrote technical documentation on code architecture and feature modules as a guide for the development team.": "menyusun dokumentasi teknis mengenai arsitektur kode dan modul fitur sebagai panduan bagi tim pengembang.",
      "Integration": "Integrasi",
      "Integration testing": "Pengujian integrasi",
      "Fauzi Haidar Basyir. All rights reserved.": "Fauzi Haidar Basyir. Seluruh hak cipta dilindungi.",
      "Company Website Feature Testing": "Pengujian Fitur Website Perusahaan",
      "End-to-end testing of new features on a company website with the team to confirm the system works as specified.": "Pengujian menyeluruh fitur baru pada website perusahaan bersama tim untuk memastikan sistem berjalan sesuai spesifikasi.",
      "New website features written in the business requirements document.": "Fitur baru website sesuai dokumen kebutuhan bisnis.",
      "Designed positive, negative and edge-case test cases from business requirements": "Merancang test case positif, negatif, dan edge case dari business requirement",
      "Prepared and validated relevant test data": "Menyiapkan dan memvalidasi test data yang relevan",
      "Logged bugs in Jira with steps, evidence and impact": "Mencatat bug di Jira dengan langkah, bukti, dan dampaknya",
      "Features verified against specifications before release.": "Fitur diverifikasi terhadap spesifikasi sebelum dirilis.",
      "B2B Integration & SIT": "Integrasi B2B & SIT",
      "System Integration Testing and B2B integration testing between companies to keep data exchange running smoothly.": "System Integration Testing dan pengujian integrasi B2B antarperusahaan untuk memastikan pertukaran data berjalan lancar.",
      "Data exchange between company systems and partner systems.": "Pertukaran data antara sistem perusahaan dan sistem mitra.",
      "Tested API requests and responses with Postman": "Menguji request dan response API dengan Postman",
      "Verified exchanged data in the user interface and database": "Memverifikasi data yang dipertukarkan di antarmuka pengguna dan database",
      "Reported and tracked integration bugs with developers": "Melaporkan dan melacak bug integrasi bersama developer",
      "Smooth data exchange between companies confirmed.": "Kelancaran pertukaran data antarperusahaan terkonfirmasi.",
      "UAT Coordination": "Koordinasi UAT",
      "UAT Coordinator": "Koordinator UAT",
      "Coordinated User Acceptance Testing with users, guided each session and documented their feedback.": "Mengoordinasikan User Acceptance Testing bersama pengguna, mendampingi setiap sesi, dan mendokumentasikan feedback mereka.",
      "UAT sessions with business users and the follow-up documentation.": "Sesi UAT bersama pengguna bisnis dan dokumentasi tindak lanjutnya.",
      "Guided users through the trial runs": "Mendampingi pengguna selama uji coba",
      "Documented feedback and issues": "Mendokumentasikan feedback dan isu",
      "Compiled test reports and UAT documentation": "Menyusun laporan pengujian dan dokumentasi UAT",
      "Feedback turned into improvements so features fit user needs better.": "Feedback diterjemahkan menjadi perbaikan agar fitur lebih sesuai kebutuhan pengguna.",
      "Database Data Validation": "Validasi Data Database",
      "Validated data on the user interface and directly in the database to confirm consistent, accurate system information.": "Memvalidasi data pada antarmuka pengguna dan langsung di database untuk memastikan informasi sistem konsisten dan akurat.",
      "Data shown in the application compared with stored records.": "Data yang tampil di aplikasi dibandingkan dengan data tersimpan.",
      "Wrote SQL queries in SQL Server Management Studio": "Menulis query SQL di SQL Server Management Studio",
      "Compared UI values with database records": "Membandingkan nilai di UI dengan data di database",
      "Reviewed AI-drafted queries manually before use": "Mereview query hasil draft AI secara manual sebelum digunakan",
      "Consistency and accuracy of system data confirmed.": "Konsistensi dan akurasi data sistem terkonfirmasi.",
      "AI-Assisted Test Preparation": "Persiapan Pengujian Berbantuan AI",
      "Used Microsoft Copilot and Claude to draft test cases, API scripts, SQL queries and test data, with manual review before execution.": "Memakai Microsoft Copilot dan Claude untuk membuat draft test case, script API, query SQL, dan test data, dengan review manual sebelum dieksekusi.",
      "Test preparation for web features and API validation.": "Persiapan pengujian fitur web dan validasi API.",
      "Generated draft test cases and edge-case scenarios from requirements": "Menghasilkan draft test case dan skenario edge case dari requirement",
      "Created and improved Postman API scripts": "Membuat dan memperbaiki script API Postman",
      "Reviewed, adjusted and validated every output manually": "Mereview, menyesuaikan, dan memvalidasi setiap hasil secara manual",
      "Shorter test preparation time while keeping quality through manual review.": "Waktu persiapan pengujian lebih singkat dengan kualitas tetap terjaga lewat review manual.",
      "Expertise": "Keahlian",
      "Testing Expertise": "Keahlian Pengujian",
      "Areas of testing I work in, summarised from my experience. Details are anonymised and no confidential data is shown.": "Bidang pengujian yang saya tangani, diringkas dari pengalaman saya. Detail dianonimkan dan tidak ada data rahasia yang ditampilkan.",
      "Project case studies are coming soon.": "Studi kasus proyek akan segera ditambahkan.",
      "Timesheet Generator": "Generator Timesheet",
      "Web application": "Aplikasi web",
      "Featured project": "Proyek unggulan",
      "Open project": "Buka proyek",
      "How it works": "Cara kerja",
      "A web app that fills in the twice-monthly timesheet automatically: dates, weekends, national holidays and leave are set for you, and the result downloads as Excel or PDF.": "Aplikasi web yang mengisi timesheet dua kali sebulan secara otomatis: tanggal, akhir pekan, libur nasional, dan cuti diatur otomatis, lalu hasilnya diunduh dalam format Excel atau PDF.",
      "Enter the period, identity and leave dates": "Isi periode, identitas, dan tanggal cuti",
      "Weekends, national holidays (SKB) and leave are marked automatically": "Akhir pekan, libur nasional (SKB), dan cuti ditandai otomatis",
      "Download the finished timesheet as Excel or PDF": "Unduh timesheet jadi dalam format Excel atau PDF",
      "The Timesheet Generator app is designed to simplify and automate the monthly timesheet process, which is filled in twice a month.": "Aplikasi Generator Timesheet dirancang untuk mempermudah dan mengotomatisasi proses pengisian timesheet bulanan yang dilakukan dua kali dalam satu bulan.",
      "Users only fill in the timesheet data form and attendance dates, without having to match dates and days to the calendar by hand.": "Pengguna cukup mengisi formulir data timesheet dan tanggal absensi, tanpa perlu menyesuaikan tanggal maupun hari secara manual dengan kalender.",
      "The system automatically sets dates, days, weekends and national holidays based on the applicable SKB (Joint Ministerial Decree). For leave dates, users simply pick the dates in the calendar and the system marks them in red automatically.": "Sistem secara otomatis mengatur tanggal, hari, akhir pekan (weekend), serta hari libur nasional berdasarkan SKB (Surat Keputusan Bersama) yang berlaku. Untuk tanggal cuti, pengguna cukup memilih tanggal melalui kalender yang tersedia, kemudian sistem akan secara otomatis memberikan penanda warna merah pada tanggal tersebut.",
      "Users also no longer need to colour cells manually or paste a signature into the Excel file. Simply upload the timesheet template and the signature file, and the system processes all the data automatically.": "Pengguna juga tidak perlu lagi memberikan penanda warna secara manual maupun menempelkan tanda tangan ke dalam file Excel. Cukup dengan mengunggah template timesheet dan file tanda tangan, sistem akan memproses seluruh data secara otomatis.",
      "The timesheet can be downloaded as Excel or PDF, making the process more practical, efficient, accurate and ready to submit.": "Hasil timesheet dapat diunduh dalam format Excel maupun PDF, sehingga proses pengisian menjadi lebih praktis, efisien, akurat, dan siap untuk diserahkan.",
      "A personal finance app for recording income and daily expenses, so every transaction is documented and the financial report can be downloaded as PDF.": "Aplikasi keuangan pribadi untuk mencatat pemasukan dan pengeluaran harian, sehingga setiap transaksi terdokumentasi dan laporan keuangan dapat diunduh dalam format PDF.",
      "Record income and daily expenses": "Catat pemasukan dan pengeluaran harian",
      "Monitor and evaluate your finances from the recorded transactions": "Pantau dan evaluasi kondisi keuangan dari transaksi yang tercatat",
      "Download the financial report as PDF": "Unduh laporan keuangan dalam format PDF",
      "Finwise is a finance recording and management app designed to help users monitor all financial activity systematically, from recording income to daily expenses.": "Finwise merupakan aplikasi pencatatan dan pengelolaan keuangan yang dirancang untuk membantu pengguna memantau seluruh aktivitas keuangan secara sistematis, mulai dari pencatatan pemasukan hingga pengeluaran harian.",
      "Every transaction is documented properly, which makes it easier to monitor, control and evaluate financial condition.": "Setiap transaksi terdokumentasi dengan baik sehingga memudahkan proses pemantauan, pengendalian, dan evaluasi kondisi keuangan.",
      "The recorded transaction data can be processed and presented as a financial report in PDF format, making documentation and financial analysis easier.": "Data transaksi yang telah tercatat dapat diolah dan disajikan dalam bentuk laporan keuangan berformat PDF, sehingga memudahkan proses dokumentasi dan analisis keuangan."
  };
  var DESC_ID = 'Portofolio Fauzi Haidar Basyir, Software Quality Assurance dengan pengalaman lebih dari 5 tahun, fokus pada functional testing, SIT, integrasi B2B, dan UAT.';
  var cur = 'all', lang = null;
  try { lang = localStorage.getItem('lang'); } catch (e) {}
  if (lang !== 'en' && lang !== 'id') lang = ((navigator.language || '').toLowerCase().indexOf('id') === 0) ? 'id' : 'en';
  var t = function (x) { return lang === 'id' && D[x] ? D[x] : x; };
  var metaD = document.querySelector('meta[name=description]'), descEn = metaD.content;
  function applyLang() {
    root.lang = lang;
    $$('.err').forEach(function (e) { e.textContent = ''; });
    $$('.f.bad').forEach(function (f) { f.classList.remove('bad'); });
    $('#note').textContent = '';
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: function (n) {
      return (!n.nodeValue.trim() || n.parentNode.closest('script,style,#grid,#pgrid,#m-body')) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; } });
    var n, list = []; while ((n = w.nextNode())) list.push(n);
    list.forEach(function (n) {
      if (n.__o === undefined) n.__o = n.nodeValue;
      var k = n.__o.trim();
      n.nodeValue = (lang === 'id' && D[k]) ? n.__o.replace(k, function () { return D[k]; }) : n.__o;
    });
    $$('[aria-label],[alt]').forEach(function (el) {
      ['aria-label', 'alt'].forEach(function (a) {
        if (!el.hasAttribute(a)) return;
        var o = '_o' + a; if (el[o] === undefined) el[o] = el.getAttribute(a);
        el.setAttribute(a, t(el[o]));
      });
    });
    metaD.content = lang === 'id' ? DESC_ID : descEn;
    $$('#langs button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.l === lang)); });
    if (modal.open) modal.close();
    render(cur);
    renderProjects();
  }


  $('#theme').addEventListener('click', function () {
    var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  var nav = $('#nav'), topBtn = $('#top'), menu = $('#menu'), burger = $('#burger');
  function onScroll() {
    nav.classList.toggle('sc', window.scrollY > 10);
    topBtn.classList.toggle('show', window.scrollY > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  function closeMenu() { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
  topBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  var links = $$('a', menu);
  var secObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) links.forEach(function (l) { l.classList.toggle('active', l.getAttribute('href') === '#' + en.target.id); });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(function (s) { secObs.observe(s); });

  var rvObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); rvObs.unobserve(en.target); } });
  }, { threshold: 0.12 });
  $$('.rv').forEach(function (el) { rvObs.observe(el); });

  $$('#run li').forEach(function (li, i) { setTimeout(function () { li.classList.add('ok'); }, 700 + i * 650); });

  var grid = $('#grid'), pgrid = $('#pgrid');
  function render(f) {
    cur = f; grid.innerHTML = '';
    EXPERTISE.forEach(function (p, i) {
      if (f !== 'all' && p.cat !== f) return;
      var c = document.createElement('article');
      c.className = 'pc';
      c.innerHTML = '<span class="cat">' + esc(t(p.cat + ' testing')) + '</span><h3>' + esc(t(p.name)) + '</h3><p>' + esc(t(p.desc)) +
        '</p><button class="btn btn-ghost btn-sm" type="button" data-i="' + i + '">' + esc(t('View Details')) + '</button>';
      grid.appendChild(c);
    });
  }
  render('all');
  $('#filters').addEventListener('click', function (e) {
    var b = e.target.closest('.chip'); if (!b) return;
    $$('.chip').forEach(function (c) { c.classList.toggle('on', c === b); });
    render(b.dataset.f);
  });

  var modal = $('#modal'), mb = $('#m-body'), lastBtn = null;
  function openItem(b, p) {
    lastBtn = b;
    if (p.paras) {
      mb.innerHTML = '<div class="tags"><span>' + esc(t(p.label)) + '</span></div><h3 id="m-title">' + esc(t(p.name)) + '</h3>' +
        p.paras.map(function (x) { return '<p>' + esc(t(x)) + '</p>'; }).join('') +
        '<p class="go"><a class="btn" href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(t('Open project')) + '</a></p>';
      modal.showModal(); return;
    }
    mb.innerHTML = '<div class="tags"><span>' + esc(t(p.cat + ' testing')) + '</span></div><h3 id="m-title">' + esc(t(p.name)) + '</h3><p>' + esc(t(p.desc)) +
      '</p><h4>' + t('Role') + '</h4><p>' + esc(t(p.role)) + '</p><h4>' + t('Scope') + '</h4><p>' + esc(t(p.scope)) +
      '</p><h4>' + t('Testing activities') + '</h4><ul>' + p.acts.map(function (a) { return '<li>' + esc(t(a)) + '</li>'; }).join('') +
      '</ul><h4>' + t('Tools used') + '</h4><div class="tags">' + p.tools.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') +
      '</div><h4>' + t('Outcome') + '</h4><p>' + esc(t(p.outcome)) + '</p>' +
      (p.img ? '<img src="' + esc(p.img) + '" alt="' + esc(t(p.name)) + '" loading="lazy">' : '');
    modal.showModal();
  }
  grid.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-i]'); if (b) openItem(b, EXPERTISE[b.dataset.i]);
  });
  pgrid.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-i]'); if (b) openItem(b, PROJECTS[b.dataset.i]);
  });
  function renderProjects() {
    pgrid.innerHTML = '';
    if (!PROJECTS.length) { pgrid.innerHTML = '<p class="empty">' + esc(t('Project case studies are coming soon.')) + '</p>'; return; }
    PROJECTS.forEach(function (p, i) {
      var c = document.createElement('article'), lbl = p.label ? t(p.label) : t(p.cat + ' testing');
      var tags = (p.tools || []).map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('');
      if (p.url) {
        var a = 'href="' + esc(p.url) + '" target="_blank" rel="noopener"';
        c.className = 'pc feat';
        c.innerHTML = '<div class="f-main"><span class="badge">' + esc(t('Featured project')) + '</span><span class="cat">' + esc(lbl) +
          '</span><h3><a class="stretch" ' + a + '>' + esc(t(p.name)) + '</a></h3><p>' + esc(t(p.desc)) + '</p><div class="tags">' + tags +
          '</div><div class="row"><button class="btn btn-ghost btn-sm" type="button" data-i="' + i + '">' + esc(t('View Details')) +
          '</button><a class="btn btn-sm" ' + a + '>' + esc(t('Open project')) + '</a></div></div><div class="f-side"><h4>' + esc(t('How it works')) +
          '</h4><ol class="steps">' + p.steps.map(function (x) { return '<li>' + esc(t(x)) + '</li>'; }).join('') + '</ol></div>';
      } else {
        c.className = 'pc';
        c.innerHTML = '<span class="cat">' + esc(lbl) + '</span><h3>' + esc(t(p.name)) + '</h3><p>' + esc(t(p.desc)) +
          '</p><button class="btn btn-ghost btn-sm" type="button" data-i="' + i + '">' + esc(t('View Details')) + '</button>';
      }
      pgrid.appendChild(c);
    });
  }
  $('#m-x').addEventListener('click', function () { modal.close(); });
  modal.addEventListener('click', function (e) { if (e.target === modal) modal.close(); });
  modal.addEventListener('close', function () { if (lastBtn) lastBtn.focus(); });

  var form = $('#form'), note = $('#note');
  var rules = {
    name: function (v) { return v.length < 2 ? 'Enter your full name.' : ''; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Enter a valid email address, for example name@company.com.'; },
    subject: function (v) { return v.length < 3 ? 'Enter a subject of at least 3 characters.' : ''; },
    message: function (v) { return v.length < 10 ? 'Write a message of at least 10 characters.' : ''; }
  };
  function check(k) {
    var el = form.elements[k], msg = t(rules[k](el.value.trim()));
    $('#e-' + k).textContent = msg;
    el.closest('.f').classList.toggle('bad', !!msg);
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  }
  Object.keys(rules).forEach(function (k) { form.elements[k].addEventListener('blur', function () { check(k); }); });
  form.addEventListener('submit', function (e) {
    e.preventDefault(); note.textContent = '';
    var ok = Object.keys(rules).map(check).every(Boolean);
    if (!ok) { note.textContent = t('Please fix the highlighted fields.'); return; }
    var to = 'fauzihaidar94@gmail.com';
    var body = 'Name: ' + form.elements.name.value.trim() + '\nEmail: ' + form.elements.email.value.trim() + '\n\n' + form.elements.message.value.trim();
    window.location.href = 'mailto:' + to + '?subject=' + encodeURIComponent(form.elements.subject.value.trim()) + '&body=' + encodeURIComponent(body);
    note.textContent = t('Your email app should open with the message ready. The message is not sent until you send it there.');
  });

  $('#langs').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-l]'); if (!b || b.dataset.l === lang) return;
    lang = b.dataset.l;
    try { localStorage.setItem('lang', lang); } catch (x) {}
    applyLang();
  });
  applyLang();

  $('#year').textContent = new Date().getFullYear();
})();

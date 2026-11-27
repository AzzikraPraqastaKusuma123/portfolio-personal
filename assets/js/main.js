/* ============================================================

   AZZIKRA PORTFOLIO - MAIN JAVASCRIPT

   Fitur: Bilingual (ID/EN), Dark/Light Theme, Particles,

          Typewriter, ScrollReveal, Smooth Interactions

   ============================================================ */

// ===== BROWSER SCROLL RESTORATION =====
// Prevent browser from restoring scroll position on refresh and clear hash
if (history.scrollRestoration) {
    history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);
if (window.location.hash) {
    history.replaceState(null, null, window.location.pathname);
}

// ===== PAGE LOADER =====
// Handled immediately at top of <body> by assets/js/loader.js.
(function ensureLoaderSafety() {
    if (window.__arLoaderActive) return;
    var loader = document.getElementById('pageLoader');
    if (loader) {
        loader.classList.add('loader--hidden');
        document.body.classList.remove('is-loading');
    }
})();

// ===== i18n TRANSLATIONS =====

const translations = {

    id: {

        // Navigasi

        nav_home: "Beranda",

        nav_about: "Tentang",

        nav_skills: "Keahlian",

        nav_projects: "Proyek",

        nav_experience: "Pengalaman",

        nav_education: "Pendidikan",

        nav_contact: "Kontak",

        // Hero

        hero_badge: "Terbuka untuk peluang baru",

        hero_greeting: "Halo, saya",

        hero_description: "Full Stack & IT Support dengan 3+ tahun membangun solusi web full stack, mengelola infrastruktur server, dan merancang pengalaman digital yang intuitif. Dari baris kode hingga kabel jaringan, saya hadir untuk membuat teknologi bekerja lebih baik.",

        hero_contact: "Hubungi Saya",

        hero_scroll: "Gulir ke bawah",

        // About

        about_subtitle: "Tech Enthusiast",

        about_title: "Siapa Saya?",

        about_stat_years: "Tahun Pengalaman",

        about_stat_projects: "Proyek Selesai",

        about_stat_certs: "Sertifikasi",

        about_role: "Full Stack Web Developer",

        about_text_1: "Lulusan S1 Sistem Informasi Universitas Mercu Buana (IPK 3.57/4.00) yang adaptif, cepat belajar, dan memiliki ketertarikan kuat pada pemecahan masalah melalui teknologi. Berpengalaman lebih dari 3 tahun di pengembangan aplikasi web full stack dengan Node.js, Express.js, React.js, serta integrasi database MySQL/SQL dan RESTful API.",

        about_text_2: "Selain pengembangan perangkat lunak, saya juga berpengalaman sebagai IT Support dan System Administrator. Terbiasa mengelola server virtualisasi (Proxmox, Docker), infrastruktur jaringan, serta menjembatani kebutuhan bisnis antara pengguna non-teknis dengan solusi teknis yang efisien.",

        about_gpa: "IPK 3.57 / 4.00",

        // Skills

        skills_subtitle: "Apa yang saya kuasai",

        skills_title: "Keahlian & Teknologi",

        skill_soft_2: "Komunikasi dan Public Speaking",

        skill_soft_3: "Kreativitas & Critical Thinking",

        skill_soft_4: "Kolaborasi Tim & Kepemimpinan",

        skill_soft_5: "Manajemen Waktu & Manajemen Proyek",

        // Projects

        projects_subtitle: "Karya Saya",

        projects_title: "Proyek Terbaru",

        other_projects_title: "Proyek Lainnya",

        project_1_desc: "Project manajemen & fullstack development aplikasi konsultasi hukum daring antara klien dan pengacara.",

        project_1_details: "Membangun arsitektur end-to-end menggunakan Node.js, React.js, dan MySQL, merancang RESTful API, autentikasi multi peran berbasis JWT, integrasi pembayaran Midtrans, live chat real time dengan Socket.io, serta dashboard responsif. Mengelola siklus pengembangan dengan Trello dan GitHub, serta melakukan pengujian API menggunakan Postman. Proyek ini meraih Juara 2 PHKM 2025 dan Silver Medal Pekan Inovasi Nasional UMB.",

        project_2_desc: "Backend development sistem manajemen IP Address internal perusahaan berbasis RESTful API.",

        project_2_details: "Mengembangkan layanan backend menggunakan Node.js dan MySQL untuk monitoring, pencarian, dan pengelolaan data IP secara real-time. Merancang arsitektur database yang efisien, melakukan pengujian API dengan Postman, dan mengelola alur kerja proyek melalui GitHub. Berkolaborasi dengan tim untuk memastikan integrasi backend–frontend berjalan lancar dan siap dioperasikan dalam lingkungan produksi.",

        project_oop_title: "Tugas Object-Oriented Programming (OOP)",

        project_oop_desc: "Mengembangkan aplikasi e-commerce berbasis web untuk Level Up Computer menggunakan Java dan NetBeans.",

        project_oop_details: "Fokus pada pengembangan frontend dan backend. Dibangun menggunakan Java dengan IDE NetBeans, menerapkan prinsip pemrograman berorientasi objek untuk codebase yang bersih, modular, dan mudah dipelihara.",

        project_mobile_title: "Tugas Mobile Programming",

        project_mobile_desc: "Mengembangkan aplikasi e-commerce berbasis mobile untuk Level Up Computer menggunakan Flutter dan Dart.",

        project_mobile_details: "Aplikasi ini mencakup fitur utama seperti Halaman Utama dan Halaman Checkout. Bertanggung jawab untuk merancang antarmuka dan mengimplementasikan fitur untuk meningkatkan pengalaman pengguna.",

        project_3_desc: "Proyek peningkatan website e-commerce menggunakan JavaScript dan Bootstrap.",

        project_3_details: "Dengan MySQL sebagai database dan Nginx sebagai web server. Membangun server dari laptop bekas dengan upgrade memori dan hard disk untuk pengembangan. Server dikelola dengan Proxmox untuk menangani VM dan container pada satu mesin fisik.",

        project_4_title: "Perancangan Sistem Informasi Monitoring Nutrisi Hidroponik Berbasis Web",

        project_4_desc: "Proyek ini adalah sistem monitoring hidroponik berbasis IoT.",

        project_4_details: "Memungkinkan pengguna memantau parameter kritis seperti pH, kelembaban, suhu air, dan tingkat TDS secara real-time melalui website. Dirancang untuk membantu petani hidroponik mengelola tanaman mereka dengan lebih efisien dan nyaman.",

        project_5_desc: "Sistem Manajemen Keuangan berbasis aplikasi web.",

        project_5_details: "Dikembangkan menggunakan PHP dan MySQL untuk menyederhanakan transaksi keuangan dan manajemen anggaran. Memungkinkan pelacakan data keuangan secara real-time, menawarkan antarmuka yang ramah pengguna untuk input transaksi, perencanaan anggaran, dan visualisasi data melalui tabel responsif.",

        project_6_desc: "Desain antarmuka yang intuitif dan menarik secara visual untuk aplikasi e-commerce streetwear.",

        project_6_details: "Untuk aplikasi e-commerce web dan mobile yang fokus pada fashion streetwear. Menciptakan pengalaman belanja yang mulus yang mencerminkan identitas merek dan menarik bagi target audiens.",

        project_7_desc: "Desain UI/UX untuk aplikasi rujukan pasien rumah sakit.",

        project_7_details: "Fokus pada antarmuka yang intuitif dan ramah pengguna, menyederhanakan navigasi antara informasi pasien, status rujukan, dan penjadwalan janji. Dioptimalkan untuk kemudahan dan efisiensi dalam proses rujukan medis.",

        project_8_desc: "Desain UI/UX untuk aplikasi top-up game.",

        project_8_details: "Fokus pada antarmuka yang intuitif dan ramah pengguna, memudahkan pengguna memilih game, memilih jumlah top-up, dan menyelesaikan pembayaran dengan aman. Memastikan navigasi yang lancar dan proses transaksi yang mulus.",

        project_9_desc: "Menu Ordering Coffee Shop adalah aplikasi berbasis web.",

        project_9_details: "Dirancang untuk membuat pemesanan di kedai kopi lebih mudah dan efisien. Pelanggan dapat menelusuri menu dan melakukan pemesanan secara online. Menggabungkan front-end yang interaktif dengan back-end yang kuat untuk mengelola pesanan dan data.",

        project_sales_desc: "Aplikasi web full stack untuk monitoring dan pengelolaan kinerja penjualan tim secara real-time dengan dashboard interaktif dan ekspor data.",

        project_sales_details: "Membangun arsitektur full stack menggunakan Node.js, Express.js, React.js, dan MySQL. Fitur utama meliputi dashboard dinamis dengan Chart.js, manajemen pengguna lengkap (NIK, profil detail), manajemen produk & target penjualan, pencatatan pencapaian sales, serta ekspor laporan ke Excel dengan ExcelJS. Dilengkapi autentikasi JWT dan antarmuka responsif di berbagai perangkat.",

        project_padi_title: "Deteksi Otomatis Penyakit Daun Padi (PadiGuard)",

        project_padi_desc: "Aplikasi web full-stack untuk deteksi otomatis penyakit daun padi menggunakan deep learning ResNet50v2 dan Google Gemini API.",

        project_padi_details: "Membangun sistem deteksi penyakit tanaman end-to-end dengan Node.js, Express.js, React.js, dan MySQL. Mengintegrasikan model ONNX ResNet50v2 untuk klasifikasi gambar, Google Gemini API untuk rekomendasi dan informasi dinamis, fitur kamera real-time (depan/belakang), unggah gambar dengan drag-and-drop, autentikasi JWT, serta dashboard admin untuk manajemen pengguna dan data penyakit.",

        project_itsj_crm_title: "Website CRM & Company Profile PT Info Tech Support",

        project_itsj_crm_desc: "Aplikasi website CRM dan company profile PT Info Tech Support Jabodetabek berbasis Laravel PHP untuk manajemen klien, layanan IT terintegrasi, dan dashboard monitoring real-time.",

        project_itsj_crm_details: "Mengembangkan platform web company profile sekaligus sistem CRM (Customer Relationship Management) untuk PT Info Tech Support Jabodetabek menggunakan Laravel dan PHP. Fitur mencakup profil perusahaan & katalog layanan IT, manajemen data klien dan proyek, modul review sistem pelanggan, dashboard monitoring real-time, integrasi database MySQL, serta antarmuka responsif multi-perangkat (web & mobile).",

        // Experience

        experience_subtitle: "Perjalanan Karir",

        experience_title: "Pengalaman Kerja",

        exp_type_internship: "Magang",

        exp_type_teaching: "Mengajar",

        exp_type_organization: "Organisasi",

        exp_status_latest: "Terbaru",

        exp_1_date: "Agustus – Oktober 2024",

        exp_1_desc: "Pemeliharaan infrastruktur IT, troubleshooting jaringan, dan dukungan teknis untuk sistem administrasi instansi.",

        exp_1_duration: "3 Bulan",

        exp_2_title: "Guru TIK",

        exp_2_date: "Oktober – November 2024",

        exp_2_desc: "Mengajar mata pelajaran Teknologi Informasi dan Komunikasi (TIK) kepada siswa kelas X–XII.",

        exp_2_duration: "2 Bulan",

        exp_itstaff_title: "Staf IT",

        exp_3_title: "Anggota Divisi Pendidikan",

        exp_3_desc: "Mengkoordinasikan kegiatan edukasi, seminar teknologi, dan pelatihan keterampilan untuk anggota himpunan.",

        exp_4_date: "Februari – Mei 2025",

        exp_4_desc: "Mengembangkan backend system untuk manajemen IP Address internal perusahaan menggunakan Node.js, MySQL, dan RESTful API.",

        exp_4_duration: "4 Bulan",

        exp_4_org_duration: "1 Tahun",

        exp_5_title: "Freelance Web Developer",

        exp_5_company: "Self-Employed · Remote",

        exp_5_date: "Agustus 2025 – Sekarang",

        exp_5_desc: "Merancang dan mengembangkan website responsif untuk berbagai klien, termasuk company profile, landing page, dan aplikasi web menggunakan React, Node.js, dan teknologi modern lainnya.",

        exp_5_duration: "7 Bulan",

        // Education

        education_subtitle: "Latar Belakang Akademis",

        education_title: "Pendidikan & Sertifikasi",

        edu_faculty: "Fakultas Ilmu Komputer – S1 Sistem Informasi",

        edu_present: "2026",

        cert_title: "Bahasa & Sertifikasi",

        cert_1: "Bahasa Inggris – Intermediate (TOEFL Score 620)",

        cert_carousel_subtitle: "Dokumen Resmi",

        cert_carousel_title: "Galeri Sertifikat",

        cert_view: "Lihat",

        cert_download: "Unduh",

        org_title: "Organisasi & Kepemimpinan",

        org_name: "Himpunan Mahasiswa Sistem Informasi Universitas Mercu Buana",

        org_role: "Anggota Divisi Pendidikan | 2023 – 2024",

        org_item_1: "Aktif sebagai Anggota Divisi Pendidikan dan pernah menjabat Kepala Divisi Acara Pengabdian Masyarakat.",

        org_item_2: "Merencanakan, mengoordinasikan, dan melaksanakan kegiatan kemahasiswaan, sosialisasi mahasiswa baru, serta pelatihan kepemimpinan mahasiswa.",

        org_item_3: "Berpengalaman sebagai Master of Ceremony (MC) dan pembicara pada berbagai acara internal dan program pengabdian masyarakat.",

        // Contact

        contact_subtitle: "Mari Terhubung",

        contact_title: "Hubungi Saya",

        contact_location_label: "Lokasi",

        contact_phone_label: "Telepon",

        form_name: "Nama Lengkap",

        form_message: "Pesan",

        form_submit: "Kirim Pesan",

        contact_avail_status: "Tersedia untuk Peluang Baru",

        contact_avail_desc: "Full-time \u2022 Freelance \u2022 Kolaborasi Proyek",

        contact_intro: "Punya proyek atau ide yang ingin diwujudkan? Hubungi saya, saya membalas dalam 24 jam.",

        contact_form_title: "Kirim Pesan",

        // IT Support ITSJ
        exp_latest: "Terbaru",
        exp_active: "Aktif",
        exp_work_photo: "Dokumentasi Kerja Lapangan",
        exp_type_contract: "Kontrak",
        exp_type_parttime: "Part-time",
        exp_type_remote: "Remote",
        exp_type_hybrid: "Hybrid",
        exp_type_onsite: "On-site",
        exp_assistx_location_short: "Jl. Jenderal Sudirman No. 32 Lt. 6, Tanah Abang, Jakarta Pusat 10210",
        exp_itsj_location_short: "Joglo, Kembangan, Jakarta Barat · On-site",
        exp_zitline_desc: "Mengembangkan sistem backend berbasis RESTful API menggunakan Node.js dan MySQL untuk manajemen IP Address internal perusahaan.",
        exp_zitline_title: "Backend Developer",
        // AssistX Enterprise
        exp_assistx_title: "Support Engineer",
        exp_assistx_company: "AssistX Enterprise · Kontrak",
        exp_assistx_role_tag: "Enterprise Technical Support",
        exp_assistx_location: "Jl. Jenderal Sudirman No. 32 Lt. 6, RT.3/RW.2, Karet Tengsin, Kecamatan Tanah Abang, Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10210",
        exp_assistx_r1: "Bertugas sebagai <em>Enterprise Technical Support Engineer</em> untuk menjaga ketersediaan dan stabilitas sistem serta performa operasional proyek AssistX Enterprise.",
        exp_assistx_r2: "Mengelola infrastruktur <em>IT dan jaringan</em>, memantau sistem 24 jam, dan menangani gangguan dengan cepat untuk mengurangi waktu henti operasional.",
        exp_assistx_r3: "Menerapkan <em>sistem ticketing</em> untuk mencatat dan memantau permintaan dukungan, serta mengelola eskalasi untuk kendala kritis.",
        exp_assistx_r4: "Mengoperasikan <em>Ubuntu Server</em> dan melakukan <em>remote access</em> ke PC serta server Ubuntu menggunakan <em>AnyDesk</em> untuk pemeliharaan, troubleshooting, dan konfigurasi sistem, tanpa kehadiran fisik di lokasi <em>Bank BSI</em> seluruh Indonesia.",
        exp_assistx_date: "Agustus 2026 – November 2026",
        exp_assistx_duration: "4 Bulan",
        exp_itsj_title: "IT Support",

        exp_itsj_desc: "Bertanggung jawab dalam pemeliharaan dan dukungan infrastruktur IT di beberapa institusi pendidikan termasuk TK, SD, SMP, dan SMA Al Azhar Kembangan serta Yayasan Al Ikhwan.",

        exp_itsj_r1: "Melakukan pemeliharaan dan troubleshooting PC, printer, dan perangkat jaringan di ruang kelas, ruang guru, dan area administrasi.",

        exp_itsj_r2: "Mengelola infrastruktur jaringan termasuk router MikroTik dan access point UniFi untuk konektivitas stabil dan andal.",

        exp_itsj_r3: "Melakukan pemeliharaan server dan memantau kinerja sistem untuk meminimalkan downtime.",

        exp_itsj_r4: "Membuat dan mengelola laporan tiket untuk masalah perangkat keras (PC & printer) dan jaringan.",

        exp_itsj_r5: "Menyiapkan laporan pemeliharaan rutin (mingguan dan semesteran) untuk pelacakan kinerja dan dokumentasi.",

        exp_itsj_r6: "Memberikan dukungan teknis dan penyelesaian cepat untuk masalah perangkat keras dan jaringan.",

        exp_present: "Sekarang",

        exp_month: "Bulan",

        // Footer

        footer_text: "Membangun solusi digital yang membawa dampak nyata.",

        footer_rights: "Hak cipta dilindungi.",

        // Toggle

        read_more: "Selengkapnya",

        read_less: "Sembunyikan",

        // Typewriter roles (About section)
        typewriter_roles: [
            "Full Stack Web Developer",
            "IT Support"
        ],
        // Hero big typewriter
        hero_roles: [
            "FULL STACK WEB DEV.",
            "IT SUPPORT.",
            "UI/UX DESIGNER.",
            "DEVOPS ENGINEER."
        ]
    },
    en: {

        // Navigation

        nav_home: "Home",

        nav_about: "About",

        nav_skills: "Skills",

        nav_projects: "Projects",

        nav_experience: "Experience",

        nav_education: "Education",

        nav_contact: "Contact",

        // Hero

        hero_badge: "Open to new opportunities",

        hero_greeting: "Hello, I'm",

        hero_description: "Full Stack & IT Support with 3+ years building full stack web solutions, managing server infrastructure, and crafting intuitive digital experiences. From code to network cables, I make technology work smarter.",

        hero_contact: "Contact Me",

        hero_scroll: "Scroll down",

        // About

        about_subtitle: "Tech Enthusiast",

        about_title: "Who Am I?",

        about_stat_years: "Years Experience",

        about_stat_projects: "Projects Done",

        about_stat_certs: "Certifications",

        about_role: "Full Stack Web Developer",

        about_text_1: "Graduate of S1 Information Systems at Mercu Buana University (GPA 3.57/4.00), adaptive, fast learner, with a strong interest in problem-solving through technology. Over 3 years of experience in full stack web application development with Node.js, Express.js, React.js, as well as MySQL/SQL database integration and RESTful APIs.",

        about_text_2: "Beyond software development, I also have experience as an IT Support and System Administrator. Proficient in managing virtualization servers (Proxmox, Docker), network infrastructure, and bridging technical solutions with non-technical business needs.",

        about_gpa: "GPA 3.57 / 4.00",

        // Skills

        skills_subtitle: "What I Master",

        skills_title: "Skills & Technologies",

        skill_soft_2: "Communication & Public Speaking",

        skill_soft_3: "Creativity & Critical Thinking",

        skill_soft_4: "Team Collaboration & Leadership",

        skill_soft_5: "Time Management & Project Management",

        // Projects

        projects_subtitle: "My Works",

        projects_title: "Recent Projects",

        other_projects_title: "Other Projects",

        project_1_desc: "Project management & fullstack development of an online legal consultation application between clients and lawyers.",

        project_1_details: "Built end-to-end architecture using Node.js, React.js, and MySQL, designed RESTful API, multi-role JWT-based authentication, Midtrans payment integration, real-time live chat with Socket.io, and responsive dashboard. Managed the development cycle with Trello and GitHub, and performed API testing using Postman. This project won 2nd Place at PHKM 2025 and Silver Medal at UMB National Innovation Week.",

        project_2_desc: "Backend development of company internal IP Address management system based on RESTful API.",

        project_2_details: "Developed backend services using Node.js and MySQL for real-time monitoring, searching, and managing IP data. Designed efficient database architecture, performed API testing with Postman, and managed project workflow through GitHub. Collaborated with the team to ensure smooth backend-frontend integration ready for production.",

        project_oop_title: "Object-Oriented Programming (OOP) Assignment",

        project_oop_desc: "Developed a web-based e-commerce application for Level Up Computer using Java and NetBeans.",

        project_oop_details: "Focusing on frontend and backend development. Built using Java with the NetBeans IDE, implementing object-oriented principles for a clean, modular, and maintainable codebase.",

        project_mobile_title: "Mobile Programming Assignment",

        project_mobile_desc: "Developing a mobile-based e-commerce application for Level Up Computer using Flutter and Dart.",

        project_mobile_details: "The app includes key features like a Home Page and Checkout Page. Responsible for designing the interface and implementing features to enhance user experience.",

        project_3_desc: "E-commerce website improvement project using JavaScript and Bootstrap.",

        project_3_details: "With MySQL as the database and Nginx as the web server. Built a server from a refurbished laptop with upgraded memory and hard disk for development. The server is managed with Proxmox to handle VMs and containers on a single physical machine.",

        project_4_title: "Designing a Web-Based Nutrient Monitoring Information System for Hydroponics",

        project_4_desc: "This project is an IoT-based hydroponic monitoring system.",

        project_4_details: "Allows users to monitor critical parameters such as pH, humidity, water temperature, and TDS levels in real-time through a website. Designed to assist hydroponic farmers in managing their crops more efficiently and conveniently.",

        project_5_desc: "The Financial Management System is a web-based application.",

        project_5_details: "Developed using PHP and MySQL to streamline financial transactions and budget management. Allows real-time tracking of financial data, offering user-friendly interfaces for transaction input, budget planning, and data visualization through responsive tables.",

        project_6_desc: "Design an intuitive, visually appealing interface for a streetwear e-commerce application.",

        project_6_details: "For a web and mobile e-commerce application focused on streetwear fashion. Creating a seamless shopping experience that reflects the brand's identity and appeals to its target audience.",

        project_7_desc: "UI/UX Design for a hospital patient referral app.",

        project_7_details: "Focuses on an intuitive and user-friendly interface, simplifying navigation between patient information, referral status, and appointment scheduling. Optimized for ease and efficiency in the medical referral process.",

        project_8_desc: "UI/UX Design for a game top-up application.",

        project_8_details: "Focusing on an intuitive and user-friendly interface, making it easy for users to select games, choose top-up amounts, and complete payments securely. Ensures smooth navigation and a seamless transaction process.",

        project_9_desc: "The Menu Ordering Coffee Shop is a web-based app.",

        project_9_details: "Designed to make ordering at a coffee shop easier and more efficient. Customers can browse the menu and place orders online. Combines an interactive front-end with a robust back-end for managing orders and data.",

        project_sales_desc: "Full stack web application for real-time monitoring and management of team sales performance with an interactive dashboard and data export.",

        project_sales_details: "Built full stack architecture using Node.js, Express.js, React.js, and MySQL. Key features include dynamic dashboard with Chart.js, comprehensive user management (ID number, detailed profiles), product & sales target management, achievement tracking, and Excel report export with ExcelJS. Equipped with JWT authentication and responsive UI across devices.",

        project_padi_title: "Automatic Rice Leaf Disease Detection (PadiGuard)",

        project_padi_desc: "Full-stack web application for automatic rice leaf disease detection using ResNet50v2 deep learning and Google Gemini API.",

        project_padi_details: "Built an end-to-end plant disease detection system with Node.js, Express.js, React.js, and MySQL. Integrated ONNX ResNet50v2 model for image classification, Google Gemini API for dynamic recommendations and information, real-time camera features (front/rear), drag-and-drop image upload, JWT authentication, and admin dashboard for user and disease data management.",

        project_itsj_crm_title: "CRM & Company Profile Website – PT Info Tech Support",

        project_itsj_crm_desc: "CRM web application and company profile for PT Info Tech Support Jabodetabek built with Laravel PHP for client management, integrated IT services, and a real-time monitoring dashboard.",

        project_itsj_crm_details: "Developed an integrated company profile website and CRM (Customer Relationship Management) system for PT Info Tech Support Jabodetabek using Laravel and PHP. Features include company profile & IT service catalog pages, client & project management modules, a customer review system, a real-time monitoring dashboard, MySQL database integration, and a responsive multi-device UI across web and mobile.",

        // Experience

        experience_subtitle: "Career Journey",

        experience_title: "Work Experience",

        exp_type_internship: "Internship",

        exp_type_teaching: "Teaching",

        exp_type_organization: "Organization",

        exp_status_latest: "Latest",

        exp_1_date: "August – October 2024",

        exp_1_desc: "IT infrastructure maintenance, network troubleshooting, and technical support for institution's administrative systems.",

        exp_1_duration: "3 Months",

        exp_2_title: "ICT Teacher",

        exp_2_date: "October – November 2024",

        exp_2_desc: "Taught Information and Communication Technology (ICT) subjects to 10th–12th grade students.",

        exp_2_duration: "2 Months",

        exp_itstaff_title: "IT Staff",

        exp_3_title: "Education Division Member",

        exp_3_desc: "Coordinated educational activities, tech seminars, and skills training for association members.",

        exp_4_date: "February – May 2025",

        exp_4_desc: "Developed backend system for company internal IP Address management using Node.js, MySQL, and RESTful API.",

        exp_4_duration: "4 Months",

        exp_4_org_duration: "1 Year",

        exp_5_title: "Freelance Web Developer",

        exp_5_company: "Self-Employed · Remote",

        exp_5_date: "August 2025 – Present",

        exp_5_desc: "Designing and developing responsive websites for various clients, including company profiles, landing pages, and web applications using React, Node.js, and other modern technologies.",

        exp_5_duration: "7 Months",

        // Education

        education_subtitle: "Academic Background",

        education_title: "Education & Certifications",

        edu_faculty: "Faculty of Computer Science – S1 Information Systems",

        edu_present: "2026",

        cert_title: "Language & Certifications",

        cert_1: "English – Intermediate (TOEFL Score 620)",

        cert_carousel_subtitle: "Official Documents",

        cert_carousel_title: "Certificate Gallery",

        cert_view: "View",

        cert_download: "Download",

        org_title: "Organization & Leadership",

        org_name: "Information Systems Student Association of Mercu Buana University",

        org_role: "Education Division Member | 2023 – 2024",

        org_item_1: "Active as Education Division Member and formerly served as Head of Community Service Event Division.",

        org_item_2: "Planned, coordinated, and executed student activities, new student orientations, and student leadership training.",

        org_item_3: "Experienced as Master of Ceremony (MC) and speaker at various internal events and community service programs.",

        // Contact

        contact_subtitle: "Let's Connect",

        contact_title: "Contact Me",

        contact_location_label: "Location",

        contact_phone_label: "Phone",

        form_name: "Full Name",

        form_message: "Message",

        form_submit: "Send Message",

        contact_avail_status: "Open to New Opportunities",

        contact_avail_desc: "Full-time \u2022 Freelance \u2022 Project Collaboration",

        contact_intro: "Have a project or idea you want to bring to life? Contact me, I reply within 24 hours.",

        contact_form_title: "Send a Message",

        // IT Support ITSJ
        exp_latest: "Latest",
        // AssistX Enterprise
        exp_assistx_title: "Support Engineer",
        exp_assistx_company: "AssistX Enterprise · Contract",
        exp_assistx_role_tag: "Enterprise Technical Support",
        exp_assistx_location: "Jl. Jenderal Sudirman No. 32 6th Fl, RT.3/RW.2, Karet Tengsin, Tanah Abang, Central Jakarta 10210",
        exp_assistx_r1: "Served as an <em>Enterprise Technical Support Engineer</em> to ensure system availability, stability, and operational performance for the AssistX Enterprise project.",
        exp_assistx_r2: "Managed <em>IT infrastructure and networks</em>, monitored systems 24/7, and resolved incidents swiftly to minimize operational downtime.",
        exp_assistx_r3: "Implemented a <em>ticketing system</em> to record and monitor support requests, managing escalation procedures for critical issues.",
        exp_assistx_r4: "Operated <em>Ubuntu Server</em> and conducted <em>remote access</em> to Ubuntu PCs and servers via <em>AnyDesk</em> for maintenance, troubleshooting, and system configuration without physical presence at <em>Bank BSI</em> branches across Indonesia.",
        exp_assistx_date: "August 2026 – November 2026",
        exp_assistx_duration: "4 Months",
        exp_active: "Active",
        exp_work_photo: "Workplace Documentation",
        exp_type_contract: "Contract",
        exp_type_parttime: "Part-time",
        exp_type_remote: "Remote",
        exp_type_hybrid: "Hybrid",
        exp_type_onsite: "On-site",
        exp_assistx_location_short: "Jl. Jenderal Sudirman No. 32 6th Fl, Tanah Abang, Central Jakarta 10210",
        exp_itsj_location_short: "Joglo, Kembangan, West Jakarta · On-site",
        exp_zitline_desc: "Developed RESTful API-based backend systems using Node.js and MySQL for internal company IP address management.",
        exp_zitline_title: "Backend Developer",
        exp_itsj_title: "IT Support",

        exp_itsj_desc: "Responsible for maintaining and supporting IT infrastructure across educational institutions including TK, SD, SMP, and SMA Al Azhar Kembangan, as well as Yayasan Al Ikhwan.",

        exp_itsj_r1: "Perform maintenance and troubleshooting for PCs, printers, and network devices across classrooms, teacher offices, and administrative areas.",

        exp_itsj_r2: "Manage network infrastructure including MikroTik routers and UniFi access points to ensure stable and reliable connectivity.",

        exp_itsj_r3: "Handle server maintenance and monitor system performance to minimize downtime.",

        exp_itsj_r4: "Create and manage ticketing reports for hardware (PC & printer) and network issues.",

        exp_itsj_r5: "Prepare routine maintenance reports (weekly and biannual) for performance tracking and documentation.",

        exp_itsj_r6: "Provide technical support and quick resolution for hardware and network-related problems.",

        exp_present: "Present",

        exp_month: "Month",

        // Footer

        footer_text: "Building digital solutions that make a real impact.",

        footer_rights: "All rights reserved.",

        // Toggle

        read_more: "Read More",

        read_less: "Show Less",

        // Typewriter roles (About section)
        typewriter_roles: [
            "Full Stack Web Developer",
            "IT Support"
        ],
        // Hero big typewriter
        hero_roles: [
            "FULL STACK WEB DEV.",
            "IT SUPPORT.",
            "UI/UX DESIGNER.",
            "DEVOPS ENGINEER."
        ]
    }
};

// ===== STATE =====

let currentLang = localStorage.getItem('portfolio-lang') || 'id';

let currentTheme = localStorage.getItem('portfolio-theme') || 'dark';

// ===== DOM LOADED =====

document.addEventListener('DOMContentLoaded', () => {

    initTheme();

    initLanguage();

    initNavigation();

    initNavDropdown();

    initScrollEffects();

    initProjectToggles();

    initCarousel();

    initCarouselFilter();

    initCountUp();

    initScrollReveal();

    initContactForm();

    // New premium features
    initScrollProgress();

    initCommandMenu();

    initTypewriter();

    initHeroTypewriter();

    initHeroOrbit();

    initTimelineProgress();

});

// ===== THEME SYSTEM =====

function initTheme() {

    if (currentTheme === 'light') {

        document.documentElement.setAttribute('data-theme', 'light');

        updateThemeIcon();

    }

    const themeToggle = document.getElementById('theme-toggle');

    if (themeToggle) {

        themeToggle.addEventListener('click', () => {

            currentTheme = currentTheme === 'dark' ? 'light' : 'dark';

            if (currentTheme === 'light') {

                document.documentElement.setAttribute('data-theme', 'light');

            } else {

                document.documentElement.removeAttribute('data-theme');

            }

            localStorage.setItem('portfolio-theme', currentTheme);

            updateThemeIcon();

        });

    }

}

function updateThemeIcon() {

    const icon = document.querySelector('#theme-toggle i');

    if (icon) {

        icon.className = currentTheme === 'dark' ? 'bx bx-moon' : 'bx bx-sun';

    }

}

// ===== LANGUAGE SYSTEM =====

function initLanguage() {

    setLanguage(currentLang);

    document.querySelectorAll('.lang-btn').forEach(btn => {

        btn.addEventListener('click', () => {

            const lang = btn.dataset.lang;

            if (lang !== currentLang) {

                currentLang = lang;

                localStorage.setItem('portfolio-lang', lang);

                setLanguage(lang);

            }

        });

    });

}

function setLanguage(lang) {

    const t = translations[lang];

    if (!t) return;

    // Update all elements with data-i18n

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (t[key] !== undefined) {
            if (typeof t[key] === 'string' && t[key].includes('<')) {
                el.innerHTML = t[key];
            } else {
                el.textContent = t[key];
            }
        }
    });

    // Update toggle buttons text (top-card and any future toggles)

    document.querySelectorAll('[data-i18n-toggle]').forEach(btn => {

        // find closest details element — works for top-card__body parent

        const body = btn.closest('.top-card__body');

        const details = body ? body.querySelector('.top-card__details') : null;

        if (details && details.classList.contains('show')) {

            btn.innerHTML = `${t['read_less'] || 'Show Less'} <i class='bx bx-chevron-up' style="font-size:1rem"></i>`;

        } else {

            btn.innerHTML = `${t['read_more'] || 'Read More'} <i class='bx bx-chevron-down' style="font-size:1rem"></i>`;

        }

    });

    // Update active button styling

    document.querySelectorAll('.lang-btn').forEach(btn => {

        btn.classList.toggle('active', btn.dataset.lang === lang);

    });

    // Update html lang

    document.documentElement.lang = lang;

    // Update specific logic for Present dates
    document.querySelectorAll('[data-exp-start], [data-exp-start-id]').forEach(el => {
        const startId = el.dataset.expStartId || el.dataset.expStart;
        const startEn = el.dataset.expStartEn || el.dataset.expStart;
        const start = lang === 'id' ? startId : startEn;
        el.textContent = `${start} – ${t.exp_present}`;
    });

    // Update all duration elements
    initExperienceDuration();

    // Update typewriter roles on language change
    if (window.typewriterInstance) {
        window.typewriterInstance.updateRoles(t.typewriter_roles || ["Full Stack Web Developer"]);
    }
    // Update hero typewriter roles on language change
    if (window.heroTypewriterInstance) {
        window.heroTypewriterInstance.updateRoles(t.hero_roles || ["FULL STACK WEB DEV."]);
    }

    // Update CV download button based on active language
    const cvBtn = document.getElementById('cv-download-btn');
    if (cvBtn) {
        if (lang === 'en') {
            cvBtn.href = 'CV/CV_Azzikra_Praqasta_Kusuma_ATS_EN.pdf';
        } else {
            cvBtn.href = 'CV/CV_Azzikra_Praqasta_Kusuma_ATS.pdf';
        }
    }

}

// ===== NAVIGATION =====

function initNavigation() {

    const navToggle = document.getElementById('nav-toggle');

    const navClose = document.getElementById('nav-close');

    const navMenu = document.getElementById('nav-menu');

    const navLinks = document.querySelectorAll('.nav__link');

    const navOverlay = document.getElementById('nav-overlay');

    function openMenu() {
        navMenu.classList.add('show-menu');
        if (navOverlay) {
            navOverlay.style.display = 'block';
            setTimeout(() => navOverlay.classList.add('show-overlay'), 10);
        }
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        navMenu.classList.remove('show-menu');
        if (navOverlay) {
            navOverlay.classList.remove('show-overlay');
            setTimeout(() => { navOverlay.style.display = 'none'; }, 350);
        }
        document.body.style.overflow = '';
    }

    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', openMenu);
    }

    if (navClose) {
        navClose.addEventListener('click', closeMenu);
    }

    // Close menu when clicking overlay
    if (navOverlay) {
        navOverlay.addEventListener('click', closeMenu);
    }

    // Close menu on link click — but NOT on the dropdown toggle (it opens accordion, not closes menu)
    navLinks.forEach(link => {
        if (!link.classList.contains('nav__dropdown-toggle')) {
            link.addEventListener('click', closeMenu);
        }
    });

    // Header scroll effect

    window.addEventListener('scroll', () => {

        const header = document.getElementById('header');

        if (window.scrollY > 50) {

            header.classList.add('scroll-header');

        } else {

            header.classList.remove('scroll-header');

        }

    });

    // Active link on scroll

    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {

        const scrollY = window.scrollY;

        sections.forEach(section => {

            const sectionHeight = section.offsetHeight;

            const sectionTop = section.offsetTop - 100;

            const sectionId = section.getAttribute('id');

            const link = document.querySelector(`.nav__link[href*="${sectionId}"]`);

            if (link) {

                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {

                    link.classList.add('active-link');

                } else {

                    link.classList.remove('active-link');

                }

            }

        });

    });

    // Scroll to top button

    const scrollTopBtn = document.getElementById('scroll-top');

    if (scrollTopBtn) {

        window.addEventListener('scroll', () => {

            if (window.scrollY > 400) {

                scrollTopBtn.classList.add('show');

            } else {

                scrollTopBtn.classList.remove('show');

            }

        });

        scrollTopBtn.addEventListener('click', () => {

            window.scrollTo({ top: 0, behavior: 'smooth' });

        });

    }

}

// ===== NAV DROPDOWN =====

function initNavDropdown() {

    const toggle = document.querySelector('.nav__dropdown-toggle');

    const dropdown = document.querySelector('.nav__dropdown');

    if (!toggle || !dropdown) return;

    // Mobile: klik toggle buka/tutup accordion
    toggle.addEventListener('click', (e) => {

        if (window.innerWidth <= 768) {

            e.stopPropagation();

            const isOpen = dropdown.classList.contains('show');

            dropdown.classList.toggle('show', !isOpen);

            toggle.classList.toggle('open', !isOpen);

        }

    });

    // Tutup dropdown & mobile menu saat klik link di dalamnya
    dropdown.querySelectorAll('.nav__dropdown-link').forEach(link => {

        link.addEventListener('click', () => {

            dropdown.classList.remove('show');

            toggle.classList.remove('open');

            const navMenu = document.getElementById('nav-menu');
            const navOverlay = document.getElementById('nav-overlay');

            if (navMenu) {
                navMenu.classList.remove('show-menu');
                // Also restore pointer-events
            }
            if (navOverlay) {
                navOverlay.classList.remove('show-overlay');
                setTimeout(() => { navOverlay.style.display = 'none'; }, 350);
            }
            document.body.style.overflow = '';

        });

    });

    // Klik di luar dropdown → tutup
    document.addEventListener('click', (e) => {

        if (!e.target.closest('.nav__item--dropdown')) {

            dropdown.classList.remove('show');

            toggle.classList.remove('open');

        }

    });

}

// ===== SCROLL PROGRESS =====
function initScrollProgress() {
    const progressBar = document.getElementById('scroll-progress');
    if (!progressBar) return;

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (scrollTop / scrollHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// ===== COMMAND MENU =====
function initCommandMenu() {
    const cmdMenu = document.getElementById('cmd-menu');
    const cmdMenuInput = document.getElementById('cmd-menu-input');
    const cmdMenuClose = document.getElementById('cmd-menu-close');
    if (!cmdMenu) return;

    // Toggle menu
    const toggleMenu = (show) => {
        if (show) {
            cmdMenu.classList.add('active');
            setTimeout(() => cmdMenuInput.focus(), 100);
        } else {
            cmdMenu.classList.remove('active');
            cmdMenuInput.value = '';
        }
    };

    // Keyboard shortcut (Ctrl+K or Cmd+K)
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            toggleMenu(!cmdMenu.classList.contains('active'));
        }
        if (e.key === 'Escape' && cmdMenu.classList.contains('active')) {
            toggleMenu(false);
        }
    });

    if (cmdMenuClose) {
        cmdMenuClose.addEventListener('click', () => toggleMenu(false));
    }

    // Handle clicks on items
    const items = cmdMenu.querySelectorAll('.cmd-menu__item');
    items.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const action = item.dataset.action;

            if (action === 'scroll') {
                const target = document.querySelector(item.dataset.target);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            } else if (action === 'theme') {
                const themeToggle = document.getElementById('theme-toggle');
                if (themeToggle) themeToggle.click();
            } else if (item.hasAttribute('download')) {
                window.location.href = item.getAttribute('href');
            }
            toggleMenu(false);
        });
    });
}

// ===== EASTER EGG =====
function initEasterEgg() {
    console.log(
        "%c \u2728 You found the secret console! \u2728",
        "color: #0070f3; font-size: 20px; font-weight: bold; background: #000; padding: 10px; border-radius: 5px;"
    );
    console.log(
        "%cI see you're inspecting my code. Let's connect! Email me at azzikrapraqasta1@gmail.com",
        "color: #10b981; font-size: 14px;"
    );
}

// ===== CARD SPOTLIGHT EFFECT & TILT =====
function initCardSpotlight() {
    const cards = document.querySelectorAll('.top-card, .carousel-card, .skill-category-card, .org-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // Initialize VanillaTilt if available
    if (typeof VanillaTilt !== 'undefined') {
        VanillaTilt.init(document.querySelectorAll(".top-card, .carousel-card"), {
            max: 10,
            speed: 400,
            glare: true,
            "max-glare": 0.2
        });
    }
}

// ===== CUSTOM MAGNETIC CURSOR =====
function initCustomCursor() {
    const cursor = document.getElementById('custom-cursor');
    const follower = document.getElementById('custom-cursor-follower');
    if (!cursor || !follower) return;

    let posX = 0, posY = 0;
    let mouseX = 0, mouseY = 0;

    // Throttle cursor movement for performance
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    });

    // Smooth follower animation using requestAnimationFrame
    const updateFollower = () => {
        posX += (mouseX - posX) * 0.15; // easing
        posY += (mouseY - posY) * 0.15;
        follower.style.transform = `translate3d(${posX}px, ${posY}px, 0) translate(-50%, -50%)`;
        requestAnimationFrame(updateFollower);
    };
    requestAnimationFrame(updateFollower);

    // Magnetic / Hover state on interactive elements
    const interactables = document.querySelectorAll('a, button, input, textarea, select, .nav__toggle, .nav__close, .top-card, .carousel-card, .hero__image-wrapper');

    interactables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
            follower.classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
            follower.classList.remove('hover');
        });
    });
}

// ===== HACKER TEXT SCRAMBLE =====
function initHackerScramble() {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const nameElement = document.querySelector('.hero__name');
    if (!nameElement) return;

    let interval = null;
    const originalText = nameElement.innerText; // "Azzikra Praqasta Kusuma"

    const startScramble = () => {
        let iteration = 0;
        clearInterval(interval);

        interval = setInterval(() => {
            nameElement.innerText = originalText
                .split("")
                .map((letter, index) => {
                    if (letter === " ") return " ";
                    if (index < iteration) {
                        return originalText[index];
                    }
                    return letters[Math.floor(Math.random() * 26)];
                })
                .join("");

            if (iteration >= originalText.length) {
                clearInterval(interval);
            }

            // Adjust speed of descrambling
            iteration += 1 / 3;
        }, 30);
    };

    // Scramble on hover
    nameElement.addEventListener("mouseover", startScramble);

    // Scramble once on load
    setTimeout(startScramble, 500);
}

// ===== TYPEWRITER EFFECT =====
function initTypewriter() {
    const element = document.getElementById('about-typewriter');
    if (!element) return;

    const t = translations[currentLang];

    let roles = t.typewriter_roles || ["Full Stack Developer"];

    let roleIndex = 0;

    let charIndex = 0;

    let isDeleting = false;

    let timeout;

    function type() {

        const currentRole = roles[roleIndex];

        if (isDeleting) {

            element.textContent = currentRole.substring(0, charIndex - 1);

            charIndex--;

        } else {

            element.textContent = currentRole.substring(0, charIndex + 1);

            charIndex++;

        }

        let speed = isDeleting ? 40 : 80;

        if (!isDeleting && charIndex === currentRole.length) {

            speed = 2000;

            isDeleting = true;

        } else if (isDeleting && charIndex === 0) {

            isDeleting = false;

            roleIndex = (roleIndex + 1) % roles.length;

            speed = 500;

        }

        timeout = setTimeout(type, speed);

    }

    type();

    // Expose instance for language switching

    window.typewriterInstance = {

        updateRoles: (newRoles) => {

            roles = newRoles;

            roleIndex = 0;

            charIndex = 0;

            isDeleting = false;

            clearTimeout(timeout);

            element.textContent = '';

            type();

        }

    };

}

// ===== HERO TYPEWRITER EFFECT =====
function initHeroTypewriter() {
    const element = document.getElementById('hero-typewriter');
    if (!element) return;

    const t = translations[currentLang];
    let roles = t.hero_roles || ['FULL STACK WEB DEV.'];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timeout;

    function type() {
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            element.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            element.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }

        let speed = isDeleting ? 55 : 110;

        if (!isDeleting && charIndex === currentRole.length) {
            speed = 2500; // pause at end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            speed = 400;
        }

        timeout = setTimeout(type, speed);
    }

    type();

    window.heroTypewriterInstance = {
        updateRoles: (newRoles) => {
            roles = newRoles;
            roleIndex = 0;
            charIndex = 0;
            isDeleting = false;
            clearTimeout(timeout);
            element.textContent = '';
            type();
        }
    };
}

// ===== SCROLL EFFECTS =====

function initScrollEffects() {

    // Parallax-like effects handled by CSS already

}

// ===== TOP-CARD TOGGLES =====

function initProjectToggles() {

    document.querySelectorAll('.top-card__toggle').forEach(btn => {

        btn.addEventListener('click', () => {

            const body = btn.closest('.top-card__body');
            const details = body.querySelector('.top-card__details');
            const t = translations[currentLang];

            if (details.classList.contains('show')) {
                details.classList.remove('show');
                btn.classList.remove('active');
                btn.innerHTML = `<span>${t.read_more}</span><i class='bx bx-right-arrow-alt'></i>`;
            } else {
                details.classList.add('show');
                btn.classList.add('active');
                btn.innerHTML = `<span>${t.read_less}</span><i class='bx bx-right-arrow-alt'></i>`;
            }

        });

    });

}

// ===== CAROUSEL =====

function initCarousel() {

    const track = document.getElementById('carousel-track');

    const dotsContainer = document.getElementById('carousel-dots');

    const prevBtn = document.getElementById('carousel-prev');

    const nextBtn = document.getElementById('carousel-next');

    if (!track || !dotsContainer) return;

    const cards = Array.from(track.querySelectorAll('.carousel-card'));

    if (!cards.length) return;

    // Determine how many cards visible at once based on viewport

    function getVisibleCount() {

        if (window.innerWidth <= 768) return 1;

        if (window.innerWidth <= 992) return 2;

        return 3;

    }

    let currentIndex = 0;

    let visibleCount = getVisibleCount();

    let totalSlides = Math.ceil(cards.length / visibleCount);

    let isDragging = false;

    let startX = 0;

    let currentTranslate = 0;

    // Build dot indicators

    function buildDots() {

        dotsContainer.innerHTML = '';

        visibleCount = getVisibleCount();

        totalSlides = Math.ceil(cards.length / visibleCount);

        for (let i = 0; i < totalSlides; i++) {

            const dot = document.createElement('button');

            dot.className = 'carousel-dot' + (i === currentIndex ? ' active' : '');

            dot.setAttribute('aria-label', `Slide ${i + 1}`);

            dot.addEventListener('click', () => goTo(i));

            dotsContainer.appendChild(dot);

        }

    }

    function updateDots() {

        dotsContainer.querySelectorAll('.carousel-dot').forEach((dot, i) => {

            dot.classList.toggle('active', i === currentIndex);

        });

    }

    function getCardWidth() {

        const gap = 24; // var(--space-lg) ~= 1.5rem = 24px

        const wrapperWidth = track.parentElement.offsetWidth;

        return (wrapperWidth - gap * (visibleCount - 1)) / visibleCount;

    }

    function goTo(index) {

        visibleCount = getVisibleCount();

        totalSlides = Math.ceil(cards.length / visibleCount);

        currentIndex = Math.max(0, Math.min(index, totalSlides - 1));

        const cardWidth = getCardWidth();

        const gap = 24;

        const translateX = -currentIndex * visibleCount * (cardWidth + gap);

        track.style.transform = `translateX(${translateX}px)`;

        updateDots();

        if (prevBtn) prevBtn.disabled = currentIndex === 0;

        if (nextBtn) nextBtn.disabled = currentIndex >= totalSlides - 1;

    }

    // Navigation buttons

    if (prevBtn) prevBtn.addEventListener('click', () => goTo(currentIndex - 1));

    if (nextBtn) nextBtn.addEventListener('click', () => goTo(currentIndex + 1));

    // Keyboard navigation

    document.addEventListener('keydown', (e) => {

        const section = document.getElementById('projects');

        if (!section) return;

        const rect = section.getBoundingClientRect();

        if (rect.top > window.innerHeight || rect.bottom < 0) return;

        if (e.key === 'ArrowLeft') goTo(currentIndex - 1);

        if (e.key === 'ArrowRight') goTo(currentIndex + 1);

    });

    // Touch / drag swipe

    track.addEventListener('mousedown', (e) => {

        isDragging = true;

        startX = e.clientX;

        track.style.transition = 'none';

    });

    track.addEventListener('touchstart', (e) => {

        startX = e.touches[0].clientX;

        track.style.transition = 'none';

    }, { passive: true });

    track.addEventListener('mouseup', (e) => {

        if (!isDragging) return;

        isDragging = false;

        track.style.transition = '';

        const diff = startX - e.clientX;

        if (Math.abs(diff) > 50) goTo(currentIndex + (diff > 0 ? 1 : -1));

        else goTo(currentIndex);

    });

    track.addEventListener('touchend', (e) => {

        track.style.transition = '';

        const diff = startX - e.changedTouches[0].clientX;

        if (Math.abs(diff) > 50) goTo(currentIndex + (diff > 0 ? 1 : -1));

        else goTo(currentIndex);

    });

    track.addEventListener('mouseleave', () => {

        if (isDragging) {

            isDragging = false;

            track.style.transition = '';

            goTo(currentIndex);

        }

    });

    // Resize handler

    let resizeTimer;

    window.addEventListener('resize', () => {

        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(() => {

            buildDots();

            goTo(Math.min(currentIndex, totalSlides - 1));

        }, 200);

    });

    // Init

    buildDots();

    goTo(0);

    // ===== AUTO-SLIDE =====

    let autoSlideTimer;

    const AUTO_SLIDE_DELAY = 4000; // 4 detik

    function startAutoSlide() {
        stopAutoSlide();
        // Skip auto slide if we are in mobile/responsive view
        if (window.innerWidth <= 768) return;

        autoSlideTimer = setInterval(() => {

            const nextIndex = currentIndex >= totalSlides - 1 ? 0 : currentIndex + 1;

            goTo(nextIndex);

        }, AUTO_SLIDE_DELAY);

    }

    function stopAutoSlide() {

        if (autoSlideTimer) clearInterval(autoSlideTimer);

    }

    // Pause saat hover, lanjut saat mouse keluar

    const trackWrapper = track.closest('.carousel-track-wrapper') || track.parentElement;

    trackWrapper.addEventListener('mouseenter', stopAutoSlide);

    trackWrapper.addEventListener('mouseleave', startAutoSlide);

    // Pause saat touch, lanjut setelah touch selesai

    trackWrapper.addEventListener('touchstart', stopAutoSlide, { passive: true });

    trackWrapper.addEventListener('touchend', () => {

        setTimeout(startAutoSlide, 2000);

    });

    // Reset timer saat navigasi manual (tombol prev/next)

    if (prevBtn) prevBtn.addEventListener('click', startAutoSlide);

    if (nextBtn) nextBtn.addEventListener('click', startAutoSlide);

    // Mulai auto-slide

    startAutoSlide();

}

// ===== CAROUSEL CATEGORY FILTER =====

function initCarouselFilter() {

    const filterBtns = document.querySelectorAll('.carousel-filter__btn');

    const track = document.getElementById('carousel-track');

    const countBadge = document.querySelector('.carousel-header__count');

    if (!filterBtns.length || !track) return;

    const allCards = Array.from(track.querySelectorAll('.carousel-card'));

    filterBtns.forEach(btn => {

        btn.addEventListener('click', () => {

            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;

            let visible = 0;

            allCards.forEach(card => {

                const categories = (card.dataset.category || '').split(/\s+/);
                const match = filter === 'all' || categories.includes(filter);

                if (match) {

                    card.classList.remove('filter-hidden');
                    card.classList.remove('filter-visible');
                    void card.offsetWidth; // reflow for animation
                    card.classList.add('filter-visible');
                    visible++;

                } else {

                    card.classList.add('filter-hidden');
                    card.classList.remove('filter-visible');

                }

            });

            // Update count badge
            if (countBadge) {
                countBadge.textContent = visible + ' Project' + (visible !== 1 ? 's' : '');
            }

            // Reset carousel position to start
            if (track) track.style.transform = 'translateX(0)';

            // Clear dots
            const dotsContainer = document.getElementById('carousel-dots');
            if (dotsContainer) dotsContainer.innerHTML = '';

        });

    });

}

// ===== COUNT UP ANIMATION =====

function initCountUp() {

    const counters = document.querySelectorAll('.stat-number[data-count]');

    if (!counters.length) return;

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const counter = entry.target;

                const target = parseInt(counter.dataset.count);

                let current = 0;

                const increment = target / 40;

                const timer = setInterval(() => {

                    current += increment;

                    if (current >= target) {

                        counter.textContent = target;

                        clearInterval(timer);

                    } else {

                        counter.textContent = Math.ceil(current);

                    }

                }, 50);

                observer.unobserve(counter);

            }

        });

    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));

}

// ===== SCROLL REVEAL =====

function initScrollReveal() {

    if (typeof ScrollReveal === 'undefined') return;

    const sr = ScrollReveal({

        origin: 'bottom',

        distance: '40px',

        duration: 1000,

        delay: 100,

        easing: 'cubic-bezier(0.5, 0, 0, 1)',

        reset: false

    });

    sr.reveal('.section__header', {});

    sr.reveal('.hero__badge', { origin: 'top', delay: 100 });

    sr.reveal('.hero__title', { delay: 200 });

    sr.reveal('.hero__role', { delay: 300 });

    sr.reveal('.hero__description', { delay: 400 });

    sr.reveal('.hero__cta', { delay: 500 });

    sr.reveal('.hero__social', { delay: 600 });

    sr.reveal('.hero__image', { origin: 'bottom', distance: '24px', delay: 200 });

    sr.reveal('.about__image', { origin: 'left' });

    sr.reveal('.about__content', { origin: 'right', delay: 200 });

    sr.reveal('.stat-item', { interval: 100 });

    sr.reveal('.marquee-row', { interval: 200 });

    sr.reveal('.skill-category-card', { interval: 150 });

    sr.reveal('.top-projects__label', { delay: 50 });

    sr.reveal('.top-card', { interval: 200 });

    sr.reveal('.carousel-section', { delay: 100 });

    sr.reveal('.timeline__item', { interval: 150 });

    sr.reveal('.edu-card', { interval: 150 });

    sr.reveal('.org-card', { delay: 200 });

    sr.reveal('.contact__info-card', { interval: 100 });

    sr.reveal('.contact__form-wrapper', { origin: 'right', delay: 200 });

}

// ===== CONTACT FORM =====

function initContactForm() {

    const form = document.getElementById('contact-form');

    if (!form) return;

    form.addEventListener('submit', (e) => {

        e.preventDefault();

        const btn = form.querySelector('button[type="submit"]');

        const originalContent = btn.innerHTML;

        btn.innerHTML = '<i class="bx bx-loader-alt bx-spin"></i> <span>Sending...</span>';

        btn.disabled = true;

        // Simulate form submission

        setTimeout(() => {

            btn.innerHTML = '<i class="bx bx-check"></i> <span>' + (currentLang === 'id' ? 'Pesan Terkirim!' : 'Message Sent!') + '</span>';

            btn.style.background = 'linear-gradient(135deg, #34d399, #10b981)';

            setTimeout(() => {

                btn.innerHTML = originalContent;

                btn.disabled = false;

                btn.style.background = '';

                form.reset();

            }, 2500);

        }, 1500);

    });

}

/* ============================================================
   CERTIFICATE CAROUSEL (Slide Gallery + Instant Thumbnails)
   ============================================================ */

(function initCertCarousel() {

    const track = document.getElementById('certTrack');
    const prevBtn = document.getElementById('certPrev');
    const nextBtn = document.getElementById('certNext');
    const dotsEl = document.getElementById('certDots');
    const counterEl = document.getElementById('certCounter');

    if (!track || !prevBtn || !nextBtn || !dotsEl) return;

    const cards = Array.from(track.querySelectorAll('.cert-card'));
    const total = cards.length;
    if (!total) return;

    let current = 0;

    // Number of cards visible per slide (responsive)
    function getVisible() {
        if (window.innerWidth <= 600) return 1;
        if (window.innerWidth <= 992) return 2;
        return 3;
    }

    function maxIndex() {
        return Math.max(0, total - getVisible());
    }

    // Build page stops: step cleanly by visible count, clamping final stop so all slots stay filled
    function getPageStops() {
        const vis = getVisible();
        const max = maxIndex();
        const stops = [];
        for (let idx = 0; idx < max; idx += vis) {
            stops.push(idx);
        }
        if (stops[stops.length - 1] !== max) {
            stops.push(max);
        }
        return stops;
    }

    function getNearestPageIdx(cardIdx, stops) {
        let best = 0;
        let bestDist = Infinity;
        stops.forEach((s, i) => {
            const d = Math.abs(s - cardIdx);
            if (d < bestDist) {
                bestDist = d;
                best = i;
            }
        });
        return best;
    }

    // Slide smoothly to card index using actual DOM offsetLeft (subpixel-safe across breakpoints)
    function goTo(idx, instant = false) {
        const stops = getPageStops();
        current = Math.max(0, Math.min(idx, maxIndex()));

        const targetCard = cards[current];
        const offset = targetCard ? targetCard.offsetLeft : 0;
        if (instant) {
            track.style.transition = 'none';
            track.style.transform = `translate3d(-${offset}px, 0, 0)`;
            void track.offsetWidth;
            track.style.transition = '';
        } else {
            track.style.transform = `translate3d(-${offset}px, 0, 0)`;
        }

        const activePage = getNearestPageIdx(current, stops);
        dotsEl.querySelectorAll('.cert-dot').forEach((d, i) => {
            d.classList.toggle('active', i === activePage);
        });

        if (counterEl) {
            counterEl.textContent = `${activePage + 1} / ${stops.length}`;
        }

        prevBtn.disabled = current === 0;
        nextBtn.disabled = current >= maxIndex();
    }

    function stepSlide(dir) {
        const stops = getPageStops();
        const curPage = getNearestPageIdx(current, stops);
        const nextPage = Math.max(0, Math.min(curPage + dir, stops.length - 1));
        goTo(stops[nextPage]);
    }

    // Build dot indicators aligned to slide pages
    function buildDots() {
        dotsEl.innerHTML = '';
        const stops = getPageStops();
        if (stops.length > 16) {
            // Keep UI uncluttered on 1-per-slide mobile by relying on prev/next + counter pill
            dotsEl.style.display = 'none';
            return;
        }
        dotsEl.style.display = 'flex';
        stops.forEach((stopIdx, pageIdx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'cert-dot' + (pageIdx === 0 ? ' active' : '');
            btn.setAttribute('aria-label', `Slide ${pageIdx + 1}`);
            btn.addEventListener('click', () => goTo(stopIdx));
            dotsEl.appendChild(btn);
        });
    }

    prevBtn.addEventListener('click', () => stepSlide(-1));
    nextBtn.addEventListener('click', () => stepSlide(1));

    // Keyboard navigation when gallery is in view
    document.addEventListener('keydown', function (e) {
        const section = document.querySelector('.cert-carousel-section');
        if (!section) return;
        const rect = section.getBoundingClientRect();
        const inView = rect.top < window.innerHeight && rect.bottom > 0;
        if (!inView) return;
        if (e.key === 'ArrowLeft') stepSlide(-1);
        if (e.key === 'ArrowRight') stepSlide(1);
    });

    // Rebuild dots & realign slide offset cleanly on resize
    let resizeTimer;
    window.addEventListener('resize', function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () {
            buildDots();
            goTo(Math.min(current, maxIndex()), true);
        }, 120);
    });

    // Touch swipe support
    let touchStartX = 0;
    let touchStartY = 0;
    track.addEventListener('touchstart', e => {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
    }, { passive: true });
    track.addEventListener('touchend', e => {
        const dx = touchStartX - e.changedTouches[0].clientX;
        const dy = touchStartY - e.changedTouches[0].clientY;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
            stepSlide(dx > 0 ? 1 : -1);
        }
    }, { passive: true });

    // Handle thumbnail fade-in smoothly and guarantee zero stuck loaders
    track.querySelectorAll('.cert-thumb').forEach(img => {
        const preview = img.closest('.cert-card__preview');
        const markLoaded = () => {
            img.classList.add('is-loaded');
            if (preview) preview.classList.add('is-ready');
        };
        if (img.complete && img.naturalWidth > 0) {
            markLoaded();
        } else {
            img.addEventListener('load', markLoaded, { once: true });
            img.addEventListener('error', markLoaded, { once: true });
        }
    });

    // Initialize slides & dots immediately so controls work without waiting for IntersectionObserver
    buildDots();
    goTo(0);

})();

// ===== EXPERIENCE DURATION CALCULATOR =====
function initExperienceDuration() {
    const durationElements = document.querySelectorAll('[data-start-date]');
    const t = translations[currentLang];

    durationElements.forEach(el => {
        const startDateStr = el.dataset.startDate; // "YYYY-MM-DD"
        const startDate = new Date(startDateStr);
        const endDate = new Date(); // Today

        let months = (endDate.getFullYear() - startDate.getFullYear()) * 12;
        months += endDate.getMonth() - startDate.getMonth();

        // Include start month as month 1
        months += 1;

        if (months <= 0) months = 1;

        const suffix = " " + t.exp_month + (currentLang === 'en' && months > 1 ? 's' : '');
        el.textContent = months + suffix;
    });
}

// ===== 3D ELLIPTICAL ORBITAL BADGES (Hero Section — Fluid Harmonic Flow + Demo Cursor) =====
function initHeroOrbit() {
    const heroSection = document.querySelector('.hero');
    const wrapper = document.querySelector('.hero__image-wrapper');
    const badgesCtr = document.querySelector('.hero__badges');
    const circle = document.querySelector('.hero__circle');
    const orbitTrack = document.querySelector('.hero__orbit-track');
    const nodeA = document.querySelector('.hero__orbit-node--a');
    const nodeB = document.querySelector('.hero__orbit-node--b');
    const demoCursor = document.querySelector('.hero__demo-cursor');
    if (!wrapper || !badgesCtr || !circle) return;

    const badges = Array.from(badgesCtr.querySelectorAll('.floating-badge'));
    if (!badges.length) return;

    // Visit order starting at IT Support -> Full Stack Web -> UI/UX -> DevOps -> Backend
    const visitOrder = [1, 2, 3, 4, 0].filter(idx => idx < badges.length);
    let badgeSizes = badges.map(b => ({ w: b.offsetWidth || 110, h: b.offsetHeight || 32 }));
    window.addEventListener('resize', () => {
        badgeSizes = badges.map(b => ({ w: b.offsetWidth || 110, h: b.offsetHeight || 32 }));
    });

    const startTime = performance.now();
    const easeOutBack = t => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
    const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
    const easeInOutCubic = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    let angle = -0.58;
    let nodeAngle = 0.4;
    let lastTime = performance.now();
    let speed = 1;
    let targetSpeed = 1;
    let hoveredBadge = null;
    let realMouseActive = false;
    let realMouseLeaveAt = 0;

    // Virtual cursor state (pure hover glide, never clicks)
    let curX = 0;
    let curY = 0;
    let curOp = 0;
    let cursorInitialized = false;
    let demoElapsed = 0;
    const demoStartDelay = 1.45;
    const cycleDur = 3.1; // glide (0..0.85) + hover rest (0.85..2.20) + release (2.20..3.10)

    // Gentle damped mouse parallax across hero
    let targetMx = 0, targetMy = 0, mx = 0, my = 0;
    if (heroSection) {
        heroSection.addEventListener('mousemove', (e) => {
            const rect = wrapper.getBoundingClientRect();
            const nx = (e.clientX - (rect.left + rect.width / 2)) / Math.max(rect.width, 320);
            const ny = (e.clientY - (rect.top + rect.height / 2)) / Math.max(rect.height, 320);
            targetMx = Math.max(-1, Math.min(1, nx));
            targetMy = Math.max(-1, Math.min(1, ny));
        }, { passive: true });
        heroSection.addEventListener('mouseleave', () => {
            targetMx = 0;
            targetMy = 0;
        });
    }

    wrapper.addEventListener('mouseenter', () => {
        realMouseActive = true;
        if (!hoveredBadge) targetSpeed = 0.2;
    });
    wrapper.addEventListener('mouseleave', () => {
        realMouseActive = false;
        realMouseLeaveAt = performance.now();
        hoveredBadge = null;
        targetSpeed = 1;
    });
    badges.forEach(b => {
        b.addEventListener('mouseenter', () => {
            realMouseActive = true;
            hoveredBadge = b;
            targetSpeed = 0;
        });
        b.addEventListener('mouseleave', () => {
            hoveredBadge = null;
            targetSpeed = wrapper.matches(':hover') ? 0.2 : 1;
        });
    });

    const renderFrame = (now) => {
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        badgesCtr.classList.add('is-orbiting');

        const isMobile = window.innerWidth <= 768;
        const isTablet = !isMobile && window.innerWidth <= 992;
        const elapsed = (now - startTime) / 1000;

        // Determine if animated demo cursor is active (yields when real pointer is interacting)
        const realCooldownOk = !realMouseActive && (realMouseLeaveAt === 0 || (now - realMouseLeaveAt) > 1200);
        const demoEnabled = demoCursor && elapsed > demoStartDelay && realCooldownOk;

        let activeDemoBadgeIdx = -1;
        let isDemoHovering = false;
        let demoHoverStrength = 0;
        let demoVisitStep = 0;
        let demoPhaseT = 0;

        if (demoEnabled) {
            demoElapsed += dt;
            demoVisitStep = Math.floor(demoElapsed / cycleDur);
            demoPhaseT = demoElapsed % cycleDur;
            const targetIdx = visitOrder[demoVisitStep % visitOrder.length];

            if (demoPhaseT >= 0.85 && demoPhaseT <= 2.25) {
                activeDemoBadgeIdx = targetIdx;
                isDemoHovering = true;
                demoHoverStrength = demoPhaseT < 1.05
                    ? easeOutCubic((demoPhaseT - 0.85) / 0.2)
                    : (demoPhaseT > 2.05 ? 1 - easeOutCubic((demoPhaseT - 2.05) / 0.2) : 1);
            } else {
                activeDemoBadgeIdx = targetIdx;
            }
        }

        // Orbit speed gently slows when real cursor hovers OR demo cursor pauses over a pill
        const desiredSpeed = hoveredBadge
            ? 0
            : (realMouseActive ? 0.2 : (isDemoHovering ? 0.06 : 1));
        speed += (desiredSpeed - speed) * 0.06;
        mx += (targetMx - mx) * 0.06;
        my += (targetMy - my) * 0.06;

        const flowMod = 1 + 0.14 * Math.sin(elapsed * 0.42);
        angle += dt * 0.28 * speed * flowMod;
        nodeAngle -= dt * 0.22 * (0.35 + 0.65 * speed);

        // Compute calibrated bounds across desktop, tablet, and mobile
        const wW = wrapper.clientWidth || (isMobile ? 340 : (isTablet ? 420 : 500));
        const circleR = (circle.offsetHeight || (isMobile ? 150 : (isTablet ? 240 : 280))) / 2;
        const circleCy = (circle.offsetTop + circleR) || (isMobile ? 181 : (isTablet ? 245 : 290));

        const wRect = wrapper.getBoundingClientRect();
        const vh = document.documentElement.clientHeight || window.innerHeight;
        const topEdgeY = isMobile ? 12 : (isTablet ? 3 : 1);
        const maxBottomVp = isMobile
            ? (circleCy + circleR + 18)
            : Math.max(circleCy + circleR - 6, vh - wRect.top - 26);
        const bottomEdgeY = Math.min(circleCy + circleR + 14, maxBottomVp);

        const baseCx = wW / 2;
        const baseCy = (topEdgeY + bottomEdgeY) / 2;
        const ry = Math.max(circleR + (isMobile ? 24 : 36), (bottomEdgeY - topEdgeY) / 2);

        const badgeHalfW = isMobile ? 52 : (isTablet ? 68 : 78);
        const vw = document.documentElement.clientWidth || window.innerWidth;
        const marginPad = isMobile ? 8 : 14;
        const safeRight = vw - (wRect.left + baseCx) - badgeHalfW - marginPad;
        const safeLeft = (wRect.left + baseCx) - badgeHalfW - marginPad;
        const preferredRx = isMobile ? (circleR + 48) : (isTablet ? (circleR + 68) : (circleR + 74));
        const minRx = circleR + (isMobile ? 16 : 26);
        const rx = Math.max(minRx, Math.min(
            preferredRx,
            safeRight > minRx ? safeRight : preferredRx,
            safeLeft > minRx ? safeLeft : preferredRx
        ));

        const pMul = isMobile ? 0 : 1;
        const cx = baseCx + mx * 6.5 * pMul;
        const cy = baseCy + my * 4.5 * pMul;

        if (orbitTrack) {
            const trackCx = baseCx - mx * 3.0 * pMul;
            const trackCy = baseCy - my * 2.0 * pMul;
            orbitTrack.classList.add('is-synced');
            orbitTrack.style.width = `${(rx * 2).toFixed(1)}px`;
            orbitTrack.style.height = `${(ry * 2).toFixed(1)}px`;
            orbitTrack.style.transform = `translate3d(${trackCx.toFixed(2)}px, ${trackCy.toFixed(2)}px, 0) translate(-50%, -50%)`;

            const insetPad = isMobile ? 10 : 16;
            const innerRx = Math.max(32, rx - insetPad);
            const innerRy = Math.max(32, ry - insetPad);
            const fadeInTrack = Math.min(1, elapsed / 0.8);
            [
                [nodeA, nodeAngle, 0.85],
                [nodeB, nodeAngle + Math.PI, 0.55]
            ].forEach(([node, na, baseOp]) => {
                if (!node) return;
                const nx = rx + Math.cos(na) * innerRx;
                const ny = ry + Math.sin(na) * innerRy;
                node.style.transform = `translate3d(${nx.toFixed(2)}px, ${ny.toFixed(2)}px, 0) translate(-50%, -50%)`;
                node.style.opacity = (fadeInTrack * baseOp).toFixed(2);
            });
        }

        const angleStep = (Math.PI * 2) / badges.length;
        const waveScale = isMobile ? 0.52 : 1;
        const badgePositions = [];

        badges.forEach((badge, i) => {
            const delay = 0.06 + i * 0.10;
            const rawT = Math.min(Math.max((elapsed - delay) / 1.05, 0), 1);
            const spring = easeOutBack(rawT);
            const smoothT = easeOutCubic(rawT);
            const sweep = (1 - smoothT) * 1.45;
            const radiusMix = 0.14 + 0.86 * spring;

            const harmonicMix = smoothT * speed;
            const phaseDrift = Math.sin(elapsed * 0.55 + i * 1.35) * 0.095 * harmonicMix;
            const a = angle + i * angleStep + phaseDrift - sweep;

            const cosA = Math.cos(a);
            const sinA = Math.sin(a);

            const radialWave = Math.sin(elapsed * 0.95 + i * 1.7) * 4.5 * waveScale * harmonicMix;
            const vertRaw = Math.cos(elapsed * 1.15 + i * 2.1) * 5.0 * waveScale * harmonicMix;
            const topGuard = sinA < -0.55 && vertRaw > 0 ? (1 + (sinA + 0.55) * 1.6) : 1;
            const vertWave = vertRaw * Math.max(0.15, topGuard);

            const bx = cx + cosA * (rx * radiusMix + radialWave);
            const by = cy + sinA * (ry * radiusMix) + vertWave;
            badgePositions[i] = { bx, by };

            const isRealHov = badge === hoveredBadge;
            const isDemoHov = demoEnabled && isDemoHovering && i === activeDemoBadgeIdx;
            const depthScale = isMobile
                ? (0.94 + (sinA + 1) * 0.045)
                : (0.92 + (sinA + 1) * 0.06);
            const baseScale = (0.28 + 0.72 * spring) * depthScale;
            const hoverBoost = isRealHov ? 1.13 : (isDemoHov ? baseScale + (1.12 - baseScale) * demoHoverStrength : baseScale);
            const scale = isRealHov ? 1.13 : hoverBoost;
            const opacity = rawT <= 0.02 ? 0 : Math.min(1, rawT * 2.1) * ((isRealHov || isDemoHov) ? 1 : (0.93 + (sinA + 1) * 0.035));

            badge.classList.toggle('is-front', isRealHov || isDemoHov || sinA > 0.15);
            badge.classList.toggle('is-demo-hover', isDemoHov);
            badge.style.transform = `translate3d(${bx.toFixed(2)}px, ${by.toFixed(2)}px, 0) scale(${scale.toFixed(4)}) translate(-50%, -50%)`;
            badge.style.opacity = opacity.toFixed(3);
            badge.style.filter = rawT < 0.98 ? `blur(${((1 - smoothT) * 3.5).toFixed(2)}px)` : '';
            badge.style.zIndex = String(isRealHov || isDemoHov ? 12 : 8);
        });

        // Position non-clicking animated virtual arrow cursor smoothly over active badge rim
        if (demoCursor) {
            if (!demoEnabled || activeDemoBadgeIdx < 0) {
                curOp += (0 - curOp) * 0.14;
                demoCursor.style.opacity = curOp.toFixed(3);
            } else {
                const pos = badgePositions[activeDemoBadgeIdx];
                const sz = badgeSizes[activeDemoBadgeIdx] || { w: 100, h: 32 };
                // Point gently at lower-right edge of the badge pill without obscuring label text
                const targetTipX = pos.bx + sz.w * 0.26;
                const targetTipY = pos.by + sz.h * 0.34;

                if (!cursorInitialized) {
                    cursorInitialized = true;
                    curX = cx + rx * 0.85;
                    curY = cy + ry * 0.85;
                }

                // During release (2.25..3.1), pull smoothly slightly away along outer arc before gliding to next badge
                let goalX = targetTipX;
                let goalY = targetTipY;
                if (demoPhaseT > 2.25) {
                    const relT = easeInOutCubic((demoPhaseT - 2.25) / (cycleDur - 2.25));
                    const nextIdx = visitOrder[(demoVisitStep + 1) % visitOrder.length];
                    const nextPos = badgePositions[nextIdx];
                    const nextSz = badgeSizes[nextIdx] || { w: 100, h: 32 };
                    goalX = targetTipX + (nextPos.bx + nextSz.w * 0.26 - targetTipX) * relT * 0.45;
                    goalY = targetTipY + (nextPos.by + nextSz.h * 0.34 - targetTipY) * relT * 0.45;
                } else if (isDemoHovering) {
                    // Subtle lifelike hand float while resting on pill (never clicks)
                    goalX += Math.sin(elapsed * 2.4) * 1.4;
                    goalY += Math.cos(elapsed * 2.1) * 1.4;
                }

                const followEase = demoPhaseT < 0.85 ? 0.12 : 0.2;
                curX += (goalX - curX) * followEase;
                curY += (goalY - curY) * followEase;
                curOp += (0.95 - curOp) * 0.12;

                demoCursor.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0)`;
                demoCursor.style.opacity = curOp.toFixed(3);
            }
        }

        requestAnimationFrame(renderFrame);
    };

    requestAnimationFrame(renderFrame);
}

/* ===== TIMELINE SCROLL PROGRESS LINE ===== */
function initTimelineProgress() {
    const timeline = document.querySelector('.timeline');
    const progressBar = document.getElementById('timelineProgress');
    if (!timeline || !progressBar) return;

    const dots = Array.from(timeline.querySelectorAll('.timeline__item .timeline__dot'));
    if (dots.length === 0) return;

    let metrics = {
        startY: 0,
        endY: 1,
        span: 1,
        lineX: 0,
        dotYs: []
    };

    let targetProgress = 0;
    let renderedProgress = 0;
    let entered = false;
    let rafId = null;

    const measureGeometry = () => {
        const tlRect = timeline.getBoundingClientRect();
        if (tlRect.height <= 0 || tlRect.width <= 0) return;

        const dotMetrics = dots.map((dot) => {
            const r = dot.getBoundingClientRect();
            return {
                x: r.left - tlRect.left + r.width / 2,
                y: r.top - tlRect.top + r.height / 2
            };
        });

        const startY = dotMetrics[0].y;
        const endY = dotMetrics[dotMetrics.length - 1].y;
        const span = Math.max(1, endY - startY);
        const lineX = dotMetrics[0].x;
        const bottomGap = Math.max(0, tlRect.height - endY);

        metrics = {
            startY,
            endY,
            span,
            lineX,
            dotYs: dotMetrics.map((m) => m.y)
        };

        timeline.style.setProperty('--tl-top', `${startY.toFixed(1)}px`);
        timeline.style.setProperty('--tl-bottom', `${bottomGap.toFixed(1)}px`);
        timeline.style.setProperty('--tl-x', `${lineX.toFixed(1)}px`);

        progressBar.style.top = `${startY.toFixed(1)}px`;
        progressBar.style.left = `${lineX.toFixed(1)}px`;
    };

    const updateTarget = () => {
        const tlRect = timeline.getBoundingClientRect();
        const vpH = window.innerHeight || 800;
        const pointerY = vpH * 0.62 - tlRect.top;

        entered = pointerY >= metrics.startY - 6;

        let raw = (pointerY - metrics.startY) / metrics.span;
        if (!entered) {
            raw = 0;
        } else {
            const doc = document.documentElement;
            const atBottom = window.scrollY + vpH >= doc.scrollHeight - 20;
            if (atBottom && tlRect.bottom <= vpH + 120) {
                raw = 1;
            }
        }

        targetProgress = Math.max(0, Math.min(1, raw));
    };

    const applyVisuals = () => {
        const fillH = metrics.span * renderedProgress;
        const tipY = metrics.startY + fillH;
        const active = entered || renderedProgress > 0.005;

        progressBar.style.height = `${Math.max(0, fillH).toFixed(1)}px`;
        progressBar.classList.toggle('is-active', active);
        progressBar.classList.toggle('is-complete', renderedProgress >= 0.995);

        let lastReachedIdx = -1;
        metrics.dotYs.forEach((dotY, idx) => {
            const isFirst = idx === 0 && active;
            const isReached = active && (isFirst || dotY <= tipY + 10);
            if (isReached) lastReachedIdx = idx;

            dots[idx].classList.toggle('is-reached', isReached);
            dots[idx].classList.toggle('is-dimmed', !isReached);
        });

        dots.forEach((dot, idx) => {
            dot.classList.toggle('is-current', idx === lastReachedIdx && lastReachedIdx >= 0);
        });
    };

    const step = () => {
        rafId = null;
        const diff = targetProgress - renderedProgress;
        if (Math.abs(diff) < 0.001) {
            renderedProgress = targetProgress;
            applyVisuals();
            return;
        }

        renderedProgress += diff * 0.16;
        applyVisuals();
        rafId = requestAnimationFrame(step);
    };

    const scheduleTick = (immediate) => {
        updateTarget();
        if (immediate) {
            renderedProgress = targetProgress;
            applyVisuals();
            return;
        }
        if (!rafId) {
            rafId = requestAnimationFrame(step);
        }
    };

    measureGeometry();
    scheduleTick(true);

    let scrollRaf = null;
    window.addEventListener('scroll', () => {
        if (scrollRaf) return;
        scrollRaf = requestAnimationFrame(() => {
            scrollRaf = null;
            scheduleTick(false);
        });
    }, { passive: true });

    let resizeTimer = null;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            measureGeometry();
            scheduleTick(true);
        }, 60);
    }, { passive: true });

    window.addEventListener('load', () => {
        measureGeometry();
        scheduleTick(true);
    }, { once: true });

    if (typeof ResizeObserver !== 'undefined') {
        const ro = new ResizeObserver(() => {
            measureGeometry();
            scheduleTick(false);
        });
        ro.observe(timeline);
    }
}



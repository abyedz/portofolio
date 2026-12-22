export type Lang = "id" | "en" | "ar";
export type L = Record<Lang, string>;
const L = (id: string, en: string, ar: string): L => ({ id, en, ar });
const join = (...parts: L[]): L => ({
  id: parts.map((p) => p.id).join(" · "),
  en: parts.map((p) => p.en).join(" · "),
  ar: parts.map((p) => p.ar).join(" · "),
});

export const WA_NUMBER = "6281390522839";
export const EMAIL = "hello@abidyasir.com";
export const LINKEDIN = "https://www.linkedin.com/in/muhammadabid99/";

const role = {
  builder: L("Builder", "Builder", "باني"),
  pm: L("Product Manager", "Product Manager", "مدير منتج"),
  strategy: L("Product Strategy", "Product Strategy", "استراتيجية المنتج"),
  webdev: L("Web Development", "Web Development", "تطوير الويب"),
  webdesign: L("Web Design", "Web Design", "تصميم الويب"),
  flutter: L("Flutter Developer", "Flutter Developer", "مطوّر Flutter"),
  pbuilder: L("Product Builder", "Product Builder", "باني منتجات"),
  pdesign: L("Product Design", "Product Design", "تصميم المنتج"),
  lead: L("Project Lead", "Project Lead", "قائد مشروع"),
};
const type = {
  builder: L("Product builder", "Product builder", "بناء المنتجات"),
  strategy: L("Product strategy", "Product strategy", "استراتيجية المنتج"),
  design: L("Product design", "Product design", "تصميم المنتج"),
  marketplace: L("Marketplace", "Marketplace", "سوق إلكتروني"),
  community: L("Komunitas", "Community", "مجتمع"),
  nonprofit: L("Nonprofit", "Nonprofit", "غير ربحي"),
  mobile: L("Mobile · AI", "Mobile · AI", "تطبيق جوال · ذكاء اصطناعي"),
  landing: L("Landing page", "Landing page", "صفحة هبوط"),
  internal: L("Sistem internal", "Internal system", "نظام داخلي"),
};

export const ui = {
  nav: {
    about: L("Tentang", "About", "نبذة"),
    services: L("Layanan", "Services", "الخدمات"),
    work: L("Karya", "Work", "الأعمال"),
    research: L("Riset", "Research", "البحث"),
    office: L("Office", "Office", "المكتب"),
    update: L("Update", "Update", "المستجدات"),
    contact: L("Kontak", "Contact", "تواصل"),
    theme: L("Ganti tema", "Toggle theme", "تبديل المظهر"),
    lang: L("Bahasa", "Language", "اللغة"),
  },
  hero: {
    status: L("AI Enthusiast", "AI Enthusiast", "متحمس للذكاء الاصطناعي"),
    line1: L("Ide jadi produk.", "Ideas become products.", "الأفكار تصبح منتجات."),
    line2: L("Tim jadi ", "Teams become ", "الفرق تصبح "),
    line2hl: L("sistem.", "systems.", "أنظمة."),
    proof1: L("proyek digital", "digital projects", "مشروعًا رقميًا"),
    proof2: L("riset fintech syariah", "sharia fintech research", "بحث في التقنية المالية الشرعية"),
    scroll: L("Scroll", "Scroll", "مرّر"),
    letsTalk: L("Let's Talk", "Let's Talk", "لنتحدث"),
    waText: L(
      "Halo Abid, saya ingin berdiskusi tentang project.",
      "Hello Abid, I'd like to talk about a project.",
      "مرحبًا عابد، أود مناقشة مشروع.",
    ),
  },
  about: {
    label: L("Tentang", "About", "نبذة"),
    statement: L(
      "Mengubah *kerumitan* menjadi *efisiensi* lewat teknologi & AI.",
      "Turning *Complexity* into *Efficiency* Through Technology & AI.",
      "نحوّل *التعقيد* إلى *كفاءة* عبر التقنية والذكاء الاصطناعي.",
    ),
    paras: [
      L(
        "Muhammad Abid Yasir adalah seorang AI enthusiast sekaligus project leader berbasis teknologi yang percaya bahwa teknologi harus lebih dari sekadar mengotomatisasi tugas — teknologi harus mengubah cara bisnis bekerja.",
        "Muhammad Abid Yasir is an AI enthusiast and technology-driven project leader who believes that technology should do more than just automate tasks — it should transform the way businesses work.",
        "محمد عابد ياسر متحمس للذكاء الاصطناعي وقائد مشاريع يقوده الشغف بالتقنية، ويؤمن بأن التقنية يجب ألا تكتفي بأتمتة المهام، بل أن تغيّر طريقة عمل الشركات.",
      ),
      L(
        "Ia terlibat dalam membangun dan mengelola lebih dari 10 proyek digital sambil mengoordinasikan 20+ anggota tim lintas fungsi. Perjalanannya tidak berhenti pada koordinasi proyek. Ia aktif meneliti masalah bisnis, menerjemahkan kebutuhan yang kompleks menjadi solusi yang bisa dijalankan, dan membangun tim kolaboratif yang bekerja efisien menuju tujuan bersama.",
        "He has been involved in building and managing more than 10 digital projects while coordinating 20+ team members across different functions. His journey goes beyond project coordination. He actively researches business problems, translates complex requirements into actionable solutions, and builds collaborative teams that work efficiently toward shared goals.",
        "شارك في بناء وإدارة أكثر من 10 مشاريع رقمية مع تنسيق عمل أكثر من 20 عضوًا في الفريق من وظائف مختلفة. ولا تقف رحلته عند تنسيق المشاريع؛ فهو يبحث بنشاط في مشكلات الأعمال، ويحوّل المتطلبات المعقدة إلى حلول قابلة للتنفيذ، ويبني فرقًا متعاونة تعمل بكفاءة نحو أهداف مشتركة.",
      ),
      L(
        "Memadukan pemahaman teknis, pemikiran strategis, dan kepemimpinan tim, ia memahami cara kerja teknologi dari dasar — mulai dari mengidentifikasi tantangan bisnis dan merancang alur kerja hingga mengoordinasikan pengembangan dan menghadirkan solusi.",
        "Combining technical understanding, strategic thinking, and team leadership, he understands how technology works from the ground up — from identifying business challenges and designing workflows to coordinating development and delivering solutions.",
        "يجمع بين الفهم التقني والتفكير الاستراتيجي وقيادة الفرق، ويدرك كيف تعمل التقنية من الأساس — من تحديد تحديات الأعمال وتصميم مسارات العمل إلى تنسيق التطوير وتسليم الحلول.",
      ),
      L(
        "Fokusnya adalah mengintegrasikan AI dan teknologi ke dalam proses bisnis nyata: menyederhanakan kerumitan, menghapus alur kerja yang tidak perlu, dan menciptakan sistem yang membuat orang dan organisasi bekerja lebih cerdas.",
        "His focus is on integrating AI and technology into real business processes: simplifying complexity, eliminating unnecessary workflows, and creating systems that enable people and organizations to work smarter.",
        "يركّز على دمج الذكاء الاصطناعي والتقنية في عمليات الأعمال الحقيقية: تبسيط التعقيد، وإلغاء مسارات العمل غير الضرورية، وبناء أنظمة تمكّن الأفراد والمؤسسات من العمل بذكاء أكبر.",
      ),
    ],
    close: L(
      "Ia tidak hanya mengelola proyek. Ia membangun solusi yang membuat pekerjaan lebih efisien.",
      "He doesn't just manage projects. He builds solutions that make work more efficient.",
      "هو لا يدير المشاريع فحسب، بل يبني حلولًا تجعل العمل أكثر كفاءة.",
    ),
  },
  skills: {
    label: L("Core Skills", "Core Skills", "المهارات الأساسية"),
    title: L("Core Skills", "Core Skills", "المهارات الأساسية"),
    sub: L(
      "Keahlian di bidang AI, otomasi, dan bisnis",
      "Expertise across AI, automation, and business",
      "خبرة في الذكاء الاصطناعي والأتمتة والأعمال",
    ),
    groups: [
      {
        title: L("Artificial Intelligence", "Artificial Intelligence", "الذكاء الاصطناعي"),
        items: ["ChatGPT", "Claude", "Gemini", "Perplexity", "Cursor AI", "Lovable", "Bolt", "V0", "AI Agent", "Prompt Engineering", "AI Workflow Design"],
      },
      {
        title: L("Automation & No-Code", "Automation & No-Code", "الأتمتة وبدون كود"),
        items: ["n8n", "Make", "Zapier", "Workflow Automation", "Lead Automation", "Business Process Automation", "AI Integration"],
      },
      {
        title: L("Business Development", "Business Development", "تطوير الأعمال"),
        items: ["Business Development", "Product Development", "Membership Business", "Digital Product Creation", "Partnership Development", "Growth Strategy", "Startup Validation", "Community Monetization"],
      },
    ],
  },
  services: {
    label: L("Layanan", "Services", "الخدمات"),
    title: L("Service", "Service", "الخدمات"),
    core: L("Core Service", "Core Service", "خدمة أساسية"),
    email: L("Email", "Email", "البريد"),
    waText: L(
      "Halo Abid, saya tertarik dengan layanan {s}.",
      "Hello Abid, I'm interested in your {s} service.",
      "مرحبًا عابد، أنا مهتم بخدمة {s}.",
    ),
    items: [
      {
        core: true,
        title: L("AI Automation & Intelligent Chatbot", "AI Automation & Intelligent Chatbot", "الأتمتة بالذكاء الاصطناعي والدردشة الذكية"),
        desc: L(
          "Membangun AI chatbot, AI assistant, customer support automation, product recommendation, dan otomatisasi pekerjaan repetitif.",
          "Building AI chatbots, AI assistants, customer support automation, product recommendations, and automation of repetitive work.",
          "بناء روبوتات دردشة ومساعدين بالذكاء الاصطناعي، وأتمتة دعم العملاء، وتوصيات المنتجات، وأتمتة الأعمال المتكررة.",
        ),
      },
      {
        core: true,
        title: L("Business Process Optimization", "Business Process Optimization", "تحسين العمليات التجارية"),
        desc: L(
          "Menganalisis workflow perusahaan, menemukan bottleneck, menyederhanakan alur kerja, dan merancang proses operasional yang lebih efisien.",
          "Analyzing company workflows, finding bottlenecks, simplifying work processes, and designing more efficient operations.",
          "تحليل مسارات عمل الشركة، واكتشاف الاختناقات، وتبسيط الإجراءات، وتصميم عمليات تشغيلية أكثر كفاءة.",
        ),
      },
      {
        core: false,
        title: L("Digital Product Development & Management", "Digital Product Development & Management", "تطوير وإدارة المنتجات الرقمية"),
        desc: L(
          "Membantu perusahaan membangun produk digital mulai dari ide, riset kebutuhan, PRD, product roadmap, sprint planning, hingga koordinasi development dan delivery.",
          "Helping companies build digital products from idea, needs research, PRD, and product roadmap to sprint planning, development coordination, and delivery.",
          "مساعدة الشركات على بناء المنتجات الرقمية بدءًا من الفكرة وبحث الاحتياجات ووثيقة المتطلبات وخارطة المنتج، وصولًا إلى تخطيط السبرنتات وتنسيق التطوير والتسليم.",
        ),
      },
      {
        core: false,
        title: L("AI Integration & Digital Transformation", "AI Integration & Digital Transformation", "دمج الذكاء الاصطناعي والتحول الرقمي"),
        desc: L(
          "Mengintegrasikan AI, API, dan berbagai sistem digital ke dalam operasional perusahaan agar proses kerja lebih terhubung dan terotomatisasi.",
          "Integrating AI, APIs, and digital systems into company operations so work becomes more connected and automated.",
          "دمج الذكاء الاصطناعي وواجهات البرمجة والأنظمة الرقمية في عمليات الشركة لتصبح مسارات العمل أكثر ترابطًا وأتمتة.",
        ),
      },
      {
        core: false,
        title: L("AI Training & Corporate Workshop", "AI Training & Corporate Workshop", "التدريب على الذكاء الاصطناعي وورش عمل الشركات"),
        desc: L(
          "Memberikan pelatihan AI praktis, AI productivity, penggunaan AI tools, dan pendampingan adopsi AI untuk tim perusahaan.",
          "Providing practical AI training, AI productivity, use of AI tools, and AI adoption guidance for company teams.",
          "تقديم تدريب عملي على الذكاء الاصطناعي وإنتاجيته واستخدام أدواته، ومرافقة الفرق في تبنّي الذكاء الاصطناعي.",
        ),
      },
      {
        core: false,
        title: L("Technology Project Management & Consulting", "Technology Project Management & Consulting", "إدارة المشاريع التقنية والاستشارات"),
        desc: L(
          "Membantu perusahaan merencanakan, mengelola, dan mengawal proyek teknologi melalui project strategy, Agile/Scrum, team coordination, dan delivery management.",
          "Helping companies plan, manage, and steer technology projects through project strategy, Agile/Scrum, team coordination, and delivery management.",
          "مساعدة الشركات على تخطيط المشاريع التقنية وإدارتها ومتابعتها عبر استراتيجية المشروع وAgile/Scrum وتنسيق الفرق وإدارة التسليم.",
        ),
      },
    ],
  },
  work: {
    label: L("Portfolio", "Portfolio", "الأعمال"),
    title: L("Portfolio", "Portfolio", "الأعمال"),
    read: L("Baca case", "Read case", "اقرأ الحالة"),
    visit: L("Kunjungi", "Visit", "زيارة"),
    role: L("Peran", "Role", "الدور"),
    focus: L("Fokus", "Focus", "المحور"),
    year: L("Tahun", "Year", "السنة"),
    moreLabel: L("Project lainnya", "More projects", "مشاريع أخرى"),
    moreTitle: L("Lebih banyak\nproject", "More\nprojects", "المزيد\nمن المشاريع"),
    prev: L("Sebelumnya", "Previous", "السابق"),
    next: L("Berikutnya", "Next", "التالي"),
  },
  featured: [
    {
      code: "R-13 · 2026",
      name: L("Terramitra", "Terramitra", "Terramitra"),
      type: type.builder,
      desc: L(
        "Mengolah potensi limbah kolang-kaling menjadi produk kreatif bernilai, sekaligus memetakan peluang pasarnya hingga mancanegara.",
        "Turning kolang-kaling (sugar palm fruit) waste into valuable creative products while mapping its market opportunities abroad.",
        "تحويل مخلفات ثمار نخيل السكر (كولانغ كالينغ) إلى منتجات إبداعية قيّمة، مع رسم فرصها السوقية حتى خارج إندونيسيا.",
      ),
      role: join(role.builder, role.pm),
      focus: L("Produk · Peluang pasar", "Product · Market opportunity", "المنتج · فرص السوق"),
      year: "2026",
      bar: "Terramitra · 2026",
      img: "assets/projects/terramitra.jpg",
    },
    {
      code: "R-12 · 2026",
      name: L("Ruang Akademi", "Ruang Akademi", "Ruang Akademi"),
      type: type.builder,
      desc: L(
        "Platform pengembangan diri untuk membantu calon ASN mempersiapkan diri. Produk dirancang agar alur belajar terasa jelas dan mudah digunakan.",
        "A self-development platform that helps civil-service (ASN) candidates prepare. The product is designed so the learning flow feels clear and easy to use.",
        "منصة لتطوير الذات تساعد المتقدمين لوظائف الخدمة المدنية (ASN) على الاستعداد. صُمم المنتج ليكون مسار التعلم واضحًا وسهل الاستخدام.",
      ),
      role: join(role.builder, role.pm),
      focus: L("Pengalaman belajar", "Learning experience", "تجربة التعلم"),
      year: "2026",
      bar: "Ruang Akademi · 2026",
      img: "assets/projects/ruang-akademi.jpg",
    },
    {
      code: "R-11 · 2026",
      name: L("Dienggo.id", "Dienggo.id", "Dienggo.id"),
      type: type.strategy,
      desc: L(
        "Membantu wisatawan menemukan villa di Dieng melalui pengalaman pencarian yang terarah dan strategi produk yang membedakan Dienggo.id di pasar wisata.",
        "Helping travelers find villas in Dieng through a guided search experience and a product strategy that sets Dienggo.id apart in the tourism market.",
        "مساعدة السياح على إيجاد فلل في ديينغ عبر تجربة بحث موجّهة واستراتيجية منتج تميّز Dienggo.id في سوق السياحة.",
      ),
      role: role.pm,
      focus: L("Pencarian villa · Positioning", "Villa search · Positioning", "البحث عن الفلل · التموضع"),
      year: "2026",
      bar: "dienggo.id · 2026",
      img: "assets/projects/dienggo.jpg",
    },
    {
      code: "R-10 · 2026",
      name: L("Alfarizi Farm", "Alfarizi Farm", "Alfarizi Farm"),
      type: type.builder,
      desc: L(
        "Membangun profil perusahaan dan sistem manajemen pemasaran untuk mendukung kegiatan operasional Alfarizi Farm di Pekalongan.",
        "Building a company profile and a marketing management system to support the daily operations of Alfarizi Farm in Pekalongan.",
        "بناء ملف تعريفي للشركة ونظام لإدارة التسويق لدعم العمليات اليومية لمزرعة Alfarizi Farm في بيكالونغان.",
      ),
      role: role.builder,
      focus: L("Company profile · Operasional", "Company profile · Operations", "ملف الشركة · التشغيل"),
      year: "2026",
      bar: "Alfarizi Farm · 2026",
      img: "assets/projects/alfarizi-farm.jpg",
    },
  ],
  more: [
    {
      name: "Finmap",
      type: L("Aplikasi mobile · Keuangan", "Mobile app · Finance", "تطبيق جوال · مالية"),
      desc: L(
        "Financial Mapping: aplikasi perencanaan keuangan untuk semua usia, menuju keuangan yang sehat dan kebebasan finansial.",
        "Financial Mapping: a financial planning app for all ages, on the way to financial health and financial freedom.",
        "Financial Mapping: تطبيق للتخطيط المالي لجميع الأعمار، نحو صحة مالية وحرية مالية.",
      ),
      img: "assets/projects/finmap.jpg",
    },
    {
      name: "Synergy",
      type: L("Fintech syariah · AI · Blockchain", "Sharia fintech · AI · Blockchain", "تقنية مالية إسلامية · ذكاء اصطناعي · بلوكتشين"),
      desc: L(
        "Aplikasi pembiayaan UMKM berbasis blockchain (Hyperledger Fabric) dan kecerdasan buatan (XGBoost) yang mempertemukan investor dengan UMKM secara transparan, inklusif, dan sesuai prinsip syariah.",
        "An SME financing app built on blockchain (Hyperledger Fabric) and artificial intelligence (XGBoost), connecting investors with SMEs in a transparent, inclusive, sharia-compliant way.",
        "تطبيق لتمويل المشاريع الصغيرة والمتوسطة يعتمد على البلوكتشين (Hyperledger Fabric) والذكاء الاصطناعي (XGBoost)، ويربط المستثمرين بأصحاب المشاريع بشفافية وشمول وفق مبادئ الشريعة.",
      ),
      role: role.lead,
      img: "assets/projects/synergy.jpg",
    },
    {
      name: "SIMDIY",
      type: type.design,
      desc: L(
        "Mengembangkan company profile Sekolah Ideologi Muhammadiyah untuk mengenalkan programnya kepada anggota Muhammadiyah, dengan strategi dan rancangan web yang nyaman digunakan.",
        "Developing the company profile of the Muhammadiyah Ideology School to introduce its programs to Muhammadiyah members, with a web strategy and design that is comfortable to use.",
        "تطوير الملف التعريفي لمدرسة الأيديولوجيا المحمدية لتعريف أعضاء المحمدية ببرامجها، باستراتيجية وتصميم ويب مريحين في الاستخدام.",
      ),
      role: join(role.pm, role.webdesign),
      img: "assets/projects/simdiy.jpg",
    },
    {
      name: "Wartasae.com",
      type: type.builder,
      desc: L(
        "Membangun arsitektur sistem dan merancang tampilan platform berita nasional agar pengalaman membaca terasa nyaman.",
        "Building the system architecture and designing the interface of a national news platform so reading feels comfortable.",
        "بناء البنية التقنية وتصميم واجهة منصة إخبارية وطنية لتكون تجربة القراءة مريحة.",
      ),
      role: join(role.pbuilder, role.webdesign),
      img: "assets/projects/wartasae.jpg",
    },
    {
      name: "Jasamu.id",
      type: type.marketplace,
      desc: L(
        "Merancang dan mengembangkan web marketplace jasa yang mempertemukan pelanggan dengan penyedia layanan dalam satu platform.",
        "Designing and developing a services marketplace website that connects customers with service providers on one platform.",
        "تصميم وتطوير موقع سوق للخدمات يجمع العملاء ومقدمي الخدمات في منصة واحدة.",
      ),
      role: join(role.webdev, role.pdesign),
      img: "assets/projects/jasamu.jpg",
    },
    {
      name: "KKN UMY",
      type: type.community,
      desc: L(
        "Landing page profil kelompok KKN UMY di Desa Bejen yang sekaligus memperkenalkan kegiatan dan potensi desa kepada masyarakat.",
        "A profile landing page for the UMY community-service (KKN) group in Bejen Village that also introduces the village's activities and potential.",
        "صفحة هبوط تعرّف بمجموعة الخدمة المجتمعية (KKN) بجامعة UMY في قرية بيجين، وتعرّف الناس بأنشطة القرية وإمكاناتها.",
      ),
      role: join(role.webdev, role.webdesign),
      img: "assets/projects/kkn-umy.jpg",
    },
    {
      name: "Silvermu.id",
      type: type.strategy,
      desc: L(
        "Membangun landing page dan strategi produk untuk memperkenalkan perak murni Silvermu serta mendukung jangkauan penjualan secara nasional.",
        "Building a landing page and product strategy to introduce Silvermu pure silver and support nationwide sales reach.",
        "بناء صفحة هبوط واستراتيجية منتج للتعريف بفضة Silvermu النقية ودعم الوصول للمبيعات على مستوى البلاد.",
      ),
      role: join(role.builder, role.strategy),
      href: "https://silvermu.id",
      img: "assets/projects/silvermu.jpg",
    },
    {
      name: "Presma Konveksi",
      type: type.marketplace,
      desc: L(
        "Marketplace digital untuk perusahaan konveksi di Yogyakarta, dirancang untuk memperluas kanal penjualan dan mendukung strategi pertumbuhan bisnis.",
        "A digital marketplace for a garment manufacturer in Yogyakarta, designed to widen sales channels and support business growth strategy.",
        "سوق رقمي لشركة ملابس في يوغياكرتا، مصمم لتوسيع قنوات البيع ودعم استراتيجية نمو الأعمال.",
      ),
      role: join(role.builder, role.pm),
      img: "assets/projects/presma-konveksi.jpg",
    },
    {
      name: "Emasmu.co.id",
      type: type.strategy,
      desc: L(
        "Merancang strategi dan landing page produk emas kadar 99 dengan pengalaman yang nyaman digunakan, untuk mendukung penjualan dan citra profesional perusahaan.",
        "Designing the strategy and landing page for 99-grade gold products with a comfortable experience, to support sales and the company's professional image.",
        "تصميم استراتيجية وصفحة هبوط لمنتجات الذهب عيار 99 بتجربة مريحة، لدعم المبيعات والصورة المهنية للشركة.",
      ),
      role: join(role.strategy, role.webdesign),
      img: "assets/projects/emasmu.jpg",
    },
    {
      name: "Lazismu Mu'allimaat",
      type: type.nonprofit,
      desc: L(
        "Company profile Lazismu Mu'allimaat sebagai organisasi amal, dengan website yang ringan dan nyaman dibaca agar informasi dan kegiatannya mudah diakses.",
        "The company profile of Lazismu Mu'allimaat, a charity organization, on a light and readable website so its information and activities are easy to access.",
        "الملف التعريفي لمؤسسة Lazismu Mu'allimaat الخيرية على موقع خفيف وسهل القراءة ليسهل الوصول إلى معلوماتها وأنشطتها.",
      ),
      role: join(role.webdev, role.webdesign),
      img: "assets/projects/lazismu-muallimaat.jpg",
    },
    {
      name: "OralEdu",
      type: type.mobile,
      desc: L(
        "Aplikasi edukasi menyikat gigi yang dirancang untuk lansia, dikembangkan bersama Fakultas Kedokteran Gigi UMY.",
        "A tooth-brushing education app designed for the elderly, developed together with the UMY Faculty of Dentistry.",
        "تطبيق تعليمي لتنظيف الأسنان مصمم لكبار السن، طُوّر بالتعاون مع كلية طب الأسنان في UMY.",
      ),
      role: role.flutter,
      img: "assets/projects/oraledu.jpg",
    },
    {
      name: "Talaqi",
      type: type.mobile,
      desc: L(
        "Aplikasi murajaah Al-Qur'an berbasis kecerdasan buatan yang dikembangkan dengan Flutter untuk perangkat iOS dan Android.",
        "An AI-based Qur'an revision (murajaah) app built with Flutter for iOS and Android devices.",
        "تطبيق لمراجعة القرآن الكريم بالذكاء الاصطناعي، مبني بـ Flutter لأجهزة iOS وAndroid.",
      ),
      role: role.flutter,
      href: "https://talaqi.com",
      img: "assets/projects/talaqi.jpg",
    },
    {
      name: "Arabica Ratamba",
      type: type.landing,
      desc: L(
        "Landing page kopi Arabika khas Ratamba, Jawa Tengah, untuk memperluas jangkauan penjualan secara nasional dan memperkuat citra profesional produk.",
        "A landing page for Ratamba Arabica coffee from Central Java, to widen nationwide sales reach and strengthen the product's professional image.",
        "صفحة هبوط لقهوة أرابيكا راتامبا من جاوة الوسطى، لتوسيع نطاق المبيعات وتعزيز الصورة المهنية للمنتج.",
      ),
      role: role.webdev,
      href: "https://abyedz.github.io/kopi-arabica-ratamba/",
      img: "assets/projects/arabica-ratamba.jpg",
    },
    {
      name: "Otomasi Notion × WhatsApp",
      type: type.internal,
      desc: L(
        "Notifikasi otomatis yang menghubungkan alur kerja PM, developer, dan QA agar tim bergerak tanpa perlu ditagih.",
        "Automatic notifications that connect the PM, developer, and QA workflow so the team keeps moving without being chased.",
        "إشعارات تلقائية تربط مسار عمل مدير المشروع والمطوّر ومختبر الجودة ليتحرك الفريق دون الحاجة إلى المتابعة.",
      ),
      role: join(role.builder, role.lead),
      img: "",
    },
  ],
  research: {
    label: L("Riset · PKM-KC 2026", "Research · PKM-KC 2026", "بحث · PKM-KC 2026"),
    title: L("Pembiayaan yang adil untuk UMKM", "Fair financing for SMEs", "تمويل عادل للمشاريع الصغيرة والمتوسطة"),
    badges: [
      L("Juara Favorit 1 · PIMTANAS ke-6", "1st Favorite Winner · 6th PIMTANAS", "الفائز المفضل الأول · PIMTANAS السادس"),
      L("Didanai PKM-KC 2026", "Funded by PKM-KC 2026", "بتمويل PKM-KC 2026"),
      L("Ketua tim", "Team leader", "قائد الفريق"),
    ],
    layers: [
      {
        title: L("Blockchain", "Blockchain", "بلوكتشين"),
        desc: L("Catatan bagi hasil yang transparan dan tidak bisa diubah sepihak.", "Profit-sharing records that are transparent and cannot be changed unilaterally.", "سجلات لتقاسم الأرباح شفافة ولا يمكن تغييرها من طرف واحد."),
        plane: L("Blockchain", "Blockchain", "بلوكتشين"),
        tag: L("Transparansi", "Transparency", "الشفافية"),
      },
      {
        title: L("AI", "AI", "الذكاء الاصطناعي"),
        desc: L("Penilaian kelayakan UMKM dari data usaha, bukan hanya agunan.", "Assessing SME eligibility from business data, not just collateral.", "تقييم أهلية المشاريع الصغيرة من بيانات النشاط، وليس من الضمانات فقط."),
        plane: L("AI", "AI", "ذكاء"),
        tag: L("Penilaian", "Assessment", "التقييم"),
      },
      {
        title: L("Akad Musyarakah–Mudharabah", "Musyarakah–Mudharabah Contract", "عقد المشاركة والمضاربة"),
        desc: L("Keuntungan dan risiko ditanggung bersama, sesuai prinsip syariah.", "Profit and risk are shared, in line with sharia principles.", "الربح والمخاطر مشتركان وفق مبادئ الشريعة."),
        plane: L("Akad", "Contract", "العقد"),
        tag: L("Keadilan", "Fairness", "العدالة"),
      },
    ],
  },
  faq: {
    label: L("FAQ", "FAQ", "الأسئلة الشائعة"),
    title: L("Pertanyaan\nyang sering muncul", "Frequently\nasked questions", "الأسئلة\nالأكثر تكرارًا"),
    items: [
      {
        q: L("Layanan apa yang ditawarkan?", "What services do you offer?", "ما الخدمات التي تقدمها؟"),
        a: L(
          "AI automation dan chatbot, optimasi proses bisnis, pengembangan dan manajemen produk digital, integrasi AI, pelatihan AI untuk tim, serta konsultasi project management teknologi.",
          "AI automation and chatbots, business process optimization, digital product development and management, AI integration, AI training for teams, and technology project management consulting.",
          "الأتمتة بالذكاء الاصطناعي وروبوتات الدردشة، وتحسين العمليات التجارية، وتطوير وإدارة المنتجات الرقمية، ودمج الذكاء الاصطناعي، وتدريب الفرق، واستشارات إدارة المشاريع التقنية.",
        ),
      },
      {
        q: L("Dengan siapa biasanya bekerja?", "Who do you usually work with?", "مع من تعمل عادةً؟"),
        a: L(
          "UMKM, lembaga pendidikan, organisasi amal, komunitas, dan tim yang ingin mengubah ide menjadi produk digital yang dipakai.",
          "SMEs, educational institutions, charities, communities, and teams who want to turn ideas into digital products people actually use.",
          "المشاريع الصغيرة والمتوسطة والمؤسسات التعليمية والجمعيات الخيرية والمجتمعات والفرق التي تريد تحويل أفكارها إلى منتجات رقمية يستخدمها الناس فعلًا.",
        ),
      },
      {
        q: L("Berapa lama pengerjaannya?", "How long does a project take?", "كم يستغرق تنفيذ المشروع؟"),
        a: L(
          "Tergantung cakupan. Setelah brief dan diskusi awal, saya susun rencana sprint beserta estimasi waktunya sebelum pengerjaan dimulai.",
          "It depends on scope. After the brief and an initial discussion, I prepare a sprint plan with a time estimate before work begins.",
          "يعتمد ذلك على النطاق. بعد الاطلاع على الموجز ومناقشة أولية، أعدّ خطة سبرنتات مع تقدير للوقت قبل بدء العمل.",
        ),
      },
      {
        q: L("Bagaimana cara memulai?", "How do I get started?", "كيف أبدأ؟"),
        a: L(
          "Kirim email ke hello@abidyasir.com atau chat lewat WhatsApp dan ceritakan idenya. Kita bahas tujuan, pengguna, dan prioritas, lalu masuk ke sprint pertama.",
          "Email hello@abidyasir.com or message me on WhatsApp and tell me your idea. We'll discuss goals, users, and priorities, then move into the first sprint.",
          "راسلني على hello@abidyasir.com أو عبر واتساب واحكِ لي فكرتك. نناقش الأهداف والمستخدمين والأولويات ثم ننتقل إلى السبرنت الأول.",
        ),
        cta: true,
      },
    ],
    waText: L(
      "Halo Abid, saya ingin berdiskusi tentang project.",
      "Hello Abid, I'd like to talk about a project.",
      "مرحبًا عابد، أود مناقشة مشروع.",
    ),
  },
  cta: {
    label: L("Kontak", "Contact", "تواصل"),
    line1: L("Punya ide yang", "Got an idea", "هل لديك فكرة"),
    line2: L("ingin jadi ", "you want to turn into a ", "تريد تحويلها إلى "),
    line2hl: L("produk?", "product?", "منتج؟"),
    sub: L(
      "Ceritakan idenya. Kita mulai dari sprint pertama. Terbuka untuk peran Project/Product Manager dan kolaborasi MVP.",
      "Tell me the idea. We start from the first sprint. Open to Project/Product Manager roles and MVP collaborations.",
      "احكِ لي فكرتك ونبدأ من السبرنت الأول. منفتح على أدوار مدير المشروع/المنتج وتعاون بناء النسخة الأولى (MVP).",
    ),
    whatsapp: L("WhatsApp", "WhatsApp", "واتساب"),
    cv: L("Unduh CV [isi]", "Download CV [fill in]", "تحميل السيرة الذاتية [يُضاف]"),
  },
  footer: {
    email: L("Email", "Email", "البريد"),
    location: L("Lokasi", "Location", "الموقع"),
    status: L("Status", "Status", "الحالة"),
    top: L("Kembali ke atas", "Back to top", "العودة للأعلى"),
  },
};

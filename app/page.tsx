import PortfolioMotion from "./PortfolioMotion";

export default function Home() {
  return (
    <>
<nav className="nav">
  <a href="#" className="logo">Abid Yasir</a>
  <div className="nav-right mono">
    <a href="#tentang">Tentang</a>
    <a href="#layanan">Layanan</a>
    <a href="#karya">Karya</a>
    <a href="#riset">Riset</a>
    <a href="mailto:hello@abidyasir.com">Kontak</a>
  </div>
</nav>

<header className="hero">
  <div className="h-top">
    <div className="status mono fade-in"><span className="dot"></span>AI Enthusiast</div>
  </div>
  <div className="h-back" id="hBack" aria-hidden="true"><span className="line"><span>Abid Yasir</span></span></div>
  <div className="h-person" id="hPerson"><img src="assets/abid-cutout.png" alt="Muhammad Abid Yasir" width="400" height="1210" /></div>
  <div className="h-front" id="hFront">
    <h1 className="headline" id="headline">
      <span className="line"><span>Ide jadi produk.</span></span>
      <span className="line"><span>Tim jadi <em className="accent" style={{"fontStyle":"normal"}}>sistem.</em></span></span>
    </h1>
    <div className="hero-foot">
      <div className="proof mono fade-in">
        <span><b>15+</b> proyek digital</span>
        <span><b>01</b> riset fintech syariah</span>
      </div>
      <div className="scroll-cue mono fade-in"><i></i>Scroll</div>
    </div>
  </div>
</header>

<section className="statement" id="tentang" aria-label="Tentang">
  <div className="mono">( 00 ) Tentang</div>
  <p id="split">Turning <span data-hl="">Complexity</span> into <span data-hl="">Efficiency</span> Through Technology &amp; AI.</p>
</section>

<section className="about" aria-label="Profil">
  <div className="about-grid">
    <div className="about-bio">
      <p>Muhammad Abid Yasir is an AI enthusiast and technology-driven project leader who believes that technology should do more than just automate tasks — it should transform the way businesses work.</p>
      <p>With experience leading projects at Wesclic Indonesia, he has been involved in building and managing more than 10 digital projects while coordinating 20+ team members across different functions. His journey goes beyond project coordination. He actively researches business problems, translates complex requirements into actionable solutions, and builds collaborative teams that work efficiently toward shared goals.</p>
      <p>Combining technical understanding, strategic thinking, and team leadership, he understands how technology works from the ground up — from identifying business challenges and designing workflows to coordinating development and delivering solutions.</p>
      <p>His focus is on integrating AI and technology into real business processes: simplifying complexity, eliminating unnecessary workflows, and creating systems that enable people and organizations to work smarter.</p>
      <p className="about-close">He doesn&apos;t just manage projects. He builds solutions that make work more efficient.</p>
    </div>
  </div>
</section>

<section className="sec" aria-label="Core Skills">
  <div className="j-head">
    <div className="mono">( 01 ) Core Skills</div>
    <h2>Core Skills</h2>
    <p>Expertise across AI, automation, and business</p>
  </div>
  <div className="skill-groups">
    <div className="skill-group">
      <h3>Artificial Intelligence</h3>
      <ul className="chips mono"><li>ChatGPT</li><li>Claude</li><li>Gemini</li><li>Perplexity</li><li>Cursor AI</li><li>Lovable</li><li>Bolt</li><li>V0</li><li>AI Agent</li><li>Prompt Engineering</li><li>AI Workflow Design</li></ul>
    </div>
    <div className="skill-group">
      <h3>Automation &amp; No-Code</h3>
      <ul className="chips mono"><li>n8n</li><li>Make</li><li>Zapier</li><li>Workflow Automation</li><li>Lead Automation</li><li>Business Process Automation</li><li>AI Integration</li></ul>
    </div>
    <div className="skill-group">
      <h3>Business Development</h3>
      <ul className="chips mono"><li>Business Development</li><li>Product Development</li><li>Membership Business</li><li>Digital Product Creation</li><li>Partnership Development</li><li>Growth Strategy</li><li>Startup Validation</li><li>Community Monetization</li></ul>
    </div>
  </div>
</section>

<section className="sec" id="layanan" aria-label="Service">
  <div className="j-head">
    <div className="mono">( 02 ) Layanan</div>
    <h2>Service</h2>
  </div>
  <div className="svc-list">
    <div className="svc">
      <span className="svc-n mono">01</span>
      <span className="svc-t">AI Automation &amp; Intelligent Chatbot</span>
      <span className="svc-d">Membangun AI chatbot, AI assistant, customer support automation, product recommendation, dan otomatisasi pekerjaan repetitif.</span>
      <div className="svc-c">
        <span className="svc-tag mono">Core Service</span>
        <div className="svc-act mono">
          <a href="mailto:hello@abidyasir.com?subject=AI%20Automation%20%26%20Intelligent%20Chatbot">Email ↗</a>
          <a href="https://wa.me/6281390522839?text=Halo%20Abid%2C%20saya%20tertarik%20dengan%20layanan%20AI%20Automation%20%26%20Intelligent%20Chatbot." target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
        </div>
      </div>
    </div>
    <div className="svc">
      <span className="svc-n mono">02</span>
      <span className="svc-t">Business Process Optimization</span>
      <span className="svc-d">Menganalisis workflow perusahaan, menemukan bottleneck, menyederhanakan alur kerja, dan merancang proses operasional yang lebih efisien.</span>
      <div className="svc-c">
        <span className="svc-tag mono">Core Service</span>
        <div className="svc-act mono">
          <a href="mailto:hello@abidyasir.com?subject=Business%20Process%20Optimization">Email ↗</a>
          <a href="https://wa.me/6281390522839?text=Halo%20Abid%2C%20saya%20tertarik%20dengan%20layanan%20Business%20Process%20Optimization." target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
        </div>
      </div>
    </div>
    <div className="svc">
      <span className="svc-n mono">03</span>
      <span className="svc-t">Digital Product Development &amp; Management</span>
      <span className="svc-d">Membantu perusahaan membangun produk digital mulai dari ide, riset kebutuhan, PRD, product roadmap, sprint planning, hingga koordinasi development dan delivery.</span>
      <div className="svc-c">
        
        <div className="svc-act mono">
          <a href="mailto:hello@abidyasir.com?subject=Digital%20Product%20Development%20%26%20Management">Email ↗</a>
          <a href="https://wa.me/6281390522839?text=Halo%20Abid%2C%20saya%20tertarik%20dengan%20layanan%20Digital%20Product%20Development%20%26%20Management." target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
        </div>
      </div>
    </div>
    <div className="svc">
      <span className="svc-n mono">04</span>
      <span className="svc-t">AI Integration &amp; Digital Transformation</span>
      <span className="svc-d">Mengintegrasikan AI, API, dan berbagai sistem digital ke dalam operasional perusahaan agar proses kerja lebih terhubung dan terotomatisasi.</span>
      <div className="svc-c">
        
        <div className="svc-act mono">
          <a href="mailto:hello@abidyasir.com?subject=AI%20Integration%20%26%20Digital%20Transformation">Email ↗</a>
          <a href="https://wa.me/6281390522839?text=Halo%20Abid%2C%20saya%20tertarik%20dengan%20layanan%20AI%20Integration%20%26%20Digital%20Transformation." target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
        </div>
      </div>
    </div>
    <div className="svc">
      <span className="svc-n mono">05</span>
      <span className="svc-t">AI Training &amp; Corporate Workshop</span>
      <span className="svc-d">Memberikan pelatihan AI praktis, AI productivity, penggunaan AI tools, dan pendampingan adopsi AI untuk tim perusahaan.</span>
      <div className="svc-c">
        
        <div className="svc-act mono">
          <a href="mailto:hello@abidyasir.com?subject=AI%20Training%20%26%20Corporate%20Workshop">Email ↗</a>
          <a href="https://wa.me/6281390522839?text=Halo%20Abid%2C%20saya%20tertarik%20dengan%20layanan%20AI%20Training%20%26%20Corporate%20Workshop." target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
        </div>
      </div>
    </div>
    <div className="svc">
      <span className="svc-n mono">06</span>
      <span className="svc-t">Technology Project Management &amp; Consulting</span>
      <span className="svc-d">Membantu perusahaan merencanakan, mengelola, dan mengawal proyek teknologi melalui project strategy, Agile/Scrum, team coordination, dan delivery management.</span>
      <div className="svc-c">
        
        <div className="svc-act mono">
          <a href="mailto:hello@abidyasir.com?subject=Technology%20Project%20Management%20%26%20Consulting">Email ↗</a>
          <a href="https://wa.me/6281390522839?text=Halo%20Abid%2C%20saya%20tertarik%20dengan%20layanan%20Technology%20Project%20Management%20%26%20Consulting." target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
        </div>
      </div>
    </div>
  </div>
</section>

<section className="next" id="karya" aria-label="Portfolio">
  <div className="mono">( 03 ) Portfolio</div>
  <div className="next-head">
    <h2>Portfolio</h2>
  </div>
</section>

<section className="work" aria-label="Daftar karya">
 <div className="stack">
  <article className="card">
    <div className="shade"></div>
    <div className="card-info">
      <div>
        <div className="card-top mono"><span>R-13 · 2026</span><span>Product builder</span></div>
        <h3>Terramitra</h3>
        <p className="what">Mengolah potensi limbah kolang-kaling menjadi produk kreatif bernilai, sekaligus memetakan peluang pasarnya hingga mancanegara.</p>
        <dl className="meta mono">
          <dt>Peran</dt><dd>Builder · Product Manager</dd>
          <dt>Fokus</dt><dd>Produk · Peluang pasar</dd>
          <dt>Tahun</dt><dd>2026</dd>
        </dl>
      </div>
      <a className="card-link mono" href="#">Baca case <i>→</i></a>
    </div>
    <div className="card-visual">
      <div className="browser has-screenshot">
        <div className="browser-bar mono"><span><i></i><i></i><i></i></span>Terramitra · 2026</div>
        <div className="shot"><img src="assets/projects/terramitra.jpg" alt="Tampilan situs Terramitra dan produk olahan kolang-kaling" loading="lazy" decoding="async" /></div>
      </div>
    </div>
  </article>

  <article className="card">
    <div className="shade"></div>
    <div className="card-info">
      <div>
        <div className="card-top mono"><span>R-12 · 2026</span><span>Product builder</span></div>
        <h3>Ruang Akademi</h3>
        <p className="what">Platform pengembangan diri untuk membantu calon ASN mempersiapkan diri. Produk dirancang agar alur belajar terasa jelas dan mudah digunakan.</p>
        <dl className="meta mono">
          <dt>Peran</dt><dd>Builder · Product Manager</dd>
          <dt>Fokus</dt><dd>Pengalaman belajar</dd>
          <dt>Tahun</dt><dd>2026</dd>
        </dl>
      </div>
      <a className="card-link mono" href="#">Baca case <i>→</i></a>
    </div>
    <div className="card-visual">
      <div className="browser has-screenshot">
        <div className="browser-bar mono"><span><i></i><i></i><i></i></span>Ruang Akademi · 2026</div>
        <div className="shot"><img src="assets/projects/ruang-akademi.jpg" alt="Halaman utama platform persiapan ASN Ruang Akademi" loading="lazy" decoding="async" /></div>
      </div>
    </div>
  </article>

  <article className="card">
    <div className="shade"></div>
    <div className="card-info">
      <div>
        <div className="card-top mono"><span>R-11 · 2026</span><span>Product strategy</span></div>
        <h3>Dienggo.id</h3>
        <p className="what">Membantu wisatawan menemukan villa di Dieng melalui pengalaman pencarian yang terarah dan strategi produk yang membedakan Dienggo.id di pasar wisata.</p>
        <dl className="meta mono">
          <dt>Peran</dt><dd>Product Manager</dd>
          <dt>Fokus</dt><dd>Pencarian villa · Positioning</dd>
          <dt>Tahun</dt><dd>2026</dd>
        </dl>
      </div>
      <a className="card-link mono" href="#">Baca case <i>→</i></a>
    </div>
    <div className="card-visual">
      <div className="browser has-screenshot">
        <div className="browser-bar mono"><span><i></i><i></i><i></i></span>dienggo.id · 2026</div>
        <div className="shot"><img src="assets/projects/dienggo.jpg" alt="Halaman pencarian villa dan wisata Dieng di Dienggo.id" loading="lazy" decoding="async" /></div>
      </div>
    </div>
  </article>

  <article className="card">
    <div className="shade"></div>
    <div className="card-info">
      <div>
        <div className="card-top mono"><span>R-10 · 2026</span><span>Product builder</span></div>
        <h3>Alfarizi Farm</h3>
        <p className="what">Membangun profil perusahaan dan sistem manajemen pemasaran untuk mendukung kegiatan operasional Alfarizi Farm di Pekalongan.</p>
        <dl className="meta mono">
          <dt>Peran</dt><dd>Builder</dd>
          <dt>Fokus</dt><dd>Company profile · Operasional</dd>
          <dt>Tahun</dt><dd>2026</dd>
        </dl>
      </div>
      <a className="card-link mono" href="#">Baca case <i>→</i></a>
    </div>
    <div className="card-visual">
      <div className="browser has-screenshot">
        <div className="browser-bar mono"><span><i></i><i></i><i></i></span>Alfarizi Farm · 2026</div>
        <div className="shot"><img src="assets/projects/alfarizi-farm.jpg" alt="Halaman utama situs Alfarizi Farm" loading="lazy" decoding="async" /></div>
      </div>
    </div>
  </article>

 </div>
</section>

<section className="more" id="project-lain" aria-label="Project lainnya">
  <div className="more-head">
    <div>
      <div className="mono">Project lainnya</div>
      <h2>Lebih banyak<br />project</h2>
    </div>
    <div className="more-nav">
      <button type="button" id="slPrev" aria-label="Sebelumnya">←</button>
      <button type="button" id="slNext" aria-label="Berikutnya">→</button>
    </div>
  </div>
  <div className="slider" id="slider" tabIndex={0}>
    <article className="pcard">
      <div className="pcard-img"><img src="assets/projects/simdiy.jpg" alt="Halaman Sekolah Ideologi Muhammadiyah SIMDIY" loading="lazy" decoding="async" /></div>
      <div className="pcard-body">
        <div className="pcard-type mono">Product design</div>
        <h3>SIMDIY</h3>
        <p>Mengembangkan company profile Sekolah Ideologi Muhammadiyah untuk mengenalkan programnya kepada anggota Muhammadiyah, dengan strategi dan rancangan web yang nyaman digunakan.</p>
        <div className="pcard-role mono">Product Manager · Web Design</div>
        
      </div>
    </article>
    <article className="pcard">
      <div className="pcard-img"><img src="assets/projects/wartasae.jpg" alt="Snapshot domain Wartasae.com yang menunjukkan domain tersedia untuk dibeli" loading="lazy" decoding="async" /></div>
      <div className="pcard-body">
        <div className="pcard-type mono">Product builder</div>
        <h3>Wartasae.com</h3>
        <p>Membangun arsitektur sistem dan merancang tampilan platform berita nasional agar pengalaman membaca terasa nyaman.</p>
        <div className="pcard-role mono">Product Builder · Web Design</div>
        
      </div>
    </article>
    <article className="pcard">
      <div className="pcard-img"><img src="assets/projects/jasamu.jpg" alt="Snapshot domain Jasamu.id yang tersedia untuk dibeli" loading="lazy" decoding="async" /></div>
      <div className="pcard-body">
        <div className="pcard-type mono">Marketplace</div>
        <h3>Jasamu.id</h3>
        <p>Merancang dan mengembangkan web marketplace jasa yang mempertemukan pelanggan dengan penyedia layanan dalam satu platform.</p>
        <div className="pcard-role mono">Web Development · Product Design</div>
        
      </div>
    </article>
    <article className="pcard">
      <div className="pcard-img"><img src="assets/projects/kkn-umy.jpg" alt="Halaman profil KKN UMY di Desa Bejen" loading="lazy" decoding="async" /></div>
      <div className="pcard-body">
        <div className="pcard-type mono">Community</div>
        <h3>KKN UMY</h3>
        <p>Landing page profil kelompok KKN UMY di Desa Bejen yang sekaligus memperkenalkan kegiatan dan potensi desa kepada masyarakat.</p>
        <div className="pcard-role mono">Web Development · Web Design</div>
        
      </div>
    </article>
    <article className="pcard">
      <div className="pcard-img"><img src="assets/projects/silvermu.jpg" alt="Landing page produk perak Silvermu" loading="lazy" decoding="async" /></div>
      <div className="pcard-body">
        <div className="pcard-type mono">Product strategy</div>
        <h3>Silvermu.id</h3>
        <p>Membangun landing page dan strategi produk untuk memperkenalkan perak murni Silvermu serta mendukung jangkauan penjualan secara nasional.</p>
        <div className="pcard-role mono">Builder · Product Strategy</div>
        <a className="pcard-link mono" href="https://silvermu.id" target="_blank" rel="noopener noreferrer">Kunjungi ↗</a>
      </div>
    </article>
    <article className="pcard">
      <div className="pcard-img"><img src="assets/projects/presma-konveksi.jpg" alt="Halaman marketplace Presma Konveksi" loading="lazy" decoding="async" /></div>
      <div className="pcard-body">
        <div className="pcard-type mono">Marketplace</div>
        <h3>Presma Konveksi</h3>
        <p>Marketplace digital untuk perusahaan konveksi di Yogyakarta, dirancang untuk memperluas kanal penjualan dan mendukung strategi pertumbuhan bisnis.</p>
        <div className="pcard-role mono">Builder · Product Manager</div>
        
      </div>
    </article>
    <article className="pcard">
      <div className="pcard-img"><img src="assets/projects/emasmu.jpg" alt="Halaman produk emas Emasmu" loading="lazy" decoding="async" /></div>
      <div className="pcard-body">
        <div className="pcard-type mono">Product strategy</div>
        <h3>Emasmu.co.id</h3>
        <p>Merancang strategi dan landing page produk emas kadar 99 dengan pengalaman yang nyaman digunakan, untuk mendukung penjualan dan citra profesional perusahaan.</p>
        <div className="pcard-role mono">Product Strategy · Web Design</div>
        
      </div>
    </article>
    <article className="pcard">
      <div className="pcard-img"><img src="assets/projects/lazismu-muallimaat.jpg" alt="Company profile Lazismu Mu'allimaat" loading="lazy" decoding="async" /></div>
      <div className="pcard-body">
        <div className="pcard-type mono">Nonprofit</div>
        <h3>Lazismu Mu'allimaat</h3>
        <p>Company profile Lazismu Mu'allimaat sebagai organisasi amal, dengan website yang ringan dan nyaman dibaca agar informasi dan kegiatannya mudah diakses.</p>
        <div className="pcard-role mono">Web Development · Web Design</div>
        
      </div>
    </article>
    <article className="pcard">
      <div className="pcard-img"><img src="assets/projects/oraledu.jpg" alt="Logo aplikasi edukasi kesehatan gigi OralEdu" loading="lazy" decoding="async" /></div>
      <div className="pcard-body">
        <div className="pcard-type mono">Mobile · AI</div>
        <h3>OralEdu</h3>
        <p>Aplikasi edukasi menyikat gigi yang dirancang untuk lansia, dikembangkan bersama Fakultas Kedokteran Gigi UMY.</p>
        <div className="pcard-role mono">Flutter Developer</div>
        
      </div>
    </article>
    <article className="pcard">
      <div className="pcard-img"><img src="assets/projects/talaqi.jpg" alt="Tampilan aplikasi murajaah Talaqi" loading="lazy" decoding="async" /></div>
      <div className="pcard-body">
        <div className="pcard-type mono">Mobile · AI</div>
        <h3>Talaqi</h3>
        <p>Aplikasi murajaah Al-Qur'an berbasis kecerdasan buatan yang dikembangkan dengan Flutter untuk perangkat iOS dan Android.</p>
        <div className="pcard-role mono">Flutter Developer</div>
        <a className="pcard-link mono" href="https://talaqi.com" target="_blank" rel="noopener noreferrer">Kunjungi ↗</a>
      </div>
    </article>
    <article className="pcard">
      <div className="pcard-img"><img src="assets/projects/arabica-ratamba.jpg" alt="Landing page produk kopi Arabica Ratamba" loading="lazy" decoding="async" /></div>
      <div className="pcard-body">
        <div className="pcard-type mono">Landing page</div>
        <h3>Arabica Ratamba</h3>
        <p>Landing page kopi Arabika khas Ratamba, Jawa Tengah, untuk memperluas jangkauan penjualan secara nasional dan memperkuat citra profesional produk.</p>
        <div className="pcard-role mono">Web Development</div>
        <a className="pcard-link mono" href="https://abyedz.github.io/kopi-arabica-ratamba/" target="_blank" rel="noopener noreferrer">Kunjungi ↗</a>
      </div>
    </article>
    <article className="pcard">
      <div className="pcard-img pcard-ph"><b>NW</b></div>
      <div className="pcard-body">
        <div className="pcard-type mono">Sistem internal</div>
        <h3>Otomasi Notion × WhatsApp</h3>
        <p>Notifikasi otomatis yang menghubungkan alur kerja PM, developer, dan QA agar tim bergerak tanpa perlu ditagih.</p>
        <div className="pcard-role mono">Builder · Project Lead</div>
      </div>
    </article>
  </div>
</section>

<section className="research" id="riset" aria-label="Riset">
  <div className="research-inner">
    <div className="r-text">
      <div className="mono">( 04 ) Riset · PKM-KC 2026</div>
      <h2>Pembiayaan yang adil untuk UMKM</h2>
      <div className="badges mono">
        <span className="badge win">Juara Favorit 1 · PIMTANAS ke-6</span>
        <span className="badge">Didanai PKM-KC 2026</span>
        <span className="badge">Ketua tim</span>
      </div>
      <div className="layers-list">
        <div className="ll"><span className="n">L1</span><h3>Blockchain</h3><p>Catatan bagi hasil yang transparan dan tidak bisa diubah sepihak.</p></div>
        <div className="ll"><span className="n">L2</span><h3>AI</h3><p>Penilaian kelayakan UMKM dari data usaha, bukan hanya agunan.</p></div>
        <div className="ll"><span className="n">L3</span><h3>Akad Musyarakah–Mudharabah</h3><p>Keuntungan dan risiko ditanggung bersama, sesuai prinsip syariah.</p></div>
      </div>
    </div>
    <div className="stage" aria-hidden="true">
      <div className="pl" data-i="0"><div className="plane"><span>Blockchain</span></div><div className="tag mono">Transparansi</div></div>
      <div className="pl" data-i="1"><div className="plane"><span>AI</span></div><div className="tag mono">Penilaian</div></div>
      <div className="pl" data-i="2"><div className="plane"><span>Akad</span></div><div className="tag mono">Keadilan</div></div>
    </div>
  </div>
</section>

<section className="sec" id="faq" aria-label="FAQ">
  <div className="j-head">
    <div className="mono">( 05 ) FAQ</div>
    <h2>Pertanyaan<br />yang sering muncul</h2>
  </div>
  <div className="faq">
    <details><summary>Layanan apa yang ditawarkan?</summary><p>AI automation dan chatbot, optimasi proses bisnis, pengembangan dan manajemen produk digital, integrasi AI, pelatihan AI untuk tim, serta konsultasi project management teknologi.</p></details>
    <details><summary>Dengan siapa biasanya bekerja?</summary><p>UMKM, lembaga pendidikan, organisasi amal, komunitas, dan tim yang ingin mengubah ide menjadi produk digital yang dipakai.</p></details>
    <details><summary>Berapa lama pengerjaannya?</summary><p>Tergantung cakupan. Setelah brief dan diskusi awal, saya susun rencana sprint beserta estimasi waktunya sebelum pengerjaan dimulai.</p></details>
    <details><summary>Bagaimana cara memulai?</summary><p>Kirim email ke hello@abidyasir.com atau chat lewat WhatsApp dan ceritakan idenya. Kita bahas tujuan, pengguna, dan prioritas, lalu masuk ke sprint pertama.</p><div className="faq-cta"><a className="btn primary" href="mailto:hello@abidyasir.com">Email <span>↗</span></a><a className="btn" href="https://wa.me/6281390522839?text=Halo%20Abid%2C%20saya%20ingin%20berdiskusi%20tentang%20project." target="_blank" rel="noopener noreferrer">WhatsApp <span>↗</span></a></div></details>
  </div>
</section>

<section className="cta" id="kontak" aria-label="Kontak">
  <div className="mono"><span className="dot" style={{"display":"inline-block","marginRight":"10px","verticalAlign":"middle"}}></span>( 06 ) Kontak</div>
  <h2 id="ctaHead">
    <span className="line"><span>Punya ide yang</span></span>
    <span className="line"><span>ingin jadi <em className="accent" style={{"fontStyle":"normal"}}>produk?</em></span></span>
  </h2>
  <p className="cta-sub">Ceritakan idenya. Kita mulai dari sprint pertama. Terbuka untuk peran Project/Product Manager dan kolaborasi MVP.</p>
  <div className="cta-actions">
    <a className="btn primary" href="mailto:hello@abidyasir.com">hello@abidyasir.com <span>↗</span></a>
    <a className="btn" href="https://wa.me/6281390522839?text=Halo%20Abid%2C%20saya%20ingin%20berdiskusi%20tentang%20project." target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
    <a className="btn" href="https://www.linkedin.com/in/muhammadabid99/" target="_blank" rel="noopener">LinkedIn ↗</a>
    <a className="btn todo" href="#">Unduh CV [isi]</a>
  </div>
</section>

<footer className="site-foot">
  <div className="foot-grid mono">
    <a href="mailto:hello@abidyasir.com">Email<b>hello@abidyasir.com</b></a>
    <div>Lokasi<b>Yogyakarta · <span id="clock2">--:--</span> WIB</b></div>
    <div>Status<b>AI Enthusiast</b></div>
    <a href="#" id="toTop">Kembali ke atas<b>↑</b></a>
  </div>
  <div className="proto mono" style={{"marginTop":0}}><span>© 2026 Muhammad Abid Yasir</span><span>Prototipe v0.6 · terang</span></div>
  <div className="foot-mark" aria-hidden="true">Abid Yasir</div>
</footer>
      <PortfolioMotion />
    </>
  );
}

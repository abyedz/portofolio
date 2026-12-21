import PortfolioMotion from "./PortfolioMotion";

export default function Home() {
  return (
    <>
<nav className="nav">
  <a href="#" className="logo">AY.</a>
  <div className="nav-mid mono">Banjarnegara → Yogyakarta · <span id="clock">--:--</span> WIB</div>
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
    <div className="status mono fade-in"><span className="dot"></span>Terbuka untuk bekerja · Product Manager &amp; Builder</div>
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
        <span>Juara Favorit 1 · PIMTANAS 2026</span>
      </div>
      <div className="scroll-cue mono fade-in"><i></i>Scroll</div>
    </div>
  </div>
</header>

<section className="statement" id="tentang" aria-label="Tentang">
  <div className="mono">( 00 ) Tentang</div>
  <p id="split">Saya membantu UMKM dan institusi umat memakai teknologi untuk bertumbuh. Dari ide, strategi produk, sampai kode, saya membangun produk digital yang <span data-hl="">mudah dipakai</span> dan sistem kerja yang <span data-hl="">membuat tim bergerak.</span></p>
</section>

<section className="about" aria-label="Profil">
  <div className="about-grid">
    <div className="about-bio">
      <p>Muhammad Abid Yasir adalah Product Manager dan builder asal Banjarnegara yang berbasis di Yogyakarta. Ia fokus membantu UMKM dan institusi umat memakai teknologi untuk bertumbuh.</p>
      <p>Ia merancang strategi produk, ikut menulis kodenya, lalu menyusun sistem kerja agar tim dapat menyelesaikan produk dengan rapi. Hasilnya lebih dari 15 website, aplikasi, dan sistem digital untuk bisnis dan institusi nyata, ditambah satu riset pembiayaan syariah berbasis blockchain dan AI yang meraih Juara Favorit 1 PIMTANAS ke-6.</p>
    </div>
    <div className="about-cols">
      <div className="about-block">
        <div className="mono">Visi</div>
        <p>Membantu UMKM dan institusi umat di Indonesia memakai teknologi digital untuk tumbuh dan memberi manfaat yang lebih luas.</p>
      </div>
      <div className="about-block">
        <div className="mono">Misi</div>
        <ul>
          <li>Membangun produk digital yang mudah dipahami dan nyaman dipakai.</li>
          <li>Menyusun sistem kerja yang membuat tim bergerak tanpa perlu ditagih.</li>
          <li>Memakai AI dan otomasi untuk menghemat waktu dan menaikkan kualitas kerja.</li>
          <li>Menjembatani kebutuhan nyata masyarakat dengan perkembangan teknologi.</li>
        </ul>
      </div>
    </div>
  </div>
  <blockquote className="about-quote">“Produk yang baik lahir dari ide yang jelas dan tim yang sistemnya baik.”</blockquote>
  <div className="about-grid">
    <div className="about-block">
      <div className="mono">Filosofi kerja</div>
      <p>Teknologi hanyalah alat. Nilainya muncul ketika orang yang memakainya merasa pekerjaannya lebih ringan dan hasilnya lebih jelas. Karena itu saya memulai dari masalah pengguna, bukan dari fitur, lalu merapikan alur kerja tim sampai produknya selesai dan benar-benar dipakai.</p>
    </div>
    <div className="about-block">
      <div className="mono">Tujuan jangka panjang</div>
      <p>Membangun produk digital dan riset yang membantu pelaku usaha kecil serta institusi umat mengakses layanan yang lebih adil, transparan, dan terjangkau.</p>
    </div>
  </div>
</section>

<section className="sec" aria-label="Keahlian">
  <div className="j-head">
    <div className="mono">( 01 ) Keahlian inti</div>
    <h2>Produk, kode,<br />dan sistem</h2>
  </div>
  <div className="skill-groups">
    <div className="skill-group">
      <h3>Product &amp; project management</h3>
      <ul className="chips mono">
        <li>Product strategy</li><li>Roadmap</li><li>Sprint planning</li><li>Brief &amp; requirement</li><li>Koordinasi QA</li><li>Memimpin tim</li>
      </ul>
    </div>
    <div className="skill-group">
      <h3>Web development</h3>
      <ul className="chips mono">
        <li>Next.js</li><li>React</li><li>Landing page</li><li>Company profile</li><li>Marketplace</li><li>Web design</li>
      </ul>
    </div>
    <div className="skill-group">
      <h3>Mobile &amp; backend</h3>
      <ul className="chips mono">
        <li>Flutter</li><li>iOS &amp; Android</li><li>PostgreSQL</li><li>Admin dashboard</li><li>API</li>
      </ul>
    </div>
    <div className="skill-group">
      <h3>Otomasi &amp; AI</h3>
      <ul className="chips mono">
        <li>Notion</li><li>WhatsApp automation</li><li>Integrasi AI</li><li>CRM AI</li><li>Workflow tim</li>
      </ul>
    </div>
    <div className="skill-group">
      <h3>Riset</h3>
      <ul className="chips mono">
        <li>Fintech syariah</li><li>Blockchain</li><li>Akad musyarakah–mudharabah</li><li>Penulisan PKM</li>
      </ul>
    </div>
  </div>
</section>

<section className="sec" id="layanan" aria-label="Layanan">
  <div className="j-head">
    <div className="mono">( 02 ) Layanan</div>
    <h2>Yang bisa<br />saya bantu</h2>
  </div>
  <div className="svc-list">
    <a className="svc" href="mailto:hello@abidyasir.com?subject=Website%20%26%20Landing%20Page">
      <span className="svc-n mono">S1</span>
      <span className="svc-t">Website &amp; landing page</span>
      <span className="svc-d">Company profile, landing page, dan marketplace yang jelas, ringan, dan nyaman dibaca.</span>
      <span className="svc-c mono">Hubungi untuk penawaran →</span>
    </a>
    <a className="svc" href="mailto:hello@abidyasir.com?subject=Product%20Management%20%26%20MVP">
      <span className="svc-n mono">S2</span>
      <span className="svc-t">Product management &amp; MVP</span>
      <span className="svc-d">Mengubah ide menjadi rencana produk, backlog, dan sprint sampai versi pertama rilis.</span>
      <span className="svc-c mono">Hubungi untuk penawaran →</span>
    </a>
    <a className="svc" href="mailto:hello@abidyasir.com?subject=Aplikasi%20Mobile">
      <span className="svc-n mono">S3</span>
      <span className="svc-t">Aplikasi mobile</span>
      <span className="svc-d">Aplikasi iOS dan Android dengan Flutter, lengkap dengan backend dan dashboard admin.</span>
      <span className="svc-c mono">Hubungi untuk penawaran →</span>
    </a>
    <a className="svc" href="mailto:hello@abidyasir.com?subject=Otomasi%20%26%20AI">
      <span className="svc-n mono">S4</span>
      <span className="svc-t">Otomasi alur kerja &amp; AI</span>
      <span className="svc-d">Merapikan alur tim dan menghubungkan Notion, WhatsApp, dan AI agar pekerjaan berulang berjalan sendiri.</span>
      <span className="svc-c mono">Hubungi untuk penawaran →</span>
    </a>
  </div>
</section>

<section className="journey" aria-label="Pengalaman">
  <div className="j-head">
    <div className="mono">( 03 ) Pengalaman</div>
    <h2>Peran dan<br />kontribusi</h2>
  </div>
  <div className="timeline">
    <div className="t-rail"><i id="tFill"></i></div>
    <div className="t-row">
      <div className="t-year">2020</div>
      <div className="t-body"><div className="mono">Wonosobo · Pendidikan</div><h3>SMK Muhammadiyah 1 Wonosobo</h3><p>Mendalami dasar teknik dan mulai berorganisasi.</p></div>
    </div>
    <div className="t-row">
      <div className="t-year">2022</div>
      <div className="t-body"><div className="mono">Organisasi</div><h3>Ketua IPM</h3><p>Memimpin organisasi pelajar: menyusun program, membagi tugas, dan menjaga tim tetap bergerak.</p></div>
    </div>
    <div className="t-row">
      <div className="t-year">2023</div>
      <div className="t-body"><div className="mono">Yogyakarta · Pendidikan</div><h3>Teknik Informatika, UMY</h3><p>Mempelajari rekayasa perangkat lunak dan pengembangan produk digital (2023 – 2027).</p></div>
    </div>
    <div className="t-row">
      <div className="t-year">2023</div>
      <div className="t-body"><div className="mono">Wesclic Indonesia · Yogyakarta</div><h3>Project Lead</h3><p>Memimpin pengembangan website dan sistem untuk klien bisnis dan institusi, mengatur sprint, membangun otomasi Notion × WhatsApp untuk PM, developer, dan QA, serta ikut menulis kode.</p></div>
    </div>
    <div className="t-row now">
      <div className="t-year">2026</div>
      <div className="t-body"><div className="mono">PKM-KC · Ketua tim</div><h3>Riset pembiayaan syariah UMKM</h3><p>Memimpin tim riset berbasis blockchain dan AI dengan akad musyarakah–mudharabah. Didanai PKM-KC 2026 dan meraih Juara Favorit 1 PIMTANAS ke-6.</p></div>
    </div>
  </div>
</section>

<section className="next" id="karya" aria-label="Portfolio">
  <div className="mono">( 04 ) Portfolio</div>
  <div className="next-head">
    <h2>Portfolio</h2>
    <p>Proyek lintas industri: dari strategi produk dan marketplace hingga website yang dirancang untuk mudah digunakan.</p>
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

  <article className="card">
    <div className="shade"></div>
    <div className="card-info">
      <div>
        <div className="card-top mono"><span>R-09 · 2026</span><span>Product design</span></div>
        <h3>SIMDIY</h3>
        <p className="what">Mengembangkan company profile Sekolah Ideologi Muhammadiyah untuk mengenalkan programnya kepada anggota Muhammadiyah, dengan strategi dan rancangan web yang nyaman digunakan.</p>
        <dl className="meta mono">
          <dt>Peran</dt><dd>Product Manager · Web Design</dd>
          <dt>Fokus</dt><dd>Pendidikan · Pengalaman web</dd>
          <dt>Tahun</dt><dd>2026</dd>
        </dl>
      </div>
      <a className="card-link mono" href="#">Baca case <i>→</i></a>
    </div>
    <div className="card-visual">
      <div className="browser has-screenshot">
        <div className="browser-bar mono"><span><i></i><i></i><i></i></span>simdiy.id · 2026</div>
        <div className="shot"><img src="assets/projects/simdiy.jpg" alt="Halaman Sekolah Ideologi Muhammadiyah SIMDIY" loading="eager" decoding="async" /></div>
      </div>
    </div>
  </article>

  <article className="card">
    <div className="shade"></div>
    <div className="card-info">
      <div>
        <div className="card-top mono"><span>R-08 · 2026</span><span>Product builder</span></div>
        <h3>Wartasae.com</h3>
        <p className="what">Membangun arsitektur sistem dan merancang tampilan platform berita nasional agar pengalaman membaca terasa nyaman.</p>
        <dl className="meta mono">
          <dt>Peran</dt><dd>Product Builder · Web Design</dd>
          <dt>Fokus</dt><dd>Arsitektur · Keterbacaan</dd>
          <dt>Tahun</dt><dd>2026</dd>
        </dl>
      </div>
      <a className="card-link mono" href="#">Baca case <i>→</i></a>
    </div>
    <div className="card-visual">
      <div className="browser has-screenshot">
        <div className="browser-bar mono"><span><i></i><i></i><i></i></span>Wartasae.com · 2026</div>
        <div className="shot"><img src="assets/projects/wartasae.jpg" alt="Snapshot domain Wartasae.com yang menunjukkan domain tersedia untuk dibeli" loading="lazy" decoding="async" /></div>
      </div>
    </div>
  </article>

  <article className="card">
    <div className="shade"></div>
    <div className="card-info">
      <div>
        <div className="card-top mono"><span>R-21</span><span>Marketplace</span></div>
        <h3>Jasamu.id</h3>
        <p className="what">Merancang dan mengembangkan web marketplace jasa yang mempertemukan pelanggan dengan penyedia layanan dalam satu platform.</p>
        <dl className="meta mono">
          <dt>Peran</dt><dd>Web Development · Product Design</dd>
          <dt>Fokus</dt><dd>Marketplace layanan</dd>
          <dt>Domain</dt><dd>jasamu.id</dd>
        </dl>
      </div>
      <a className="card-link mono" href="#">Baca case <i>→</i></a>
    </div>
    <div className="card-visual">
      <div className="browser has-screenshot">
        <div className="browser-bar mono"><span><i></i><i></i><i></i></span>Jasamu.id · Domain</div>
        <div className="shot"><img src="assets/projects/jasamu.jpg" alt="Snapshot domain Jasamu.id yang tersedia untuk dibeli" loading="lazy" decoding="async" /></div>
      </div>
    </div>
  </article>

  <article className="card">
    <div className="shade"></div>
    <div className="card-info">
      <div>
        <div className="card-top mono"><span>R-20</span><span>Community</span></div>
        <h3>KKN UMY</h3>
        <p className="what">Landing page profil kelompok KKN UMY di Desa Bejen yang sekaligus memperkenalkan kegiatan dan potensi desa kepada masyarakat.</p>
        <dl className="meta mono">
          <dt>Peran</dt><dd>Web Development · Web Design</dd>
          <dt>Fokus</dt><dd>Profil KKN · Promosi desa</dd>
          <dt>Lokasi</dt><dd>Bejen · Bantul</dd>
        </dl>
      </div>
      <a className="card-link mono" href="#">Baca case <i>→</i></a>
    </div>
    <div className="card-visual">
      <div className="browser has-screenshot">
        <div className="browser-bar mono"><span><i></i><i></i><i></i></span>KKN UMY · Desa Bejen</div>
        <div className="shot"><img src="assets/projects/kkn-umy.jpg" alt="Halaman profil KKN UMY di Desa Bejen" loading="lazy" decoding="async" /></div>
      </div>
    </div>
  </article>

  <article className="card">
    <div className="shade"></div>
    <div className="card-info">
      <div>
        <div className="card-top mono"><span>R-19</span><span>Product strategy</span></div>
        <h3>Silvermu.id</h3>
        <p className="what">Membangun landing page dan strategi produk untuk memperkenalkan perak murni Silvermu serta mendukung jangkauan penjualan secara nasional.</p>
        <dl className="meta mono">
          <dt>Peran</dt><dd>Builder · Product Strategy</dd>
          <dt>Fokus</dt><dd>Perak · Pasar nasional</dd>
          <dt>Domain</dt><dd>silvermu.id</dd>
        </dl>
      </div>
      <a className="card-link mono" href="https://silvermu.id" target="_blank" rel="noopener noreferrer">Kunjungi silvermu.id <i>↗</i></a>
    </div>
    <div className="card-visual">
      <div className="browser has-screenshot">
        <div className="browser-bar mono"><span><i></i><i></i><i></i></span>silvermu.id</div>
        <div className="shot"><img src="assets/projects/silvermu.jpg" alt="Landing page produk perak Silvermu" loading="lazy" decoding="async" /></div>
      </div>
    </div>
  </article>

  <article className="card">
    <div className="shade"></div>
    <div className="card-info">
      <div>
        <div className="card-top mono"><span>R-18 · 2025</span><span>Marketplace</span></div>
        <h3>Presma Konveksi</h3>
        <p className="what">Marketplace digital untuk perusahaan konveksi di Yogyakarta, dirancang untuk memperluas kanal penjualan dan mendukung strategi pertumbuhan bisnis.</p>
        <dl className="meta mono">
          <dt>Peran</dt><dd>Builder · Product Manager</dd>
          <dt>Fokus</dt><dd>Marketplace · Penjualan digital</dd>
          <dt>Domain</dt><dd>presmakonveksi.id</dd>
        </dl>
      </div>
      <a className="card-link mono" href="#">Baca case <i>→</i></a>
    </div>
    <div className="card-visual">
      <div className="browser has-screenshot">
        <div className="browser-bar mono"><span><i></i><i></i><i></i></span>presmakonveksi.id · 2025</div>
        <div className="shot"><img src="assets/projects/presma-konveksi.jpg" alt="Halaman marketplace Presma Konveksi" loading="lazy" decoding="async" /></div>
      </div>
    </div>
  </article>

  <article className="card">
    <div className="shade"></div>
    <div className="card-info">
      <div>
        <div className="card-top mono"><span>R-17</span><span>Product strategy</span></div>
        <h3>Emasmu.co.id</h3>
        <p className="what">Merancang strategi dan landing page produk emas kadar 99 dengan pengalaman yang nyaman digunakan, untuk mendukung penjualan dan citra profesional perusahaan.</p>
        <dl className="meta mono">
          <dt>Peran</dt><dd>Product Strategy · Web Design</dd>
          <dt>Fokus</dt><dd>Penjualan · Brand experience</dd>
          <dt>Domain</dt><dd>emasmu.co.id</dd>
        </dl>
      </div>
      <a className="card-link mono" href="#">Baca case <i>→</i></a>
    </div>
    <div className="card-visual">
      <div className="browser has-screenshot">
        <div className="browser-bar mono"><span><i></i><i></i><i></i></span>emasmu.co.id</div>
        <div className="shot"><img src="assets/projects/emasmu.jpg" alt="Halaman produk emas Emasmu" loading="lazy" decoding="async" /></div>
      </div>
    </div>
  </article>

  <article className="card">
    <div className="shade"></div>
    <div className="card-info">
      <div>
        <div className="card-top mono"><span>R-16</span><span>Nonprofit</span></div>
        <h3>Lazismu Mu'allimaat</h3>
        <p className="what">Company profile Lazismu Mu'allimaat sebagai organisasi amal, dengan website yang ringan dan nyaman dibaca agar informasi dan kegiatannya mudah diakses.</p>
        <dl className="meta mono">
          <dt>Peran</dt><dd>Web Development · Web Design</dd>
          <dt>Fokus</dt><dd>Company profile · Readability</dd>
          <dt>Tujuan</dt><dd>Informasi · Program amal</dd>
        </dl>
      </div>
      <a className="card-link mono" href="#">Baca case <i>→</i></a>
    </div>
    <div className="card-visual">
      <div className="browser has-screenshot">
        <div className="browser-bar mono"><span><i></i><i></i><i></i></span>Lazismu Mu'allimaat</div>
        <div className="shot"><img src="assets/projects/lazismu-muallimaat.jpg" alt="Company profile Lazismu Mu'allimaat" loading="lazy" decoding="async" /></div>
      </div>
    </div>
  </article>

  <article className="card">
    <div className="shade"></div>
    <div className="card-info">
      <div>
        <div className="card-top mono"><span>R-06</span><span>Mobile · AI</span></div>
        <h3>OralEdu</h3>
        <p className="what">Aplikasi edukasi menyikat gigi yang dirancang untuk lansia, dikembangkan bersama Fakultas Kedokteran Gigi UMY.</p>
        <dl className="meta mono">
          <dt>Peran</dt><dd>Flutter Developer</dd>
          <dt>Fokus</dt><dd>Edukasi kesehatan gigi</dd>
          <dt>Kolaborasi</dt><dd>FKG UMY</dd>
        </dl>
      </div>
      <a className="card-link mono" href="#">Baca case <i>→</i></a>
    </div>
    <div className="card-visual">
      <div className="browser has-screenshot">
        <div className="browser-bar mono"><span><i></i><i></i><i></i></span>OralEdu · Flutter</div>
        <div className="shot"><img src="assets/projects/oraledu.jpg" alt="Logo aplikasi edukasi kesehatan gigi OralEdu" loading="lazy" decoding="async" /></div>
      </div>
    </div>
  </article>

  <article className="card">
    <div className="shade"></div>
    <div className="card-info">
      <div>
        <div className="card-top mono"><span>R-05</span><span>Mobile · AI</span></div>
        <h3>Talaqi</h3>
        <p className="what">Aplikasi murajaah Al-Qur'an berbasis kecerdasan buatan yang dikembangkan dengan Flutter untuk perangkat iOS dan Android.</p>
        <dl className="meta mono">
          <dt>Peran</dt><dd>Flutter Developer</dd>
          <dt>Fokus</dt><dd>AI · Murajaah Al-Qur'an</dd>
          <dt>Platform</dt><dd>iOS · Android</dd>
        </dl>
      </div>
      <a className="card-link mono" href="https://talaqi.com" target="_blank" rel="noopener noreferrer">Kunjungi talaqi.com <i>↗</i></a>
    </div>
    <div className="card-visual">
      <div className="browser has-screenshot">
        <div className="browser-bar mono"><span><i></i><i></i><i></i></span>talaqi.com · Flutter</div>
        <div className="shot"><img src="assets/projects/talaqi.jpg" alt="Tampilan aplikasi murajaah Talaqi" loading="eager" decoding="async" /></div>
      </div>
    </div>
  </article>

  <article className="card">
    <div className="shade"></div>
    <div className="card-info">
      <div>
        <div className="card-top mono"><span>R-01 · 2023</span><span>Landing page</span></div>
        <h3>Arabica Ratamba</h3>
        <p className="what">Landing page kopi Arabika khas Ratamba, Jawa Tengah, untuk memperluas jangkauan penjualan secara nasional dan memperkuat citra profesional produk.</p>
        <dl className="meta mono">
          <dt>Peran</dt><dd>Web Development</dd>
          <dt>Fokus</dt><dd>Kopi · Penjualan nasional</dd>
          <dt>Tahun</dt><dd>2023</dd>
        </dl>
      </div>
      <a className="card-link mono" href="https://abyedz.github.io/kopi-arabica-ratamba/" target="_blank" rel="noopener noreferrer">Kunjungi landing page <i>↗</i></a>
    </div>
    <div className="card-visual">
      <div className="browser has-screenshot">
        <div className="browser-bar mono"><span><i></i><i></i><i></i></span>Arabica Ratamba · 2023</div>
        <div className="shot"><img src="assets/projects/arabica-ratamba.jpg" alt="Landing page produk kopi Arabica Ratamba" loading="lazy" decoding="async" /></div>
      </div>
    </div>
  </article>

 </div>
  <a className="all-work" href="#changelog">Lihat semua 15+ project <span className="mono">Changelog →</span></a>
</section>

<section className="research" id="riset" aria-label="Riset">
  <div className="research-inner">
    <div className="r-text">
      <div className="mono">( 05 ) Riset · PKM-KC 2026</div>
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

<section className="changelog" id="changelog" aria-label="Changelog">
  <div className="c-head">
    <div>
      <div className="mono">( 06 ) Changelog · semua rilis</div>
      <h2>Changelog<sup>15+</sup></h2>
    </div>
    <div className="filters" role="tablist">
      <button className="on" data-f="all">Semua</button>
      <button data-f="web">Web</button>
      <button data-f="sistem">Sistem</button>
      <button data-f="aplikasi">Aplikasi</button>
      <button data-f="riset">Riset</button>
    </div>
  </div>
  <div className="log">
    <div className="log-row" data-type="web" data-init="JA"><span className="id">R-21</span><span className="yr">—</span><span className="nm">Jasamu.id</span><span className="ty">Marketplace</span><span className="stack">Layanan jasa</span><span className="st">Web design</span></div>
    <div className="log-row" data-type="web" data-init="KK"><span className="id">R-20</span><span className="yr">—</span><span className="nm">KKN UMY · Desa Bejen</span><span className="ty">Komunitas</span><span className="stack">Landing page · Promosi desa</span><span className="st">Web development</span></div>
    <div className="log-row" data-type="web" data-init="SM"><span className="id">R-19</span><span className="yr">—</span><span className="nm">Silvermu.id</span><span className="ty">E-commerce</span><span className="stack">Perak · Pasar nasional</span><span className="st">Product strategy</span></div>
    <div className="log-row" data-type="web" data-init="PK"><span className="id">R-18</span><span className="yr">2025</span><span className="nm">Presma Konveksi</span><span className="ty">Marketplace</span><span className="stack">Konveksi · Penjualan digital</span><span className="st">Product Manager</span></div>
    <div className="log-row" data-type="web" data-init="EM"><span className="id">R-17</span><span className="yr">—</span><span className="nm">Emasmu.co.id</span><span className="ty">E-commerce</span><span className="stack">Emas · Brand experience</span><span className="st">Product strategy</span></div>
    <div className="log-row" data-type="web" data-init="LM"><span className="id">R-16</span><span className="yr">—</span><span className="nm">Lazismu Mu'allimaat</span><span className="ty">Nonprofit</span><span className="stack">Company profile</span><span className="st">Web development</span></div>
    <div className="log-row" data-type="riset" data-init="RP"><span className="id">R-15</span><span className="yr">2026</span><span className="nm">Riset pembiayaan syariah UMKM</span><span className="ty">Riset</span><span className="stack">Blockchain · AI</span><span className="st win">Juara Favorit 1</span></div>
    <div className="log-row" data-type="sistem" data-init="ON"><span className="id">R-14</span><span className="yr">2025</span><span className="nm">Otomasi Notion × WhatsApp</span><span className="ty">Sistem</span><span className="stack">Notion · WhatsApp</span><span className="st">Internal</span></div>
    <div className="log-row" data-type="web" data-init="TM"><span className="id">R-13</span><span className="yr">2026</span><span className="nm">Terramitra</span><span className="ty">Web</span><span className="stack">Produk kreatif · Pasar global</span><span className="st">Product builder</span></div>
    <div className="log-row" data-type="web" data-init="RA"><span className="id">R-12</span><span className="yr">2026</span><span className="nm">Ruang Akademi</span><span className="ty">Platform</span><span className="stack">EdTech · Persiapan ASN</span><span className="st">Product Manager</span></div>
    <div className="log-row" data-type="web" data-init="DI"><span className="id">R-11</span><span className="yr">2026</span><span className="nm">Dienggo.id</span><span className="ty">Pariwisata</span><span className="stack">Villa · Dieng</span><span className="st">Product Manager</span></div>
    <div className="log-row" data-type="web" data-init="AF"><span className="id">R-10</span><span className="yr">2026</span><span className="nm">Alfarizi Farm</span><span className="ty">Sistem</span><span className="stack">Company profile · Marketing</span><span className="st">Builder</span></div>
    <div className="log-row" data-type="web" data-init="SI"><span className="id">R-09</span><span className="yr">2026</span><span className="nm">SIMDIY</span><span className="ty">Pendidikan</span><span className="stack">Company profile · Web design</span><span className="st">Product Manager</span></div>
    <div className="log-row" data-type="web" data-init="WA"><span className="id">R-08</span><span className="yr">2026</span><span className="nm">Wartasae.com</span><span className="ty">Berita</span><span className="stack">Arsitektur · Web design</span><span className="st">Product builder</span></div>
    <div className="log-row" data-type="sistem" data-init="SA"><span className="id">R-07</span><span className="yr">[th]</span><span className="nm">Salez AI</span><span className="ty">Sistem</span><span className="stack">[isi]</span><span className="st">[konfirmasi]</span></div>
    <div className="log-row" data-type="aplikasi" data-init="OR"><span className="id">R-06</span><span className="yr">—</span><span className="nm">OralEdu</span><span className="ty">Aplikasi</span><span className="stack">Flutter · Edukasi lansia</span><span className="st">Developer</span></div>
    <div className="log-row" data-type="aplikasi" data-init="TA"><span className="id">R-05</span><span className="yr">—</span><span className="nm">Talaqi</span><span className="ty">Aplikasi</span><span className="stack">Flutter · AI · Murajaah</span><span className="st">iOS · Android</span></div>
    <div className="log-row" data-type="aplikasi" data-init="JO"><span className="id">R-04</span><span className="yr">[th]</span><span className="nm">JogjaKita</span><span className="ty">Aplikasi</span><span className="stack">[isi]</span><span className="st">[konfirmasi]</span></div>
    <div className="log-row" data-type="web" data-init="ML"><span className="id">R-03</span><span className="yr">[th]</span><span className="nm">MAY Laundry</span><span className="ty">[isi]</span><span className="stack">[isi]</span><span className="st">[konfirmasi]</span></div>
    <div className="log-row tbd" data-type="" data-init="?"><span className="id">R-02</span><span className="yr">[th]</span><span className="nm">[isi project]</span><span className="ty">—</span><span className="stack">—</span><span className="st">—</span></div>
    <div className="log-row" data-type="web" data-init="AR"><span className="id">R-01</span><span className="yr">2023</span><span className="nm">Arabica Ratamba</span><span className="ty">Web</span><span className="stack">Kopi · Landing page</span><span className="st">GitHub Pages</span></div>
  </div>
  <p className="c-note mono">— = tahun belum dicantumkan · [konfirmasi] = perlu konfirmasi · [cek] = cek masih live</p>
  <div className="preview mono" id="preview"><b>--</b><em>Screenshot: isi</em></div>
</section>

<section className="sec" id="faq" aria-label="FAQ">
  <div className="j-head">
    <div className="mono">( 07 ) FAQ</div>
    <h2>Pertanyaan<br />yang sering muncul</h2>
  </div>
  <div className="faq">
    <details><summary>Layanan apa yang ditawarkan?</summary><p>Website dan landing page, product management untuk MVP, aplikasi mobile dengan Flutter, serta otomasi alur kerja dan integrasi AI.</p></details>
    <details><summary>Dengan siapa biasanya bekerja?</summary><p>UMKM, lembaga pendidikan, organisasi amal, komunitas, dan tim yang ingin mengubah ide menjadi produk digital yang dipakai.</p></details>
    <details><summary>Apakah bisa bekerja jarak jauh?</summary><p>Bisa. Saya berbasis di Yogyakarta dan terbuka untuk bertemu langsung di Banjarnegara atau Yogyakarta, maupun bekerja penuh jarak jauh.</p></details>
    <details><summary>Berapa lama pengerjaannya?</summary><p>Tergantung cakupan. Setelah brief dan diskusi awal, saya susun rencana sprint beserta estimasi waktunya sebelum pengerjaan dimulai.</p></details>
    <details><summary>Bagaimana cara memulai?</summary><p>Kirim email ke hello@abidyasir.com dan ceritakan idenya. Kita bahas tujuan, pengguna, dan prioritas, lalu masuk ke sprint pertama.</p></details>
  </div>
</section>

<section className="cta" id="kontak" aria-label="Kontak">
  <div className="mono"><span className="dot" style={{"display":"inline-block","marginRight":"10px","verticalAlign":"middle"}}></span>( 08 ) Terbuka untuk bekerja</div>
  <h2 id="ctaHead">
    <span className="line"><span>Punya ide yang</span></span>
    <span className="line"><span>ingin jadi <em className="accent" style={{"fontStyle":"normal"}}>produk?</em></span></span>
  </h2>
  <p className="cta-sub">Ceritakan idenya. Kita mulai dari sprint pertama. Terbuka untuk peran Project/Product Manager dan kolaborasi MVP, di Banjarnegara, Yogyakarta, atau jarak jauh.</p>
  <div className="cta-actions">
    <a className="btn primary" href="mailto:hello@abidyasir.com">hello@abidyasir.com <span>↗</span></a>
    <a className="btn todo" href="#">WhatsApp [isi]</a>
    <a className="btn" href="https://www.linkedin.com/in/muhammadabid99/" target="_blank" rel="noopener">LinkedIn ↗</a>
    <a className="btn todo" href="#">Unduh CV [isi]</a>
  </div>
</section>

<footer className="site-foot">
  <div className="foot-grid mono">
    <a href="mailto:hello@abidyasir.com">Email<b>hello@abidyasir.com</b></a>
    <div>Lokasi<b>Yogyakarta · <span id="clock2">--:--</span> WIB</b></div>
    <div>Status<b>Terbuka untuk bekerja</b></div>
    <a href="#" id="toTop">Kembali ke atas<b>↑</b></a>
  </div>
  <div className="proto mono" style={{"marginTop":0}}><span>© 2026 Muhammad Abid Yasir</span><span>Prototipe v0.6 · terang</span></div>
  <div className="foot-mark" aria-hidden="true">Abid Yasir</div>
</footer>
      <PortfolioMotion />
    </>
  );
}

"use client";

import { Fragment, useEffect, useState } from "react";
import Link from "next/link";
import PortfolioMotion from "./PortfolioMotion";
import { EMAIL, LINKEDIN, WA_NUMBER, ui, type Lang, type L } from "./content";

type Theme = "light" | "dark";
const LANGS: Lang[] = ["id", "en", "ar"];

const waUrl = (text: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
const lines = (text: string) =>
  text.split("\n").map((line, i, all) => (
    <Fragment key={i}>
      {line}
      {i < all.length - 1 && <br />}
    </Fragment>
  ));

function Statement({ text }: { text: string }) {
  const parts = text.split(/\*(.+?)\*/g); // odd indexes are highlighted
  return (
    <p id="split">
      {parts.map((part, i) =>
        part.split(/(\s+)/).map((token, j) =>
          !token ? null : /^\s+$/.test(token) ? (
            token
          ) : (
            <span key={`${i}-${j}`} className={i % 2 ? "w hl" : "w"}>
              {token}
            </span>
          ),
        ),
      )}
    </p>
  );
}

export default function Portfolio() {
  const [lang, setLang] = useState<Lang>("id");
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const savedLang = document.documentElement.lang as Lang;
    if (LANGS.includes(savedLang)) setLang(savedLang);
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);

  const changeLang = (next: Lang) => {
    setLang(next);
    document.documentElement.lang = next;
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
    try {
      localStorage.setItem("lang", next);
    } catch {}
  };
  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  const t = (l: L) => l[lang];
  const arrow = lang === "ar" ? "←" : "→";
  const heroWa = waUrl(t(ui.hero.waText));
  const ctaWa = waUrl(t(ui.faq.waText));

  return (
    <>
      <nav className="nav">
        <a href="#" className="logo">Abid Yasir</a>
        <div className="nav-right mono">
          <a className="nl" href="#tentang">{t(ui.nav.about)}</a>
          <a className="nl" href="#layanan">{t(ui.nav.services)}</a>
          <a href="#karya">{t(ui.nav.work)}</a>
          <a className="nl" href="#riset">{t(ui.nav.research)}</a>
          <Link href="/office">{t(ui.nav.office)}</Link>
          <a href="#kontak">{t(ui.nav.contact)}</a>
          <span className="ctrls" role="group" aria-label={t(ui.nav.lang)}>
            {LANGS.map((code) => (
              <button
                key={code}
                type="button"
                className={code === lang ? "on" : ""}
                aria-pressed={code === lang}
                onClick={() => changeLang(code)}
              >
                {code}
              </button>
            ))}
            <button type="button" className="theme-btn" onClick={toggleTheme} aria-label={t(ui.nav.theme)}>
              {theme === "dark" ? "☀" : "☾"}
            </button>
          </span>
        </div>
      </nav>

      <header className="hero">
        <div className="h-top">
          <div className="status mono fade-in"><span className="dot"></span>{t(ui.hero.status)}</div>
        </div>
        <div className="h-back" id="hBack" aria-hidden="true"><span className="line"><span>Abid Yasir</span></span></div>
        <div className="h-person" id="hPerson"><img src="assets/abid-cutout.png" alt="Muhammad Abid Yasir" width="400" height="1210" /></div>
        <div className="h-front" id="hFront">
          <h1 className="headline" id="headline">
            <span className="line"><span>{t(ui.hero.line1)}</span></span>
            <span className="line"><span>{t(ui.hero.line2)}<em className="accent" style={{ fontStyle: "normal" }}>{t(ui.hero.line2hl)}</em></span></span>
          </h1>
          <div className="hero-foot">
            <div className="proof mono fade-in">
              <span><b>15+</b> {t(ui.hero.proof1)}</span>
              <span><b>01</b> {t(ui.hero.proof2)}</span>
            </div>
            <a className="btn primary lets-talk fade-in" href={heroWa} target="_blank" rel="noopener noreferrer">
              {t(ui.hero.letsTalk)} <span>↗</span>
            </a>
          </div>
        </div>
      </header>

      <section className="statement" id="tentang" aria-label={t(ui.about.label)}>
        <div className="mono">( 00 ) {t(ui.about.label)}</div>
        <Statement text={t(ui.about.statement)} />
      </section>

      <section className="about" aria-label={t(ui.about.label)}>
        <div className="about-grid">
          <div className="about-bio">
            {ui.about.paras.map((para, i) => <p key={i}>{t(para)}</p>)}
            <p className="about-close">{t(ui.about.close)}</p>
          </div>
        </div>
      </section>

      <section className="sec" aria-label={t(ui.skills.title)}>
        <div className="j-head">
          <div className="mono">( 01 ) {t(ui.skills.label)}</div>
          <h2>{t(ui.skills.title)}</h2>
          <p>{t(ui.skills.sub)}</p>
        </div>
        <div className="skill-groups">
          {ui.skills.groups.map((group, i) => (
            <div className="skill-group" key={i}>
              <h3>{t(group.title)}</h3>
              <ul className="chips mono">
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="sec" id="layanan" aria-label={t(ui.services.title)}>
        <div className="j-head">
          <div className="mono">( 02 ) {t(ui.services.label)}</div>
          <h2>{t(ui.services.title)}</h2>
        </div>
        <div className="svc-list">
          {ui.services.items.map((item, i) => {
            const title = t(item.title);
            const msg = t(ui.services.waText).replace("{s}", title);
            return (
              <div className="svc" key={i}>
                <span className="svc-n mono">0{i + 1}</span>
                <span className="svc-t">{title}</span>
                <span className="svc-d">{t(item.desc)}</span>
                <div className="svc-c">
                  {item.core && <span className="svc-tag mono">{t(ui.services.core)}</span>}
                  <div className="svc-act mono">
                    <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(title)}`}>{t(ui.services.email)} ↗</a>
                    <a href={waUrl(msg)} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="next" id="karya" aria-label={t(ui.work.title)}>
        <div className="mono">( 03 ) {t(ui.work.label)}</div>
        <div className="next-head">
          <h2>{t(ui.work.title)}</h2>
        </div>
      </section>

      <section className="work" aria-label={t(ui.work.title)}>
        <div className="stack">
          {ui.featured.map((p, i) => (
            <article className="card" key={p.code}>
              <div className="shade"></div>
              <div className="card-info">
                <div>
                  <div className="card-top mono"><span>{p.code}</span><span>{t(p.type)}</span></div>
                  <h3>{t(p.name)}</h3>
                  <p className="what">{t(p.desc)}</p>
                  <dl className="meta mono">
                    <dt>{t(ui.work.role)}</dt><dd>{t(p.role)}</dd>
                    <dt>{t(ui.work.focus)}</dt><dd>{t(p.focus)}</dd>
                    <dt>{t(ui.work.year)}</dt><dd>{p.year}</dd>
                  </dl>
                </div>
                <a className="card-link mono" href="#project-lain">{t(ui.work.read)} <i>{arrow}</i></a>
              </div>
              <div className="card-visual">
                <div className="browser has-screenshot">
                  <div className="browser-bar mono"><span><i></i><i></i><i></i></span>{p.bar}</div>
                  <div className="shot"><img src={p.img} alt={t(p.name)} loading={i === 0 ? "eager" : "lazy"} decoding="async" /></div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="more" id="project-lain" aria-label={t(ui.work.moreLabel)}>
        <div className="more-head">
          <div>
            <div className="mono">{t(ui.work.moreLabel)}</div>
            <h2>{lines(t(ui.work.moreTitle))}</h2>
          </div>
          <div className="more-nav">
            <button type="button" id="slPrev" aria-label={t(ui.work.prev)}>{lang === "ar" ? "→" : "←"}</button>
            <button type="button" id="slNext" aria-label={t(ui.work.next)}>{lang === "ar" ? "←" : "→"}</button>
          </div>
        </div>
        <div className="slider" id="slider" tabIndex={0}>
          {ui.more.map((p) => (
            <article className="pcard" key={p.name}>
              {p.img ? (
                <div className="pcard-img"><img src={p.img} alt={p.name} loading="lazy" decoding="async" /></div>
              ) : (
                <div className="pcard-img pcard-ph"><b>NW</b></div>
              )}
              <div className="pcard-body">
                <div className="pcard-type mono">{t(p.type)}</div>
                <h3>{p.name}</h3>
                <p>{t(p.desc)}</p>
                <div className="pcard-role mono">{t(p.role)}</div>
                {p.href && (
                  <a className="pcard-link mono" href={p.href} target="_blank" rel="noopener noreferrer">{t(ui.work.visit)} ↗</a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="research" id="riset" aria-label={t(ui.research.label)}>
        <div className="research-inner">
          <div className="r-text">
            <div className="mono">( 04 ) {t(ui.research.label)}</div>
            <h2>{t(ui.research.title)}</h2>
            <div className="badges mono">
              {ui.research.badges.map((badge, i) => (
                <span key={i} className={i === 0 ? "badge win" : "badge"}>{t(badge)}</span>
              ))}
            </div>
            <div className="layers-list">
              {ui.research.layers.map((layer, i) => (
                <div className="ll" key={i}><span className="n">L{i + 1}</span><h3>{t(layer.title)}</h3><p>{t(layer.desc)}</p></div>
              ))}
            </div>
          </div>
          <div className="stage" aria-hidden="true">
            {ui.research.layers.map((layer, i) => (
              <div className="pl" data-i={i} key={i}><div className="plane"><span>{t(layer.plane)}</span></div><div className="tag mono">{t(layer.tag)}</div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" id="faq" aria-label={t(ui.faq.label)}>
        <div className="j-head">
          <div className="mono">( 05 ) {t(ui.faq.label)}</div>
          <h2>{lines(t(ui.faq.title))}</h2>
        </div>
        <div className="faq">
          {ui.faq.items.map((item, i) => (
            <details key={i}>
              <summary>{t(item.q)}</summary>
              <p>{t(item.a)}</p>
              {item.cta && (
                <div className="faq-cta">
                  <a className="btn primary" href={`mailto:${EMAIL}`}>{t(ui.footer.email)} <span>↗</span></a>
                  <a className="btn" href={ctaWa} target="_blank" rel="noopener noreferrer">WhatsApp <span>↗</span></a>
                </div>
              )}
            </details>
          ))}
        </div>
      </section>

      <section className="cta" id="kontak" aria-label={t(ui.cta.label)}>
        <div className="mono"><span className="dot" style={{ display: "inline-block", marginInlineEnd: "10px", verticalAlign: "middle" }}></span>( 06 ) {t(ui.cta.label)}</div>
        <h2 id="ctaHead">
          <span className="line"><span>{t(ui.cta.line1)}</span></span>
          <span className="line"><span>{t(ui.cta.line2)}<em className="accent" style={{ fontStyle: "normal" }}>{t(ui.cta.line2hl)}</em></span></span>
        </h2>
        <p className="cta-sub">{t(ui.cta.sub)}</p>
        <div className="cta-actions">
          <a className="btn primary" href={`mailto:${EMAIL}`}>{EMAIL} <span>↗</span></a>
          <a className="btn" href={ctaWa} target="_blank" rel="noopener noreferrer">{t(ui.cta.whatsapp)} ↗</a>
          <a className="btn" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a className="btn todo" href="#">{t(ui.cta.cv)}</a>
        </div>
      </section>

      <footer className="site-foot">
        <div className="foot-grid mono">
          <a href={`mailto:${EMAIL}`}>{t(ui.footer.email)}<b>{EMAIL}</b></a>
          <div>{t(ui.footer.location)}<b>Yogyakarta · <span id="clock2">--:--</span> WIB</b></div>
          <div>{t(ui.footer.status)}<b>{t(ui.hero.status)}</b></div>
          <a href="#" id="toTop">{t(ui.footer.top)}<b>↑</b></a>
        </div>
        <div className="proto mono" style={{ marginTop: 0 }}><span>© 2026 Muhammad Abid Yasir</span></div>
        <div className="foot-mark" aria-hidden="true">Abid Yasir</div>
      </footer>
      <PortfolioMotion lang={lang} />
    </>
  );
}

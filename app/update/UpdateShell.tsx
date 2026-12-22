"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import LangMenu from "../LangMenu";
import { ui, type Lang, type L } from "../content";
import { POSTS, type Kind } from "./posts";

const T = {
  back: { id: "← Beranda", en: "← Home", ar: "→ الرئيسية" },
  all: { id: "Semua", en: "All", ar: "الكل" },
  blog: { id: "Blog", en: "Blog", ar: "مدونة" },
  news: { id: "Berita", en: "News", ar: "أخبار" },
  title: { id: "Blog & Berita", en: "Blog & News", ar: "المدونة والأخبار" },
  lead: { id: "Catatan, cerita, dan kabar terbaru.", en: "Notes, stories, and the latest news.", ar: "ملاحظات وقصص وآخر الأخبار." },
  read: { id: "Baca", en: "Read", ar: "اقرأ" },
  others: { id: "← Semua tulisan", en: "← All posts", ar: "→ كل المقالات" },
} satisfies Record<string, L>;

const dateLabel = (iso: string, lang: Lang) =>
  new Intl.DateTimeFormat(lang === "ar" ? "ar" : lang === "en" ? "en-GB" : "id-ID", { dateStyle: "long", timeZone: "UTC" }).format(new Date(iso));

export default function UpdateShell({ slug }: { slug?: string }) {
  const [lang, setLang] = useState<Lang>("id");
  const [dark, setDark] = useState(false);
  const [filter, setFilter] = useState<Kind | "all">("all");

  useEffect(() => {
    const l = document.documentElement.lang as Lang;
    if (l === "id" || l === "en" || l === "ar") setLang(l);
    setDark(document.documentElement.dataset.theme === "dark");
  }, []);

  const changeLang = (next: Lang) => {
    setLang(next);
    document.documentElement.lang = next;
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
    try { localStorage.setItem("lang", next); } catch {}
  };
  const toggleTheme = () => {
    const next = dark ? "light" : "dark";
    setDark(!dark);
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
  };

  const t = (l: L) => l[lang];
  const post = POSTS.find((p) => p.slug === slug);
  const list = POSTS.filter((p) => filter === "all" || p.kind === filter);

  return (
    <>
      <nav className="nav">
        <Link href="/" className="logo">Abid Yasir</Link>
        <div className="nav-right mono">
          <Link href="/">{t(T.back)}</Link>
          <span className="ctrls">
            <LangMenu lang={lang} onChange={changeLang} label={t(ui.nav.lang)} />
            <button type="button" className="theme-btn" onClick={toggleTheme} aria-label={t(ui.nav.theme)}>{dark ? "☀" : "☾"}</button>
          </span>
        </div>
      </nav>

      <main className="upd">
        {post ? (
          <article className="upd-article">
            <Link href="/update" className="mono upd-back">{t(T.others)}</Link>
            <div className="mono upd-meta"><b>{t(T[post.kind])}</b><time dateTime={post.date}>{dateLabel(post.date, lang)}</time></div>
            <h1>{t(post.title)}</h1>
            {post.body.map((p, i) => <p key={i}>{t(p)}</p>)}
          </article>
        ) : (
          <>
            <header className="upd-head">
              <h1>{t(T.title)}</h1>
              <p>{t(T.lead)}</p>
              <div className="upd-filter mono">
                {(["all", "blog", "news"] as const).map((k) => (
                  <button key={k} type="button" className={filter === k ? "on" : ""} aria-pressed={filter === k} onClick={() => setFilter(k)}>{t(T[k])}</button>
                ))}
              </div>
            </header>
            <div className="upd-grid">
              {list.map((p) => (
                <Link key={p.slug} href={`/update/${p.slug}`} className="upd-card">
                  <div className="mono upd-meta"><b>{t(T[p.kind])}</b><time dateTime={p.date}>{dateLabel(p.date, lang)}</time></div>
                  <h2>{t(p.title)}</h2>
                  <p>{t(p.excerpt)}</p>
                  <span className="mono upd-read">{t(T.read)} {lang === "ar" ? "←" : "→"}</span>
                </Link>
              ))}
            </div>
          </>
        )}
      </main>
    </>
  );
}

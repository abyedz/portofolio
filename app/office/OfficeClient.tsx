"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Lang } from "../content";
import LangMenu from "../LangMenu";
import { useOffice } from "./store";
import { DEPTS } from "./world";
import { connectSupabase } from "./supabase";
import type { Status } from "./types";

const OfficeScene = dynamic(() => import("./OfficeScene"), {
  ssr: false,
  loading: () => <div className="office-loading mono">Loading office…</div>,
});

const T = {
  back: { id: "← Beranda", en: "← Home", ar: "→ الرئيسية" },
  title: { id: "Agentic Virtual Office", en: "Agentic Virtual Office", ar: "المكتب الافتراضي الذكي" },
  intro: {
    id: "Menara 6 lantai dengan 70 AI Agent, masing-masing punya antrean tugas. Hemat token: AI hanya dipanggil saat tugas selesai, saat ada chat, dan saat shalat berakhir. Selain itu hanya animasi.",
    en: "A 6-storey tower with 70 AI agents, each with its own task queue. Token-saving: the AI is only called when a task completes, when you chat, and when prayer ends. Everything else is just animation.",
    ar: "برج من 6 طوابق يضم 70 وكيل ذكاء اصطناعي، لكل منهم قائمة مهام. لتوفير الرموز: لا يُستدعى الذكاء الاصطناعي إلا عند اكتمال مهمة أو عند الدردشة أو عند انتهاء الصلاة، وما عدا ذلك مجرد حركة.",
  },
  all: { id: "Semua", en: "All", ar: "الكل" },
  hall: { id: "Aula shalat", en: "Prayer hall", ar: "قاعة الصلاة" },
  floors: { id: "Lantai", en: "Floors", ar: "الطوابق" },
  empty: { id: "Tidak ada agent di sini sekarang.", en: "No agents here right now.", ar: "لا يوجد وكلاء هنا الآن." },
  source: { id: "Sumber", en: "Source", ar: "المصدر" },
  demo: { id: "Demo lokal", en: "Local demo", ar: "عرض محلي" },
  live: { id: "Supabase realtime", en: "Supabase realtime", ar: "Supabase لحظي" },
  calls: { id: "Panggilan AI", en: "AI calls", ar: "استدعاءات الذكاء" },
  next: { id: "Shalat berikutnya", en: "Next prayer", ar: "الصلاة القادمة" },
  adzan: { id: "Panggil waktu shalat", en: "Call prayer time", ar: "رفع الأذان" },
  agents: { id: "Agent", en: "Agents", ar: "الوكلاء" },
  queue: { id: "antrean", en: "queued", ar: "في الانتظار" },
  log: { id: "Log aktivitas", en: "Activity log", ar: "سجل النشاط" },
  hint: { id: "Klik karakter untuk memilih, lalu beri perintah.", en: "Click a character to select it, then give an instruction.", ar: "انقر على شخصية لاختيارها ثم أعطها تعليمات." },
  ph: { id: "Perintah untuk", en: "Instruction for", ar: "تعليمات إلى" },
  send: { id: "Kirim", en: "Send", ar: "إرسال" },
  lang: { id: "Bahasa", en: "Language", ar: "اللغة" },
  theme: { id: "Ganti tema", en: "Toggle theme", ar: "تبديل المظهر" },
} satisfies Record<string, Record<Lang, string>>;

const STATUS: Record<Status, Record<Lang, string>> = {
  idle: { id: "Diam", en: "Idle", ar: "خامل" },
  working: { id: "Bekerja", en: "Working", ar: "يعمل" },
  meeting: { id: "Rapat", en: "Meeting", ar: "اجتماع" },
  praying: { id: "Shalat", en: "Praying", ar: "يصلّي" },
};

export default function OfficeClient() {
  const [lang, setLang] = useState<Lang>("id");
  const [dark, setDark] = useState(false);
  const [text, setText] = useState("");
  const [secs, setSecs] = useState(0);
  const { agents, selected, log, calls, source, prayer, focus } = useOffice();
  const setFocus = useOffice((s) => s.setFocus);
  const select = useOffice((s) => s.select);
  const chosen = agents.find((a) => a.id === selected);
  const shown = focus === null ? agents : agents.filter((a) => (focus === 0 ? a.tfloor === 0 : a.floor === focus));
  const count = (st: Status) => agents.filter((a) => a.status === st).length;

  useEffect(() => {
    const l = document.documentElement.lang as Lang;
    if (l === "id" || l === "en" || l === "ar") setLang(l);
    setDark(document.documentElement.dataset.theme === "dark");
    const observer = new MutationObserver(() => setDark(document.documentElement.dataset.theme === "dark"));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const state = useOffice.getState();
    const stop = connectSupabase((rows) => useOffice.getState().syncRows(rows));
    if (stop) state.setSource("supabase");
    const timer = window.setInterval(() => {
      useOffice.getState().tick();
      setSecs(Math.max(0, Math.round((useOffice.getState().nextPrayerAt - Date.now()) / 1000)));
    }, 1000);
    return () => {
      window.clearInterval(timer);
      stop?.();
    };
  }, []);

  const t = (key: keyof typeof T) => T[key][lang];
  const changeLang = (next: Lang) => {
    setLang(next);
    document.documentElement.lang = next;
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
    try { localStorage.setItem("lang", next); } catch {}
  };
  const toggleTheme = () => {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
  };
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!chosen || !text.trim()) return;
    useOffice.getState().assign(chosen.id, text);
    setText("");
  };

  return (
    <>
      <nav className="nav">
        <Link href="/" className="logo">Abid Yasir</Link>
        <div className="nav-right mono">
          <Link href="/">{T.back[lang]}</Link>
          <span className="ctrls">
            <LangMenu lang={lang} onChange={changeLang} label={T.lang[lang]} />
            <button type="button" className="theme-btn" onClick={toggleTheme} aria-label={t("theme")}>{dark ? "☀" : "☾"}</button>
          </span>
        </div>
      </nav>

      <main className="office">
        <div className="office-stage">
          <OfficeScene />
        </div>
        <aside className="office-hud">
          <div className="mono office-eyebrow">/office</div>
          <h1>{t("title")}</h1>
          <p className="office-intro">{t("intro")}</p>
          <div className="office-stats mono">
            <span>{t("source")}: <b>{source === "supabase" ? t("live") : t("demo")}</b></span>
            <span>{t("calls")}: <b>{calls}</b></span>
            <span>{t("next")}: <b>{prayer.active ? STATUS.praying[lang] : `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`}</b></span>
          </div>
          <button type="button" className="btn primary office-adzan" disabled={prayer.active} onClick={() => useOffice.getState().startPrayer()}>
            {t("adzan")}
          </button>

          <div className="mono office-h">{t("agents")} · {agents.length}</div>
          <div className="office-counts mono">
            {(["working", "meeting", "idle", "praying"] as Status[]).map((st) => (
              <span key={st} className={`st-${st}`}>{STATUS[st][lang]} <b>{count(st)}</b></span>
            ))}
          </div>
          <div className="office-floors mono" role="tablist" aria-label={t("floors")}>
            <button type="button" className={focus === null ? "on" : ""} onClick={() => setFocus(null)}>{t("all")}</button>
            {[1, 2, 3, 4, 5].map((f) => (
              <button key={f} type="button" title={DEPTS[f].name} className={focus === f ? "on" : ""} onClick={() => setFocus(f)}>L{f}</button>
            ))}
            <button type="button" className={focus === 0 ? "on" : ""} onClick={() => setFocus(0)}>{t("hall")}</button>
          </div>
          {focus !== null && <div className="office-dept mono">{DEPTS[focus].name}</div>}
          <ul className="office-agents">
            {shown.length === 0 && <li className="office-empty">{t("empty")}</li>}
            {shown.map((a) => (
              <li key={a.id}>
                <button type="button" className={a.id === selected ? "on" : ""} onClick={() => select(a.id)}>
                  <i style={{ background: a.color }} />
                  <span className="who"><b>{a.name}</b> <em>{a.role}</em></span>
                  <span className={`st st-${a.status} mono`}>{STATUS[a.status][lang]}</span>
                  {a.id === selected && <span className="task">{a.task}{a.queue.length ? ` · +${a.queue.length} ${t("queue")}` : ""}</span>}
                </button>
              </li>
            ))}
          </ul>

          <form className="office-chat" onSubmit={submit}>
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              disabled={!chosen}
              placeholder={chosen ? `${t("ph")} ${chosen.name}…` : t("hint")}
              maxLength={120}
            />
            <button type="submit" className="btn" disabled={!chosen || !text.trim()}>{t("send")}</button>
          </form>

          <div className="mono office-h">{t("log")}</div>
          <ol className="office-log mono">
            {log.map((line, i) => <li key={i}>{line}</li>)}
          </ol>
        </aside>
      </main>
    </>
  );
}

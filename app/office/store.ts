import { create } from "zustand";
import { decide } from "./decide";
import { MEET, PRAYER, SEATS } from "./world";
import type { AgentRow } from "./supabase";
import type { Agent, AgentEvent, Decision, Status } from "./types";

const PRAY_MS = 22_000;
const PRAYER_EVERY_MS = 120_000;

const base = (id: string, name: string, role: string, color: string, i: number): Agent => ({
  id, name, role, color, task: "Booting up", status: "idle",
  home: SEATS[i], target: SEATS[i], queue: [], until: 0, pending: false,
});

type State = {
  agents: Agent[];
  selected: string | null;
  log: string[];
  calls: number;
  prayer: { active: boolean; until: number };
  nextPrayerAt: number;
  source: "demo" | "supabase";
  select: (id: string | null) => void;
  tick: () => void;
  advance: (id: string, event: AgentEvent, message?: string) => Promise<void>;
  assign: (id: string, task: string) => void;
  startPrayer: () => void;
  endPrayer: () => void;
  syncRows: (rows: AgentRow[]) => void;
  setSource: (s: "demo" | "supabase") => void;
};

const targetFor = (status: Status, i: number, home: [number, number]): [number, number] =>
  status === "praying" ? PRAYER[i % PRAYER.length] : status === "meeting" ? MEET[i % MEET.length] : home;

export const useOffice = create<State>((set, get) => {
  const stamp = () => new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const note = (text: string) => set((s) => ({ log: [`${stamp()}  ${text}`, ...s.log].slice(0, 12) }));
  const patch = (id: string, p: Partial<Agent>) =>
    set((s) => ({
      agents: s.agents.map((a, i) => {
        if (a.id !== id) return a;
        const next = { ...a, ...p };
        if (p.status) next.target = targetFor(p.status, i, a.home);
        return next;
      }),
    }));
  const applyDecision = (id: string, d: Decision) => {
    patch(id, { task: d.task, status: d.status, until: Date.now() + d.seconds * 1000, say: d.say, pending: false });
    if (d.say) setTimeout(() => patch(id, { say: undefined }), 5000);
  };

  return {
    agents: [
      base("pm", "Rani", "Project Manager", "#f04a12", 0),
      base("dev", "Dimas", "Developer", "#2f6fed", 1),
      base("qa", "Sari", "QA", "#8a4fd3", 2),
      base("mkt", "Fajar", "Marketing", "#e0a100", 3),
      base("res", "Nadia", "Research", "#1f9d6b", 4),
    ],
    selected: null,
    log: [],
    calls: 0,
    prayer: { active: false, until: 0 },
    nextPrayerAt: Date.now() + 75_000,
    source: "demo",

    select: (id) => set({ selected: id }),
    setSource: (source) => set({ source }),

    tick: () => {
      const s = get();
      if (s.source === "supabase") return;
      const now = Date.now();
      if (s.prayer.active) {
        if (now >= s.prayer.until) get().endPrayer();
        return;
      }
      if (now >= s.nextPrayerAt) return get().startPrayer();
      s.agents.forEach((a) => {
        if (!a.pending && now >= a.until) void get().advance(a.id, "onTaskComplete");
      });
    },

    advance: async (id, event, message) => {
      const a = get().agents.find((x) => x.id === id);
      if (!a || a.pending) return;
      if (event === "onTaskComplete" && a.queue.length) {
        // queued tasks need no LLM call
        const [next, ...rest] = a.queue;
        patch(id, { task: next, status: "working", queue: rest, until: Date.now() + 12_000 });
        note(`${a.name} → ${next}`);
        return;
      }
      patch(id, { pending: true });
      const d = await decide(a, event, message);
      set((s) => ({ calls: s.calls + 1 }));
      applyDecision(id, d);
      note(`${a.name} [${event}] → ${d.task}`);
    },

    assign: (id, task) => {
      const a = get().agents.find((x) => x.id === id);
      if (!a || !task.trim()) return;
      void get().advance(id, "onUserChat", task);
    },

    startPrayer: () => {
      const now = Date.now();
      set((s) => ({
        prayer: { active: true, until: now + PRAY_MS },
        nextPrayerAt: now + PRAYER_EVERY_MS,
        agents: s.agents.map((a, i) => ({ ...a, task: "Shalat berjamaah", status: "praying", target: PRAYER[i % PRAYER.length], until: Infinity, say: undefined })),
      }));
      note("Adzan — all agents head to prayer_area");
    },

    endPrayer: () => {
      set({ prayer: { active: false, until: 0 } });
      note("Prayer ended — agents decide next task");
      get().agents.forEach((a) => void get().advance(a.id, "onPrayerEnd"));
    },

    syncRows: (rows) =>
      set((s) => ({
        agents: s.agents.map((a, i) => {
          const row = rows.find((r) => r.id === a.id) ?? rows.find((r) => r.role === a.role);
          if (!row) return a;
          const status = (["idle", "working", "meeting", "praying"].includes(row.status ?? "") ? row.status : a.status) as Status;
          return { ...a, task: row.task ?? a.task, status, target: targetFor(status, i, a.home), pending: false };
        }),
      })),
  };
});

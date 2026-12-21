import { create } from "zustand";
import { decide } from "./decide";
import { DEPTS, PER_FLOOR, TOTAL, meetSlot, prayerSlot, seatPos } from "./world";
import type { AgentRow } from "./supabase";
import type { Agent, AgentEvent, Decision, Status } from "./types";

const PRAY_MS = 55_000;
const PRAYER_EVERY_MS = 180_000;

const POOL = ["Budi","Ayu","Hendra","Intan","Rizky","Putri","Agus","Maya","Doni","Lestari","Bayu","Citra","Eko","Dewi","Galih","Fitri","Hadi","Indah","Joko","Kirana","Lukman","Mega","Naufal","Olivia","Pandu","Qori","Reza","Siti","Taufik","Umi","Vino","Wulan","Yusuf","Zahra","Arif","Bella","Candra","Dina","Erlangga","Farah","Gilang","Hana","Irfan","Jihan","Kevin","Laras","Mario","Nisa","Oki","Prita","Rafi","Salma","Teguh","Utami","Wahyu","Yuni","Zaki","Alif","Bintang","Cahya","Dian","Elok","Fikri"];
const NAMES = [...POOL];
[[14, "Rani"], [28, "Dimas"], [29, "Sari"], [42, "Fajar"], [56, "Nadia"]].forEach(([i, n]) => NAMES.splice(i as number, 0, n as string));

const makeAgents = (): Agent[] =>
  Array.from({ length: TOTAL }, (_, i) => {
    const floor = 1 + Math.floor(i / PER_FLOOR);
    const k = i % PER_FLOOR;
    const dept = DEPTS[floor];
    const home = seatPos(k);
    return {
      id: `a${i}`,
      name: NAMES[i] ?? `Agent ${i + 1}`,
      role: dept.titles[k % 7],
      dept: dept.name,
      color: `hsl(${(floor * 63 + k * 29) % 360} 72% 50%)`,
      floor, slot: i, task: "Booting up", status: "idle",
      home, target: home, tfloor: floor, tv: 0, queue: [], until: 0, pending: false,
    };
  });

type State = {
  agents: Agent[];
  selected: string | null;
  focus: number | null;
  log: string[];
  calls: number;
  prayer: { active: boolean; until: number };
  nextPrayerAt: number;
  source: "demo" | "supabase";
  select: (id: string | null) => void;
  setFocus: (f: number | null) => void;
  tick: () => void;
  advance: (id: string, event: AgentEvent, message?: string) => Promise<void>;
  assign: (id: string, task: string) => void;
  startPrayer: () => void;
  endPrayer: () => void;
  syncRows: (rows: AgentRow[]) => void;
  setSource: (s: "demo" | "supabase") => void;
};

const route = (a: Agent, status: Status) => {
  if (status === "praying") return { target: prayerSlot(a.slot), tfloor: 0 };
  if (status === "meeting") return { target: meetSlot(a.slot % PER_FLOOR), tfloor: a.floor };
  return { target: a.home, tfloor: a.floor };
};

export const useOffice = create<State>((set, get) => {
  const stamp = () => new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const note = (text: string) => set((s) => ({ log: [`${stamp()}  ${text}`, ...s.log].slice(0, 14) }));
  const patch = (id: string, p: Partial<Agent>) =>
    set((s) => ({
      agents: s.agents.map((a) => {
        if (a.id !== id) return a;
        const next = { ...a, ...p };
        if (p.status) Object.assign(next, route(a, p.status), { tv: a.tv + 1 });
        return next;
      }),
    }));
  const applyDecision = (id: string, d: Decision) => {
    patch(id, { task: d.task, status: d.status, until: Date.now() + d.seconds * 1000, say: d.say, pending: false });
    if (d.say) setTimeout(() => patch(id, { say: undefined }), 5000);
  };

  return {
    agents: makeAgents(),
    selected: null,
    focus: null,
    log: [],
    calls: 0,
    prayer: { active: false, until: 0 },
    nextPrayerAt: Date.now() + 90_000,
    source: "demo",

    select: (id) => set({ selected: id }),
    setFocus: (focus) => set({ focus }),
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
      const loud = event !== "onTaskComplete" || get().selected === id;
      if (event === "onTaskComplete" && a.queue.length) {
        // queued tasks need no LLM call
        const [next, ...rest] = a.queue;
        patch(id, { task: next, status: "working", queue: rest, until: Date.now() + 25_000 });
        if (loud) note(`${a.name} → ${next}`);
        return;
      }
      patch(id, { pending: true });
      const d = await decide(a, event, message);
      set((s) => ({ calls: s.calls + 1 }));
      applyDecision(id, d);
      if (loud) note(`${a.name} [${event}] → ${d.task}`);
    },

    assign: (id, task) => {
      if (!task.trim()) return;
      void get().advance(id, "onUserChat", task);
    },

    startPrayer: () => {
      const now = Date.now();
      set((s) => ({
        prayer: { active: true, until: now + PRAY_MS },
        nextPrayerAt: now + PRAYER_EVERY_MS,
        agents: s.agents.map((a) => ({ ...a, task: "Shalat berjamaah", status: "praying", ...route(a, "praying"), tv: a.tv + 1, until: Infinity, say: undefined })),
      }));
      note("Adzan — all 70 agents head to the prayer hall");
    },

    endPrayer: () => {
      set({ prayer: { active: false, until: 0 } });
      note("Prayer ended — agents decide their next task");
      get().agents.forEach((a) => void get().advance(a.id, "onPrayerEnd"));
    },

    syncRows: (rows) =>
      set((s) => ({
        agents: s.agents.map((a) => {
          const row = rows.find((r) => r.id === a.id);
          if (!row) return a;
          const status = (["idle", "working", "meeting", "praying"].includes(row.status ?? "") ? row.status : a.status) as Status;
          return { ...a, task: row.task ?? a.task, status, ...route(a, status), tv: a.tv + 1, pending: false };
        }),
      })),
  };
});

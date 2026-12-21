import type { Agent, AgentEvent, Decision } from "./types";

const BANK: Record<string, string[]> = {
  "Operations & Support": ["Resolve customer tickets", "Reconcile monthly invoices", "Update onboarding checklist", "Review vendor contract"],
  "Product & Design": ["Review sprint backlog", "Write PRD for next feature", "Polish dashboard prototype", "Sync deadlines with team"],
  Engineering: ["Build landing page section", "Fix API bug", "Review pull request", "Integrate WhatsApp automation", "Run regression tests"],
  "Marketing & Growth": ["Draft campaign copy", "Plan content calendar", "Analyze funnel metrics", "Prepare webinar promo"],
  "Executive & Research": ["Summarize market research", "Prepare board update", "Compare competitor features", "Validate user interviews"],
};
const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

function local(agent: Agent, event: AgentEvent, message?: string): Decision {
  if (event === "onUserChat") {
    const text = (message ?? "").trim().slice(0, 56) || "new request";
    return { task: `Follow up: ${text}`, status: "working", seconds: 25, say: "On it! Added to my task." };
  }
  if (event === "onPrayerEnd") {
    return { task: pick(BANK[agent.dept] ?? ["Back to work"]), status: "working", seconds: 25, say: "Back to work." };
  }
  const roll = Math.random();
  if (roll < 0.14) return { task: "Team sync", status: "meeting", seconds: 14, say: "Quick sync." };
  if (roll < 0.24) return { task: "Waiting for the next task", status: "idle", seconds: 8 };
  return { task: pick(BANK[agent.dept] ?? ["Work on task"]), status: "working", seconds: 20 + Math.floor(Math.random() * 25) };
}

/**
 * The only place an LLM may be called: onTaskComplete (queue empty), onUserChat, onPrayerEnd.
 * Never per frame. Set NEXT_PUBLIC_AGENT_DECIDE_URL to a Supabase Edge Function returning a Decision.
 */
export async function decide(agent: Agent, event: AgentEvent, message?: string): Promise<Decision> {
  const url = process.env.NEXT_PUBLIC_AGENT_DECIDE_URL;
  if (url) {
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ agent: { id: agent.id, role: agent.role, dept: agent.dept, task: agent.task, status: agent.status }, event, message }),
      });
      if (res.ok) return (await res.json()) as Decision;
    } catch {
      /* fall back to the local stub */
    }
  }
  return local(agent, event, message);
}

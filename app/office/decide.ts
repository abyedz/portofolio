import type { Agent, AgentEvent, Decision } from "./types";

const BANK: Record<string, string[]> = {
  "Project Manager": ["Review sprint backlog", "Update product roadmap", "Write PRD for next feature", "Sync deadlines with team"],
  Developer: ["Build landing page section", "Fix API bug", "Review pull request", "Integrate WhatsApp automation"],
  QA: ["Run regression tests", "Verify bug fixes", "Write test cases", "Check mobile layout"],
  Marketing: ["Draft campaign copy", "Plan content calendar", "Analyze funnel metrics", "Prepare webinar promo"],
  Research: ["Summarize market research", "Compare competitor features", "Validate user interviews", "Draft research notes"],
};
const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

function local(agent: Agent, event: AgentEvent, message?: string): Decision {
  if (event === "onUserChat") {
    const text = (message ?? "").trim().slice(0, 56) || "new request";
    return { task: `Follow up: ${text}`, status: "working", seconds: 14, say: "On it! Added to my task." };
  }
  if (event === "onPrayerEnd") {
    return { task: pick(BANK[agent.role] ?? ["Back to work"]), status: "working", seconds: 12, say: "Barakallahu fiikum. Back to work." };
  }
  const roll = Math.random();
  if (roll < 0.18) return { task: "Team sync", status: "meeting", seconds: 9, say: "Quick sync with the team." };
  if (roll < 0.3) return { task: "Waiting for the next task", status: "idle", seconds: 6 };
  return { task: pick(BANK[agent.role] ?? ["Work on task"]), status: "working", seconds: 10 + Math.floor(Math.random() * 9) };
}

/**
 * The only place an LLM may be called. It is invoked on onTaskComplete, onUserChat and
 * onPrayerEnd — never per frame. Set NEXT_PUBLIC_AGENT_DECIDE_URL to a Supabase Edge Function
 * (or any endpoint) that returns a Decision; otherwise a local rule-based stub answers.
 */
export async function decide(agent: Agent, event: AgentEvent, message?: string): Promise<Decision> {
  const url = process.env.NEXT_PUBLIC_AGENT_DECIDE_URL;
  if (url) {
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ agent: { id: agent.id, role: agent.role, task: agent.task, status: agent.status }, event, message }),
      });
      if (res.ok) return (await res.json()) as Decision;
    } catch {
      /* fall back to the local stub */
    }
  }
  return local(agent, event, message);
}

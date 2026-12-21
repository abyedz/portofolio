export type Status = "idle" | "working" | "meeting" | "praying";
export type AgentEvent = "onTaskComplete" | "onUserChat" | "onPrayerEnd";

export type Agent = {
  id: string;
  name: string;
  role: string;
  color: string;
  task: string;
  status: Status;
  home: [number, number];
  target: [number, number];
  queue: string[];
  until: number;
  pending: boolean;
  say?: string;
};

export type Decision = {
  task: string;
  status: Exclude<Status, "praying">;
  seconds: number;
  say?: string;
};

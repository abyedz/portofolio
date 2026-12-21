export type Status = "idle" | "working" | "meeting" | "praying";
export type AgentEvent = "onTaskComplete" | "onUserChat" | "onPrayerEnd";

export type Agent = {
  id: string;
  name: string;
  role: string;
  dept: string;
  color: string;
  floor: number;
  slot: number; // index 0..69
  task: string;
  status: Status;
  home: [number, number];
  target: [number, number];
  tfloor: number;
  tv: number; // bumps whenever the route must be recomputed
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

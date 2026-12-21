// World: x to the right, z toward the viewer, y up. Qibla wall is x = -9 (facing -x).
export const FH = 3.6; // floor height
export const FLOORS = 6; // 0 = lobby + prayer hall, 1..5 = work floors
export const ROOM = { w: 18, d: 14 };
export const QIBLA_YAW = -Math.PI / 2;
export const PER_FLOOR = 14;
export const TOTAL = (FLOORS - 1) * PER_FLOOR; // 70

export const DEPTS = [
  { name: "Lobby & Prayer Hall", titles: [] as string[] },
  { name: "Operations & Support", titles: ["Customer Support", "Ops Analyst", "Finance", "HR Partner", "Legal", "Procurement", "Admin"] },
  { name: "Product & Design", titles: ["Project Manager", "Product Manager", "UX Designer", "UI Designer", "Business Analyst", "Scrum Master", "Content Strategist"] },
  { name: "Engineering", titles: ["Developer", "QA", "Backend Dev", "Frontend Dev", "DevOps", "AI Engineer", "Mobile Dev"] },
  { name: "Marketing & Growth", titles: ["Marketing Lead", "SEO Specialist", "Community Manager", "Copywriter", "Social Media", "Growth Analyst", "Sales"] },
  { name: "Executive & Research", titles: ["Research Lead", "Data Scientist", "AI Researcher", "Strategy", "Partnerships", "Executive Assistant", "Compliance"] },
];

export const ELEV: [number, number] = [-8.1, -4.6]; // lift lobby point (every floor)
export const MEET_CENTER: [number, number] = [0, 4.3];
export const meetSlot = (i: number): [number, number] => {
  const a = ((i % 6) / 6) * Math.PI * 2 + 0.5;
  return [MEET_CENTER[0] + Math.cos(a) * 1.75, MEET_CENTER[1] + Math.sin(a) * 1.75];
};
export const deskPos = (k: number): [number, number] => [-6.6 + (k % 7) * 2.2, k < 7 ? -4.5 : -0.5];
export const seatPos = (k: number): [number, number] => {
  const [x, z] = deskPos(k);
  return [x, z - 0.95];
};
// prayer hall: 7 saf (rows) of 10, facing the qibla
export const prayerSlot = (i: number): [number, number] => [-7 + Math.floor(i / 10) * 1.7, -5.4 + (i % 10) * 1.2];

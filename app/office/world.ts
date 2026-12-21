// World: x to the right, z toward the viewer. The qibla wall is x = -9 (west-north-west in Indonesia).
export const ROOM = { w: 18, d: 12 };
export const QIBLA_YAW = -Math.PI / 2; // facing -x
export const DESKS: [number, number][] = [
  [3, -3.5],
  [3, 0],
  [3, 3.5],
  [6.5, -1.8],
  [6.5, 1.8],
];
// seat = a little behind the desk (toward -x), facing the desk (+x)
export const SEATS: [number, number][] = DESKS.map(([x, z]) => [x - 1.15, z]);
export const MEET_CENTER: [number, number] = [-0.5, 0];
export const MEET: [number, number][] = [0, 1, 2, 3, 4].map((i) => {
  const a = (i / 5) * Math.PI * 2 + 0.4;
  return [MEET_CENTER[0] + Math.cos(a) * 1.7, MEET_CENTER[1] + Math.sin(a) * 1.7];
});
// prayer area (prayer_area): two saf (rows) facing the qibla
export const PRAYER: [number, number][] = [
  [-5.6, -2],
  [-5.6, 0],
  [-5.6, 2],
  [-4.2, -1],
  [-4.2, 1],
];

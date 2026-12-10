/**
 * Continuous motion helpers — semua pure functions dari frame.
 * Dipakai untuk membuat objek terasa "hidup" (breathe, drift, wobble).
 */

export const breathe = (g: number, amp = 0.02, speed = 0.05, phase = 0): number =>
  1 + Math.sin(g * speed + phase) * amp;

export const sway = (g: number, amp = 0.04, speed = 0.04, phase = 0): number =>
  Math.cos(g * speed + phase) * amp;

export const drift = (g: number, amp = 2, speed = 0.03, phase = 0): number =>
  Math.sin(g * speed + phase) * amp;

export const wobble = (g: number, amp = 0.03, speed = 0.07, phase = 0): number =>
  Math.sin(g * speed + phase) * Math.cos(g * speed * 1.3 + phase) * amp;

export const flicker = (g: number, amp = 0.08, speed = 0.3, phase = 0): number => {
  const n =
    Math.sin(g * speed + phase) *
    Math.sin(g * speed * 2.3 + phase) *
    Math.sin(g * speed * 0.7 + phase);
  return 1 + n * amp;
};

export const pulse = (g: number, amp = 0.15, speed = 0.08, phase = 0): number =>
  0.5 + 0.5 * Math.sin(g * speed + phase) * amp + (1 - amp) * 0.5;

export const jitter = (g: number, amp = 0.01, seed = 1): number => {
  const x = Math.sin(g * 12.9898 * seed) * 43758.5453;
  return ((x - Math.floor(x)) - 0.5) * 2 * amp;
};

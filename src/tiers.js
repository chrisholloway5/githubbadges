// Counts needed for x1, x2, x3 and x4. GitHub does not publish these; they come from
// https://github.com/Schweinepriester/github-profile-achievements
export const THRESHOLDS = {
  'Pull Shark': [2, 16, 128, 1024],
  'Pair Extraordinaire': [1, 10, 24, 48],
  'Galaxy Brain': [2, 8, 16, 32],
  Starstruck: [16, 128, 512, 4096],
  'Public Sponsor': [1],
};

export function progress(name, count) {
  const steps = THRESHOLDS[name];
  if (!steps) throw new Error(`Unknown achievement: ${name}`);
  const multiplier = steps.filter((at) => count >= at).length;
  const at = steps[multiplier];
  const next = at === undefined ? null : { multiplier: multiplier + 1, at, remaining: at - count };
  return { multiplier, next };
}

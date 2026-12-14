const intro = 1450;
const focus = 1800;
const travel = 1900;

// Minimum-jerk interpolation keeps velocity and acceleration continuous at rest.
function ease(t: number) {
  return t * t * t * (10 + t * (6 * t - 15));
}

// Blend any unfinished manual movement into the existing intro.
export function introWeight(ms: number) {
  return 1 - ease(Math.min(1, Math.max(0, ms / intro)));
}

export function tourCamera(ms: number, count: number, reduced: boolean) {
  const elapsed = Math.max(0, ms - intro);
  const step = Math.floor(elapsed / (focus + travel));
  if (step >= count) return { x: count, y: 0, zoom: 0, done: true };
  if (reduced) return { x: step, y: 0, zoom: 0, done: false };

  if (ms < intro) {
    const t = ms / intro;
    const sweep = Math.sin(Math.PI * t) ** 2;
    return { x: -.28 * sweep, y: -.24 * sweep, zoom: .92 * ease(t), done: false };
  }

  const time = elapsed - step * (focus + travel);
  if (time < focus) {
    return { x: step, y: 0, zoom: .92 + .08 * ease(time / focus), done: false };
  }

  // Pull back before crossing the seam, then settle on the next cover.
  const t = (time - focus) / travel;
  const pan = ease(Math.max(0, Math.min(1, (t - .16) / .68)));
  const lift = Math.sin(Math.PI * pan) ** 2;
  const arrive = step + 1 < count ? .92 * ease(Math.max(0, (t - .58) / .42)) : 0;
  return {
    x: step + pan,
    y: (step % 2 ? -.16 : .16) * lift,
    zoom: 1 - ease(Math.min(1, t / .42)) + arrive,
    done: false,
  };
}

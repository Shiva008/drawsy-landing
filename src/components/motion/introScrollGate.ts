export const INTRO_REVEAL_SPEED = 1.15;
export const introSpeed = (width: number) =>
  INTRO_REVEAL_SPEED * (width <= 767 ? 1.5 : 1);

/** Consume the incoming wheel gesture at the reading section's entrance. */
export function createIntroScrollGate() {
  let waiting = false;
  let passed = false;
  let lastInput = -Infinity;
  let lastStart: number | undefined;
  let waitingSince = 0;

  return (input: {
    delta: number;
    current: number;
    target: number;
    start: number;
    distance: number;
    time: number;
    viewportWidth?: number;
  }) => {
    const { delta, current, target, start, distance, time } = input;
    const freshGesture = time - lastInput > 220;
    lastInput = time;
    if (lastStart !== undefined && Math.abs(start - lastStart) > 4) {
      waiting = false;
      passed = false;
    }
    lastStart = start;

    // A single upward fling or Home can finish above the section without
    // another upward event there. Reset on the next input as well.
    if (current < start - 24 && (delta < 0 || target < start - 24)) {
      waiting = false;
      passed = false;
    }
    // Reversing is always allowed. Never trap the user in the section.
    if (delta <= 0) return delta;

    if (waiting) {
      // Scrollbar/keyboard navigation can bypass the wheel gate.
      if (current > start + 4) {
        waiting = false;
        passed = true;
      } else if (!freshGesture && time - waitingSince < 450) return 0;
      waiting = false;
      passed = true;
    }

    if (!passed && current <= start && target + delta >= start) {
      waiting = true;
      waitingSince = time;
      return Math.max(0, start - target);
    }

    // Bound queued movement too: trackpads can emit many events per frame.
    // Once released, do not require an exact pixel position to keep moving.
    if ((passed || current >= start - 4) && current < start + distance) {
      // Preserve the wheel budget in pixels as the reading distance shrinks.
      const step = (distance / 14) * introSpeed(input.viewportWidth ?? Infinity);
      const available = Math.max(0, Math.max(current, start) + step - target);
      return Math.min(delta, step, available);
    }
    return delta;
  };
}

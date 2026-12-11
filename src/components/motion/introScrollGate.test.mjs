import assert from "node:assert/strict";
import test from "node:test";
import { createIntroScrollGate } from "./introScrollGate.ts";

const input = (overrides = {}) => ({
  delta: 3000, current: 0, target: 0, start: 1000, distance: 560, time: 0,
  ...overrides,
});

test("phone reveal uses the same wheel budget over two thirds of the distance", () => {
  const delta = (viewportWidth, distance) => createIntroScrollGate()(
    input({ viewportWidth, distance, current: 1010, target: 1010 }),
  );
  assert.equal(delta(430, 420), delta(1440, 630));
});

test("a fling stops at the entry and consumes the rest of that gesture", () => {
  const gate = createIntroScrollGate();
  assert.equal(gate(input()), 1000);
  assert.equal(gate(input({ current: 800, target: 1000, time: 50 })), 0);
  assert.equal(gate(input({ current: 1000, target: 1000, time: 100 })), 0);
  assert.equal(gate(input({ current: 1000, target: 1000, time: 200 })), 0);
});

test("a fresh gesture resumes gradually, including fractional scroll rounding", () => {
  const gate = createIntroScrollGate();
  gate(input());
  assert.equal(gate(input({ current: 1002.2, target: 1000, time: 300 })), 46);
  assert.equal(gate(input({ current: 1040, target: 1040, delta: 12, time: 350 })), 12);
});

test("reversing is immediate and returning from above rearms the stop", () => {
  const gate = createIntroScrollGate();
  gate(input());
  assert.equal(gate(input({ current: 1000, target: 1000, delta: -100, time: 50 })), -100);
  gate(input({ current: 900, target: 900, delta: -100, time: 100 }));
  assert.equal(gate(input({ current: 900, target: 900, time: 150 })), 100);
});

test("resizing while waiting does not trap subsequent scrolling", () => {
  const gate = createIntroScrollGate();
  gate(input());
  assert.equal(gate(input({ current: 1000, target: 1000, start: 2000, delta: 100, time: 300 })), 100);
});

test("keyboard or anchor navigation past the entrance bypasses a pending stop", () => {
  const gate = createIntroScrollGate();
  gate(input());
  assert.equal(gate(input({ current: 2000, target: 2000, time: 100 })), 3000);
});

test("normal scrolling outside the reading section keeps its full delta", () => {
  const gate = createIntroScrollGate();
  assert.equal(gate(input({ delta: 100 })), 100);
  assert.equal(gate(input({ current: 1700, target: 1700, delta: 100, time: 300 })), 100);
});

test("continuous wheel input releases after a finite pause without going idle", () => {
  const gate = createIntroScrollGate();
  gate(input());
  for (let time = 50; time <= 400; time += 50) {
    assert.equal(gate(input({ current: 1000, target: 1000, time })), 0);
  }
  assert.equal(gate(input({ current: 1000, target: 1000, time: 450 })), 46);
});

test("a fresh gesture can resume even if layout moved the entrance ahead", () => {
  const gate = createIntroScrollGate();
  gate(input());
  assert.equal(gate(input({ current: 990, target: 990, time: 300 })), 46);
});

test("dense wheel input cannot queue the entire reading section in one frame", () => {
  const gate = createIntroScrollGate();
  gate(input());
  assert.equal(gate(input({ current: 1000, target: 1000, time: 300 })), 46);
  assert.equal(gate(input({ current: 1000, target: 1046, time: 310 })), 0);
  assert.equal(gate(input({ current: 1020, target: 1046, time: 320 })), 20);
});

test("returning above the section clears its speed limit and rearms entry", () => {
  const gate = createIntroScrollGate();
  gate(input());
  gate(input({ current: 1000, target: 1000, time: 300 }));
  gate(input({ current: 1100, target: 1100, delta: -2000, time: 400 }));
  assert.equal(gate(input({ delta: 200, time: 800 })), 200);
  assert.equal(gate(input({ current: 200, target: 200, time: 1000 })), 800);
});

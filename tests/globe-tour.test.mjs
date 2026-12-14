import assert from "node:assert/strict";
import test from "node:test";
import { introWeight, tourCamera } from "../src/components/blog/globeTour.ts";

test("unfinished movement blends out within the original tour intro", () => {
  assert.equal(introWeight(0), 1);
  let previous = 1;
  for (let ms = 10; ms <= 1450; ms += 10) {
    const weight = introWeight(ms);
    assert.ok(weight <= previous && previous - weight < .014);
    assert.ok(tourCamera(ms, 5, false).zoom + weight <= 1);
    previous = weight;
  }
  assert.equal(previous, 0);
  assert.equal(introWeight(20000), 0);
});

test("tour focuses every story in order and returns to the initial globe", () => {
  const focused = new Set();
  let previous = tourCamera(0, 5, false);
  for (let ms = 10; ms <= 22000; ms += 10) {
    const camera = tourCamera(ms, 5, false);
    assert.ok(Math.hypot(camera.x - previous.x, camera.y - previous.y) < .03);
    assert.ok(Math.abs(camera.zoom - previous.zoom) < .03);
    assert.ok(camera.zoom >= 0 && camera.zoom <= 1);
    if (camera.zoom > .9) focused.add(Math.round(camera.x));
    previous = camera;
  }
  assert.deepEqual([...focused], [0, 1, 2, 3, 4]);
  assert.deepEqual(previous, { x: 5, y: 0, zoom: 0, done: true });
});

test("reduced motion cuts between stories without camera movement", () => {
  const seen = new Set();
  for (let ms = 0; ms < 22000; ms += 100) {
    const camera = tourCamera(ms, 5, true);
    if (camera.done) break;
    assert.equal(camera.zoom, 0);
    assert.equal(camera.y, 0);
    assert.ok(Number.isInteger(camera.x));
    seen.add(camera.x);
  }
  assert.deepEqual([...seen], [0, 1, 2, 3, 4]);
});

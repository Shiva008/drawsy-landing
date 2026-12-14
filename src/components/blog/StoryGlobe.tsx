"use client";

import { NavArrow } from "@/components/NavArrow";
import { getSmoothScroller } from "@/components/motion/SmoothScroll";
import Image from "next/image";
import Link from "next/link";
import { LayoutGrid, Pause, Play } from "lucide-react";
import { Fragment, useEffect, useRef, useState } from "react";
import type { BlogPost } from "@/content/blog";
import { tourCamera, introWeight } from "./globeTour";

type Story = Pick<BlogPost, "slug" | "title" | "hero" | "coverTitle" | "category" | "readingTimeMinutes">;

// Use one camera for the canvas mesh and the DOM links. A step east moves
// one story forward and a step south moves two, giving five unique neighbours.
function useGlobe(count: number) {
  const stage = useRef<HTMLDivElement>(null);
  const move = useRef<(dx: number, dy?: number) => void>(() => {});
  const toggle = useRef<() => void>(() => {});
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = stage.current!;
    const canvas = el.querySelector("canvas")!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>("a.planet"));
    const echoes = el.querySelectorAll<HTMLElement>(".planet-echo");
    // Each row and column shares its angles. Cache the fixed sample points.
    const samples = Array.from({ length: 57 }, (_, i) => {
      const angle = (i - 28) / 7 / 5.15;
      return [Math.sin(angle * 1.22), Math.cos(angle * 1.22), Math.sin(angle * .76), Math.cos(angle * .76)];
    });
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let w = 0, h = 0, size = 0;
    let x = 0, y = 0, targetX = 0, targetY = 0;
    let frame = 0, last = 0, timer = 0;
    let zoom = 0;
    let tour: { startX: number; startY: number; offsetX: number; offsetY: number; zoom: number; elapsed: number; paused: boolean } | null = null;
    let wheelStart = 0, wheelDistance = 0, lastPageWheel = 0;
    let drag: { id: number; left: number; top: number; x: number; y: number } | null = null;
    let moved = false;
    const wrap = (i: number) => ((i % count) + count) % count;

    function paint() {
      if (!size || !ctx) return;
      const radius = size * 5.15, focus = size * 4.9;
      const tilt = (.29 + .11 * Math.min(1, Math.max(0, (w - 640) / 240))) * (1 - zoom);
      const scale = 1 + zoom * (Math.min(.89 * w / size, .88 * h / size, 2.35) - 1);
      const c = Math.cos(tilt), s = Math.sin(tilt);
      ctx.clearRect(-w/2, -h/2, w, h);
      ctx.beginPath();
      const r = radius * scale;
      for (let k = -20; k <= 20; k++) {
        for (const vertical of [true, false]) {
          const t = k / 5 - (vertical ? x : y) % .2;
          const angle = t * (vertical ? 1.22 : .76) / 5.15;
          const sin = Math.sin(angle), cos = Math.cos(angle);
          for (let j = 0; j < samples.length; j++) {
            const sample = samples[j];
            const X = r * (vertical ? sin * sample[3] : sample[0] * cos);
            const Y = r * (vertical ? sample[2] : sin);
            const Z = r * ((vertical ? cos * sample[3] : sample[1] * cos) - 1);
            const perspective = focus / (focus - s * Y - c * Z);
            const px = X * perspective, py = (c * Y - s * Z) * perspective;
            if (!j) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
        }
      }
      ctx.strokeStyle = `rgba(197,102,38,${.2 - .14 * zoom})`;
      ctx.stroke();

      const col = Math.round(x), row = Math.round(y);
      const center = wrap(col + 2 * row);
      setIndex(center);
      // Crossfade the two positions at the wrap seam. Only the closer
      // position owns a link, and only while it is clearly visible.
      function place(card: HTMLElement, u: number, v: number, distance: number, active: boolean) {
        const fade = Math.min(1, Math.max(0, (1.8 - distance) / .6));
        const opacity = fade * fade * (3 - 2 * fade) * (active ? 1 : Math.max(0, 1 - zoom * 1.5));
        card.style.visibility = opacity ? "visible" : "hidden";
        card.style.opacity = String(opacity);
        if (card instanceof HTMLAnchorElement && card.inert !== (opacity < .75)) {
          card.inert = opacity < .75;
        }
        if (!opacity) return;
        const a = u * 1.22 / 5.15, b = v * .76 / 5.15;
        const X = r * Math.sin(a) * Math.cos(b);
        const Y = r * Math.sin(b);
        const Z = r * (Math.cos(a) * Math.cos(b) - 1);
        const detail = zoom > 0 && active ? 2 : 1;
        card.classList.toggle("is-detailed", detail === 2);
        // Apply latitude, then longitude, then the camera tilt, as on the mesh.
        card.style.transform = `translate(-50%,-50%) translate3d(${X}px,${c*Y-s*Z}px,${s*Y+c*Z}px) rotateX(${tilt}rad) rotateY(${a}rad) rotateX(${-b}rad) scale(${scale / detail})`;
      }
      cards.forEach((card, i) => {
        let distance = Infinity, u = 0, v = 0;
        let other = Infinity, ou = 0, ov = 0;
        for (let dx = -2; dx <= 2; dx++) {
          for (let dy = -2; dy <= 2; dy++) {
            if (wrap(center + dx + 2 * dy) !== i) continue;
            const a = col + dx - x, b = row + dy - y;
            const d = Math.abs(a) + Math.abs(b);
            if (d < distance) {
              other = distance; ou = u; ov = v;
              distance = d; u = a; v = b;
            } else if (d < other) {
              other = d; ou = a; ov = b;
            }
          }
        }
        place(card, u, v, distance, i === center);
        place(echoes[i], ou, ov, other, false);
      });
    }
    function resetGlobe() {
      tour = null;
      drag = null;
      wheelDistance = lastPageWheel = 0;
      clearTimeout(timer);
      timer = 0;
      cancelAnimationFrame(frame);
      frame = zoom = 0;
      x = targetX = Math.round(x);
      y = targetY = Math.round(y);
      setPlaying(false);
    }
    const observer = new ResizeObserver(() => {
      w = el.clientWidth; h = el.clientHeight;
      if (!w || !h) { size = 0; resetGlobe(); return; }
      size = parseFloat(getComputedStyle(echoes[0]).width);
      const ratio = Math.min(devicePixelRatio, 1.5);
      canvas.width = Math.round(w * ratio); canvas.height = Math.round(h * ratio);
      ctx.setTransform(canvas.width / w, 0, 0, canvas.height / h, canvas.width / 2, canvas.height / 2);
      el.style.perspective = size * 4.9 + "px";
      paint();
    });
    observer.observe(el);
    function tick(now: number) {
      if (tour && !tour.paused) {
        tour.elapsed += Math.max(0, Math.min(64, now - last));
        last = now;
        const camera = tourCamera(tour.elapsed, count, reduced.matches);
        const weight = reduced.matches ? 0 : introWeight(tour.elapsed);
        const nextX = tour.startX + camera.x + weight * tour.offsetX;
        const nextY = tour.startY + camera.y + weight * tour.offsetY;
        const nextZoom = camera.zoom + weight * tour.zoom;
        const changed = x !== nextX || y !== nextY || zoom !== nextZoom;
        x = targetX = nextX;
        y = targetY = nextY;
        zoom = nextZoom;
        if (changed) paint();
        if (camera.done) {
          tour = null;
          frame = 0;
          setPlaying(false);
        } else frame = requestAnimationFrame(tick);
        return;
      }
      const blend = reduced.matches ? 1 : 1 - Math.exp(-Math.max(1, now - last) / 105);
      last = now;
      x += (targetX - x) * blend;
      y += (targetY - y) * blend;
      zoom *= 1 - blend;
      if (Math.abs(x-targetX) + Math.abs(y-targetY) + zoom < .001) {
        x = targetX; y = targetY; zoom = 0; frame = 0;
      } else frame = requestAnimationFrame(tick);
      paint();
    }
    function follow() {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
    function pause() {
      if (!tour || tour.paused) return;
      tour.paused = true;
      cancelAnimationFrame(frame);
      frame = 0;
      setPlaying(false);
    }
    toggle.current = () => {
      if (tour && !tour.paused) return pause();
      clearTimeout(timer);
      timer = 0;
      if (!tour) {
        const startX = Math.round(x), startY = Math.round(y);
        tour = { startX, startY, offsetX: x - startX, offsetY: y - startY, zoom, elapsed: 0, paused: false };
      }
      tour.paused = false;
      setPlaying(true);
      follow();
    };
    move.current = (dx, dy = 0) => {
      tour = null;
      clearTimeout(timer);
      timer = 0;
      targetX = Math.round(targetX) + dx;
      targetY = Math.round(targetY) + dy;
      follow();
    };
    function wheel(e: WheelEvent) {
      if (e.ctrlKey || drag || !size || !e.cancelable) return;
      const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      if (!horizontal) {
        // The globe uses native wheel input. Stop any footer inertia before
        // it can overwrite the browser's next scroll position.
        const scroller = getSmoothScroller();
        if (scroller?.isScrolling === "smooth" && !scroller.isLocked) {
          scroller.scrollTo(window.scrollY, { immediate: true });
        }
        // Let the footer finish scrolling. At the bottom a fresh downward
        // gesture over the globe can rotate it again, even with the footer visible.
        const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
        const scrollPage = e.deltaY > 0 && atBottom
          ? e.timeStamp - lastPageWheel < 160
          : window.scrollY > 1 || (e.deltaY > 0 && wheelDistance >= count);
        if (scrollPage) {
          lastPageWheel = e.timeStamp;
          return;
        }
      }
      e.preventDefault();
      tour = null;
      setPlaying(false);
      const delta = (horizontal ? e.deltaX : e.deltaY) * (e.deltaMode ? 17 : 1);
      if (!timer) wheelStart = Math.round(targetY);
      if (horizontal) targetX += delta / (size * 1.22);
      else {
        const step = delta / Math.min(180, size * .76);
        targetY += step;
        wheelDistance = Math.max(0, wheelDistance + step);
      }
      follow();
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        const travel = targetY - wheelStart;
        if (Math.abs(travel) > .18 && Math.abs(travel) < .5)
          targetY = wheelStart + Math.sign(travel);
        move.current(0);
      }, 160);
    }
    function down(e: PointerEvent) {
      if (!e.isPrimary || e.button !== 0) return;
      moved = false;
      drag = { id: e.pointerId, left: e.clientX, top: e.clientY, x, y };
    }
    function slide(e: PointerEvent) {
      if (!drag || drag.id !== e.pointerId || !size) return;
      const dx = drag.left - e.clientX, dy = drag.top - e.clientY;
      if (!moved && Math.hypot(dx,dy) < 6) return;
      moved = true;
      tour = null;
      clearTimeout(timer);
      timer = 0;
      setPlaying(false);
      el.setPointerCapture(e.pointerId);
      targetX = drag.x + dx / (size * 1.22);
      targetY = drag.y + dy / (size * .76);
      cancelAnimationFrame(frame); frame = 0;
      x = targetX; y = targetY;
      paint();
      if (zoom) follow();
    }
    function release(e: PointerEvent) {
      if (drag?.id !== e.pointerId) return;
      if (moved) {
        const dx = x - drag.x, dy = y - drag.y;
        if (Math.max(Math.abs(dx),Math.abs(dy)) < .5 && Math.hypot(dx,dy) > .18) {
          if (Math.abs(dx) > Math.abs(dy)) targetX = drag.x + Math.sign(dx);
          else targetY = drag.y + Math.sign(dy);
        }
        move.current(0);
      }
      drag = null;
    }
    const events = new AbortController();
    const signal = events.signal;
    window.addEventListener("scroll", () => {
      if (window.scrollY > 1) wheelDistance = 0;
    }, { signal });
    const visibility = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) pause();
    });
    visibility.observe(el);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) pause();
    }, { signal });
    el.addEventListener("wheel", wheel, { passive: false, signal });
    el.addEventListener("pointerdown", down, { signal });
    el.addEventListener("pointermove", slide, { signal });
    for (const name of ["pointerup","pointercancel","pointerleave"] as const)
      el.addEventListener(name, release, { signal });
    el.addEventListener("click", e => {
      if (moved && e.detail) { e.preventDefault(); e.stopPropagation(); }
    }, { capture: true, signal });
    return () => {
      events.abort(); observer.disconnect(); visibility.disconnect(); cancelAnimationFrame(frame); clearTimeout(timer);
    };
  }, [count]);

  function select(dx: number, dy = 0) {
    setPlaying(false);
    move.current(dx, dy);
  }
  return { stage, index, playing, toggle, select };
}

export function StoryGlobe({ stories }: { stories: Story[] }) {
  const count = stories.length;
  const { stage, index, playing, toggle, select } = useGlobe(count);
  const story = stories[index];
  return <section id="globe" className="atlas" aria-label="Explore articles" onKeyDown={event => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      select(event.key === "ArrowRight" ? 1 : -1);
    }
  }}>
    <div className="sphere" ref={stage} data-lenis-prevent-wheel>
      <canvas aria-hidden="true" />
      <div className="orbit">
        {stories.map((post, i) => {
          const delta = i;
          const slot = delta > count / 2 ? delta - count : delta;

          const cover = <>
            <Image src={post.hero} width={1200} height={630} alt="" draggable={false} loading="eager" />
            <span><b>{post.coverTitle}</b><small>{post.readingTimeMinutes} min</small></span>
          </>;
          return <Fragment key={post.slug}>
            <Link className="planet" data-slot={slot} href={"/blog/" + post.slug}
            aria-label={"Read " + post.title} draggable={false}>{cover}</Link>
            <div className="planet planet-echo" inert aria-hidden="true">{cover}</div>
          </Fragment>;
        })}
      </div>
    </div>
    <header>
      <h1>Drawsy AI <span>Blog</span></h1>
      <span className="drag-hint">Scroll or drag to explore</span>
      <a className="drawsy-action-light" href="#archive"><LayoutGrid size={16} aria-hidden /> All stories</a>
    </header>
    <div className="atlas-tools">
      <button type="button" className="tour drawsy-action-light" onClick={() => toggle.current()}>
        {playing ? <Pause size={16} /> : <Play size={16} />}{playing ? "Pause tour" : "Play the tour"}
      </button>
      <div className="orbit-nav">
        <button type="button" className="drawsy-action-light" aria-label="Previous story" onClick={() => select(-1)}><NavArrow direction="back" /></button>
        <span aria-live={playing ? "off" : "polite"}><b>{story.coverTitle}</b> {index + 1} / {count}</span>
        <button type="button" className="drawsy-action-light" aria-label="Next story" onClick={() => select(1)}><NavArrow /></button>
      </div>
      <Link className="drawsy-action" href={"/blog/" + story.slug}>Read story <NavArrow /></Link>
    </div>
  </section>;
}

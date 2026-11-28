"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";

export function LoopingRow({ direction, children }: { direction: "left" | "right"; children: ReactNode }) {
  const viewport = useRef<HTMLDivElement>(null);
  const runway = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const paused = useRef(false);
  const syncMotion = useRef<() => void>(() => {});
  const [manualPause, setManualPause] = useState(false);
  const label = direction === "left" ? "First project row" : "Second project row";

  useEffect(() => {
    const view = viewport.current!;
    const track = runway.current!;
    const group = list.current!;
    const items = Array.from(group.children) as HTMLLIElement[];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const listeners = new AbortController();
    const options = { signal: listeners.signal };
    let period = 0;
    let looping = false;
    let visible = false;
    let interacting = false;
    let touching = false;
    let coasting = false;
    let mouseX: number | null = null;
    let dragged = false;
    let pointerId: number | null = null;
    let timer = 0;
    let frame = 0;
    let position = 0;
    let previousTime = 0;
    let speed = 0;
    let cycles: number[] = [];

    // A thumbnail that has passed the left edge can reappear a full row
    // ahead. Every project keeps one DOM node, one link, and one tab stop.
    function placeItems() {
      if (!looping) return;
      const left = view.scrollLeft;
      const stride = period / items.length;
      items.forEach((item, i) => {
        const cycle = Math.floor((left - (i + 1) * stride) / period) + 1;
        if (cycles[i] === cycle) return;
        cycles[i] = cycle;
        item.style.transform = `translateX(${cycle * period}px)`;
      });
    }

    function wrap(value: number) {
      if (!looping) return value;
      if (value < period * .25) return value + period;
      if (value > 3 * period - view.clientWidth - period * .25) return value - period;
      return value;
    }

    function advance(time: number) {
      const elapsed = previousTime ? Math.min(time - previousTime, 64) : 0;
      previousTime = time;
      speed += (24 - speed) * (1 - Math.exp(-elapsed / 220));
      position = wrap(position + (direction === "left" ? 1 : -1) * speed * elapsed / 1000);
      view.scrollLeft = position;
      placeItems();
      frame = requestAnimationFrame(advance);
    }

    function sync() {
      const run = looping && visible && !document.hidden && !paused.current &&
        !interacting && !touching && !coasting;
      if (run && !frame) {
        position = view.scrollLeft;
        previousTime = speed = 0;
        frame = requestAnimationFrame(advance);
      } else if (!run && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    }
    syncMotion.current = sync;

    function measure() {
      const fraction = period ? (view.scrollLeft % period) / period : 0;
      period = group.getBoundingClientRect().width;
      looping = !reduced.matches && period - period / items.length > view.clientWidth;
      track.style.width = looping ? 3 * period + "px" : "";
      cycles = [];
      if (!looping) items.forEach(item => item.style.removeProperty("transform"));
      position = (looping ? 1 + fraction : fraction) * period;
      view.scrollLeft = position;
      placeItems();
      sync();
    }

    function settleAfterScroll() {
      coasting = true;
      sync();
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        coasting = false;
        view.scrollLeft = wrap(view.scrollLeft);
        placeItems();
        sync();
      }, 180);
    }

    view.addEventListener("scroll", () => {
      // Follow native wheel and keyboard scrolling without resetting the animation.
      if (frame && Math.abs(view.scrollLeft - position) > 1) position = view.scrollLeft;
      placeItems();
      if (coasting) settleAfterScroll();
    }, { ...options, passive: true });
    // Native panning cancels pointer events before the finger leaves the screen.
    const touchChanged = (e: TouchEvent) => {
      touching = e.targetTouches.length > 0;
      if (touching) sync();
      else settleAfterScroll();
    };
    for (const type of ["touchstart", "touchend", "touchcancel"] as const) {
      view.addEventListener(type, touchChanged, { ...options, passive: true });
    }
    view.addEventListener("pointerdown", e => {
      if (!e.isPrimary || e.button !== 0) return;
      interacting = true;
      dragged = false;
      pointerId = e.pointerId;
      mouseX = e.pointerType === "mouse" ? e.clientX : null;
      sync();
    }, options);
    window.addEventListener("pointermove", e => {
      if (e.pointerId !== pointerId || mouseX === null) return;
      const delta = mouseX - e.clientX;
      if (!dragged && Math.abs(delta) < 5) return;
      if (!dragged) view.setPointerCapture(e.pointerId);
      dragged = true;
      view.dataset.dragging = "true";
      view.scrollLeft = wrap(view.scrollLeft + delta);
      mouseX = e.clientX;
      placeItems();
    }, options);
    function endInteraction(e: PointerEvent) {
      if (e.pointerId !== pointerId) return;
      if (view.hasPointerCapture(e.pointerId)) view.releasePointerCapture(e.pointerId);
      pointerId = mouseX = null;
      interacting = false;
      delete view.dataset.dragging;
      if (e.pointerType === "mouse") sync();
      else settleAfterScroll();
    }
    window.addEventListener("pointerup", endInteraction, options);
    window.addEventListener("pointercancel", endInteraction, options);
    view.addEventListener("click", e => {
      if (!dragged || e.detail === 0) return;
      e.preventDefault();
      e.stopPropagation();
    }, { ...options, capture: true });
    view.addEventListener("dragstart", e => e.preventDefault(), options);
    view.addEventListener("keydown", e => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const current = items.findIndex(item => item.contains(e.target as Node));
      if (current < 0) return;
      e.preventDefault();
      const next = (current + (e.key === "ArrowRight" ? 1 : -1) + items.length) % items.length;
      items[next].querySelector("a")?.focus();
    }, options);
    document.addEventListener("visibilitychange", sync, options);
    reduced.addEventListener("change", measure, options);
    const resize = new ResizeObserver(measure);
    resize.observe(view);
    resize.observe(group);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    visibility.observe(view);
    measure();
    return () => {
      visible = false;
      listeners.abort();
      resize.disconnect();
      visibility.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      syncMotion.current = () => {};
    };
  }, [direction]);

  return (
    <div className="portfolio-row" role="group" aria-label={label}>
      <div className="row-viewport" ref={viewport}>
        <div className="row-runway" ref={runway}>
          <ul ref={list} className="row-list">{children}</ul>
        </div>
      </div>
      <button type="button" className="row-toggle"
        aria-label={(manualPause ? "Resume " : "Pause ") + label.toLowerCase() + " scrolling"}
        onClick={() => {
          paused.current = !paused.current;
          setManualPause(paused.current);
          syncMotion.current();
        }}>
        {manualPause ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
      </button>
    </div>
  );
}

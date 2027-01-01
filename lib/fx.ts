// Pointer-driven 3D tilt for buttons and cards (event delegation, no per-element code).
const SEL = 'a[class*="rounded-full"], button[class*="rounded-full"], .btn3d, .tilt';
export function initFx() {
  const bounce = (e: MouseEvent) => {
    const c = (e.target as Element | null)?.closest<HTMLElement>(".tilt");
    if (!c) return;
    c.classList.remove("bounce"); void c.offsetWidth; c.classList.add("bounce");
  };
  if (typeof window !== "undefined") document.addEventListener("click", bounce);
  if (typeof window === "undefined" || !window.matchMedia("(hover: hover)").matches) return () => { document.removeEventListener("click", bounce); };
  let raf = 0;
  let lastEv: PointerEvent | null = null;
  const flush = () => {
    raf = 0;
    const e = lastEv;
    if (!e) return;
    const el = (e.target as Element | null)?.closest<HTMLElement>(SEL);
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    const big = el.classList.contains("tilt");
    const k = big ? 6 : 14;
    el.style.setProperty("--mx", `${((px + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${((py + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty("--ry", `${(px * k).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-py * k).toFixed(2)}deg`);
  };
  const move = (e: PointerEvent) => {
    lastEv = e;
    if (!raf) raf = requestAnimationFrame(flush);
  };
  const out = (e: PointerEvent) => {
    const el = (e.target as Element | null)?.closest<HTMLElement>(SEL);
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };
  document.addEventListener("pointermove", move, { passive: true });
  document.addEventListener("pointerout", out, { passive: true });
  return () => { cancelAnimationFrame(raf); document.removeEventListener("click", bounce); document.removeEventListener("pointermove", move); document.removeEventListener("pointerout", out); };
}

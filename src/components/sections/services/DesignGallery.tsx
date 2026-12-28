"use client";

import { CaretLeft, CaretRight, MagnifyingGlassPlus, X } from "@phosphor-icons/react/dist/ssr";
import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { designPieces } from "@/content/portfolio";

const CONTROL =
  "inline-flex size-12 items-center justify-center rounded-full border border-white/20 text-ink transition-colors hover:border-white/50 hover:bg-white/10";

/*
  Desktop: posts fanned like a hand of cards; the card under the cursor grows,
  its neighbours slide aside and dim (CSS only: .design-fan / .design-slot).
  Mobile/tablet: a horizontal scroll-snap strip (touch is native, the mouse drags it).
  Clicking a post opens it large in a native <dialog> (focus trap, Esc and
  focus return come from the browser).
*/
export function DesignGallery() {
  const mid = (designPieces.length - 1) / 2;
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const piece = designPieces[active ?? 0];
  const drag = useRef({ x: 0, left: 0, down: false, moved: false });
  const swipeX = useRef<number | null>(null);

  const open = (i: number) => {
    setActive(i);
    dialog.current?.showModal();
  };
  const step = (by: number) =>
    setActive((i) => (i === null ? i : (i + by + designPieces.length) % designPieces.length));
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  };

  const dragStart = (e: PointerEvent<HTMLDivElement>) => {
    drag.current = {
      x: e.clientX,
      left: e.currentTarget.scrollLeft,
      down: e.pointerType === "mouse" && e.button === 0,
      moved: false,
    };
  };
  const dragMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.down) return;
    const strip = e.currentTarget;
    if (!d.moved && Math.abs(e.clientX - d.x) > 10) {
      d.moved = true;
      strip.setPointerCapture(e.pointerId);
      strip.style.scrollSnapType = "none"; // snapping would fight the drag
    }
    if (d.moved) strip.scrollLeft = d.left - (e.clientX - d.x);
  };
  const dragEnd = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.down) return;
    d.down = false;
    if (!d.moved) return;
    const strip = e.currentTarget;
    const center = strip.getBoundingClientRect().left + strip.clientWidth / 2;
    const distance = (el: Element) => {
      const box = el.getBoundingClientRect();
      return Math.abs(box.left + box.width / 2 - center);
    };
    const nearest = [...strip.children].reduce((a, b) => (distance(b) < distance(a) ? b : a));
    nearest.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    window.setTimeout(() => strip.style.removeProperty("scroll-snap-type"), 500);
  };
  const swipeEnd = (e: PointerEvent) => {
    const dx = swipeX.current === null ? 0 : e.clientX - swipeX.current;
    swipeX.current = null;
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
  };

  return (
    <>
      <div className="design-gallery">
        <div
          className="design-fan"
          role="group"
          aria-label="Posts criados para o Instagram"
          onPointerDown={dragStart}
          onPointerMove={dragMove}
          onPointerUp={dragEnd}
          onPointerCancel={dragEnd}
          onClickCapture={(e) => {
            // A drag must not open the post under the cursor.
            if (drag.current.moved && e.detail > 0) e.stopPropagation();
          }}
        >
          {designPieces.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              onClick={() => open(i)}
              aria-label={`Ampliar o post "${p.title}"`}
              aria-haspopup="dialog"
              className="design-slot"
              style={{ "--o": i - mid, "--z": designPieces.length - Math.abs(Math.round(i - mid)) } as CSSProperties}
            >
              <span className="design-card">
                {/* eslint-disable-next-line @next/next/no-img-element -- static export, images are pre-optimised WebP */}
                <img
                  src={p.image}
                  alt=""
                  draggable={false}
                  width={768}
                  height={960}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full rounded-2xl object-cover"
                />
                <span className="design-zoom" aria-hidden>
                  <MagnifyingGlassPlus weight="bold" className="size-4" />
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-label="Post ampliado"
        className="design-viewer"
        onClose={() => setActive(null)}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      >
        <button
          type="button"
          className={`${CONTROL} absolute right-4 top-4 bg-void/80`}
          onClick={() => dialog.current?.close()}
          aria-label="Fechar"
        >
          <X weight="bold" className="size-5" aria-hidden />
        </button>
        {active !== null && (
          // The gallery image, already loaded, stays behind the large one while it downloads.
          // eslint-disable-next-line @next/next/no-img-element -- static export, images are pre-optimised WebP
          <img
            key={piece.slug}
            src={piece.large}
            alt={`Post "${piece.title}" criado para o Instagram`}
            width={1440}
            height={1800}
            draggable={false}
            onPointerDown={(e) => {
              swipeX.current = e.clientX;
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerUp={swipeEnd}
            onPointerCancel={() => (swipeX.current = null)}
            style={{ backgroundImage: `url(${piece.image})` }}
          />
        )}
        <div className="flex items-center gap-5">
          <button type="button" className={CONTROL} onClick={() => step(-1)} aria-label="Post anterior">
            <CaretLeft weight="bold" className="size-5" aria-hidden />
          </button>
          <p className="min-w-32 text-center text-ink" aria-live="polite">
            <span className="block font-semibold">{piece.title}</span>
            <span className="text-sm tabular-nums text-mute">
              {(active ?? 0) + 1} de {designPieces.length}
            </span>
          </p>
          <button type="button" className={CONTROL} onClick={() => step(1)} aria-label="Próximo post">
            <CaretRight weight="bold" className="size-5" aria-hidden />
          </button>
        </div>
      </dialog>
    </>
  );
}

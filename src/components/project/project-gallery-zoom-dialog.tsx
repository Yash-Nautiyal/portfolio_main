"use client";

import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { getImageProps } from "next/image";
import s from "./case-study.module.css";

// width/height only feed srcSet generation; the CSS sizes the image. Strip them so the img keeps its natural ratio.
const zoomProps = (src: string, alt: string) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { width: _w, height: _h, style: _s, ...props } = getImageProps({ src, alt, width: 1080, height: 2200, loading: "eager", sizes: "(max-width: 640px) 100vw, 50vw" }).props;
  return props;
};

/** Native modal <dialog>: focus trap, Escape and backdrop close come from the platform. Arrow keys page. */
export function GalleryZoomDialog({
  images,
  index,
  onIndex,
  onClose,
}: {
  images: string[];
  index: number | null;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const open = index !== null;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const n = images.length;
  const step = (by: number) => index !== null && onIndex((index + by + n) % n);

  return (
    <dialog
      ref={ref}
      className={s.zoom}
      aria-label="Screenshot"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(-1);
        else if (e.key === "ArrowRight") step(1);
      }}
    >
      {open && (
        <div className={s.zoomBody} onClick={(e) => e.target === e.currentTarget && onClose()}>
          {/* Plain <img>: intrinsic size unknown and it must fit the viewport both ways. getImageProps still serves an optimized srcSet. */}
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img className={s.zoomImg} {...zoomProps(images[index], `Screenshot ${index + 1} of ${n}`)} />
          <div className={s.zoomBar}>
            {n > 1 && (
              <button type="button" className={s.navBtn} onClick={() => step(-1)} aria-label="Previous screenshot">
                <ChevronLeft size={16} aria-hidden />
              </button>
            )}
            <span className={s.mono}>
              {index + 1} / {n}
            </span>
            {n > 1 && (
              <button type="button" className={s.navBtn} onClick={() => step(1)} aria-label="Next screenshot">
                <ChevronRight size={16} aria-hidden />
              </button>
            )}
            <button type="button" className={s.navBtn} onClick={onClose} aria-label="Close">
              <X size={16} aria-hidden />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}

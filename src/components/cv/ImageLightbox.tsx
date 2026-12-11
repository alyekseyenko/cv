"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function ImageLightbox({
  src,
  sources,
  alt,
  className,
  imgClassName,
}: {
  src: string;
  sources?: string[];
  alt: string;
  className?: string;
  imgClassName?: string;
}) {
  const gallery = (sources?.length ? sources : [src]).filter(Boolean);
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const current = gallery[index] ?? src;
  const many = gallery.length > 1;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % gallery.length);
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + gallery.length) % gallery.length);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, gallery.length]);

  const step = (dir: number) => {
    setIndex((i) => (i + dir + gallery.length) % gallery.length);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          const start = Math.max(0, gallery.indexOf(src));
          setIndex(start);
          setOpen(true);
        }}
        className={
          className ??
          "relative block size-full cursor-zoom-in border-0 bg-transparent p-0 text-left"
        }
        aria-label={`Open image: ${alt}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className={imgClassName ?? "size-full object-cover object-top"} />
        {many ? (
          <span className="absolute bottom-2 right-2 rounded bg-black/70 px-2 py-0.5 text-[10px] font-medium text-white">
            {gallery.length} photos
          </span>
        ) : null}
      </button>
      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-black/85 p-4 print:hidden"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative flex max-h-[92vh] max-w-[92vw] flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={current} alt={`${alt} (${index + 1} of ${gallery.length})`} className="max-h-[80vh] max-w-[92vw] object-contain shadow-2xl" />
            {many ? (
              <>
                <button
                  type="button"
                  className="absolute left-0 top-1/2 -translate-x-3 -translate-y-1/2 rounded-full bg-white/90 p-2 text-black shadow md:-translate-x-12"
                  onClick={() => step(-1)}
                  aria-label="Previous screenshot"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  type="button"
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 rounded-full bg-white/90 p-2 text-black shadow md:translate-x-12"
                  onClick={() => step(1)}
                  aria-label="Next screenshot"
                >
                  <ChevronRight className="size-5" />
                </button>
                <div className="mt-3 flex max-w-[92vw] gap-2 overflow-x-auto pb-1">
                  {gallery.map((url, i) => (
                    <button
                      key={url}
                      type="button"
                      onClick={() => setIndex(i)}
                      className={`h-14 w-20 shrink-0 overflow-hidden rounded border-2 ${i === index ? "border-white" : "border-transparent opacity-70"}`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={url} alt="" className="size-full object-cover" />
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-xs text-white/80">
                  {index + 1} / {gallery.length} · arrows or click a thumbnail
                </p>
              </>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}

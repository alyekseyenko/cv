"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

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
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const many = gallery.length > 1;

  const step = (dir: number) => {
    setIndex((i) => i === null ? null : (i + dir + gallery.length) % gallery.length);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setIndex(Math.max(0, gallery.indexOf(src)));
          dialog.current?.showModal();
        }}
        className={
          className ??
          "relative block size-full cursor-zoom-in overflow-hidden rounded-md text-left hover:opacity-90"
        }
        aria-haspopup="dialog"
        aria-label={`Open image: ${alt}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" width={480} height={270} loading="lazy" decoding="async"
          className={imgClassName ?? "size-full object-cover object-top"} />
        {many ? (
          <span className="absolute bottom-2 right-2 rounded bg-black/70 px-2 py-0.5 text-[10px] font-medium text-white">
            {gallery.length} photos
          </span>
        ) : null}
      </button>
      <dialog
        ref={dialog}
        aria-label={alt}
        className="m-auto max-h-[96dvh] w-[94vw] max-w-6xl overscroll-contain rounded-lg bg-neutral-950 p-3 text-white backdrop:bg-black/80 print:hidden [&_button:focus-visible]:outline-white"
        onClose={() => setIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={(event) => {
          if (!many) return;
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
      >
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          className="ml-auto grid size-11 place-items-center rounded-md hover:bg-neutral-700"
          aria-label="Close gallery"
        >
          <X aria-hidden />
        </button>
        {index !== null ? (
          <div className="flex flex-col items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={gallery[index]} alt={`${alt} (${index + 1} of ${gallery.length})`}
              width={1200} height={750} className="h-[min(64dvh,65vw)] w-full object-contain" />
            {many ? (
              <>
                <div className="flex items-center gap-6">
                  <button
                    type="button"
                    className="grid size-11 place-items-center rounded-full bg-neutral-800 hover:bg-neutral-600"
                    onClick={() => step(-1)}
                    aria-label="Previous screenshot"
                  >
                    <ChevronLeft className="size-5" aria-hidden />
                  </button>
                  <span aria-live="polite" className="text-sm tabular-nums">
                    {index + 1} / {gallery.length}
                  </span>
                  <button
                    type="button"
                    className="grid size-11 place-items-center rounded-full bg-neutral-800 hover:bg-neutral-600"
                    onClick={() => step(1)}
                    aria-label="Next screenshot"
                  >
                    <ChevronRight className="size-5" aria-hidden />
                  </button>
                </div>
                <div className="flex max-w-full gap-2 overflow-x-auto p-2">
                  {gallery.map((url, i) => (
                    <button
                      key={url}
                      type="button"
                      aria-label={`View screenshot ${i + 1}`}
                      aria-pressed={index === i}
                      onClick={() => setIndex(i)}
                      className={`h-14 w-20 shrink-0 overflow-hidden rounded border-2 hover:opacity-100 ${i === index ? "border-white" : "border-transparent opacity-70"}`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={url} alt="" width={80} height={56} loading="lazy" className="size-full object-cover" />
                    </button>
                  ))}
                </div>
              </>
            ) : null}
          </div>
        ) : null}
      </dialog>
    </>
  );
}

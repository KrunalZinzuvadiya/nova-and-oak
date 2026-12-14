"use client";

import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { Dialog as D } from "radix-ui";
import Image from "next/image";
import { useEffect, useState, type MouseEvent } from "react";
import type { ProductImage } from "@/lib/types";
import { cn } from "@/lib/utils";

function ZoomImage({ image, priority, onOpen }: { image: ProductImage; priority?: boolean; onOpen: () => void }) {
  const [origin, setOrigin] = useState("50% 50%");
  const [zoom, setZoom] = useState(false);
  const onMove = (e: MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
  };
  return (
    <button
      type="button"
      onClick={onOpen}
      onMouseEnter={() => setZoom(true)}
      onMouseLeave={() => setZoom(false)}
      onMouseMove={onMove}
      className="group relative block aspect-[4/5] w-full cursor-zoom-in overflow-hidden rounded-lg bg-muted"
      aria-label={`Open fullscreen: ${image.alt}`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority={priority}
        sizes="(min-width:1024px) 50vw, 100vw"
        className="object-cover transition-transform duration-300 ease-out"
        style={{ transformOrigin: origin, transform: zoom ? "scale(1.9)" : "scale(1)" }}
      />
      <span className="absolute bottom-4 right-4 grid size-10 place-items-center rounded-full bg-surface/90 text-foreground opacity-0 backdrop-blur transition group-hover:opacity-100" aria-hidden>
        <Expand className="size-4" />
      </span>
    </button>
  );
}

function Lightbox({ images, index, onIndex, open, onOpenChange }: { images: ProductImage[]; index: number; onIndex: (i: number) => void; open: boolean; onOpenChange: (o: boolean) => void }) {
  const go = (d: number) => onIndex((index + d + images.length) % images.length);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") onIndex((index + 1) % images.length);
      if (e.key === "ArrowLeft") onIndex((index - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, index, images.length, onIndex]);

  return (
    <D.Root open={open} onOpenChange={onOpenChange}>
      <D.Portal>
        <D.Overlay className="anim-overlay fixed inset-0 z-50 bg-black/95" />
        <D.Content className="anim-overlay fixed inset-0 z-50 flex flex-col text-white focus:outline-none" data-lenis-prevent>
          <D.Title className="sr-only">Image viewer</D.Title>
          <D.Description className="sr-only">Use the arrow keys or swipe to browse images.</D.Description>
          <div className="flex items-center justify-between p-4 md:p-6">
            <span className="text-sm tabular-nums text-white/70">
              {index + 1} / {images.length}
            </span>
            <D.Close className="grid size-11 place-items-center rounded-full bg-white/10 transition hover:bg-white hover:text-black">
              <X className="size-5" aria-hidden />
              <span className="sr-only">Close</span>
            </D.Close>
          </div>
          <div className="relative flex-1">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={index}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.4}
                onDragEnd={(_, info: PanInfo) => {
                  if (info.offset.x < -80) go(1);
                  else if (info.offset.x > 80) go(-1);
                }}
              >
                <Image src={images[index]!.src} alt={images[index]!.alt} fill sizes="100vw" className="object-contain" />
              </motion.div>
            </AnimatePresence>
            <button type="button" onClick={() => go(-1)} className="absolute left-4 top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 transition hover:bg-white hover:text-black md:grid" aria-label="Previous image">
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <button type="button" onClick={() => go(1)} className="absolute right-4 top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 transition hover:bg-white hover:text-black md:grid" aria-label="Next image">
              <ChevronRight className="size-5" aria-hidden />
            </button>
          </div>
          <div className="flex justify-center gap-2 p-4 md:p-6">
            {images.map((img, i) => (
              <button
                key={img.src}
                type="button"
                onClick={() => onIndex(i)}
                className={cn("relative h-16 w-12 overflow-hidden rounded-md transition", i === index ? "ring-2 ring-white" : "opacity-50 hover:opacity-100")}
                aria-label={`Show image ${i + 1}`}
                aria-current={i === index}
              >
                <Image src={img.src} alt="" fill sizes="48px" className="object-cover" />
              </button>
            ))}
          </div>
        </D.Content>
      </D.Portal>
    </D.Root>
  );
}

/** Desktop: thumbnails + hover-zoom main image. Mobile: swipeable carousel. Both open a fullscreen lightbox. */
export function ProductGallery({ images, name }: { images: ProductImage[]; name: string }) {
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  return (
    <div>
      {/* Desktop */}
      <div className="hidden gap-4 lg:grid lg:grid-cols-[72px_1fr]">
        <ul className="sticky top-28 flex h-fit flex-col gap-3" aria-label={`${name} images`}>
          {images.map((img, i) => (
            <li key={img.src}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                onMouseEnter={() => setIndex(i)}
                className={cn("relative block aspect-[4/5] w-full overflow-hidden rounded-md bg-muted transition", i === index ? "ring-2 ring-foreground ring-offset-2 ring-offset-background" : "opacity-60 hover:opacity-100")}
                aria-label={`Show image ${i + 1}`}
                aria-current={i === index}
              >
                <Image src={img.src} alt="" fill sizes="72px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
        <div className="relative">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={index} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <ZoomImage image={images[index]!} priority={index === 0} onOpen={() => setLightbox(true)} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile */}
      <div className="lg:hidden">
        <div className="relative -mx-5 aspect-[4/5] overflow-hidden bg-muted sm:mx-0 sm:rounded-lg">
          <motion.ul
            className="flex h-full"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            animate={{ x: `-${index * 100}%` }}
            transition={{ type: "spring", stiffness: 300, damping: 34 }}
            onDragEnd={(_, info: PanInfo) => {
              if (info.offset.x < -50 || info.velocity.x < -400) setIndex((i) => Math.min(images.length - 1, i + 1));
              else if (info.offset.x > 50 || info.velocity.x > 400) setIndex((i) => Math.max(0, i - 1));
            }}
            aria-label={`${name} images, swipe to browse`}
          >
            {images.map((img, i) => (
              <li key={img.src} className="relative h-full w-full shrink-0">
                <button type="button" className="absolute inset-0" onClick={() => setLightbox(true)} aria-label={`Open fullscreen: ${img.alt}`}>
                  <Image src={img.src} alt={img.alt} fill priority={i === 0} sizes="100vw" className="pointer-events-none object-cover" draggable={false} />
                </button>
              </li>
            ))}
          </motion.ul>
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-0.5 rounded-full bg-black/25 px-1.5 py-0.5 backdrop-blur">
            {images.map((img, i) => (
              <button key={img.src} type="button" onClick={() => setIndex(i)} className="grid h-6 min-w-6 place-items-center" aria-label={`Show image ${i + 1}`} aria-current={i === index}>
                <span className={cn("h-1.5 rounded-full bg-white transition-all", i === index ? "w-6" : "w-1.5 opacity-60")} />
              </button>
            ))}
          </div>
        </div>
      </div>

      <Lightbox images={images} index={index} onIndex={setIndex} open={lightbox} onOpenChange={setLightbox} />
    </div>
  );
}

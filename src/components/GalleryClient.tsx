"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, MapPin, Calendar, Expand } from "lucide-react";
import { galleryItems, type GalleryCategory } from "@/data/advisor";

const categories: GalleryCategory[] = [
  "All",
  "Recognition",
  "Client Moments",
  "Seminars",
  "Heritage",
];

export function GalleryClient() {
  const [selected, setSelected] = useState<GalleryCategory>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered =
    selected === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selected);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % filtered.length
    );
  }, [filtered.length]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + filtered.length) % filtered.length
    );
  }, [filtered.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (activeIndex === null) return;
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    if (activeIndex !== null) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIndex, handleNext, handlePrev]);

  const activeItem = activeIndex !== null ? filtered[activeIndex] : null;

  return (
    <div className="space-y-8">
      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-stone pb-5" role="tablist" aria-label="Filter gallery photos">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={selected === cat}
            onClick={() => {
              setSelected(cat);
              setActiveIndex(null);
            }}
            className={`rounded-sm px-4 py-2 text-sm font-medium border transition-colors ${
              selected === cat
                ? "bg-navy-900 text-ivory border-navy-900"
                : "bg-paper text-ink-secondary border-stone hover:border-gold-300 hover:text-navy-950"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Editorial Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="group heritage-card heritage-card-hover rounded-sm overflow-hidden text-left flex flex-col"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-navy-950/0 group-hover:bg-navy-950/30 transition-colors flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 rounded-sm bg-ivory/95 px-3 py-1.5 text-xs font-semibold text-navy-950">
                  <Expand className="h-3.5 w-3.5" /> View Photograph
                </span>
              </div>
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-gold-700 font-semibold mb-1.5">
                  <span>{item.category}</span>
                  <span className="tabular-nums text-ink-muted">{item.year}</span>
                </div>
                <h3 className="font-serif text-lg font-semibold text-navy-950">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary line-clamp-2">
                  {item.caption}
                </p>
              </div>
              <p className="mt-3 pt-3 border-t border-stone text-[11px] text-ink-muted flex items-center gap-1.5">
                <MapPin className="h-3 w-3 text-gold-600" />
                {item.location}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Keyboard-Accessible Lightbox */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/92 backdrop-blur-xs p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 z-10 rounded-full border border-ivory/25 bg-navy-900/90 p-2.5 text-ivory hover:border-gold-400 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>

          {filtered.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                aria-label="Previous photograph"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 rounded-full border border-ivory/25 bg-navy-900/90 p-2.5 text-ivory hover:border-gold-400 transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                aria-label="Next photograph"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 rounded-full border border-ivory/25 bg-navy-900/90 p-2.5 text-ivory hover:border-gold-400 transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div
            className="w-full max-w-4xl overflow-hidden rounded-sm bg-navy-900 border border-gold-500/35 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full bg-navy-950">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                className="object-contain"
                sizes="100vw"
              />
            </div>
            <div className="p-5 sm:p-6 text-ivory">
              <div className="flex flex-wrap items-center gap-3 text-xs text-gold-300 uppercase tracking-[0.14em] mb-1.5">
                <span>{activeItem.category}</span>
                <span>•</span>
                <span className="flex items-center gap-1 tabular-nums">
                  <Calendar className="h-3 w-3" /> {activeItem.year}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" /> {activeItem.location}
                </span>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-ivory">
                {activeItem.title}
              </h3>
              <p className="mt-2 text-sm text-ivory/75 leading-relaxed">
                {activeItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

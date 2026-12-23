"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";
import { BIRTHDAY_CONFIG } from "@/config/birthday";

export default function PhotoCollage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const photos = BIRTHDAY_CONFIG.collagePhotos;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
      }
      if (event.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, photos.length]);

  return (
    <section
      id="collage"
      className="scroll-mt-24 border-y border-[#EAE0D5] bg-[#F5EFE6]/70 py-20"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#C85A32]">
              <Images className="h-4 w-4" />
              <span>Memories Collage</span>
            </div>
            <h2 className="mt-3 font-serif text-4xl font-semibold text-[#1F1A17] sm:text-5xl">
              Moments worth celebrating
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[#6C5E54]">
              A little gallery of our favorite snapshots together. Click any
              photo to view it up close.
            </p>
          </div>
          <p className="text-xs font-medium text-[#8A7A6F]">
            {photos.length} cherished memories
          </p>
        </div>

        {/* Polaroid / Editorial Masonry Collage */}
        <div className="mt-12 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {photos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`group block w-full break-inside-avoid rounded-2xl border border-[#E7DCD0] bg-[#FFFDF9] p-3.5 pb-5 text-left shadow-md shadow-[#3A281C]/6 transition duration-300 hover:z-10 hover:rotate-0 hover:-translate-y-1 hover:shadow-xl ${photo.rotation}`}
            >
              <div className="overflow-hidden rounded-xl bg-[#F3E9DD]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="mt-3.5 flex items-baseline justify-between gap-3 px-1">
                <p className="font-serif text-lg font-medium text-[#1F1A17]">
                  {photo.caption}
                </p>
                <span className="shrink-0 text-[11px] font-semibold uppercase tracking-widest text-[#9B8A7E]">
                  {photo.date}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1A17]/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-3xl bg-[#FFFDF9] p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close photo viewer"
              className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#1F1A17]/75 text-white transition hover:bg-[#1F1A17]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative flex max-h-[70vh] items-center justify-center overflow-hidden rounded-2xl bg-[#F4ECE3]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photos[activeIndex].src}
                alt={photos[activeIndex].alt}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>

            <div className="mt-4 flex items-center justify-between gap-4 px-2 pb-1">
              <div>
                <p className="font-serif text-2xl font-semibold text-[#1F1A17]">
                  {photos[activeIndex].caption}
                </p>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A7A6F]">
                  {photos[activeIndex].date} · Photo {activeIndex + 1} of{" "}
                  {photos.length}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex - 1 + photos.length) % photos.length)
                  }
                  aria-label="Previous photo"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DFD2C3] text-[#1F1A17] transition hover:border-[#C85A32] hover:text-[#C85A32]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((activeIndex + 1) % photos.length)}
                  aria-label="Next photo"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DFD2C3] text-[#1F1A17] transition hover:border-[#C85A32] hover:text-[#C85A32]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

"use client";

import { useRef, useState } from "react";
import { ArrowDown, Camera, PartyPopper, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";
import { BIRTHDAY_CONFIG } from "@/config/birthday";

export default function HeroSection() {
  const [heroImageSrc, setHeroImageSrc] = useState(BIRTHDAY_CONFIG.heroPhoto.src);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleCelebrate = () => {
    confetti({
      particleCount: 70,
      spread: 68,
      origin: { y: 0.6 },
      colors: ["#C85A32", "#D99B26", "#4A6B5D", "#F4C2A1", "#E8A96B"],
    });
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setHeroImageSrc(objectUrl);
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-24 pb-20 sm:pt-28 sm:pb-28"
    >
      {/* Subtle warm radial glow accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#F3D8C7]/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-[#F5E4C3]/50 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column — Personalized Birthday Greeting */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E5D7C8] bg-[#FFFDF9] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#C85A32] shadow-xs">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{BIRTHDAY_CONFIG.birthdayDate}</span>
            </div>

            <h1 className="mt-6 font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-[#1F1A17] sm:text-6xl lg:text-7xl">
              {BIRTHDAY_CONFIG.heroHeadline}
            </h1>

            <p className="mt-3 font-serif text-xl italic text-[#8B6A55] sm:text-2xl">
              {BIRTHDAY_CONFIG.ageOrMilestone}
            </p>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5C4F46] sm:text-lg">
              {BIRTHDAY_CONFIG.heroSubheadline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#dining"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#C85A32] px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#C85A32]/20 transition hover:-translate-y-0.5 hover:bg-[#A64623]"
              >
                <span>Plan Your Birthday</span>
                <ArrowDown className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={handleCelebrate}
                className="inline-flex items-center gap-2 rounded-full border border-[#DFD2C3] bg-[#FFFDF9] px-6 py-3.5 text-sm font-semibold text-[#1F1A17] transition hover:border-[#C85A32]/50 hover:bg-[#FDF4EC]"
              >
                <PartyPopper className="h-4 w-4 text-[#D99B26]" />
                <span>Pop Confetti</span>
              </button>
            </div>

            <div className="mt-10 flex items-center gap-6 border-t border-[#E8DED2] pt-6 text-xs font-medium uppercase tracking-[0.14em] text-[#7A6B60]">
              <span>01 · Eat in CDMX</span>
              <span>02 · Pick 1 of 3 Gifts</span>
              <span>03 · Afternoon Plan</span>
            </div>
          </div>

          {/* Right Column — Dedicated Landing Page Photo Frame */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-md lg:max-w-lg">
              {/* Decorative offset frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2.5rem] border border-[#DFC9B4] bg-gradient-to-br from-[#F7E8DA]/60 to-transparent -rotate-2"
              />

              <div className="relative overflow-hidden rounded-[2rem] border border-[#E8DED2] bg-[#FFFDF9] p-3.5 shadow-xl shadow-[#3B281B]/10">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] bg-[#F4E7DA]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={heroImageSrc}
                    alt={BIRTHDAY_CONFIG.heroPhoto.alt}
                    className="h-full w-full object-cover"
                  />

                  {/* Subtle floating badge */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 rounded-2xl border border-white/60 bg-[#FFFDF9]/88 px-4 py-3 backdrop-blur-md">
                    <div>
                      <p className="font-serif text-lg font-semibold leading-tight text-[#1F1A17]">
                        {BIRTHDAY_CONFIG.fullName}
                      </p>
                      <p className="text-xs text-[#6C5E54]">
                        {BIRTHDAY_CONFIG.heroPhoto.caption}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E4D6C7] bg-white px-3 py-1.5 text-xs font-semibold text-[#5C4F46] transition hover:border-[#C85A32] hover:text-[#C85A32]"
                      title="Preview a photo from your device"
                    >
                      <Camera className="h-3.5 w-3.5" />
                      <span>Preview Photo</span>
                    </button>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                      aria-label="Preview a custom hero portrait photo"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { Check, Sparkles } from "lucide-react";
import { BIRTHDAY_CONFIG, GiftOption } from "@/config/birthday";
import HeroSection from "./HeroSection";
import RestaurantSelector, { SelectedRestaurant } from "./RestaurantSelector";
import GiftSelector from "./GiftSelector";
import AfternoonPlanner from "./AfternoonPlanner";
import PhotoCollage from "./PhotoCollage";
import BirthdaySummary from "./BirthdaySummary";

export default function BirthdayExperience() {
  const [selectedRestaurant, setSelectedRestaurant] =
    useState<SelectedRestaurant | null>(null);
  const [selectedGift, setSelectedGift] = useState<GiftOption | null>(null);
  const [afternoonActivity, setAfternoonActivity] = useState<string>("");
  const [afternoonTime, setAfternoonTime] = useState<string>("3:00 PM");

  const completedCount =
    (selectedRestaurant ? 1 : 0) +
    (selectedGift ? 1 : 0) +
    (afternoonActivity.trim() ? 1 : 0);

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#1F1A17]">
      {/* Sticky Minimal Top Navigation + Progress */}
      <header className="sticky top-0 z-40 border-b border-[#EAE0D5]/80 bg-[#FAF6F0]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5 lg:px-8">
          <a
            href="#hero"
            className="flex items-center gap-2 font-serif text-xl font-semibold text-[#1F1A17]"
          >
            <Sparkles className="h-4 w-4 text-[#C85A32]" />
            <span>{BIRTHDAY_CONFIG.personName}&apos;s Day</span>
          </a>

          <nav className="hidden items-center gap-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#6C5E54] md:flex">
            <a
              href="#dining"
              className="flex items-center gap-1.5 transition hover:text-[#C85A32]"
            >
              {selectedRestaurant && (
                <Check className="h-3.5 w-3.5 text-[#4A6B5D]" />
              )}
              <span>CDMX Dining</span>
            </a>
            <a
              href="#gift"
              className="flex items-center gap-1.5 transition hover:text-[#C85A32]"
            >
              {selectedGift && <Check className="h-3.5 w-3.5 text-[#4A6B5D]" />}
              <span>Gift</span>
            </a>
            <a
              href="#afternoon"
              className="flex items-center gap-1.5 transition hover:text-[#C85A32]"
            >
              {afternoonActivity.trim() && (
                <Check className="h-3.5 w-3.5 text-[#4A6B5D]" />
              )}
              <span>Afternoon</span>
            </a>
            <a href="#collage" className="transition hover:text-[#C85A32]">
              Collage
            </a>
          </nav>

          <a
            href="#confirm"
            className="inline-flex items-center gap-2 rounded-full border border-[#E4D6C7] bg-[#FFFDF9] px-4 py-1.5 text-xs font-semibold text-[#1F1A17] transition hover:border-[#C85A32] hover:text-[#C85A32]"
          >
            <span>{completedCount}/3 Ready</span>
          </a>
        </div>
      </header>

      <main>
        <HeroSection />
        <RestaurantSelector
          selected={selectedRestaurant}
          onSelect={setSelectedRestaurant}
        />
        <GiftSelector selected={selectedGift} onSelect={setSelectedGift} />
        <AfternoonPlanner
          activity={afternoonActivity}
          preferredTime={afternoonTime}
          onActivityChange={setAfternoonActivity}
          onTimeChange={setAfternoonTime}
        />
        <PhotoCollage />
        <BirthdaySummary
          restaurant={selectedRestaurant}
          gift={selectedGift}
          afternoonActivity={afternoonActivity}
          afternoonTime={afternoonTime}
        />
      </main>
    </div>
  );
}

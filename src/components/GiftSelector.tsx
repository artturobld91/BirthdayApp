"use client";

import { Check, Gift } from "lucide-react";
import { BIRTHDAY_CONFIG, GiftOption } from "@/config/birthday";

interface GiftSelectorProps {
  selected: GiftOption | null;
  onSelect: (gift: GiftOption) => void;
}

export default function GiftSelector({ selected, onSelect }: GiftSelectorProps) {
  return (
    <section
      id="gift"
      className="scroll-mt-24 border-y border-[#EAE0D5] bg-[#F5EFE6]/70 py-20"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#B87D14]">
            <Gift className="h-4 w-4" />
            <span>Step 02 · Choose 1 of 3 Gifts</span>
          </div>
          <h2 className="mt-3 font-serif text-4xl font-semibold text-[#1F1A17] sm:text-5xl">
            Pick your birthday gift
          </h2>
          <p className="mt-3 text-base text-[#6C5E54]">
            Three hand-picked options, all waiting for your word. Choose the one
            that makes you smile the most.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {BIRTHDAY_CONFIG.gifts.slice(0, 3).map((gift, index) => {
            const isSelected = selected?.id === gift.id;
            return (
              <button
                key={gift.id}
                type="button"
                onClick={() => onSelect(gift)}
                className={`group relative flex flex-col overflow-hidden rounded-[2rem] border text-left transition duration-200 ${
                  isSelected
                    ? "border-[#D99B26] bg-[#FFFDF9] ring-2 ring-[#D99B26]/30 shadow-xl shadow-[#D99B26]/12"
                    : "border-[#E6DACB] bg-[#FFFDF9] hover:-translate-y-1.5 hover:border-[#D9B882] hover:shadow-lg"
                }`}
              >
                {/* Gift Visual */}
                <div className="relative h-52 w-full overflow-hidden bg-[#F5ECE0]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={gift.image}
                    alt={gift.title}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-[#FFFDF9]/90 px-3 py-1 text-xs font-semibold text-[#1F1A17] backdrop-blur-sm">
                    <span>Option 0{index + 1}</span>
                    <span className="text-[#C85A32]">·</span>
                    <span className="text-[#6C5E54]">{gift.tag}</span>
                  </div>

                  {isSelected && (
                    <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#D99B26] text-white shadow-md">
                      <Check className="h-5 w-5" />
                    </div>
                  )}
                </div>

                {/* Gift Content */}
                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xl" aria-hidden="true">
                        {gift.emoji}
                      </span>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B87D14]">
                        {gift.subtitle}
                      </p>
                    </div>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-[#1F1A17]">
                      {gift.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#5C4F46]">
                      {gift.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#EFE6DC] pt-4">
                    <span
                      className={`text-xs font-bold uppercase tracking-[0.14em] ${
                        isSelected ? "text-[#B87D14]" : "text-[#8A7A6F]"
                      }`}
                    >
                      {isSelected ? "Selected Gift" : "Select This Gift"}
                    </span>
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full border transition ${
                        isSelected
                          ? "border-[#D99B26] bg-[#D99B26] text-white"
                          : "border-[#DFD2C3] text-transparent"
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

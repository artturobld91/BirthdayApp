"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Gift,
  Loader2,
  MailCheck,
  Send,
  Sun,
  Utensils,
} from "lucide-react";
import confetti from "canvas-confetti";
import { BIRTHDAY_CONFIG, GiftOption } from "@/config/birthday";
import { SelectedRestaurant } from "./RestaurantSelector";

interface BirthdaySummaryProps {
  restaurant: SelectedRestaurant | null;
  gift: GiftOption | null;
  afternoonActivity: string;
  afternoonTime: string;
}

interface NotifyResponse {
  success?: boolean;
  demoMode?: boolean;
  recipient?: string;
  subject?: string;
  previewText?: string;
  message?: string;
  error?: string;
}

export default function BirthdaySummary({
  restaurant,
  gift,
  afternoonActivity,
  afternoonTime,
}: BirthdaySummaryProps) {
  const [personalNote, setPersonalNote] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [result, setResult] = useState<NotifyResponse | null>(null);

  const isComplete = Boolean(
    restaurant && gift && afternoonActivity.trim().length > 0
  );

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMessage(null);

    if (!isComplete || !restaurant || !gift) {
      setErrorMessage(
        "Please complete all three choices above (Mexico City restaurant, gift, and afternoon activity) before sending."
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          restaurantName: restaurant.name,
          restaurantNeighborhood: restaurant.neighborhood,
          restaurantCuisine: restaurant.cuisine,
          isCustomRestaurant: restaurant.isCustom,
          giftTitle: gift.title,
          giftSubtitle: gift.subtitle,
          afternoonActivity: afternoonActivity.trim(),
          afternoonTime,
          personalNote: personalNote.trim(),
        }),
      });

      const data = (await response.json()) as NotifyResponse;
      if (!response.ok || !data.success) {
        setErrorMessage(
          data.error || "Something went wrong while sending your selections."
        );
        return;
      }

      setResult(data);
      confetti({
        particleCount: 110,
        spread: 85,
        origin: { y: 0.65 },
        colors: ["#C85A32", "#D99B26", "#4A6B5D", "#F4C2A1", "#FFFDF9"],
      });
    } catch {
      setErrorMessage("Network error while sending your birthday plan. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="confirm" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2.25rem] border border-[#E6DACB] bg-[#FFFDF9] shadow-xl shadow-[#3B281B]/8">
          {/* Ticket Header */}
          <div className="bg-[#1F1A17] px-8 py-8 text-[#FAF6F0] sm:px-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E6A756]">
              Official Birthday Itinerary
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
              Review &amp; Send Your Birthday Plan
            </h2>
            <p className="mt-2 text-sm text-[#D6C9BE]">
              Once you confirm, an email notification with all your choices will
              be sent right away so everything can be reserved for you.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-8 sm:p-10">
            {/* Summary Rows */}
            <div className="grid gap-4 sm:grid-cols-3">
              {/* Restaurant */}
              <div
                className={`rounded-2xl border p-5 ${
                  restaurant
                    ? "border-[#E6D5C6] bg-[#FAF6F0]"
                    : "border-dashed border-[#DFD2C3] bg-white"
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C85A32]">
                  <Utensils className="h-3.5 w-3.5" />
                  <span>CDMX Dining</span>
                </div>
                {restaurant ? (
                  <div className="mt-3">
                    <p className="font-serif text-xl font-semibold text-[#1F1A17]">
                      {restaurant.name}
                    </p>
                    <p className="mt-1 text-xs text-[#6C5E54]">
                      {restaurant.neighborhood}
                    </p>
                  </div>
                ) : (
                  <a
                    href="#dining"
                    className="mt-3 inline-block text-sm font-medium text-[#A64623] underline underline-offset-4"
                  >
                    Pick a restaurant →
                  </a>
                )}
              </div>

              {/* Gift */}
              <div
                className={`rounded-2xl border p-5 ${
                  gift
                    ? "border-[#E6D5C6] bg-[#FAF6F0]"
                    : "border-dashed border-[#DFD2C3] bg-white"
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B87D14]">
                  <Gift className="h-3.5 w-3.5" />
                  <span>Birthday Gift</span>
                </div>
                {gift ? (
                  <div className="mt-3">
                    <p className="font-serif text-xl font-semibold text-[#1F1A17]">
                      {gift.title}
                    </p>
                    <p className="mt-1 text-xs text-[#6C5E54]">{gift.subtitle}</p>
                  </div>
                ) : (
                  <a
                    href="#gift"
                    className="mt-3 inline-block text-sm font-medium text-[#B87D14] underline underline-offset-4"
                  >
                    Choose 1 of 3 gifts →
                  </a>
                )}
              </div>

              {/* Afternoon */}
              <div
                className={`rounded-2xl border p-5 ${
                  afternoonActivity.trim()
                    ? "border-[#E6D5C6] bg-[#FAF6F0]"
                    : "border-dashed border-[#DFD2C3] bg-white"
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4A6B5D]">
                  <Sun className="h-3.5 w-3.5" />
                  <span>Afternoon</span>
                </div>
                {afternoonActivity.trim() ? (
                  <div className="mt-3">
                    <p className="line-clamp-3 text-sm font-medium text-[#1F1A17]">
                      {afternoonActivity}
                    </p>
                    <p className="mt-1.5 text-xs text-[#6C5E54]">
                      Time: {afternoonTime}
                    </p>
                  </div>
                ) : (
                  <a
                    href="#afternoon"
                    className="mt-3 inline-block text-sm font-medium text-[#4A6B5D] underline underline-offset-4"
                  >
                    Add afternoon plan →
                  </a>
                )}
              </div>
            </div>

            {/* Optional Personal Note */}
            <div className="mt-6">
              <label
                htmlFor="personal-note"
                className="block text-xs font-bold uppercase tracking-[0.14em] text-[#6C5E54]"
              >
                Any Extra Requests or Note? (Optional)
              </label>
              <input
                id="personal-note"
                type="text"
                value={personalNote}
                onChange={(e) => setPersonalNote(e.target.value)}
                placeholder="e.g. Dress code idea, cake flavor, or anything else you'd love..."
                className="mt-2 w-full rounded-xl border border-[#DFD2C3] bg-[#FAF6F0]/50 px-4 py-3 text-sm text-[#1F1A17] placeholder:text-[#9D8E83] outline-none transition focus:border-[#C85A32] focus:bg-white"
              />
            </div>

            {errorMessage && (
              <div className="mt-5 rounded-2xl border border-[#E8B4A0] bg-[#FFF2EC] px-4 py-3 text-sm text-[#9E3A1B]">
                {errorMessage}
              </div>
            )}

            {/* Confirmation / Success Banner */}
            {result?.success && (
              <div className="mt-6 rounded-2xl border border-[#B7D1C2] bg-[#EDF5F0] p-5 text-[#223E31]">
                <div className="flex items-start gap-3">
                  <MailCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#4A6B5D]" />
                  <div className="w-full">
                    <p className="font-semibold">{result.message}</p>
                    <p className="mt-1 text-xs text-[#3C5C4E]">
                      Recipient: <span className="font-semibold">{result.recipient}</span>
                    </p>
                    {result.demoMode && result.previewText && (
                      <details className="mt-3 rounded-xl border border-[#C6DBD0] bg-white/80 p-3 text-xs text-[#3A4A42]">
                        <summary className="cursor-pointer font-semibold">
                          Preview notification email content (configure .env.local to send live emails)
                        </summary>
                        <pre className="mt-2 whitespace-pre-wrap font-mono text-[11px] leading-relaxed">
                          {result.previewText}
                        </pre>
                      </details>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#EFE6DC] pt-6 sm:flex-row">
              <div className="flex items-center gap-2 text-xs text-[#6C5E54]">
                <CheckCircle2
                  className={`h-4 w-4 ${
                    isComplete ? "text-[#4A6B5D]" : "text-[#C5B8AC]"
                  }`}
                />
                <span>
                  {isComplete
                    ? "All 3 birthday selections ready to send!"
                    : "Complete all 3 steps above to unlock sending"}
                </span>
              </div>

              <button
                type="submit"
                disabled={!isComplete || isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#C85A32] px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-[#C85A32]/20 transition hover:-translate-y-0.5 hover:bg-[#A64623] disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:translate-y-0 sm:w-auto"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending Notification...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send My Birthday Choices</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        <footer className="mt-12 text-center font-serif text-lg italic text-[#7D6D62]">
          Made with love for {BIRTHDAY_CONFIG.fullName} · {BIRTHDAY_CONFIG.senderName}
        </footer>
      </div>
    </section>
  );
}

"use client";

import { Clock, Sparkles, Sun } from "lucide-react";
import { BIRTHDAY_CONFIG } from "@/config/birthday";

interface AfternoonPlannerProps {
  activity: string;
  preferredTime: string;
  onActivityChange: (value: string) => void;
  onTimeChange: (value: string) => void;
}

const TIME_SLOTS = [
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "Whenever we feel like it",
];

export default function AfternoonPlanner({
  activity,
  preferredTime,
  onActivityChange,
  onTimeChange,
}: AfternoonPlannerProps) {
  return (
    <section id="afternoon" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left intro */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#4A6B5D]">
              <Sun className="h-4 w-4" />
              <span>Step 03 · Afternoon Activity</span>
            </div>
            <h2 className="mt-3 font-serif text-4xl font-semibold text-[#1F1A17] sm:text-5xl">
              How do you want to spend the afternoon?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#6C5E54]">
              Write down anything you would love to do — a museum, a walk in the
              park, shopping, a rooftop drink, or simply relaxing. You call the
              shots.
            </p>

            {/* Time Preference */}
            <div className="mt-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#5C4F46]">
                <Clock className="h-3.5 w-3.5 text-[#4A6B5D]" />
                <span>Preferred Start Time</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {TIME_SLOTS.map((slot) => {
                  const isActive = preferredTime === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => onTimeChange(slot)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                        isActive
                          ? "bg-[#4A6B5D] text-white shadow-xs"
                          : "border border-[#E5D7C8] bg-[#FFFDF9] text-[#5C4F46] hover:border-[#4A6B5D]/60"
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right interactive planner card */}
          <div className="lg:col-span-7">
            <div className="rounded-[2rem] border border-[#E8DED2] bg-[#FFFDF9] p-7 shadow-sm sm:p-8">
              <label
                htmlFor="afternoon-activity-input"
                className="block font-serif text-2xl font-semibold text-[#1F1A17]"
              >
                Your Afternoon Plan
              </label>
              <p className="mt-1 text-sm text-[#6C5E54]">
                Describe your ideal birthday afternoon below, or tap an idea to
                get started.
              </p>

              <textarea
                id="afternoon-activity-input"
                rows={4}
                value={activity}
                onChange={(e) => onActivityChange(e.target.value)}
                placeholder="e.g. Let's walk through Parque México, grab specialty coffee, and catch sunset drinks..."
                className="mt-4 w-full resize-none rounded-2xl border border-[#DFD2C3] bg-[#FAF6F0]/60 px-4 py-3.5 text-base text-[#1F1A17] placeholder:text-[#9D8E83] outline-none transition focus:border-[#4A6B5D] focus:bg-white focus:ring-2 focus:ring-[#4A6B5D]/15"
              />

              {/* Quick inspiration chips */}
              <div className="mt-6">
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#7A6B60]">
                  <Sparkles className="h-3.5 w-3.5 text-[#D99B26]" />
                  <span>CDMX Inspiration (Tap to Fill)</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {BIRTHDAY_CONFIG.afternoonIdeas.map((idea) => {
                    const isSelected = activity.trim() === idea;
                    return (
                      <button
                        key={idea}
                        type="button"
                        onClick={() => onActivityChange(idea)}
                        className={`rounded-full border px-3.5 py-2 text-left text-xs font-medium transition ${
                          isSelected
                            ? "border-[#4A6B5D] bg-[#EDF3EF] text-[#2F4A3E]"
                            : "border-[#E8DED2] bg-[#FAF6F0] text-[#5C4F46] hover:border-[#4A6B5D]/50 hover:bg-white"
                        }`}
                      >
                        {idea}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

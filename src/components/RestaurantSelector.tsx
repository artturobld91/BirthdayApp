"use client";

import { useMemo, useState } from "react";
import { Check, MapPin, PlusCircle, Utensils } from "lucide-react";
import { BIRTHDAY_CONFIG, RestaurantOption } from "@/config/birthday";

export interface SelectedRestaurant {
  id: string;
  name: string;
  neighborhood: string;
  cuisine: string;
  isCustom?: boolean;
}

interface RestaurantSelectorProps {
  selected: SelectedRestaurant | null;
  onSelect: (restaurant: SelectedRestaurant) => void;
}

export default function RestaurantSelector({
  selected,
  onSelect,
}: RestaurantSelectorProps) {
  const [activeNeighborhood, setActiveNeighborhood] = useState<string>("All");
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [customName, setCustomName] = useState("");
  const [customNeighborhood, setCustomNeighborhood] = useState("Roma Norte");

  const neighborhoods = useMemo(() => {
    const unique = Array.from(
      new Set(BIRTHDAY_CONFIG.restaurants.map((r) => r.neighborhood))
    );
    return ["All", ...unique];
  }, []);

  const filteredRestaurants = useMemo(() => {
    if (activeNeighborhood === "All") return BIRTHDAY_CONFIG.restaurants;
    return BIRTHDAY_CONFIG.restaurants.filter(
      (r) => r.neighborhood === activeNeighborhood
    );
  }, [activeNeighborhood]);

  const handleSelectCurated = (restaurant: RestaurantOption) => {
    setShowCustomForm(false);
    onSelect({
      id: restaurant.id,
      name: restaurant.name,
      neighborhood: restaurant.neighborhood,
      cuisine: restaurant.cuisine,
      isCustom: false,
    });
  };

  const handleCustomConfirm = () => {
    if (!customName.trim()) return;
    onSelect({
      id: "custom-cdmx",
      name: customName.trim(),
      neighborhood: customNeighborhood.trim() || "Mexico City",
      cuisine: "Custom CDMX Pick",
      isCustom: true,
    });
  };

  return (
    <section id="dining" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#C85A32]">
              <Utensils className="h-4 w-4" />
              <span>Step 01 · Mexico City Dining</span>
            </div>
            <h2 className="mt-3 font-serif text-4xl font-semibold text-[#1F1A17] sm:text-5xl">
              Where should we eat in Mexico City?
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[#6C5E54]">
              Pick one of these favorite CDMX spots — or suggest any restaurant in
              the city you have been craving.
            </p>
          </div>

          {/* Neighborhood filter pills */}
          <div className="flex flex-wrap gap-2">
            {neighborhoods.map((hood) => {
              const isActive = activeNeighborhood === hood;
              return (
                <button
                  key={hood}
                  type="button"
                  onClick={() => setActiveNeighborhood(hood)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    isActive
                      ? "bg-[#1F1A17] text-[#FAF6F0] shadow-xs"
                      : "border border-[#E5D7C8] bg-[#FFFDF9] text-[#5C4F46] hover:border-[#C85A32]/60"
                  }`}
                >
                  {hood}
                </button>
              );
            })}
          </div>
        </div>

        {/* Curated Restaurant Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredRestaurants.map((restaurant) => {
            const isSelected = selected?.id === restaurant.id;
            return (
              <button
                key={restaurant.id}
                type="button"
                onClick={() => handleSelectCurated(restaurant)}
                className={`group relative flex flex-col justify-between rounded-3xl border p-6 text-left transition duration-200 ${
                  isSelected
                    ? "border-[#C85A32] bg-[#FFF8F3] ring-2 ring-[#C85A32]/25 shadow-lg shadow-[#C85A32]/10"
                    : "border-[#E8DED2] bg-[#FFFDF9] hover:-translate-y-1 hover:border-[#D5BFA9] hover:shadow-md"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#F5ECE2] px-2.5 py-1 text-[11px] font-semibold text-[#6E5341]">
                      <MapPin className="h-3 w-3 text-[#C85A32]" />
                      {restaurant.neighborhood}
                    </span>
                    <span className="text-xs font-semibold text-[#8A7A6F]">
                      {restaurant.priceTier}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-semibold text-[#1F1A17]">
                    {restaurant.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#C85A32]">
                    {restaurant.cuisine}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C4F46]">
                    {restaurant.highlight}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#EFE6DC] pt-4">
                  <span className="text-xs italic text-[#7D6E63]">
                    {restaurant.vibe}
                  </span>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition ${
                      isSelected
                        ? "bg-[#C85A32] text-white"
                        : "border border-[#DFD2C3] text-transparent group-hover:border-[#C85A32]/50"
                    }`}
                  >
                    <Check className="h-4 w-4" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Custom Mexico City Restaurant Option */}
        <div className="mt-7 rounded-3xl border border-dashed border-[#D7C6B5] bg-[#FFFDF9]/80 p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F5EAE0] text-[#C85A32]">
                <PlusCircle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#1F1A17]">
                  Have another Mexico City restaurant in mind?
                </h3>
                <p className="text-sm text-[#6C5E54]">
                  Enter any favorite spot in CDMX — tacos, omakase, brunch, or fine dining.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowCustomForm((prev) => !prev)}
              className="self-start rounded-full border border-[#DFD2C3] bg-white px-5 py-2.5 text-xs font-semibold text-[#1F1A17] transition hover:border-[#C85A32] hover:text-[#C85A32] sm:self-auto"
            >
              {showCustomForm ? "Hide Custom Spot" : "Suggest Another Spot"}
            </button>
          </div>

          {showCustomForm && (
            <div className="mt-5 grid gap-4 border-t border-[#EFE6DC] pt-5 sm:grid-cols-12">
              <div className="sm:col-span-5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#6C5E54]">
                  Restaurant Name
                </label>
                <input
                  type="text"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder="e.g. Quintonil, El Huequito, Sartoria..."
                  className="mt-1.5 w-full rounded-xl border border-[#DFD2C3] bg-white px-4 py-2.5 text-sm text-[#1F1A17] outline-none transition focus:border-[#C85A32]"
                />
              </div>
              <div className="sm:col-span-4">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#6C5E54]">
                  Colonia / Neighborhood
                </label>
                <input
                  type="text"
                  value={customNeighborhood}
                  onChange={(e) => setCustomNeighborhood(e.target.value)}
                  placeholder="e.g. Polanco, Roma Norte, Juárez..."
                  className="mt-1.5 w-full rounded-xl border border-[#DFD2C3] bg-white px-4 py-2.5 text-sm text-[#1F1A17] outline-none transition focus:border-[#C85A32]"
                />
              </div>
              <div className="flex items-end sm:col-span-3">
                <button
                  type="button"
                  onClick={handleCustomConfirm}
                  disabled={!customName.trim()}
                  className="w-full rounded-xl bg-[#1F1A17] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#C85A32] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Use This Spot
                </button>
              </div>
            </div>
          )}

          {selected?.isCustom && (
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#FFF2E8] px-4 py-1.5 text-xs font-semibold text-[#A64623]">
              <Check className="h-3.5 w-3.5" />
              <span>
                Selected custom spot: {selected.name} ({selected.neighborhood})
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

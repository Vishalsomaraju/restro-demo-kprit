import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Leaf,
  Fish,
  Sparkles,
  Calendar,
} from "lucide-react";
import { vegMenu, nonVegMenu, eventsData } from "./data/menuData";

const featuredDishes = [
  nonVegMenu[0], // Chilled East Coast Oysters
  vegMenu[0],    // Charred Burrata & Heirloom Tomato
  nonVegMenu[4], // Charred Spanish Octopus
  vegMenu[5],    // Truffle Cacio e Pepe Tagliolini
  nonVegMenu[7], // Butter-Poached Maine Lobster Tail
  vegMenu[10],   // Miso-Glazed Cauliflower Steak
];

function Home() {
  const [slideIndex, setSlideIndex] = useState(0);

  const visibleCount = 3;
  const maxIndex = Math.max(0, featuredDishes.length - visibleCount);

  const handlePrev = () => {
    setSlideIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const visibleDishes = featuredDishes.slice(slideIndex, slideIndex + visibleCount);

  return (
    <div className="bg-[#f3f1e7] text-[#1a1a1a]">
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 pt-6 pb-16 sm:px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-2xl border border-[#1a1a1a]/12 bg-[#1a1a1a]">
          <img
            src="https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=1600&q=85"
            alt="Chilled oysters and champagne at Coral Cove"
            className="h-[72vh] min-h-[500px] max-h-[720px] w-full object-cover opacity-65"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/85 via-[#1a1a1a]/30 to-[#1a1a1a]/45" />

          {/* Centerpiece Typography */}
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-[#f3f1e7]">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#f3f1e7]/35 bg-[#1a1a1a]/35 px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] backdrop-blur-sm">
              <Sparkles className="h-3 w-3" />
              <span>Coastal Culinary House</span>
            </span>

            <h1 className="font-editorial italic text-6xl sm:text-8xl lg:text-9xl font-normal tracking-tight leading-none text-[#f3f1e7]">
              Coral Cove
            </h1>

            <p className="mt-5 max-w-md text-sm sm:text-base font-light leading-relaxed text-[#f3f1e7]/90">
              Coral Cove &mdash; Restaurant of bold culinary solutions.
              <br />
              Netting fresh flavours, one dish at a time.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/veg"
                className="inline-flex items-center gap-2 rounded-full bg-[#f3f1e7] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#1a1a1a] transition-transform hover:scale-[1.02]"
              >
                <Leaf className="h-3.5 w-3.5" />
                <span>Veg Menu (20)</span>
              </Link>
              <Link
                to="/nonveg"
                className="inline-flex items-center gap-2 rounded-full border border-[#f3f1e7]/60 bg-[#1a1a1a]/30 px-6 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#f3f1e7] backdrop-blur-sm transition-colors hover:bg-[#f3f1e7] hover:text-[#1a1a1a]"
              >
                <Fish className="h-3.5 w-3.5" />
                <span>Non-Veg Menu (20)</span>
              </Link>
            </div>
          </div>

          {/* Bottom Editorial Lines */}
          <div className="absolute bottom-5 left-8 right-8 hidden sm:flex items-center justify-between gap-4">
            <div className="h-[1px] flex-1 bg-[#f3f1e7]/35" />
            <span className="text-[10px] uppercase tracking-[0.24em] text-[#f3f1e7]/75">
              40 Curated Plates &bull; Seasonal Sourcing
            </span>
            <div className="h-[1px] flex-1 bg-[#f3f1e7]/35" />
          </div>
        </div>
      </section>

      {/* Curated Highlights Carousel */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between border-b border-[#1a1a1a]/14 pb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#5e5b54]">
              Seasonal Selection
            </p>
            <h2 className="mt-2 text-3xl sm:text-5xl font-normal tracking-tight">
              Signature{" "}
              <span className="font-editorial italic font-normal">creations</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous dishes"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#1a1a1a] text-[#1a1a1a] transition-colors hover:bg-[#1a1a1a] hover:text-[#f3f1e7] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next dishes"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#1a1a1a] text-[#1a1a1a] transition-colors hover:bg-[#1a1a1a] hover:text-[#f3f1e7] cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {visibleDishes.map((dish) => {
            const isVeg = dish.id.startsWith("v-");
            return (
              <Link
                key={dish.id}
                to={isVeg ? "/veg" : "/nonveg"}
                className="group block"
              >
                <div className="overflow-hidden rounded-xl border border-[#1a1a1a]/12 bg-[#ebe8dc]">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#5e5b54]">
                      {dish.category} &bull; {isVeg ? "Vegetarian" : "Non-Veg"}
                    </span>
                    <h3 className="mt-1 text-lg font-medium tracking-tight text-[#1a1a1a] group-hover:underline">
                      {dish.name}
                    </h3>
                  </div>
                  <span className="text-base font-medium tabular-nums">
                    ${dish.price}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* About Our Restaurant Editorial Split */}
      <section className="border-y border-[#1a1a1a]/14 bg-[#ebe8dc]/55">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#1a1a1a]/12">
                <img
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85"
                  alt="Warm sunlit interior of Coral Cove restaurant"
                  className="h-[420px] w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 lg:pl-6 space-y-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[#5e5b54]">
                Philosophy
              </p>
              <h2 className="text-4xl sm:text-5xl font-normal tracking-tight leading-[1.1]">
                About{" "}
                <span className="font-editorial italic font-normal">
                  our restaurant
                </span>
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#5e5b54]">
                Freshness is paramount. Our chefs source local, seasonal harvest alongside sustainable fish and shellfish, ensuring uncompromising quality and depth of flavour. To honour diverse palates, our kitchen crafts an equal 20-dish botanical repertoire alongside 20 coastal &amp; wood-fired classics.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/aboutus"
                  className="inline-flex items-center gap-2 rounded-full border border-[#1a1a1a] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#1a1a1a] transition-colors hover:bg-[#1a1a1a] hover:text-[#f3f1e7]"
                >
                  <span>Our Story</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Restaurant Events */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[#5e5b54]">
              Gatherings
            </p>
            <h2 className="text-4xl sm:text-5xl font-normal tracking-tight leading-[1.1]">
              Coral Cove
              <br />
              <span className="font-editorial italic font-normal">
                restaurant events
              </span>
            </h2>
            <p className="text-sm text-[#5e5b54] max-w-sm leading-relaxed">
              Intimate cellar evenings, hands-on pasta workshops, and seasonal chef tables hosted monthly.
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#1a1a1a]/14 border-y border-[#1a1a1a]/14">
            {eventsData.map((ev) => (
              <div
                key={ev.id}
                className="flex flex-col gap-5 py-7 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1.5 max-w-md">
                  <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#1a1a1a]">
                    <Calendar className="h-3.5 w-3.5 text-[#5e5b54]" />
                    <span>
                      {ev.date} &nbsp;/&nbsp; {ev.title} &nbsp;/&nbsp; {ev.price}
                    </span>
                  </div>
                  <p className="text-sm text-[#5e5b54] leading-relaxed">
                    {ev.description}
                  </p>
                </div>

                <span className="shrink-0 self-start sm:self-center rounded-full border border-[#1a1a1a]/25 px-5 py-2 text-xs font-medium tracking-wide text-[#1a1a1a]">
                  {ev.price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;

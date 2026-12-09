import React from "react";
import {
  Award,
  ChefHat,
  Compass,
  Wine,
  MapPin,
  Clock,
} from "lucide-react";

const pillars = [
  {
    icon: Compass,
    title: "Coastal & Farm Sourcing",
    description:
      "Every morning begins at the harbor auction and local organic growers within forty miles of our kitchen.",
  },
  {
    icon: ChefHat,
    title: "Balanced Repertoire",
    description:
      "Equal dedication to twenty botanical plates and twenty ocean & fire classics, crafted on separate stations.",
  },
  {
    icon: Wine,
    title: "Low-Intervention Cellar",
    description:
      "Over 140 coastal whites, skin-contact macerations, and cellar-aged reds curated to elevate mineral-rich dishes.",
  },
];

const leadership = [
  {
    role: "Executive Chef",
    name: "Julian Mercer",
    note: "Formerly coastal tasting kitchens in Lisbon & San Francisco.",
  },
  {
    role: "Head of Botanicals & Pastry",
    name: "Elena Rostova",
    note: "Specializing in wood-fired produce, ferments, and citrus patisserie.",
  },
  {
    role: "Beverage Director",
    name: "Marcus Vance",
    note: "Certified sommelier focusing on maritime vineyards and aperitifs.",
  },
];

function AboutUs() {
  return (
    <div className="bg-[#f3f1e7] text-[#1a1a1a]">
      {/* Header */}
      <section className="mx-auto max-w-7xl px-6 pt-14 pb-12 lg:px-10 border-b border-[#1a1a1a]/14">
        <p className="text-xs uppercase tracking-[0.2em] text-[#5e5b54]">
          Our Story &amp; Craft
        </p>
        <h1 className="mt-3 text-4xl sm:text-6xl font-normal tracking-tight leading-[1.05]">
          About{" "}
          <span className="font-editorial italic font-normal">
            Coral Cove
          </span>
        </h1>
        <p className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-[#5e5b54]">
          Founded on the belief that coastal dining should feel effortless yet unforgettable, Coral Cove brings together raw bar precision, open-hearth cooking, and serene architectural warmth.
        </p>
      </section>

      {/* Editorial Split */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#1a1a1a]/12">
              <img
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1400&q=85"
                alt="Coral Cove dining table and linen setting"
                className="h-[440px] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#1a1a1a]/25 px-3.5 py-1 text-[11px] uppercase tracking-[0.18em] text-[#5e5b54]">
              <Award className="h-3.5 w-3.5 text-[#1a1a1a]" />
              <span>Est. 2021 &bull; Harbor Promenade</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-normal tracking-tight leading-tight">
              Bold culinary{" "}
              <span className="font-editorial italic">solutions</span>
            </h2>
            <p className="text-sm leading-relaxed text-[#5e5b54]">
              Our dining room pairs natural limestone, warm linen, and quiet hospitality. Whether you arrive for chilled oysters at the marble counter or a multi-course botanical tasting on the terrace, every plate is composed to order.
            </p>
            <div className="space-y-2.5 pt-2 text-sm text-[#1a1a1a]">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#5e5b54]" />
                <span>418 Harbor Promenade, Coastal District</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-[#5e5b54]" />
                <span>Tuesday – Sunday, 12:00 PM – 11:00 PM</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="border-y border-[#1a1a1a]/14 bg-[#ebe8dc]/55">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-[#1a1a1a]/12 bg-[#f3f1e7] p-7 space-y-4"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1a1a1a]/20 bg-[#ebe8dc]">
                    <Icon className="h-4 w-4 text-[#1a1a1a]" />
                  </div>
                  <h3 className="text-lg font-medium tracking-tight">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#5e5b54]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Culinary Leadership */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.2em] text-[#5e5b54]">
            The Kitchen
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-normal tracking-tight">
            Culinary{" "}
            <span className="font-editorial italic font-normal">
              leadership
            </span>
          </h2>
        </div>

        <div className="divide-y divide-[#1a1a1a]/14 border-y border-[#1a1a1a]/14">
          {leadership.map((person) => (
            <div
              key={person.name}
              className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-center"
            >
              <span className="sm:col-span-4 text-xs uppercase tracking-[0.16em] text-[#5e5b54]">
                {person.role}
              </span>
              <span className="sm:col-span-3 font-editorial italic text-2xl font-medium text-[#1a1a1a]">
                {person.name}
              </span>
              <span className="sm:col-span-5 text-sm text-[#5e5b54]">
                {person.note}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default AboutUs;

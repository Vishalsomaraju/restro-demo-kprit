import React, { useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import {
  Search,
  Sparkles,
  Clock,
  Flame,
  Plus,
  Check,
  Leaf,
  Utensils,
} from "lucide-react";
import { vegMenu } from "./data/menuData";
import { addToCart } from "./CartSlice";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Veg({ cartItems = [] }) {
  const dispatch = useDispatch();
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(vegMenu.map((item) => item.category)));
    return ["All", ...unique];
  }, []);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return vegMenu.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="bg-[#f3f1e7] text-[#1a1a1a] min-h-screen">
      <ToastContainer position="bottom-right" autoClose={2000} />
      {/* Header */}
      <section className="mx-auto max-w-7xl px-6 pt-14 pb-10 lg:px-10 border-b border-[#1a1a1a]/14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#1a1a1a]/25 px-3.5 py-1 text-[11px] uppercase tracking-[0.2em] text-[#5e5b54]">
              <Leaf className="h-3.5 w-3.5 text-[#1a1a1a]" />
              <span>Botanical &amp; Seasonal &bull; 20 Plates</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-normal tracking-tight leading-[1.05]">
              Vegetarian{" "}
              <span className="font-editorial italic font-normal">
                repertoire
              </span>
            </h1>
            <p className="text-sm sm:text-base text-[#5e5b54] leading-relaxed">
              Crafted from local coastal farms, heirloom grains, wood-fired
              produce, and artisanal cheeses—20 plant-forward plates designed
              with equal boldness.
            </p>
          </div>

          <div className="w-full lg:w-80">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5e5b54]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes, ingredients..."
                className="w-full rounded-full border border-[#1a1a1a]/20 bg-white/55 py-2.5 pl-11 pr-4 text-sm text-[#1a1a1a] placeholder:text-[#5e5b54]/70 outline-none transition-colors focus:border-[#1a1a1a]"
              />
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? "bg-[#1a1a1a] text-[#f3f1e7]"
                    : "border border-[#1a1a1a]/20 text-[#5e5b54] hover:border-[#1a1a1a] hover:text-[#1a1a1a]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#5e5b54]">
            <Utensils className="h-3.5 w-3.5" />
            <span>
              Showing {filteredItems.length} of {vegMenu.length} plates
            </span>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((dish, index) => {
            const cartEntry = cartItems.find((item) => item.name === dish.name);
            const quantity = cartEntry ? cartEntry.quantity : 0;
            const dishNumber = String(index + 1).padStart(2, "0");

            return (
              <article
                key={dish.id}
                className="group flex flex-col justify-between rounded-2xl border border-[#1a1a1a]/12 bg-[#ebe8dc]/35 p-4 transition-colors hover:border-[#1a1a1a]/35 hover:bg-[#ebe8dc]/70"
              >
                <div>
                  <div className="relative overflow-hidden rounded-xl bg-[#e3dfd1]">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      loading="lazy"
                      className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute left-3 top-3">
                      <span className="rounded-full bg-[#f3f1e7]/92 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#1a1a1a] backdrop-blur-sm">
                        {dishNumber} &bull; {dish.category}
                      </span>
                    </div>
                    {dish.isSignature && (
                      <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#1a1a1a] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#f3f1e7]">
                        <Sparkles className="h-3 w-3" />
                        <span>Signature</span>
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-start justify-between gap-3">
                    <h2 className="text-lg font-medium tracking-tight leading-snug text-[#1a1a1a]">
                      {dish.name}
                    </h2>
                    <span className="shrink-0 text-base font-medium tabular-nums text-[#1a1a1a]">
                      ${dish.price}
                    </span>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-[#5e5b54]">
                    {dish.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#1a1a1a]/10 flex items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#5e5b54]">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{dish.prepTime}</span>
                    </span>
                    {dish.spiceLevel !== "Mild" && (
                      <span className="inline-flex items-center gap-1 text-[#1a1a1a]">
                        <Flame className="h-3.5 w-3.5" />
                        <span>{dish.spiceLevel}</span>
                      </span>
                    )}
                    <span className="text-[11px] uppercase tracking-wider">
                      {dish.tags[0]}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      dispatch(addToCart(dish));
                      toast.success(`${dish.name} added to cart successfully!`);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors cursor-pointer ${
                      quantity > 0
                        ? "bg-[#1a1a1a] text-[#f3f1e7]"
                        : "border border-[#1a1a1a]/30 text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-[#f3f1e7]"
                    }`}
                  >
                    {quantity > 0 ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>In Cart ({quantity})</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" />
                        <span>Add to Cart</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default Veg;

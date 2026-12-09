import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, ShoppingBag, House, Leaf, Drumstick } from "lucide-react";

const navItems = [
  { to: "/", label: "Home", icon: House },
  { to: "/veg", label: "Veg", icon: Leaf },
  { to: "/nonveg", label: "Non-Veg", icon: Drumstick },
  { to: "/cart", label: "Cart", icon: ShoppingBag },
];

function Navbar({ cartCount = 0 }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#f3f1e7]/90 backdrop-blur-md border-b border-[#1a1a1a]/12">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        {/* Brand */}
        <NavLink
          to="/"
          className="font-editorial italic text-2xl sm:text-3xl font-medium tracking-tight text-[#1a1a1a] hover:opacity-75 transition-opacity"
        >
          Coral Cove
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `relative flex items-center gap-2 text-xs uppercase tracking-[0.16em] transition-colors py-1 ${
                    isActive
                      ? "text-[#1a1a1a] font-medium after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1px] after:bg-[#1a1a1a]"
                      : "text-[#5e5b54] hover:text-[#1a1a1a]"
                  }`
                }
              >
                <Icon size={15} strokeWidth={1.7} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          {/* Cart */}
          <Link
            to="/cart"
            aria-label={`View cart (${cartCount} items)`}
            className="inline-flex items-center gap-2 rounded-full border border-[#1a1a1a]/25 bg-[#ebe8dc]/60 px-3.5 py-2 text-xs font-medium text-[#1a1a1a] transition-colors hover:bg-[#1a1a1a] hover:text-[#f3f1e7]"
          >
            <ShoppingBag size={15} strokeWidth={1.7} />
            <span className="tabular-nums">{cartCount}</span>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1a1a1a] text-[#1a1a1a] transition-colors hover:bg-[#1a1a1a] hover:text-[#f3f1e7] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#1a1a1a]/12 bg-[#f3f1e7] px-6 py-6 md:hidden">
          <nav className="flex flex-col gap-5" aria-label="Mobile">
            {navItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 text-sm uppercase tracking-[0.16em] py-1 transition-colors ${
                      isActive ? "text-[#1a1a1a] font-medium" : "text-[#5e5b54]"
                    }`
                  }
                >
                  <Icon size={17} strokeWidth={1.7} />
                  {item.label}
                  {item.to === "/cart" && cartCount > 0
                    ? ` (${cartCount})`
                    : ""}
                </NavLink>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}

export default Navbar;

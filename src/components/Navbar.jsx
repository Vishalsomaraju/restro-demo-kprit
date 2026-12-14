import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import {
  Menu,
  X,
  ShoppingBag,
  House,
  Leaf,
  Drumstick,
  Wine,
} from "lucide-react";
import "./css/navbar.css";

const navItems = [
  { to: "/", label: "Home", icon: House },
  { to: "/veg", label: "Veg", icon: Leaf },
  { to: "/nonveg", label: "Non-Veg", icon: Drumstick },
  { to: "/drinks", label: "Drinks", icon: Wine },
  { to: "/cart", label: "Cart", icon: ShoppingBag },
];

function Navbar({ cartCount = 0 }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="navbar-header">
      <div className="navbar-inner">
        <NavLink to="/" className="navbar-brand">
          Coral Cove
        </NavLink>

        <nav className="navbar-nav" aria-label="Primary">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `navbar-link ${isActive ? "is-active" : ""}`
                }
              >
                <Icon size={15} strokeWidth={1.7} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="navbar-controls">
          <Link
            to="/cart"
            aria-label={`View cart (${cartCount} items)`}
            className="navbar-cart-pill"
          >
            <ShoppingBag size={15} strokeWidth={1.7} />
            <span>{cartCount}</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="navbar-mobile-btn"
          >
            {mobileOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="navbar-drawer">
          <nav className="navbar-drawer-nav" aria-label="Mobile">
            {navItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `navbar-drawer-link ${isActive ? "is-active" : ""}`
                  }
                >
                  <Icon size={17} strokeWidth={1.7} />
                  <span>
                    {item.label}
                    {item.to === "/cart" && cartCount > 0
                      ? ` (${cartCount})`
                      : ""}
                  </span>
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

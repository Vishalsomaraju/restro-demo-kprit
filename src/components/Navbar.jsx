import React, { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import {
  Menu,
  X,
  ShoppingBag,
  House,
  Leaf,
  Drumstick,
  Wine,
  UserPlus,
  User,
} from "lucide-react";
import "./css/navbar.css";

// List of links shown in the top navigation bar and mobile menu
const navItems = [
  { to: "/", label: "Home", icon: House },
  { to: "/veg", label: "Veg", icon: Leaf },
  { to: "/nonveg", label: "Non-Veg", icon: Drumstick },
  { to: "/drinks", label: "Drinks", icon: Wine },
  { to: "/cart", label: "Cart", icon: ShoppingBag },
];

function Navbar({ cartCount = 0 }) {
  // Keeps track of whether the mobile drop-down menu is open or closed
  const [mobileOpen, setMobileOpen] = useState(false);

  // Checks browser storage to see if a user is currently signed in
  const [loggedInUser, setLoggedInUser] = useState(() =>
    JSON.parse(localStorage.getItem("loggedInUser")),
  );

  // Keeps the navbar username in sync when profile fields are edited
  useEffect(() => {
    const syncUser = () => {
      setLoggedInUser(JSON.parse(localStorage.getItem("loggedInUser")));
    };
    window.addEventListener("userUpdated", syncUser);
    return () => window.removeEventListener("userUpdated", syncUser);
  }, []);

  // Signs the user out by clearing their saved login info and refreshing the page
  function handleLogout() {
    localStorage.removeItem("loggedInUser");
    window.location.reload();
  }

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
                {item.to === "/cart" && (
                  <span className="navbar-count-badge">{cartCount}</span>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="navbar-controls">
          {loggedInUser ? (
            <>
              <Link to="/profile" className="navbar-user-pill">
                Welcome, <span>{loggedInUser.username}</span>
              </Link>
              <button onClick={handleLogout} className="navbar-cart-pill">
                <User size={15} strokeWidth={1.7} />
                <span>Sign Out</span>
              </button>
            </>
          ) : (
            <Link to="/signin" className="navbar-cart-pill">
              <UserPlus size={15} strokeWidth={1.7} />
              <span>Sign In</span>
            </Link>
          )}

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
                    {item.to === "/cart" ? ` (${cartCount})` : ""}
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

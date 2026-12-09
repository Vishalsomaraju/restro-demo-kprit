import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Clock, Phone, Mail } from "lucide-react";

const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  return (
    <footer className="border-t border-[#1a1a1a]/14 bg-[#1a1a1a] text-[#f3f1e7]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <Link
              to="/"
              className="font-editorial italic text-4xl font-normal tracking-tight text-[#f3f1e7]"
            >
              Coral Cove
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#f3f1e7]/70">
              Restaurant of bold culinary solutions. Netting fresh flavors, seasonal botanicals, and coastal craft—one dish at a time.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.18em] text-[#f3f1e7]/50">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-[#f3f1e7]/80 hover:text-[#f3f1e7] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/veg" className="text-[#f3f1e7]/80 hover:text-[#f3f1e7] transition-colors">
                  Vegetarian Menu (20)
                </Link>
              </li>
              <li>
                <Link to="/nonveg" className="text-[#f3f1e7]/80 hover:text-[#f3f1e7] transition-colors">
                  Non-Veg &amp; Seafood (20)
                </Link>
              </li>
              <li>
                <Link to="/aboutus" className="text-[#f3f1e7]/80 hover:text-[#f3f1e7] transition-colors">
                  About Our House
                </Link>
              </li>
            </ul>
          </div>

          {/* Visit & Hours */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.18em] text-[#f3f1e7]/50">
              Visit &amp; Hours
            </h3>
            <ul className="space-y-3 text-sm text-[#f3f1e7]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#f3f1e7]/55" />
                <span>418 Harbor Promenade, Coastal District</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#f3f1e7]/55" />
                <span>Tue – Sun: 12:00 PM – 11:00 PM</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#f3f1e7]/55" />
                <span>+1 (415) 890-4421</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#f3f1e7]/55" />
                <span>concierge@coralcove.dining</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#f3f1e7]/12 pt-8 text-xs text-[#f3f1e7]/50 sm:flex-row sm:items-center">
          <p>&copy; {CURRENT_YEAR} Coral Cove Culinary House. All rights reserved.</p>
          <p className="tracking-wider uppercase">Crafted with seasonal ingredients</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

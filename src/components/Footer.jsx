import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Clock, Phone, Mail } from "lucide-react";
import "./css/footer.css";

const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  return (
    <footer className="footer-root">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <Link to="/" className="footer-brand-link">
              Coral Cove
            </Link>
            <p className="footer-brand-desc">
              Restaurant of bold culinary solutions. Netting fresh flavors,
              seasonal botanicals, and coastal craft—one dish at a time.
            </p>
          </div>

          <div className="footer-col footer-nav-col">
            <h3 className="footer-heading">Explore</h3>
            <ul className="footer-list">
              <li>
                <Link to="/" className="footer-link">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/veg" className="footer-link">
                  Vegetarian Menu (20)
                </Link>
              </li>
              <li>
                <Link to="/nonveg" className="footer-link">
                  Non-Veg &amp; Seafood (20)
                </Link>
              </li>
              <li>
                <Link to="/drinks" className="footer-link">
                  Drinks &amp; Cellar (12)
                </Link>
              </li>
              <li>
                <Link to="/aboutus" className="footer-link">
                  About Our House
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-col footer-visit-col">
            <h3 className="footer-heading">Visit &amp; Hours</h3>
            <ul className="footer-visit-list">
              <li className="footer-visit-item">
                <MapPin size={16} className="footer-visit-icon" />
                <span>418 Harbor Promenade, Coastal District</span>
              </li>
              <li className="footer-visit-item">
                <Clock size={16} className="footer-visit-icon" />
                <span>Tue – Sun: 12:00 PM – 11:00 PM</span>
              </li>
              <li className="footer-visit-item">
                <Phone size={16} className="footer-visit-icon" />
                <span>+1 (415) 890-4421</span>
              </li>
              <li className="footer-visit-item">
                <Mail size={16} className="footer-visit-icon" />
                <span>concierge@coralcove.dining</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {CURRENT_YEAR} Coral Cove Culinary House. All rights reserved.</p>
          <p className="footer-bottom-tag">Crafted with seasonal ingredients</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

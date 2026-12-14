import React from "react";
import { Fish } from "lucide-react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { nonVegMenu } from "../data/menuData";
import ProductCard from "../components/ProductCard";
import "./css/nonveg.css";

function NonVeg({ cartItems = [] }) {
  return (
    <div className="menu-page">
      <ToastContainer position="bottom-right" autoClose={2000} />

      <section className="menu-header">
        <div className="menu-intro">
          <div className="menu-eyebrow">
            <Fish size={14} className="menu-eyebrow-icon" />
            <span>
              Raw Bar, Ocean &amp; Fire &bull; {nonVegMenu.length} Plates
            </span>
          </div>
          <h1 className="menu-title">
            Non-Veg &amp; <span className="menu-title-italic">seafood</span>
          </h1>
          <p className="menu-subtitle">
            Line-caught fish, chilled east coast shellfish, handmade coastal
            pastas, and dry-aged cuts seared over white oak.
          </p>
        </div>
      </section>

      <section className="menu-grid-section">
        <div className="menu-grid">
          {nonVegMenu.map((dish, index) => (
            <ProductCard
              key={dish.id}
              item={dish}
              index={index}
              cartItems={cartItems}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default NonVeg;

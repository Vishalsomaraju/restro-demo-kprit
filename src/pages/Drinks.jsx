import React from "react";
import { Wine } from "lucide-react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { drinksMenu } from "../data/menuData";
import ProductCard from "../components/ProductCard";
import "./css/drinks.css";

function Drinks({ cartItems = [] }) {
  return (
    <div className="menu-page">
      <ToastContainer position="bottom-right" autoClose={2000} />

      <section className="menu-header">
        <div className="menu-intro">
          <div className="menu-eyebrow">
            <Wine size={14} className="menu-eyebrow-icon" />
            <span>
              Cellar, Bar &amp; Botanicals &bull; {drinksMenu.length} Pours
            </span>
          </div>
          <h1 className="menu-title">
            Drinks &amp; <span className="menu-title-italic">cellar</span>
          </h1>
          <p className="menu-subtitle">
            Signature coastal cocktails, zero-proof botanical infusions,
            maritime wines by the glass, and single-origin espresso pairings.
          </p>
        </div>
      </section>

      <section className="menu-grid-section">
        <div className="menu-grid">
          {drinksMenu.map((drink, index) => (
            <ProductCard
              key={drink.id}
              item={drink}
              index={index}
              cartItems={cartItems}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Drinks;

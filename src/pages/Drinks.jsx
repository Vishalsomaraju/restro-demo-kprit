import React from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { drinksMenu } from "../data/menuData";
import ProductCard from "../components/ProductCard";
import { useStaggerReveal } from "../lib/useStaggerReveal";
import "./css/drinks.css";

function Drinks({ cartItems = [] }) {
  const [gridRef, isVisible] = useStaggerReveal();

  return (
    <div className="menu-page">
      <ToastContainer position="bottom-right" autoClose={2000} />

      <section ref={gridRef} className="menu-grid-section">
        {/* Loops through every drink in a 12-column responsive grid */}
        <div className="menu-grid">
          {drinksMenu.map((drink, index) => (
            <div
              key={drink.id}
              style={{ "--stagger": Math.min(index, 8) }}
              className={`menu-grid-item reveal-item ${isVisible ? "is-visible" : ""}`}
            >
              <ProductCard item={drink} index={index} cartItems={cartItems} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Drinks;

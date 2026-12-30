import React from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { nonVegMenu } from "../data/menuData";
import ProductCard from "../components/ProductCard";
import { useStaggerReveal } from "../lib/useStaggerReveal";
import "./css/nonveg.css";

function NonVeg({ cartItems = [] }) {
  const [gridRef, isVisible] = useStaggerReveal();

  return (
    <div className="menu-page">
      <ToastContainer position="bottom-right" autoClose={2000} />

      <section ref={gridRef} className="menu-grid-section">
        {/* Loops through every non-veg dish in a 12-column responsive grid */}
        <div className="menu-grid">
          {nonVegMenu.map((dish, index) => (
            <div
              key={dish.id}
              style={{ "--stagger": Math.min(index, 8) }}
              className={`menu-grid-item reveal-item ${isVisible ? "is-visible" : ""}`}
            >
              <ProductCard item={dish} index={index} cartItems={cartItems} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default NonVeg;

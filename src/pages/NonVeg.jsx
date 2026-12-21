import React from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { nonVegMenu } from "../data/menuData";
import ProductCard from "../components/ProductCard";
import "./css/nonveg.css";

function NonVeg({ cartItems = [] }) {
  return (
    <div className="menu-page">
      <ToastContainer position="bottom-right" autoClose={2000} />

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

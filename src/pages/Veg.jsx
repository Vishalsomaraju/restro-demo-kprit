import React from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { vegMenu } from "../data/menuData";
import ProductCard from "../components/ProductCard";
import "./css/veg.css";

function Veg({ cartItems = [] }) {
  return (
    <div className="menu-page">
      <ToastContainer position="bottom-right" autoClose={2000} />

      <section className="menu-grid-section">
        {/* Loops through every vegetarian dish and creates a card for each one */}
        <div className="menu-grid">
          {vegMenu.map((dish, index) => (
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

export default Veg;

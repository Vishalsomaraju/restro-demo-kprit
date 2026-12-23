import React from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { drinksMenu } from "../data/menuData";
import ProductCard from "../components/ProductCard";
import "./css/drinks.css";

function Drinks({ cartItems = [] }) {
  return (
    <div className="menu-page">
      <ToastContainer position="bottom-right" autoClose={2000} />

      <section className="menu-grid-section">
        {/* Loops through every drink and creates a card for each one */}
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

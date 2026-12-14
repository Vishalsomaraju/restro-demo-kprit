import React from "react";
import { Leaf } from "lucide-react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { vegMenu } from "../data/menuData";
import ProductCard from "../components/ProductCard";
import "./css/veg.css";

function Veg({ cartItems = [] }) {
  return (
    <div className="menu-page">
      <ToastContainer position="bottom-right" autoClose={2000} />

      <section className="menu-header">
        <div className="menu-intro">
          <div className="menu-eyebrow">
            <Leaf size={14} className="menu-eyebrow-icon" />
            <span>Botanical &amp; Seasonal &bull; {vegMenu.length} Plates</span>
          </div>
          <h1 className="menu-title">
            Vegetarian <span className="menu-title-italic">repertoire</span>
          </h1>
          <p className="menu-subtitle">
            Crafted from local coastal farms, heirloom grains, wood-fired
            produce, and artisanal cheeses.
          </p>
        </div>
      </section>

      <section className="menu-grid-section">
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

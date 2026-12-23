import React from "react";
import { useDispatch } from "react-redux";
import { Sparkles, Clock, Flame, Plus, Check } from "lucide-react";
import { toast } from "react-toastify";
import { addToCart } from "../store/CartSlice";
import "./css/productcard.css";

function ProductCard({ item, index = 0, cartItems = [] }) {
  const dispatch = useDispatch();

  // Checks if this dish is already in the cart so the button can show how many were added
  const cartEntry = cartItems.find(
    (cartItem) => cartItem.id === item.id || cartItem.name === item.name,
  );
  const quantity = cartEntry ? cartEntry.quantity : 0;
  const itemNumber = String(index + 1).padStart(2, "0");

  // Sends this dish to the cart and pops up a short confirmation message
  const handleAdd = () => {
    dispatch(addToCart(item));
    toast.success(`${item.name} added to cart successfully!`);
  };

  return (
    <article className="product-card">
      <div>
        <div className="product-card-media">
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            className="product-card-img"
          />
          <div className="product-card-badge-left">
            <span className="product-card-category-pill">
              {itemNumber} &bull; {item.category}
            </span>
          </div>
          {item.isSignature && (
            <span className="product-card-signature-pill">
              <Sparkles size={12} />
              <span>Signature</span>
            </span>
          )}
        </div>

        <div className="product-card-head">
          <h2 className="product-card-title">{item.name}</h2>
          <span className="product-card-price">₹{item.price}</span>
        </div>

        <p className="product-card-desc">{item.description}</p>
      </div>

      <div className="product-card-footer">
        <div className="product-card-meta">
          <span className="product-card-meta-item">
            <Clock size={14} />
            <span>{item.prepTime}</span>
          </span>
          {item.spiceLevel !== "Mild" && (
            <span className="product-card-meta-item product-card-meta-spice">
              <Flame size={14} />
              <span>{item.spiceLevel}</span>
            </span>
          )}
          <span className="product-card-tag">{item.tags[0]}</span>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          aria-label={
            quantity > 0
              ? `Add another ${item.name} to cart (${quantity} in cart)`
              : `Add ${item.name} to cart`
          }
          className={`product-add-btn ${quantity > 0 ? "in-cart" : ""}`}
        >
          {quantity > 0 ? (
            <>
              <Check size={14} />
              <span>In Cart ({quantity})</span>
            </>
          ) : (
            <>
              <Plus size={14} />
              <span>Add to Cart</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;

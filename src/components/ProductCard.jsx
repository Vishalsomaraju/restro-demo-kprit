import React from "react";
import { useDispatch } from "react-redux";
import { Sparkles, Plus, Check } from "lucide-react";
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
      {/* Top Photo with overlay title, category, and glass price pill */}
      <div className="product-card-media">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="product-card-img"
        />
        <div className="product-card-scrim" />

        {item.isSignature && (
          <span className="product-card-signature-pill">
            <Sparkles size={11} />
            <span>Signature</span>
          </span>
        )}

        <div className="product-card-overlay">
          <div className="product-card-overlay-text">
            <h2 className="product-card-title">{item.name}</h2>
            <p className="product-card-subtitle">
              {itemNumber} &bull; {item.category}
            </p>
          </div>

          <span className="product-card-price-pill">₹{item.price}</span>
        </div>
      </div>

      {/* Bottom Inset Well with description, 3 mini-stats, and clear Add to Cart button */}
      <div className="product-card-well">
        <p className="product-card-desc">{item.description}</p>

        <div className="product-card-well-footer">
          <div className="product-card-stats">
            <div className="product-card-stat">
              <span className="product-card-stat-val">{item.prepTime}</span>
              <span className="product-card-stat-lbl">Prep</span>
            </div>
            <div className="product-card-stat">
              <span className="product-card-stat-val">{item.calories}</span>
              <span className="product-card-stat-lbl">Kcal</span>
            </div>
            <div className="product-card-stat">
              <span className="product-card-stat-val">{item.spiceLevel}</span>
              <span className="product-card-stat-lbl">Spice</span>
            </div>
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
      </div>
    </article>
  );
}

export default ProductCard;

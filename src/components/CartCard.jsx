import React from "react";
import { useDispatch } from "react-redux";
import { Trash2, Minus, Plus } from "lucide-react";
import { toast } from "react-toastify";
import {
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
} from "../store/CartSlice";
import "./css/cartcard.css";

function CartCard({ item, index }) {
  const dispatch = useDispatch();
  const itemKey = item.id || item.name;
  const quantity = item.quantity;
  const price = Number(item.price);
  // Calculates the cost for this dish based on how many plates were ordered
  const itemTotal = price * quantity;

  // Completely removes this dish from the cart and shows a notice
  const handleRemove = () => {
    dispatch(removeFromCart(itemKey));
    toast.info(`${item.name} removed from cart`);
  };

  // Adds 1 more plate of this dish to the cart
  const handleIncrement = () => {
    dispatch(incrementQuantity(itemKey));
  };

  // Takes 1 plate away, and shows a removal notice if it was the last one
  const handleDecrement = () => {
    if (quantity === 1) {
      toast.info(`${item.name} removed from cart`);
    }
    dispatch(decrementQuantity(itemKey));
  };

  return (
    <article className="cart-item-card">
      <div className="cart-item-row">
        <div className="cart-item-media">
          <img src={item.image} alt={item.name} className="cart-item-img" />
        </div>

        <div className="cart-item-body">
          <div className="cart-item-top">
            <div>
              <span className="cart-item-plate">
                Plate {String(index + 1).padStart(2, "0")}
              </span>
              <h2 className="cart-item-name">{item.name}</h2>
              <p className="cart-item-unit">₹{price.toFixed(2)} / item</p>
            </div>

            <button
              type="button"
              onClick={handleRemove}
              aria-label={`Remove ${item.name}`}
              className="cart-remove-btn"
            >
              <Trash2 size={16} />
              <span className="cart-remove-label">Remove</span>
            </button>
          </div>

          <div className="cart-item-bottom">
            <div>
              <p className="cart-field-label">Quantity</p>
              <div className="cart-qty-controls">
                <button
                  type="button"
                  onClick={handleDecrement}
                  aria-label={`Decrease ${item.name} quantity`}
                  className="cart-qty-btn"
                >
                  <Minus size={16} />
                </button>
                <p className="cart-qty-val">{quantity}</p>
                <button
                  type="button"
                  onClick={handleIncrement}
                  aria-label={`Increase ${item.name} quantity`}
                  className="cart-qty-btn"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            <div className="cart-total-col">
              <p className="cart-field-label">Item Total</p>
              <p className="cart-item-total">₹{itemTotal.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default CartCard;

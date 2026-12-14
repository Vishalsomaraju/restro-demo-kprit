import React from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingBag, Utensils, ArrowRight, ArrowLeft } from "lucide-react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CartCard from "../components/CartCard";
import "./css/cart.css";

function Cart() {
  const navigate = useNavigate();
  const items = useSelector((state) => state.cart);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const grandTotal = items.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0,
  );

  return (
    <div className="cart-page">
      <ToastContainer position="top-right" autoClose={2000} />

      <section className="cart-header">
        <div className="cart-header-row">
          <div className="cart-intro">
            <div className="cart-eyebrow">
              <ShoppingBag size={14} />
              <span>Your Selection</span>
            </div>

            <h1 className="cart-title">
              Your <span className="cart-title-italic">cart</span>
            </h1>

            <p className="cart-subtitle">
              Your favourite plates, gathered in one place.
            </p>
          </div>

          <div className="cart-total-badge">
            <Utensils size={14} />
            <span>{totalItems} Items</span>
          </div>
        </div>
      </section>

      <section className="cart-content">
        {items.length > 0 ? (
          <div className="cart-layout">
            <div className="cart-list">
              {items.map((item, index) => (
                <CartCard
                  key={item.id || item.name || index}
                  item={item}
                  index={index}
                />
              ))}
            </div>

            <aside className="cart-summary">
              <h2 className="cart-summary-title">Order Summary</h2>

              <div className="cart-summary-rows">
                <div className="cart-summary-row">
                  <span>Total Items</span>
                  <span>{totalItems}</span>
                </div>

                <div className="cart-summary-row">
                  <span>Unique Plates</span>
                  <span>{items.length}</span>
                </div>
              </div>

              <div className="cart-summary-grand">
                <span className="cart-summary-grand-label">Grand Total</span>
                <span className="cart-summary-grand-val">
                  ₹{grandTotal.toFixed(2)}
                </span>
              </div>

              <button
                type="button"
                className="cart-checkout-btn"
                onClick={() => navigate("/checkout")}
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={16} />
              </button>

              <p className="cart-summary-note">
                Thank you for dining with Coral Cove.
              </p>

              <Link to="/veg" className="cart-continue-link">
                <ArrowLeft size={14} />
                Continue Shopping
              </Link>
            </aside>
          </div>
        ) : (
          <div className="cart-empty">
            <div className="cart-empty-icon">
              <ShoppingBag size={24} strokeWidth={1.5} />
            </div>

            <h2 className="cart-empty-title">Your cart is empty</h2>

            <p className="cart-empty-desc">
              Looks like you haven&apos;t added any delicious plates yet.
            </p>

            <Link to="/veg" className="cart-checkout-btn cart-empty-btn">
              Explore Our Menu
              <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}

export default Cart;

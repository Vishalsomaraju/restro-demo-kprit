import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingBag, ArrowRight, ArrowLeft, Trash2 } from "lucide-react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CartCard from "../components/CartCard";
import { clearCart } from "../store/CartSlice";
import "./css/cart.css";
import QrCode from "react-qr-code";

function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  // Gets all items currently saved in the cart
  const items = useSelector((state) => state.cart);

  // Removes every item from the cart at once and shows a notice
  const handleClearCart = () => {
    dispatch(clearCart());
    toast.info("Cart cleared");
  };

  // Adds up the total number of plates across all dishes in the cart
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  // Calculates the final bill amount by multiplying each dish price by its quantity
  const grandTotal = items.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0,
  );

  return (
    <div className="cart-page">
      <ToastContainer position="top-right" autoClose={2000} />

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

              <button
                type="button"
                className="cart-clear-btn"
                onClick={handleClearCart}
              >
                <Trash2 size={15} />
                <span>Clear Cart</span>
              </button>

              <p className="cart-summary-note">
                Thank you for dining with Coral Cove.
              </p>

              <Link to="/veg" className="cart-continue-link">
                <ArrowLeft size={14} />
                Continue Shopping
              </Link>
            </aside>
            {/* Creates a scannable UPI payment QR code with the exact total bill */}
            <QrCode
              value={`upi://pay?pa=7993779331@fam&pn=Coral%20Cove&tr=ORDER_ID&am=${grandTotal.toFixed(2)}&cu=INR`}
            />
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

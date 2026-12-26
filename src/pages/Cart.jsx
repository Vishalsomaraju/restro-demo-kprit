import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { ShoppingBag, ArrowRight, ArrowLeft, Trash2, Mail } from "lucide-react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CartCard from "../components/CartCard";
import { clearCart } from "../store/CartSlice";
import "./css/cart.css";
import QrCode from "react-qr-code";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";
import confetti from "canvas-confetti";

function Cart() {
  const dispatch = useDispatch();
  // Gets all items currently saved in the cart
  const items = useSelector((state) => state.cart);

  // Removes every item from the cart at once and shows a notice
  const handleClearCart = () => {
    dispatch(clearCart());
    toast.info("Cart cleared");
  };

  // Adds up the total number of plates across all dishes in the cart
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  // Calculates the subtotal before extra fees
  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0,
  );

  let shippingAmount = (8 / 100) * subtotal;
  let grandTotal = subtotal + shippingAmount;

  let taxAmount = (18 / 100) * grandTotal;
  grandTotal += taxAmount;

  let platformFee = (5 / 100) * grandTotal;
  grandTotal += platformFee;

  const [customerEmail, setCustomerEmail] = useState("");

  const templateParams = {
    order_id: "ORDER123",
    orders: items.map((item) => ({
      name: item.name,
      price: (item.price * item.quantity).toFixed(2),
      units: item.quantity,
    })),
    cost: {
      subtotal: subtotal.toFixed(2),
      shipping: shippingAmount.toFixed(2),
      tax: taxAmount.toFixed(2),
      platform: platformFee.toFixed(2),
      total: grandTotal.toFixed(2),
    },
    email: customerEmail,
  };

  // Sends the order summary email via EmailJS when the user clicks Proceed to Checkout
  let handleCheckout = () => {
    if (!customerEmail.trim()) {
      toast.error("Please enter your email address");
      return;
    }

    emailjs
      .send(
        "service_iz0vg3f",
        "template_z89jn0u",
        templateParams,
        "WhyXYoXotrOw41l11",
      )
      .then(() => {
        Swal.fire({
          icon: "success",

          title: "✅ Order Placed!",
          text: `Your order has been placed successfully.\nOrder ID: ${12345}`,

          showConfirmButton: true,
          confirmButtonText: "Ok",
          confirmButtonColor: "purple",

          timer: 5000,
          timerProgressBar: true,
        }).then(() => {
          confetti({
            shapes: [confetti.shapeFromText({ text: "🦋" })],
            particleCount: 100,
            spread: 70,
          });
        });
      })
      .catch((error) => {
        console.error("EmailJS error:", error);
        Swal.fire({
          icon: "error",
          title: "❌ Email Sending Failed",
          text: "There was an error sending the email. Please try again later.",
          showConfirmButton: true,
          confirmButtonText: "Retry",
          confirmButtonColor: "purple",

          timer: 5000,
          timerProgressBar: true,
        });
      });
  };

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
                  <span>Total Items ({items.length} unique)</span>
                  <span>{totalItems}</span>
                </div>

                <div className="cart-summary-row">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>

                <div className="cart-summary-row">
                  <span>Shipping (8%)</span>
                  <span>₹{shippingAmount.toFixed(2)}</span>
                </div>

                <div className="cart-summary-row">
                  <span>Tax (18%)</span>
                  <span>₹{taxAmount.toFixed(2)}</span>
                </div>

                <div className="cart-summary-row">
                  <span>Platform Fee (5%)</span>
                  <span>₹{platformFee.toFixed(2)}</span>
                </div>
              </div>

              <div className="cart-summary-grand">
                <span className="cart-summary-grand-label">Grand Total</span>
                <span className="cart-summary-grand-val">
                  ₹{grandTotal.toFixed(2)}
                </span>
              </div>
              <div className="cart-email-field">
                <label htmlFor="customerEmail" className="cart-email-label">
                  <Mail size={13} />
                  <span>Email for order confirmation</span>
                </label>
                <input
                  id="customerEmail"
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="cart-email-input"
                />
              </div>

              <button
                type="button"
                className="cart-checkout-btn"
                onClick={() => handleCheckout()}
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

              {/* Creates a scannable UPI payment QR code with the exact total bill */}
              <div className="cart-qr-box">
                <div className="cart-qr-frame">
                  <QrCode
                    value={`upi://pay?pa=7993779331@fam&pn=Coral%20Cove&tr=ORDER_ID&am=${grandTotal.toFixed(2)}&cu=INR`}
                    size={132}
                    bgColor="#ffffff"
                    fgColor="#1a1a1a"
                  />
                </div>
                <p className="cart-qr-caption">
                  Scan UPI QR to pay ₹{grandTotal.toFixed(2)}
                </p>
              </div>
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

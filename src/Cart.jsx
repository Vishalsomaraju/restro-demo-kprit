import React from "react";
import { useDispatch } from "react-redux";
import { ShoppingBag, Trash2, Utensils, ArrowRight } from "lucide-react";

function Cart({ items = [] }) {
  const dispatch = useDispatch();

  const totalItems = items.reduce(
    (sum, item) => sum + Number(item.quantity || 1),
    0,
  );

  const grandTotal = items.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1),
    0,
  );

  const formatPrice = (price) => `$${Number(price).toFixed(2)}`;

  return (
    <div className="bg-[#f3f1e7] text-[#1a1a1a] min-h-screen">
      {/* Header */}
      <section className="mx-auto max-w-7xl px-6 pt-14 pb-10 lg:px-10 border-b border-[#1a1a1a]/14">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#1a1a1a]/25 px-3.5 py-1 text-[11px] uppercase tracking-[0.2em] text-[#5e5b54]">
              <ShoppingBag className="h-3.5 w-3.5" />
              Your Selection
            </div>

            <h1 className="text-4xl sm:text-6xl font-normal tracking-tight leading-[1.05]">
              Your <span className="font-editorial italic">cart</span>
            </h1>

            <p className="text-sm text-[#5e5b54]">
              Your favourite plates, gathered in one place.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#5e5b54]">
            <Utensils className="h-3.5 w-3.5" />
            {totalItems} Items
          </div>
        </div>
      </section>

      {/* Cart Content */}
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        {items.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10 items-start">
            {/* Cart List */}
            <div className="space-y-4">
              {items.map((item, index) => {
                const quantity = Number(item.quantity || 1);
                const price = Number(item.price || 0);
                const itemTotal = price * quantity;

                return (
                  <article
                    key={item.id || index}
                    className="rounded-2xl border border-[#1a1a1a]/12 bg-[#ebe8dc]/35 p-4 sm:p-5 transition-colors hover:border-[#1a1a1a]/30"
                  >
                    <div className="flex gap-4 sm:gap-6">
                      {/* Food Image */}
                      <div className="relative h-28 w-28 sm:h-36 sm:w-40 shrink-0 overflow-hidden rounded-xl bg-[#e3dfd1]">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      {/* Details */}
                      <div className="flex flex-1 flex-col justify-between min-w-0">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <span className="text-[10px] uppercase tracking-[0.16em] text-[#5e5b54]">
                              Plate {String(index + 1).padStart(2, "0")}
                            </span>

                            <h2 className="mt-1 text-base sm:text-xl font-medium tracking-tight">
                              {item.name}
                            </h2>

                            <p className="mt-1 text-xs text-[#5e5b54]">
                              {formatPrice(price)} / item
                            </p>
                          </div>

                          {/* Remove */}
                          <button
                            type="button"
                            onClick={() => dispatch(removeFromCart(item.id))}
                            aria-label={`Remove ${item.name}`}
                            className="inline-flex items-center gap-1.5 text-xs text-[#777168] hover:text-red-700 transition-colors cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                            <span className="hidden sm:inline">Remove</span>
                          </button>
                        </div>

                        {/* Quantity and Item Total */}
                        <div className="mt-4 flex items-end justify-between gap-2">
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.15em] text-[#5e5b54]">
                              Quantity
                            </p>
                            <p className="mt-1 text-sm font-medium tabular-nums">
                              {quantity}
                            </p>
                          </div>

                          <div className="text-right">
                            <p className="text-[10px] uppercase tracking-[0.15em] text-[#5e5b54]">
                              Item Total
                            </p>
                            <p className="mt-1 text-lg font-medium tabular-nums">
                              {formatPrice(itemTotal)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Order Summary */}
            <aside className="rounded-2xl border border-[#1a1a1a]/15 bg-[#ebe8dc]/45 p-6 lg:sticky lg:top-28">
              <h2 className="font-editorial italic text-2xl">Order Summary</h2>

              <div className="mt-6 space-y-4 border-b border-[#1a1a1a]/15 pb-5">
                <div className="flex justify-between text-sm text-[#5e5b54]">
                  <span>Total Items</span>
                  <span className="tabular-nums">{totalItems}</span>
                </div>

                <div className="flex justify-between text-sm text-[#5e5b54]">
                  <span>Unique Plates</span>
                  <span className="tabular-nums">{items.length}</span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3">
                <span className="text-xs uppercase tracking-[0.16em] text-[#5e5b54]">
                  Grand Total
                </span>

                <span className="text-2xl font-medium tabular-nums">
                  {formatPrice(grandTotal)}
                </span>
              </div>

              <button
                type="button"
                className="mt-7 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1a1a1a] px-5 py-3 text-xs uppercase tracking-[0.16em] text-[#f3f1e7] transition-colors hover:bg-[#3d3a34] cursor-pointer"
              >
                Proceed to Checkout
                <ArrowRight className="h-4 w-4" />
              </button>

              <p className="mt-4 text-center text-[10px] tracking-wide text-[#777168]">
                Thank you for dining with Coral Cove.
              </p>
            </aside>
          </div>
        ) : (
          /* Empty Cart */
          <div className="py-24 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#1a1a1a]/20 bg-[#ebe8dc]/50">
              <ShoppingBag className="h-6 w-6" strokeWidth={1.5} />
            </div>

            <h2 className="mt-6 font-editorial italic text-3xl sm:text-4xl">
              Your cart is empty
            </h2>

            <p className="mt-3 text-sm text-[#5e5b54]">
              Looks like you haven't added any delicious plates yet.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

export default Cart;

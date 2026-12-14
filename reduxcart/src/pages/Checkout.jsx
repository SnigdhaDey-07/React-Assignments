
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import Navbar from "../components/Navbar";

import {
  selectCartItems,
  selectSubtotal,
  selectDiscount,
  selectTax,
  selectTotal,
  clearCart,
} from "../slices/cart";

import { placeOrder } from "../slices/orders";

const money = (value) => `$${value.toFixed(2)}`;

export default function Checkout() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    postal: "",
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectSubtotal);
  const discount = useSelector(selectDiscount);
  const tax = useSelector(selectTax);
  const total = useSelector(selectTotal);

  const status = useSelector(
    (state) => state.orders.status
  );

  const update = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const submit = async (event) => {
    event.preventDefault();

    const result = await dispatch(
      placeOrder({
        customer: form,
        items,
        subtotal,
        discount,
        tax,
        total,
      })
    );

    if (placeOrder.fulfilled.match(result)) {
      dispatch(clearCart());
      navigate("/order-success");
    }
  };

  if (!items.length) {
    return (
      <div className="page-shell">
        <Navbar />

        <div className="state-panel">
          <h2>Your bag is empty.</h2>
          <Link to="/shop">Return to shop</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell">
      <Navbar />

      <main className="page-content">
        <div className="page-title">
          <span className="eyebrow">ALMOST YOURS</span>
          <h1>Checkout</h1>
        </div>

        <div className="checkout-layout">
          <form
            className="checkout-form"
            onSubmit={submit}
          >
            <h2>Delivery details</h2>

            {[
              ["name", "Full name"],
              ["email", "Email address"],
              ["address", "Street address"],
              ["city", "City"],
              ["postal", "Postal code"],
            ].map(([name, label]) => (
              <label key={name}>
                {label}

                <input
                  name={name}
                  value={form[name]}
                  onChange={update}
                  required
                  type={name === "email" ? "email" : "text"}
                />
              </label>
            ))}

            <div className="payment-note">
              <strong>Demo payment</strong>

              <span>
                No real payment will be taken. This assignment
                simulates order placement.
              </span>
            </div>

            <button
              className="primary-button full-button"
              disabled={status === "loading"}
            >
              {status === "loading"
                ? "Placing order..."
                : `Place order · ${money(total)}`}
            </button>
          </form>

          <aside className="summary-card">
            <h2>Order summary</h2>

            {items.map((item) => (
              <div key={item.id}>
                <span>
                  {item.title.slice(0, 25)}… × {item.quantity}
                </span>

                <b>
                  {money(item.price * item.quantity)}
                </b>
              </div>
            ))}

            <div>
              <span>Subtotal</span>
              <b>{money(subtotal)}</b>
            </div>

            <div>
              <span>Discount</span>
              <b className="discount">
                −{money(discount)}
              </b>
            </div>

            <div>
              <span>Tax</span>
              <b>{money(tax)}</b>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <strong>{money(total)}</strong>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

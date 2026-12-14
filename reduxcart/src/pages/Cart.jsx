
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Minus, Plus, Trash2 } from "lucide-react";

import {
  removeFromCart,
  setQuantity,
  selectCartItems,
  selectSubtotal,
  selectDiscount,
  selectTax,
  selectTotal,
} from "../slices/cart";

import Navbar from "../components/Navbar";
import { formatINR } from "../utils/currency";

export default function Cart() {
  const dispatch = useDispatch();

  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectSubtotal);
  const discount = useSelector(selectDiscount);
  const tax = useSelector(selectTax);
  const total = useSelector(selectTotal);

  return (
    <div className="page-shell">
      <Navbar />

      <main className="page-content">
        <div className="page-title">
          <span className="eyebrow">YOUR SELECTION</span>
          <h1>Your shopping bag</h1>
        </div>

        {items.length === 0 ? (
          <div className="state-panel">
            <h2>Your bag is waiting.</h2>
            <p>Find something that feels like you.</p>

            <Link
              className="primary-button inline-button"
              to="/shop"
            >
              Explore collection
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items">
              {items.map((item) => (
                <article className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.title} />

                  <div className="cart-item-info">
                    <span className="product-category">
                      {item.category}
                    </span>

                    <h3>{item.title}</h3>

                    <strong>{formatINR(item.price)}</strong>

                    <div className="quantity-control">
                      <button
                        aria-label="Decrease quantity"
                        onClick={() =>
                          dispatch(
                            setQuantity({
                              id: item.id,
                              quantity: item.quantity - 1,
                            })
                          )
                        }
                      >
                        <Minus size={14} />
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        aria-label="Increase quantity"
                        onClick={() =>
                          dispatch(
                            setQuantity({
                              id: item.id,
                              quantity: item.quantity + 1,
                            })
                          )
                        }
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>

                  <button
                    className="icon-button"
                    aria-label="Remove item"
                    onClick={() =>
                      dispatch(removeFromCart(item.id))
                    }
                  >
                    <Trash2 size={17} />
                  </button>
                </article>
              ))}
            </div>

            <aside className="summary-card">
              <h2>Order summary</h2>

              <div>
                <span>Subtotal</span>
                <b>{formatINR(subtotal)}</b>
              </div>

              <div>
                <span>Member offer</span>
                <b className="discount">
                  −{formatINR(discount)}
                </b>
              </div>

              <div>
                <span>Estimated tax</span>
                <b>{formatINR(tax)}</b>
              </div>

              <div className="summary-total">
                <span>Total</span>
                <strong>{formatINR(total)}</strong>
              </div>

              <p>
                {subtotal >= 150
                  ? "Your 10% collection offer has been applied."
                  : `Spend ${formatINR(150 - subtotal)} more to unlock 10% off.`}
              </p>

              <Link
                className="primary-button full-button"
                to="/checkout"
              >
                Continue to checkout
              </Link>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}

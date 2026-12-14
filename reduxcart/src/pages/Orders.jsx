
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

import Navbar from "../components/Navbar";

const money = (value) =>
  `$${Number(value).toFixed(2)}`;

export default function Orders() {
  const orders = useSelector(
    (state) => state.orders.items
  );

  return (
    <div className="page-shell">
      <Navbar />

      <main className="page-content">
        <div className="page-title">
          <span className="eyebrow">
            YOUR LUXORA ACCOUNT
          </span>

          <h1>Order history</h1>
        </div>

        {!orders.length ? (
          <div className="state-panel">
            <h2>No orders yet.</h2>

            <p>
              Your next favourite piece is waiting to be
              discovered.
            </p>

            <Link
              to="/shop"
              className="primary-button inline-button"
            >
              Explore collection
            </Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <article className="order-card" key={order.id}>
                <div className="order-card-top">
                  <div>
                    <span className="product-category">
                      ORDER REFERENCE
                    </span>

                    <h3>{order.id}</h3>
                  </div>

                  <span className="status-pill">
                    {order.status}
                  </span>
                </div>

                <p>
                  {new Date(
                    order.createdAt
                  ).toLocaleString()}
                </p>

                <div className="order-card-bottom">
                  <span>
                    {order.items.length} line items
                  </span>

                  <strong>{money(order.total)}</strong>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
